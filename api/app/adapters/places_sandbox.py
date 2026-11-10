from typing import Any, Dict, List
from app.adapters.ports import PlacesPort


class PlacesSandboxAdapter(PlacesPort):
    def __init__(self):
        self._sample_places = [
            {
                "id": "place_sample_1",
                "displayName": {"text": "Campus Seminar Hall B"},
                "formattedAddress": "Campus West Wing, Level 2",
                "capacity": 120,
                "googleMapsUri": "https://maps.google.com/?q=Campus+Seminar+Hall+B",
                "source": "sample",
            },
            {
                "id": "place_sample_2",
                "displayName": {"text": "Innovation Hub Auditorium"},
                "formattedAddress": "Tech Park Block 4",
                "capacity": 100,
                "googleMapsUri": "https://maps.google.com/?q=Innovation+Hub+Auditorium",
                "source": "sample",
            },
            {
                "id": "place_sample_3",
                "displayName": {"text": "Student Center Forum"},
                "formattedAddress": "Student Center Level 1",
                "capacity": 150,
                "googleMapsUri": "https://maps.google.com/?q=Student+Center+Forum",
                "source": "sample",
            },
        ]

    def search(self, query: str, near: str = "", max_results: int = 5) -> List[Dict[str, Any]]:
        return self._sample_places[:max_results]

