# JEE Vault — Complete JEE Main 2027 & Advanced Flashcard Hub

A clean, modular, distraction-free revision website covering all **87 chapters**, **609 verified flashcards** (formulas, NCERT exceptions, named reactions, graphs, lab skills, and NTA traps), and **24 reference books** across Physics, Chemistry, and Mathematics.

## Folder Structure

```text
jee-vault-flashcards/
├── index.html          # Clean UI shell (Tailwind CDN + Chart.js + Lucide)
├── css/
│   └── styles.css      # Editorial theme, 3D flip card & Zen Focus Mode styles
├── data/
│   ├── physics.js      # 30 chapters · 210 flashcards · 8 reference books
│   ├── chemistry.js    # 29 chapters · 203 flashcards · 8 reference books
│   └── maths.js        # 28 chapters · 196 flashcards · 8 reference books
├── js/
│   └── app.js          # App state, sidebar navigator, cram sheet, analytics & backup
└── README.md
```

## How to Edit or Add Flashcards

1. Open `data/physics.js`, `data/chemistry.js`, or `data/maths.js`.
2. Find the chapter object inside `"chapters": [...]`.
3. Add a new object to its `"cards"` array:
   ```js
   {
     "q": "Your question or concept prompt",
     "a": "Complete formula, rule, or mechanism",
     "trap": "Common NTA exam trap or sign mistake"
   }
   ```
4. Save and push to `main` — GitHub Pages updates automatically.

## Keyboard Shortcuts

- `Space` — Flip card
- `←` / `→` — Previous / Next card
- `1` / `2` / `3` — Rate Again / Hard / Mastered
- `B` — Toggle bookmark
- `S` — Shuffle active deck
- `F` — Toggle Zen / Focus Mode
