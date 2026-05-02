# 45-Day Placement Roadmap

An interactive, day-wise placement preparation tracker for campus placements — covering **DSA**, **Core CS subjects**, **Aptitude**, **Mock interviews**, **HR rounds**, and **AI/ML** topics.

## Features

- 📅 **Day-wise breakdown** across 45 days split into weekly phases
- ✅ **Progress tracking** — mark individual tasks and entire days as done
- 💾 **Persistent state** — progress is saved to `localStorage` so it survives page reloads
- 📊 **Overall progress bar** and live stats (done / total / percentage)
- 🔖 **Prerequisites checklist** — Language basics, Control flow, Functions, Arrays, and more
- 📝 **Practice questions** — per-day curated problems loaded from JSON
- 📑 **SDE Sheet** — curated DSA problems with difficulty tags
- 🗄️ **DBMS Questions** — dedicated question bank for database concepts
- 📱 **Responsive design** — works on desktop and mobile

## Project Structure

```
roadmap/
├── index.html              # Main entry point
├── index.css               # Styles
├── index.js                # App logic (rendering, state, interactivity)
├── roadmap.md              # Full 45-day roadmap content (source data)
├── practice_questions.json # Per-day practice problems
├── sheets_questions.json   # SDE sheet DSA problems
└── dbms_questions.json     # DBMS interview questions
```

## Getting Started

No build step is required. This is a plain HTML/CSS/JS app.

1. **Clone the repository**
   ```bash
   git clone https://github.com/dhairyagothi/roadmap.git
   cd roadmap
   ```

2. **Open in a browser**
   ```bash
   # Option 1 – open directly
   open index.html

   # Option 2 – serve locally (avoids fetch restrictions for JSON files)
   npx serve .
   # or
   python3 -m http.server 8080
   ```

3. Visit `http://localhost:8080` (or the port shown) and start tracking your prep!

## How to Use

| Action | How |
|--------|-----|
| Expand a day | Click on the day card to see all tasks |
| Mark a task done | Click the checkbox next to each item |
| Mark a day complete | Use the **Mark Done** button on the day card |
| Switch weeks | Click the week tabs at the top of the roadmap |
| Reset progress | Clear `localStorage` key `placement_daywise_v4` from DevTools |

## Roadmap Phases

| Week | Days | Focus |
|------|------|-------|
| Week 1 | 1 – 7  | Programming fundamentals & Arrays |
| Week 2 | 8 – 14 | Linked Lists, Stacks, Queues, Trees |
| Week 3 | 15 – 21 | Graphs, DP, Greedy, Backtracking |
| Week 4 | 22 – 28 | Core CS: OS, DBMS, CN, System Design |
| Week 5 | 29 – 35 | Aptitude, Verbal, Puzzles, Mock Tests |
| Week 6 | 36 – 45 | Full mocks, HR prep, Company-specific prep |

## Contributing

Pull requests are welcome! To add or update content:

1. Fork the repo and create a feature branch.
2. Edit the relevant `.json` file or `roadmap.md`.
3. Open a pull request with a clear description of your changes.

## License

This project is open source and available under the [MIT License](LICENSE).
