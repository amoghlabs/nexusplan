"""Deterministic rules-based decision maker used when LLM is offline or failing."""

from app.agent.policy import PolicyInputs, evaluate_policy
from app.models import Action, Decision


def fallback_reason(inputs: PolicyInputs, organizer_name: str, caterer_email: str) -> Decision:
    eval_res = evaluate_policy(inputs)
    
    if eval_res.needs_organizer:
        return Decision(
            summary=f"Event needs organizer intervention: {eval_res.conflict_reason}",
            severity="major",
            drivers=["constraint_conflict"],
            actions=[
                Action(type="flag_conflict", params={"reason": eval_res.conflict_reason}),
                Action(type="notify_organizer", params={"message": eval_res.conflict_reason}),
            ],
            confidence=1.0,
            needs_organizer=True,
        )

    actions = []
    if eval_res.status == "changed":
        actions.append(
            Action(
                type="set_catering_qty",
                params={"qty": eval_res.target_qty, "prev_qty": inputs.current_qty},
                rationale="Revised catering quantity to match policy band.",
            )
        )
        actions.append(
            Action(
                type="set_food_budget",
                params={"amount": eval_res.food_budget, "prev_amount": inputs.current_qty * inputs.per_plate},
                rationale="Updated food budget allocation.",
            )
        )
        actions.append(
            Action(
                type="draft_vendor_email",
                params={
                    "to": caterer_email,
                    "subject": "Update: Neural Nexus Meet-Up Catering Quantity",
                    "body": (
                        f"Dear Caterer,\n\n"
                        f"We are adjusting our catering order from {inputs.current_qty} to {eval_res.target_qty} meals "
                        f"due to final confirmed RSVPs ({inputs.confirmed}).\n"
                        f"Total revised amount: ₹{eval_res.food_budget:,}.\n\n"
                        f"Please confirm receipt.\n\n"
                        f"Sent by NexusPlan on behalf of {organizer_name}"
                    ),
                },
                rationale="Drafted email to update caterer with final headcount.",
            )
        )
        actions.append(
            Action(
                type="notify_organizer",
                params={
                    "summary": f"Catering adjusted to {eval_res.target_qty} meals. Saved ₹{eval_res.savings:,}."
                },
                rationale="Informed organizer of revised budget and headcount.",
            )
        )

    return Decision(
        summary=f"Policy evaluated: target {eval_res.target_qty} meals. Saved ₹{eval_res.savings:,}.",
        severity="minor" if eval_res.status == "changed" else "none",
        drivers=["rsvp_headcount"],
        actions=actions,
        confidence=1.0,
        needs_organizer=False,
    )

