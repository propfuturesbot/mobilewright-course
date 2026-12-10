# 23.6 notes for the recording lane

- Type: demo. Opener (`opener.md`, ~75 s) + IDE segment `23-06-code` reading `.claude/skills/write-test/SKILL.md`
  (`"language": "markdown"`), shown whole from the start.
- `SKILL.md.txt`: the real file re-wrapped with `../23-02-claude-md-the-projects-handbook/softwrap.py` (prose
  re-flowed; the table rows and the code example soft-wrapped, comments moved to the next line). Words unchanged.
- Run `three`: `npx mobilewright test tests/cart/order.spec.ts -g "changing the quantity" --repeat-each=3` on both
  phones (the lane adds `--workers=2`). Expected: 6 passed. Start on any screen (the test starts with a deep link).
- Run `check`: `npm run check`, terminal only. It also runs the lesson checker over ALL of `course/lessons`, so it
  can only be recorded when every writer's lessons pass. If it fails because of another section's lesson, record it
  later; do not edit other lessons.
- Step `step6` sets up lecture 23.8 ("Update `automated-by` in the scenario file." is the line 23.8 tests).

## TODO(verify)

- The real `check` output (the lesson count line) replaces the placeholder.
