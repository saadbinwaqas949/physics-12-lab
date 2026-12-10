# Physics 12 Lab

An interactive study website for **Class 12 Physics, Lahore Board (Punjab)**: chapters 13 to 21 of the current textbook, taught from the basics for students who love physics but never had a proper teacher.

**Live site:** https://saadbinwaqas949.github.io/physics-12-lab/ (or open `index.html` in any browser).

## What is inside

| Section | What it does |
| --- | --- |
| **Learn** | 62 topic pages that follow the textbook order. Every topic has a detailed explanation (intuition, derivations, worked examples), an "Equations to remember" box, an "For the exam" box, a few check-yourself MCQs, and at least one **interactive simulation** with live equations (67 in total). Every topic has a **Skip** button. |
| **Exercises** | The textbook's MCQs, short questions, CRQs, comprehensive questions and numericals with model answers, plus extra exam-style practice. Every numerical is solved in many small steps, in guide-book order: in simple words, given data, to find, which formula and why, calculation, answer, a sense check and a common mistake. Every long question has a full answer with headings, numbered derivation steps, boxed results, an example where it helps, and a "for full marks" tip. |
| **Quiz** | Pick chapters, number of questions and learn/exam mode. Shows the topics to revisit and can re-quiz only the questions you got wrong. |
| **Mock paper** | A fresh 85-mark paper on the board pattern every time (17 MCQs; Q.2–Q.4 short questions with choice; Q.5–Q.9 long + numerical with the official chapter pairing), timer, self-marking with "best parts counted" totals, print view, and shareable paper numbers. |
| **Formulas** | Every formula from the allowed syllabus, with a flashcard mode. |
| **Exam guide** | The paper pattern, what it means for preparation, and the full list of removed syllabus. |
| **Progress** | Topics learned/skipped, quiz and mock history, weak topics. Stored in the browser only. |
| **Phone mode** | Turns on automatically on phones (and on screens up to 900px wide); the phone button in the top bar switches it on or off by hand. Adds a bottom tab bar, touch-sized controls, and pins each simulation's picture and live equations at the top while the sliders scroll underneath. On a computer it shows the phone layout in a centred column. Students can also "Add to Home Screen" to use the site like an app. |

## The excluded syllabus safeguard

The board has removed parts of the textbook. They are listed once, in [`js/core/exclusions.js`](js/core/exclusions.js), transcribed from the board's table:

* removed **topics** (e.g. 13.6 Stellar evolution, 15.8 Diffraction grating, 17.14 Rectification),
* removed **worked examples**,
* removed **exercise questions** (by chapter and type), and
* a stricter extra list of book questions that are entirely about a removed topic even though the board did not list them.

Protection works in layers:

1. Excluded exercise questions are simply **not in the data files**.
2. Every question passes `PS.guard` when it is **registered**: it is rejected if its id is on the removed list, if it is tagged with a removed topic, or (for questions written for this site) if its wording uses vocabulary that only belongs to removed topics.
3. Every bank (exercises, quiz pool, mock-paper pools) is **re-filtered** through the guard when it is built, and mock papers are checked again before display.
4. `tests/verify-exclusions.js` checks all of the above automatically, generates 3000 random mock papers, confirms each follows the pattern and contains only allowed questions, and tries to smuggle excluded items past the guard.

Removed topics still appear (struck through) so students know they exist; their pages say "not in the exam" and give an optional short note, because some of that material helps understanding. They never contribute a single question.

```
node tests/verify-exclusions.js
node tests/crosscheck-book.js tests/book-questions.json
node tests/audit-symbols.js
node tests/check-numericals.js
```

`crosscheck-book.js` compares the site against every exercise question extracted from the textbook (325 in chapters 13 to 21): the 111 on the board's list must be absent and the other 214 present. Book questions that touch a removed topic but are not on the board's list (for example CQ 17.5 on rectification) are included, because the board can still ask them; the exam guide lists them. `audit-symbols.js` checks units and symbols for wrong letter case and plain-text subscripts. `check-numericals.js` recalculates every sum in the numerical solutions and fails if the two sides of an "=" disagree or a numerical or long question has no full solution.

## Visitor counts

Visits are counted with [GoatCounter](https://www.goatcounter.com) (no cookies, no personal data); the dashboard is at https://saad949.goatcounter.com. Each page is counted separately, e.g. `/physics-12-lab/topic/14.3`, and all mock papers are grouped as `/physics-12-lab/mock/paper`. Visits from `localhost` are not counted. To use a different GoatCounter site, change the `data-goatcounter` address near the end of `index.html`.

## Publishing an update

Every script and the stylesheet are linked from `index.html` with a version tag such as `?v=9`. When you change any file, raise that number everywhere in `index.html` (find and replace `?v=9` with `?v=10`) so students' browsers fetch the new files instead of using an old cached copy.

## Running locally

No build step. Either double-click `index.html`, or serve the folder:

```
python -m http.server 8000
```

KaTeX (maths) and the fonts load from a CDN, so an internet connection is needed for equations to typeset.

## Project layout

```
index.html            single-page app shell
css/main.css          dark theme
js/core/              helpers, exclusion list + guard, registry, simulation engine
js/data/syllabus.js   chapters and topics (removed ones flagged)
js/content/chNN.js    topic explanations + simulations for each chapter
js/questions/qNN.js   question banks (allowed questions only)
js/solutions/sNN.js   step-by-step solutions of the numericals (format: js/core/solutions.js)
js/solutions/longNN.js  full answers to the long questions (same format file)
js/pages/             home, learn, exercises, quiz, mock paper, extras
tests/                exclusion verification script
```

## Notes on the answer key

A few printed answers in the textbook do not match their own data (e.g. NP 16.1, 16.7, 17.3). The worked solutions here show the correct calculation and mention the printed value.
