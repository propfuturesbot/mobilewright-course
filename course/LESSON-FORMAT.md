# Lesson format

Every lecture is one folder in `course/lessons/`, named `SS-LL-short-name` (section, lecture).

```
course/lessons/05-02-your-first-test/
  script.md      what we show and what we say, chunk by chunk
  test.spec.ts   the exact code on screen; it must pass on iOS and Android
```

Run `npm run lint:lessons` to check every lesson against these rules.

## The five beats

Every lecture is 4 to 8 minutes and follows the same order:

1. **Hook.** A real situation or question. Never "in this lecture we will".
2. **Analogy.** One picture the student already knows.
3. **Chunks.** Code appears a few lines at a time. Each chunk is narrated while it types.
4. **Run.** The test runs on the iPhone and the Android phone, side by side.
5. **Remember.** Two to four short points. They also go into the section's cheat sheet.

## Concept lectures: slides

A concept lecture (`- **Type:** concept`) has no code to type, so it uses slides
instead of chunks. Each slide is one picture and one stretch of narration:

```markdown
## Slide 1: A locator is a description, not an element
- **Image:** An overhead photo of a hand-drawn treasure map on a cafe table: "third shelf, red jar", with the jar itself in soft focus beside it.
**SAY:** ...
```

The picture is generated from the `Image:` line, in the course's house style, so
describe a real scene that shows the idea. Never ask for text in the picture: the
slide title is drawn on top of it. A demo lecture can mix slides and chunks.

## Breaking a test on purpose

If the Run section breaks the test to show a failure, add this header line, and the
recorder will run a broken copy of the test and film the real failure:

```markdown
- **Break:** `Hi Demo, what would you like?` → `Hi Tejasvi, what would you like?`
```

## The no-silent-code rule

Code never types on screen in silence. Every chunk has:

| Line | What it is |
| --- | --- |
| a code block | 2 to 6 lines, exactly as they are in `test.spec.ts` |
| `**SAY:**` | What this code does, in plain words |
| `**WHY:**` | Why we write it this way, and what goes wrong if we don't |
| `**METHOD:**` (optional) | For an important method: what it does and when to use it |

The checker fails a lesson if any chunk is missing SAY or WHY, or if the code in a
chunk is not found in `test.spec.ts`. That second check is what keeps the video and
the tested code from drifting apart.

## Template

````markdown
# 5.2 Your first test

- **Section:** 5 Your first test
- **Type:** demo            (or: concept — slides only, no code)
- **Length:** 6 min
- **Goal:** One sentence: what the student can do after this lecture.
- **Analogy:** One sentence.
- **Mobilewright:** 1.0.1   (the version this lesson was verified with)

## Hook
**SAY:** ...

## Chunk 1: short title
```ts
code
```
**SAY:** ...
**WHY:** ...
**METHOD:** `name()` ...

## Run
**SAY:** what to point at while both phones run.

## Remember
- point
- point

## Exercise
One small task the student does alone.
````

## Narration rules

- Write for the ear: short sentences, one idea each.
- Never say a version number aloud. Versions go in on-screen text, which is easy to change.
- Name the method as you use it, then say what it does: "`fill` clears the field and types".
- When there is a wrong way students will be tempted by, show it and say why it fails.
- Each SAY and WHY is recorded as its own audio clip, so one changed line means one new clip.
