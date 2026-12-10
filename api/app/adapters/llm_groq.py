import json
import logging
from typing import Any, Dict, List, Optional
import httpx

from app.adapters.ports import LLMPort
from app.agent.prompts import DECISION_JSON_SCHEMA, SYSTEM_PROMPT, build_user_prompt
from app.config import settings
from app.models import Decision

logger = logging.getLogger(__name__)


class GroqLLMAdapter(LLMPort):
    """Groq Cloud LLM Adapter with dynamic model discovery and fallback.
    
    Reference: docs/SPEC.md §7.2
    """

    def __init__(self, api_key: Optional[str] = None, model_priority: Optional[List[str]] = None):
        self.api_key = settings.GROQ_API_KEY if api_key is None else api_key
        self.model_priority = model_priority or settings.model_priority_list
        self._current_model = self.model_priority[0] if (self.api_key and self.model_priority) else "fallback-rules"
        self._discovered = False

    def active_model(self) -> str:
        return self._current_model

    async def discover_model(self) -> str:
        """Discovers available models on Groq API and selects according to priority.
        
        Falls back to 'fallback-rules' if Groq API is offline, unauthorized, or unavailable.
        """
        if not self.api_key:
            self._current_model = "fallback-rules"
            return self._current_model

        url = "https://api.groq.com/openai/v1/models"
        headers = {"Authorization": f"Bearer {self.api_key}"}

        try:
            async with httpx.AsyncClient(timeout=5.0) as client:
                res = await client.get(url, headers=headers)
                if res.status_code == 200:
                    data = res.json()
                    available_ids = {m["id"] for m in data.get("data", [])}
                    
                    # Match against priority list
                    for candidate in self.model_priority:
                        if candidate in available_ids:
                            self._current_model = candidate
                            self._discovered = True
                            return self._current_model
                    
                    # If none in priority list match, take the first available or priority default
                    if available_ids:
                        self._current_model = sorted(list(available_ids))[0]
                        self._discovered = True
                        return self._current_model
                else:
                    logger.warning(f"Groq models discovery returned {res.status_code}: {res.text}")
        except Exception as e:
            logger.warning(f"Failed to discover Groq models: {e}")

        # Fallback to rules or default priority
        self._current_model = "fallback-rules"
        return self._current_model

    async def reason(
        self,
        context: Dict[str, Any],
        conversation_history: Optional[List[Dict[str, str]]] = None,
    ) -> Decision:
        """Invokes Groq chat completion API with context and returns a validated Decision."""
        if not self.api_key or self._current_model == "fallback-rules":
            raise RuntimeError("Groq LLM is not available; falling back to rules.")

        if not self._discovered:
            await self.discover_model()

        messages = [
            {"role": "system", "content": SYSTEM_PROMPT},
            {"role": "user", "content": build_user_prompt(context)},
        ]

        if conversation_history:
            messages.extend(conversation_history)

        url = "https://api.groq.com/openai/v1/chat/completions"
        headers = {
            "Authorization": f"Bearer {self.api_key}",
            "Content-Type": "application/json",
        }

        payload: Dict[str, Any] = {
            "model": self._current_model,
            "messages": messages,
            "temperature": 0.1,
            "response_format": {"type": "json_object"},
        }

        # Whole call timeout capped at 12s per SPEC §5 / §7.2
        async with httpx.AsyncClient(timeout=12.0) as client:
            res = await client.post(url, headers=headers, json=payload)
            if res.status_code != 200:
                raise RuntimeError(f"Groq API error {res.status_code}: {res.text}")

            result = res.json()
            content = result["choices"][0]["message"]["content"]
            decision_dict = json.loads(content)
            return Decision.model_validate(decision_dict)
