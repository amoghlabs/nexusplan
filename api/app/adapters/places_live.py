from typing import Any, Dict, List
from app.adapters.ports import PlacesPort


class PlacesLiveAdapter(PlacesPort):
    """Live Google Places API (New) adapter with 24h cache and call quota."""
    def __init__(self, api_key: str = "", max_calls: int = 30):
        self.api_key = api_key
        self.max_calls = max_calls
        self.call_count = 0

    def search(self, query: str, near: str = "", max_results: int = 5) -> List[Dict[str, Any]]:
        raise NotImplementedError("Live Places adapter requires Phase P5 API key.")

