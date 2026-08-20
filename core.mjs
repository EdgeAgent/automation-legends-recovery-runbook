export function buildRecoveryRunbook(input) {
  return {
    run_state: input.run_state || "paused",
    evidence_location: input.evidence_location || "Not recorded; do not resume until the artifact location is known.",
    last_completed_step: input.last_completed_step || "Not recorded",
    blocker: input.blocker || "Not recorded",
    safe_next_action: input.safe_next_action || "Review the saved input and evidence before selecting a retry criterion.",
    rollback_or_discard_path: input.rollback_or_discard_path || "Discard unverified artifacts and restart from the saved input version; do not resume from unknown state.",
    input_version: input.input_version || "unknown",
    run_identifier: input.run_identifier || "unknown",
  };
}
