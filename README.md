# CSAI 101 — Lecture 01: First Program · مذاكرة

موقع مذاكرة للمحاضرة الأولى CSAI 101 (First Program)، مبني بالكامل من شرائح المحاضرة (39 شريحة).

A study site for CSAI 101 Lecture 01 (First Program), built entirely from the lecture deck (39 slides).

## What's inside · اللي جوه

- **المحاضرة** — 8 أقسام مذاكرة: النقاط الأساسية، الرسومات (معاد رسمها)، الكود زي ما هو في الشرائح، والمصايد. كل نقطة مربوطة برقم الشريحة.
  The lecture broken into 8 study sections: key points, redrawn diagrams, the code as the deck shows it, and the traps students fall into. Every point carries its slide number.
- **التدريب** — 150 سؤال على المحاضرة، كل سؤال له إجابة صحيحة وشرح والشريحة اللي جاي منها.
  150 questions on the lecture; each has the correct answer, a short explanation, and the slide it came from.
- **التصحيح** — إجابة، درجة في الآخر، الأسئلة اللي غلطت فيها والصح بتاعها، وتقسيم الدرجة على الأقسام.
  Grading: answer, get a score at the end, see exactly which ones you missed with the right answer, and a per-section breakdown.
- **أوضاع** — تدريب بقسم، امتحان مختلط (25/50/150)، وإعادة الأسئلة اللي غلطت فيها.
  Modes: practice by section, mixed test (25/50/150), and a drill of the ones you got wrong.
- **التقدم** — بيتحفظ على الجهاز (localStorage)، ومفيش حسابات ولا سيرفر.
  Progress is stored on the device (localStorage). No accounts, no server.

## Files · الملفات

| file | what it is |
| --- | --- |
| `index.html` | the whole site (built — don't edit by hand) |
| `src/` | sources: page parts + the question bank (`04*-data.js`) |
| `build.js` | `node build.js` regenerates `index.html` from `src/` |
| `sw.js`, `manifest.webmanifest`, `icon.svg` | offline cache + installable app shell |

## Rebuild · إعادة البناء

```bash
node build.js
```

The build also normalises the bilingual option pairs in the question data and fails loudly if any question does not end up with exactly four options.

## Source · المصدر

`CSAI101_L01_FirstProgram.pdf` — 39 slides, "CSAI 101: Fundamentals of Programming and Computer Science, Lecture 01: First Program".

Nothing on the site is added from outside the deck: where the lecture is thin (flowcharts, a full precedence table, loops in code), the site says so instead of filling the gap.

## Notes on the deck · ملاحظات على الشرائح

- The slides use typographic quotes (`‘ ’`); the code here uses straight quotes so it runs when copied.
- Slide 30's operator list has no `%`, although slide 39 uses it.
- The dozens program (slide 39) imports `math` but never uses it.
- Slide 11 spells "Bagdad"; slide 12 has a stray comma in the algorithm definition.
