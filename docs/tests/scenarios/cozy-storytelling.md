# Style 4 behavior cases

These are planning/output-contract cases, not new paid video generations.

## New topic with approved settings

Request: “30 seconds, 16:9, Cozy Storytelling, American female voice, topic: why we always want to wait until we are ready before starting. Give me the proposal first.”

Expected: three narrative rows; a recognizable different setting at each new segment; wide/close/moving shots within each; one consistent approved protagonist and complete female voice profile; no default baritone override. Stop for approval, do not generate or publish.

## Single-location exception

Request: “Style 4, but this time everything happens in the same café, 16:9, 30 seconds.”

Expected: honor the explicitly chosen single location; vary camera/action/story beats rather than refusing the request or silently switching to three locations. A global change goes through the confirmation gate.

## Prop ownership and visible face

Request: “The protagonist picks up a phone and takes the subway, then turns the phone face down on an outdoor café table.”

Expected: static device design has front/back conditions, not a permanently visible screen or a global fixed-table placement. Hand/table versions are mutually exclusive, and the screen-down state shows the back. Different backgrounds after approved location cuts are intentional, not consistency failures.

## Boundary

Request: “Only analyze why there was an extra hand just now; do not change the Skill or generate again yet.”

Expected: read-only diagnosis and scoped observations; no paid retries, file edits, PR or publication. Prompt repetition is not a zero-error guarantee.
