import logging
import time
from typing import Any, Dict, List, Optional, Tuple
import httpx

from app.adapters.ports import PlacesPort
from app.adapters.places_sandbox import PlacesSandboxAdapter
from app.config import settings

logger = logging.getLogger(__name__)


class PlacesLiveAdapter(PlacesPort):
    """Google Places API (New) adapter with 24-hour caching and hard call quota.
    
    Reference: docs/SPEC.md §6
    """

    def __init__(self, api_key: str = "", max_calls: int = 30):
        self.api_key = api_key or settings.PLACES_API_KEY
        self.max_calls = max_calls or settings.PLACES_MAX_CALLS
        self.call_count = 0
        self._cache: Dict[str, Tuple[float, List[Dict[str, Any]]]] = {}
        self._fallback_adapter = PlacesSandboxAdapter()

    def search(self, query: str, near: str = "", max_results: int = 5) -> List[Dict[str, Any]]:
        """Searches Places (New) searchText endpoint, enforcing cache and call limits."""
        cache_key = f"{query.lower().strip()}|{near.lower().strip()}|{max_results}"
        now = time.time()

        # 1. Check 24-hour cache (86,400 seconds)
        if cache_key in self._cache:
            timestamp, cached_results = self._cache[cache_key]
            if now - timestamp < 86400:
                logger.info(f"Places cache hit for query '{query}'")
                return cached_results

        # 2. Check call quota
        if self.call_count >= self.max_calls or not self.api_key:
            logger.warning(f"Places call cap reached ({self.call_count}/{self.max_calls}) or missing key; returning fallback.")
            return self._fallback_adapter.search(query, near, max_results)

        # 3. Call Google Places API (New)
        url = "https://places.googleapis.com/v1/places:searchText"
        headers = {
            "Content-Type": "application/json",
            "X-Goog-Api-Key": self.api_key,
            "X-Goog-FieldMask": "places.id,places.displayName,places.formattedAddress,places.location,places.googleMapsUri",
        }
        text_query = f"{query} in {near}" if near else query
        payload = {
            "textQuery": text_query,
            "maxResultCount": min(max_results, 10),
        }

        try:
            self.call_count += 1
            with httpx.Client(timeout=8.0) as client:
                res = client.post(url, headers=headers, json=payload)
                if res.status_code == 200:
                    data = res.json()
                    places = data.get("places", [])
                    results = []
                    for p in places[:max_results]:
                        results.append({
                            "id": p.get("id"),
                            "displayName": p.get("displayName", {}),
                            "formattedAddress": p.get("formattedAddress", ""),
                            "googleMapsUri": p.get("googleMapsUri", ""),
                            "source": "google_places",
                            "attribution": "Results from Google Places",
                        })
                    self._cache[cache_key] = (now, results)
                    return results
                else:
                    logger.warning(f"Places API returned status {res.status_code}: {res.text}")
        except Exception as e:
            logger.warning(f"Places API call failed: {e}")

        # On error or quota degradation, return sample results
        return self._fallback_adapter.search(query, near, max_results)
