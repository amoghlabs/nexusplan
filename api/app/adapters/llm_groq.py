from typing import Any, Dict, List, Optional
from app.adapters.ports import LLMPort
from app.config import settings
from app.models import Decision


class GroqLLMAdapter(LLMPort):
    def __init__(self, api_key: str = "", model_priority: Optional[List[str]] = None):
        self.api_key = api_key or settings.GROQ_API_KEY
        self.model_priority = model_priority or settings.model_priority_list
        self._current_model = self.model_priority[0] if self.model_priority else "fallback-rules"

    def active_model(self) -> str:
        return self._current_model

    async def discover_model(self) -> str:
        """Discovers available models on Groq API. Handled in Phase P3."""
        return self._current_model

    async def reason(self, context: Dict[str, Any]) -> Decision:
        raise NotImplementedError("LLM reasoning loop implemented in Phase P3.")

