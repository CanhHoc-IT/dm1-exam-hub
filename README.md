# DM1 Exam Mastery Hub — Discrete Mathematics 1 (Chapters 1–4)

[![Static Site](https://img.shields.io/badge/Stack-HTML%20%7C%20CSS%20%7C%20JS-3730A3)](#project-structure)
[![No Build Step](https://img.shields.io/badge/Build-Zero%20Config-0F766E)](#run-locally)
[![Languages](https://img.shields.io/badge/Mode-EN%20%7C%20EN%2BVI%20%7C%20VI-B45309)](#key-features)

Bilingual **English – Vietnamese** study web app for **Discrete Mathematics 1 (Toán Rời Rạc 1 — PTIT, Chapters 1–4)**, designed for students taking the final exam in English while learning with clear Vietnamese explanations.

> **Live Demo (after enabling GitHub Pages on a Public repo):**  
> `https://canhhoc-it.github.io/dm1-exam-hub/`

---

## Key Features

- **Global Language Switcher (`EN` | `EN+VI` | `VI`)** — Switch between English Exam Mode, Bilingual mode (default), and Vietnamese mode. Preference is persisted in `localStorage`.
- **Teacher's Focus Checklist (`#teacher-scope`)** — Dedicated checklist grounded in the lecturer's review recording (`0:00–5:24`, **auto-transcript**):
  - **Ch. 1:** Truth tables (`Ch.1 Bài 1`, `Bank #1`)
  - **Ch. 2:** Combinations with repetition (`#34–37, #54`) & Recurrence relations (`#38–53`)
  - **Ch. 3:** Big-O complexity + Generation Method Examples 1–3 (`#12, #13, #15, #17, #18`)
  - **Ch. 4:** Method-enforced optimization — **`#64–66` must use 0-1 Knapsack B&B**, **`#67–68` must use TSP Matrix Reduction**
  - **Ch. 5 (Existence / Dirichlet):** Explicitly excluded from the exam.
- **Exhaustive Textbook Theory (PTIT Ch. 1–4)** — Complete definitions, theorems, truth tables, equivalence laws, formal proofs, worked examples, and clearly separated **non-exam Slide Extensions** (Generating Functions, Ms. Nguyen Kieu Linh's slides).
- **Full Step-by-Step Solutions (No Short Answers)**
  - **End-of-chapter exercises:** `Ch.1 #1–5`, `Ch.2 #1–17`, `Ch.3 #1–9`, `Ch.4 #1–4`.
  - **Final Exam Bank `#1–#68`** *(69 entries because `#12` appears twice in the PTIT textbook)*: inline auto-generated truth tables, law-tagged algebraic proofs, prose algorithm traces + collapsible commented C++ reference code, zoomable backtracking SVG trees, Stars & Bars + PIE derivations, 2nd & 3rd-order recurrences, and live Knapsack B&B (`#64–66`, including 10-item `b=62`) & 6×6 TSP Matrix Reduction (`#67–68`).
  - **10 Mock Exam Sets (`SET 01 – SET 10`)** with grading rubrics, 90-minute countdown timer, law-tagged proofs, backtracking SVGs, and interactive B&B/TSP trees.
- **7 Interactive Labs** — Truth Table Evaluator, 2nd/3rd-Order Recurrence Solver, Stars & Bars + PIE Calculator, Big-O Checker, Generation & Backtracking Visualizer, 0-1 Knapsack B&B Tree, and Little's TSP Matrix Reduction Stepper.
- **Study Utilities** — Mastery status tracking (`localStorage`), EN–VI Flashcards, 56-term Glossary & copyable English exam writing templates, `Ctrl+K` global search, Dark Mode, and Print stylesheet.

---

## Verified Errata Caught & Fixed

This hub explicitly flags and corrects typos found across the source PDFs:
- **Mock Exam `SET 03 P4` (TSP):** PDF missed column 4 min `s₄ = 10` (`LB₀ = 104` → true **`LB₀ = 114`**).
- **Mock Exam `SET 06 P2a`:** Distinguishes password with leading `0` allowed (`2520`) vs. 4-digit integer (`2296`).
- **PTIT Textbook & Bank:** Logic/Set table typos (`p.9, p.13, p.16–18`), `D₇ = 1854` (`p.27`), recurrence/complex-root typos (`p.34–38`), Bubble Sort `i=2` count (`p.50`), Knapsack infeasible text `(1,1,0,1)` → `(1,1,0,0), f*=15` (`p.84`), false identity `Bank #12e` (with counterexample), and `Bank #63a` label typo (`p.118`).

---

## Project Structure

```text
dm1-exam-hub/
├── index.html                 # Main app shell (classic <script> tags for file:// compatibility)
├── README.md                  # Project documentation
├── css/
│   └── styles.css             # Design system, bilingual panels, dark mode, zoom-tree & print styles
└── js/
    ├── data-priority.js       # 7 high-yield exam priority topics
    ├── data-theory-full.js    # Exhaustive PTIT Ch.1–4 theory + non-exam slide extensions
    ├── data-chapters.js       # Chapter metadata & all end-of-chapter exercises
    ├── data-ex-bank.js        # PTIT Final Exam Bank #1–#68 full bilingual solutions
    ├── data-teacher-scope.js  # Lecturer-confirmed exam scope checklist (0:00–5:24)
    ├── data-exams.js          # All 10 mock exam sets (SET 01 – SET 10)
    ├── data-glossary.js       # EN–VI glossary, exam writing templates & flashcards
    ├── labs.js                # 7 interactive labs + Knapsack B&B, TSP, Truth Table & SVG solvers
    └── app.js                 # Router, state/localStorage, timer, Ctrl+K search & widget binder
```

---

## Run Locally

No Node.js, npm, or local server required:
1. Clone or download this repository.
2. Double-click **`index.html`** to open it in Chrome, Edge, or Firefox (note: KaTeX & Google Fonts load from CDN when online and degrade gracefully offline).

---

## Deploy with GitHub Pages

1. Go to **Settings → Pages** in this repository.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
4. Wait ~1–2 minutes for the site to go live at `https://<username>.github.io/<repo-name>/`.

---

## Note

Created for personal exam review using PTIT *Toán Rời Rạc 1* textbook structure, course slides, and student practice exam sets. Verify all answers independently against your instructor's latest guidelines.
