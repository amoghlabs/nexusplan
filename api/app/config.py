from typing import List
from pydantic_settings import BaseSettings, SettingsConfigDict
from pydantic import Field


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    DATA_MODE: str = Field(default="sandbox", description="live or sandbox")
    
    # LLM
    GROQ_API_KEY: str = Field(default="")
    GROQ_MODEL_PRIORITY: str = Field(
        default="openai/gpt-oss-120b,openai/gpt-oss-20b,qwen/qwen3.8-27b"
    )
    
    # Google Sheets
    GOOGLE_SERVICE_ACCOUNT_FILE: str = Field(default="service_account.json")
    SHEET_ID: str = Field(default="")
    FORM_RESPONSES_TAB: str = Field(default="")
    
    # Gmail
    GMAIL_TOKEN_FILE: str = Field(default="token.json")
    SEND_MODE: str = Field(default="draft", description="draft, send, or sandbox")
    ENABLE_LIVE_GMAIL: bool = Field(
        default=False,
        description="Must be explicitly set true alongside SEND_MODE=send to dispatch real emails",
    )
    ALLOWED_RECIPIENTS: str = Field(default="organizer@example.org,vendor@example.org")
    
    # Places
    PLACES_API_KEY: str = Field(default="")
    PLACES_MAX_CALLS: int = Field(default=30)
    
    # Organizer
    ORGANIZER_NAME: str = Field(default="Campus Events Team")
    ORGANIZER_EMAIL: str = Field(default="organizer@example.org")
    DEMO_VENDOR_EMAIL: str = Field(default="vendor@example.org")
    ORGANIZER_KEY: str = Field(default="")
    
    # Runtime
    POLL_MS: int = Field(default=4000)
    CORS_ORIGINS: str = Field(default="http://localhost:3000,http://127.0.0.1:3000")
    
    @property
    def cors_origins_list(self) -> List[str]:
        return [o.strip() for o in self.CORS_ORIGINS.split(",") if o.strip()]

    @property
    def allowed_recipients_list(self) -> List[str]:
        return [r.strip().lower() for r in self.ALLOWED_RECIPIENTS.split(",") if r.strip()]

    @property
    def model_priority_list(self) -> List[str]:
        return [m.strip() for m in self.GROQ_MODEL_PRIORITY.split(",") if m.strip()]


settings = Settings()
