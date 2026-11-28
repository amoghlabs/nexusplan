import hashlib
import json
from typing import Any, Dict, List, Optional
from app.models import ActionLogEntry


def canonical_json(obj: Dict[str, Any]) -> str:
    """Produces deterministic, canonical JSON for hashing."""
    return json.dumps(obj, sort_keys=True, separators=(",", ":"), ensure_ascii=False)


class AuditTrail:
    def __init__(self):
        self._entries: List[ActionLogEntry] = []
        self._last_hash = "GENESIS"

    @property
    def entries(self) -> List[ActionLogEntry]:
        return list(self._entries)

    def append_entry(
        self,
        seq: int,
        ts: str,
        run_id: str,
        phase: str,
        action_type: str,
        summary: str,
        before: Optional[str] = None,
        after: Optional[str] = None,
        status: str = "done",
        verified: bool = False,
    ) -> ActionLogEntry:
        prev_hash = self._last_hash

        entry_dict = {
            "seq": seq,
            "ts": ts,
            "run_id": run_id,
            "phase": phase,
            "action_type": action_type,
            "summary": summary,
            "before": before,
            "after": after,
            "status": status,
            "verified": verified,
        }

        hasher = hashlib.sha256()
        hasher.update((prev_hash + canonical_json(entry_dict)).encode("utf-8"))
        entry_hash = hasher.hexdigest()

        entry = ActionLogEntry(
            **entry_dict,
            prev_hash=prev_hash,
            hash=entry_hash,
        )

        self._entries.append(entry)
        self._last_hash = entry_hash
        return entry

    def mark_run_verified(self, run_id: str) -> None:
        """Marks entries from the given run_id as verified and seals the hash chain."""
        expected_prev = "GENESIS"
        for i, entry in enumerate(self._entries):
            new_verified = True if entry.run_id == run_id else entry.verified
            entry_dict = {
                "seq": entry.seq,
                "ts": entry.ts,
                "run_id": entry.run_id,
                "phase": entry.phase,
                "action_type": entry.action_type,
                "summary": entry.summary,
                "before": entry.before,
                "after": entry.after,
                "status": entry.status,
                "verified": new_verified,
            }

            hasher = hashlib.sha256()
            hasher.update((expected_prev + canonical_json(entry_dict)).encode("utf-8"))
            entry_hash = hasher.hexdigest()

            self._entries[i] = entry.model_copy(update={
                "verified": new_verified,
                "prev_hash": expected_prev,
                "hash": entry_hash,
            })
            expected_prev = entry_hash

        self._last_hash = expected_prev

    def verify_chain(self) -> bool:
        """Verifies that the entire hash chain is intact."""
        expected_prev = "GENESIS"
        for entry in self._entries:
            if entry.prev_hash != expected_prev:
                return False

            entry_dict = {
                "seq": entry.seq,
                "ts": entry.ts,
                "run_id": entry.run_id,
                "phase": entry.phase,
                "action_type": entry.action_type,
                "summary": entry.summary,
                "before": entry.before,
                "after": entry.after,
                "status": entry.status,
                "verified": entry.verified,
            }

            hasher = hashlib.sha256()
            hasher.update((expected_prev + canonical_json(entry_dict)).encode("utf-8"))
            computed_hash = hasher.hexdigest()

            if computed_hash != entry.hash:
                return False

            expected_prev = entry.hash

        return True


audit_trail = AuditTrail()

