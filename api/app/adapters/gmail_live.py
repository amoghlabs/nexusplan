from app.adapters.ports import GmailPort


class GmailLiveAdapter(GmailPort):
    """Live Gmail adapter using Google API client and OAuth token."""
    def __init__(self, token_file: str = "token.json"):
        self.token_file = token_file

    def create_draft(self, to: str, subject: str, body: str) -> str:
        raise NotImplementedError("Live Gmail adapter requires Phase P5 OAuth setup.")

    def send_draft(self, draft_id: str) -> str:
        raise NotImplementedError("Live Gmail adapter requires Phase P5 OAuth setup.")

    def send(self, to: str, subject: str, body: str) -> str:
        raise NotImplementedError("Live Gmail adapter requires Phase P5 OAuth setup.")

