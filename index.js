const STORAGE_KEY = "placement_daywise_v4";
const state = loadState();

const weekTabs = document.getElementById("weekTabs");
const weekSections = document.getElementById("weekSections");
const statDone = document.getElementById("statDone");
const statTotal = document.getElementById("statTotal");
const statPct = document.getElementById("statPct");
const overallBar = document.getElementById("overallBar");
const overallPct = document.getElementById("overallPct");

let DAYS = [];
let PRACTICE = {}; // keyed by day number
let SHEETS_DATA = null;
let DBMS_DATA = null;

// ─── PREREQUISITES DATA ──────────────────────────────────────────────────────

const PREREQ_GROUPS = [
  {
    id: "lang", icon: "🔤", title: "Language Basics", tag: "prereq-lang",
    items: [
      { key: "datatypes",  label: "Variables & Data Types",    desc: "int, float, str, bool, char, None/null — size, default value, mutability" },
      { key: "typeconv",   label: "Type Conversion / Casting", desc: "int(), str(), float(), bool(); implicit vs explicit; type() to inspect" },
      { key: "operators",  label: "Operators",                 desc: "Arithmetic (+−×//%**), comparison (==!=<>), logical (and/or/not), bitwise (&|^~<<>>)" },
      { key: "io",         label: "Input / Output",            desc: "Reading input, printing formatted output (f-strings / format()); print vs return" },
    ]
  },
  {
    id: "control", icon: "🔁", title: "Control Flow", tag: "prereq-ctrl",
    items: [
      { key: "ifelse",   label: "if / elif / else",        desc: "Conditional branching; nested ifs; ternary expression (a if cond else b)" },
      { key: "forloop",  label: "for Loops",               desc: "range(n), range(a,b,step), enumerate(), zip(); iterate over list/string/dict" },
      { key: "whileloop",label: "while Loops",             desc: "Condition-based loop; avoiding infinite loops; do-while simulation" },
      { key: "breakcon", label: "break / continue / pass", desc: "Early exit vs skip iteration vs placeholder; loop-else clause" },
    ]
  },
  {
    id: "func", icon: "🧩", title: "Functions", tag: "prereq-func",
    items: [
      { key: "define",    label: "Defining & Calling Functions", desc: "def/function keyword; naming conventions; calling with arguments" },
      { key: "params",    label: "Parameters & Return Values",   desc: "Positional, keyword, default args; returning single vs multiple values" },
      { key: "scope",     label: "Scope & Closures",             desc: "Local vs global scope; why variables inside functions don't leak out" },
      { key: "recursion", label: "Recursion Basics",             desc: "Base case + recursive case; call stack mental model; factorial/fibonacci as examples" },
    ]
  },
  {
    id: "arrays", icon: "📋", title: "Arrays / Lists", tag: "prereq-arr",
    items: [
      { key: "index",   label: "Indexing & Slicing",         desc: "arr[0], arr[-1], arr[1:3], arr[::2], arr[::-1] (reverse); zero-indexed" },
      { key: "builtins",label: "Core Built-in Methods",      desc: "append(), pop(), insert(), remove(), index(), count(), extend(), copy()" },
      { key: "funcs",   label: "Built-in Functions on Lists",desc: "len(), sorted(), sort(), reversed(), min(), max(), sum(), list()" },
      { key: "comp",    label: "List Comprehensions",        desc: "[x*2 for x in arr], [x for x in arr if x>0]; nested comprehensions for matrix" },
      { key: "2d",      label: "2D Arrays / Matrix",         desc: "List of lists; grid[row][col]; traversal with nested loops; creating with [[0]*n for _ in range(m)]" },
    ]
  },
  {
    id: "strings", icon: "📝", title: "Strings", tag: "prereq-str",
    items: [
      { key: "immut",  label: "Immutability",               desc: "Strings can't be modified in place — must rebuild; use list then ''.join()" },
      { key: "methods",label: "Core String Methods",        desc: "upper(), lower(), strip(), split(), join(), replace(), find(), count(), startswith(), endswith()" },
      { key: "slice",  label: "Slicing & Traversal",        desc: "s[i:j], s[::-1] to reverse; iterating char by char; string in string with 'in'" },
      { key: "ordchr", label: "ord() / chr() — ASCII",      desc: "ord('a')=97, ord('A')=65; chr(97)='a'; used heavily in encoding problems" },
    ]
  },
  {
    id: "hashmap", icon: "🗺️", title: "HashMap / Dictionary", tag: "prereq-map",
    items: [
      { key: "create",  label: "Creation & Access",         desc: "{}, dict(), d[key], d.get(key, default); KeyError vs get() with fallback" },
      { key: "methods", label: "Dictionary Methods",        desc: "keys(), values(), items(), pop(), update(), setdefault(); iteration patterns" },
      { key: "exist",   label: "Key Existence Check",       desc: "'key in dict' is O(1) average; never iterate to check — use 'in'" },
      { key: "freq",    label: "Frequency Counter Pattern", desc: "freq[x] = freq.get(x,0)+1; defaultdict(int); Counter from collections — used in 30%+ of DSA problems" },
    ]
  },
  {
    id: "sets", icon: "🔢", title: "Sets", tag: "prereq-set",
    items: [
      { key: "basics",  label: "Set Basics",                desc: "Unique elements, unordered, no indexing; set(), {1,2,3}; 'x in set' is O(1)" },
      { key: "ops",     label: "Set Methods",               desc: "add(), remove(), discard(), clear(), pop(); len()" },
      { key: "setops",  label: "Set Operations",            desc: "Union (|), Intersection (&), Difference (-), Symmetric Diff (^); frozenset" },
      { key: "usage",   label: "Common Use Cases",          desc: "Remove duplicates: list(set(arr)); seen-set for O(1) visited check; finding unique elements" },
    ]
  },
  {
    id: "complexity", icon: "⏱️", title: "Time & Space Complexity", tag: "prereq-big",
    items: [
      { key: "bigo",    label: "Big O Notation",            desc: "Measure of growth rate as input grows; drop constants; worst-case default" },
      { key: "common",  label: "Common Complexities",       desc: "O(1) constant · O(log N) binary search · O(N) linear · O(N log N) merge sort · O(N²) nested loops" },
      { key: "analyze", label: "Analyzing Code",            desc: "Single loop=O(N); nested loops=O(N²); halving each step=O(log N); N calls each log N=O(N log N)" },
      { key: "space",   label: "Space Complexity",          desc: "Extra memory used (not input); in-place=O(1); recursion depth=O(N) stack; output array=O(N)" },
    ]
  },
  {
    id: "ds", icon: "📦", title: "Basic Data Structures Preview", tag: "prereq-ds",
    items: [
      { key: "stack",  label: "Stack — LIFO",               desc: "Last In First Out; use list: push=append(), pop=pop(); use cases: undo, brackets, backtracking" },
      { key: "queue",  label: "Queue — FIFO",               desc: "First In First Out; use collections.deque: enqueue=append(), dequeue=popleft(); use case: BFS" },
      { key: "ll",     label: "Linked List Node Concept",   desc: "Node has data + next pointer; no random access; O(N) traversal; basis for Week 2 content" },
      { key: "choice", label: "When to Use Which?",         desc: "Array=random access; HashMap=fast lookup; Set=uniqueness; Stack=LIFO order; Queue=level-by-level" },
    ]
  },
];

// ─── PREREQ PRACTICE QUESTIONS (Easy — from NeetCode / Striver's / Blind75) ─
// Sourced from: NeetCode 150, Striver's A2Z, Love Babbar 450, Blind 75

const PREREQ_QUESTIONS = {
  lang: [
    { id: 2235, title: "Add Two Integers",              url: "https://leetcode.com/problems/add-two-integers/",              note: "Basic arithmetic — simplest LC problem" },
    { id: 412,  title: "Fizz Buzz",                     url: "https://leetcode.com/problems/fizz-buzz/",                     note: "if/else + modulo operator; classic beginner problem" },
    { id: 2469, title: "Convert the Temperature",       url: "https://leetcode.com/problems/convert-the-temperature/",       note: "Float arithmetic + type conversion in action" },
    { id: 1281, title: "Subtract the Product and Sum",  url: "https://leetcode.com/problems/subtract-the-product-and-sum-of-digits-of-an-integer/", note: "Digit extraction with % and // operators" },
  ],
  control: [
    { id: 2011, title: "Final Value of Variable After Performing Operations", url: "https://leetcode.com/problems/final-value-of-variable-after-performing-operations/", note: "String loop + if/else conditionals" },
    { id: 1221, title: "Split a String in Balanced Strings",                  url: "https://leetcode.com/problems/split-a-string-in-balanced-strings/",             note: "Loop + counter logic — classic greedy warmup" },
    { id: 771,  title: "Jewels and Stones",                                    url: "https://leetcode.com/problems/jewels-and-stones/",                              note: "For loop + character membership check" },
    { id: 1299, title: "Replace Elements with Greatest Element on Right",      url: "https://leetcode.com/problems/replace-elements-with-greatest-element-on-right-side/", note: "Reverse loop iteration practice" },
  ],
  func: [
    { id: 509,  title: "Fibonacci Number",              url: "https://leetcode.com/problems/fibonacci-number/",              note: "Recursion starter — base case + recursive step" },
    { id: 344,  title: "Reverse String",                url: "https://leetcode.com/problems/reverse-string/",                note: "Function with in-place two-pointer swap" },
    { id: 326,  title: "Power of Three",                url: "https://leetcode.com/problems/power-of-three/",                note: "Recursion: divide by 3 until 1 or not divisible" },
    { id: 1137, title: "N-th Tribonacci Number",        url: "https://leetcode.com/problems/n-th-tribonacci-number/",        note: "Recursion with memoization — extends Fibonacci" },
  ],
  arrays: [
    { id: 283,  title: "Move Zeroes",                   url: "https://leetcode.com/problems/move-zeroes/",                   note: "Write-pointer pattern — fundamental array technique" },
    { id: 485,  title: "Max Consecutive Ones",          url: "https://leetcode.com/problems/max-consecutive-ones/",          note: "Single-pass count + reset — array traversal" },
    { id: 268,  title: "Missing Number",                url: "https://leetcode.com/problems/missing-number/",                note: "Sum formula n*(n+1)/2 or XOR trick" },
    { id: 169,  title: "Majority Element",              url: "https://leetcode.com/problems/majority-element/",              note: "Boyer-Moore voting algorithm — O(1) space" },
    { id: 1,    title: "Two Sum",                       url: "https://leetcode.com/problems/two-sum/",                       note: "Array + HashMap — most-asked LC problem" },
  ],
  strings: [
    { id: 125,  title: "Valid Palindrome",              url: "https://leetcode.com/problems/valid-palindrome/",              note: "isalnum() filter + two-pointer compare" },
    { id: 242,  title: "Valid Anagram",                 url: "https://leetcode.com/problems/valid-anagram/",                 note: "Char frequency array of size 26" },
    { id: 14,   title: "Longest Common Prefix",         url: "https://leetcode.com/problems/longest-common-prefix/",         note: "Vertical scan — compare char by char across words" },
    { id: 58,   title: "Length of Last Word",           url: "https://leetcode.com/problems/length-of-last-word/",           note: "strip() + split() — string method practice" },
    { id: 344,  title: "Reverse String",                url: "https://leetcode.com/problems/reverse-string/",                note: "In-place reversal using two-pointer swap" },
  ],
  hashmap: [
    { id: 1,    title: "Two Sum",                       url: "https://leetcode.com/problems/two-sum/",                       note: "HashMap value→index; check complement before insert" },
    { id: 383,  title: "Ransom Note",                   url: "https://leetcode.com/problems/ransom-note/",                   note: "Frequency counter of magazine chars" },
    { id: 387,  title: "First Unique Character in a String", url: "https://leetcode.com/problems/first-unique-character-in-a-string/", note: "Two-pass: count frequencies, then find first with 1" },
    { id: 1,    title: "Two Sum (HashMap approach)",    url: "https://leetcode.com/problems/two-sum/",                       note: "Also: explain why HashMap beats the brute-force O(N²)" },
  ],
  sets: [
    { id: 217,  title: "Contains Duplicate",           url: "https://leetcode.com/problems/contains-duplicate/",           note: "HashSet add — if already in set, return true" },
    { id: 349,  title: "Intersection of Two Arrays",   url: "https://leetcode.com/problems/intersection-of-two-arrays/",   note: "set(a) & set(b) — direct set intersection" },
    { id: 771,  title: "Jewels and Stones",             url: "https://leetcode.com/problems/jewels-and-stones/",             note: "Convert jewels to set, count stones in set — O(1) lookup" },
    { id: 705,  title: "Design HashSet",                url: "https://leetcode.com/problems/design-hashset/",                note: "Build a HashSet from scratch — understand internals" },
  ],
  complexity: [
    { id: 1,    title: "Two Sum — Analyze Both Approaches",    url: "https://leetcode.com/problems/two-sum/",             note: "Write brute O(N²) first, then optimize to O(N) HashMap" },
    { id: 704,  title: "Binary Search",                        url: "https://leetcode.com/problems/binary-search/",        note: "O(log N) — halves search space each step; draw the recursion tree" },
    { id: 217,  title: "Contains Duplicate — Compare Solutions", url: "https://leetcode.com/problems/contains-duplicate/", note: "Brute O(N²) → Sort O(N logN) → HashSet O(N); compare space too" },
    { id: 75,   title: "Sort Colors (Dutch Flag)",             url: "https://leetcode.com/problems/sort-colors/",          note: "O(N) time O(1) space — identify why this beats sort O(N logN)" },
  ],
  ds: [
    { id: 20,   title: "Valid Parentheses",             url: "https://leetcode.com/problems/valid-parentheses/",             note: "Stack LIFO — push open bracket, pop on close" },
    { id: 232,  title: "Implement Queue using Stacks",  url: "https://leetcode.com/problems/implement-queue-using-stacks/",  note: "FIFO from two LIFO stacks — amortized O(1) per op" },
    { id: 225,  title: "Implement Stack using Queues",  url: "https://leetcode.com/problems/implement-stack-using-queues/",  note: "LIFO from FIFO — rotate all elements to get last-in" },
    { id: 155,  title: "Min Stack",                     url: "https://leetcode.com/problems/min-stack/",                     note: "Auxiliary stack tracking min so far — O(1) getMin" },
  ],
};

// ─── PARSING ─────────────────────────────────────────────────────────────────

function parseDays(markdown) {
  const md = markdown.replace(/\r\n/g, "\n");
  const dayRegex = /^### DAY (\d+)\s*$/gm;
  const matches = [...md.matchAll(dayRegex)];
  return matches.map((match, idx) => {
    const dayNumber = parseInt(match[1], 10);
    const start = match.index + match[0].length;
    const end = idx + 1 < matches.length ? matches[idx + 1].index : md.length;
    const block = md.slice(start, end);
    return { day: dayNumber, week: Math.floor((dayNumber - 1) / 7) + 1, sections: parseSections(block) };
  });
}

function parseSections(block) {
  const lines = block.split("\n");
  const sections = [];
  let currentTitle = null, currentLines = [];
  const flush = () => {
    if (currentTitle !== null) {
      sections.push({ title: currentTitle, key: sectionKey(currentTitle, sections.length), content: currentLines.join("\n").trim() });
      currentLines = [];
    }
  };
  for (const line of lines) {
    if (/^#### /.test(line)) { flush(); currentTitle = line.replace(/^#### /, "").trim(); }
    else if (currentTitle !== null) currentLines.push(line);
  }
  flush();
  return sections;
}

function sectionKey(title, index) {
  const lower = title.toLowerCase();
  if (lower.includes("coding") || lower.includes("dsa")) return "cod";
  if (lower.includes("core subject") || lower.includes("core")) return "core";
  if (lower.includes("aptitude")) return "apt";
  return `sec${index}`;
}

// ─── INLINE FORMATTING ───────────────────────────────────────────────────────

function escapeHtml(text) {
  return text.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");
}

function formatInline(text) {
  return escapeHtml(text).replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>").replace(/`([^`]+)`/g,"<code>$1</code>");
}

function renderSectionBody(content) {
  const parts = [];
  let listOpen = false, calloutOpen = false, calloutListOpen = false;
  const closeList = () => { if (listOpen) { parts.push("</ul>"); listOpen = false; } };
  const closeCallout = () => { if (calloutListOpen) { parts.push("</ul>"); calloutListOpen = false; } if (calloutOpen) { parts.push("</div>"); calloutOpen = false; } };
  for (const line of content.split("\n")) {
    const t = line.trim();
    if (!t || t === "---") { closeList(); closeCallout(); continue; }
    if (t.startsWith("👉")) {
      closeList(); closeCallout();
      parts.push(`<div class="section-callout"><div class="callout-title">${formatInline(t.replace(/^👉\s*/,""))}</div>`);
      calloutOpen = true; continue;
    }
    if (t.startsWith("- ")) {
      const li = `<li>${formatInline(t.slice(2))}</li>`;
      if (calloutOpen) { if (!calloutListOpen) { parts.push("<ul>"); calloutListOpen = true; } parts.push(li); }
      else { if (!listOpen) { parts.push("<ul>"); listOpen = true; } parts.push(li); }
      continue;
    }
    closeList(); closeCallout();
    parts.push(`<p>${formatInline(t)}</p>`);
  }
  closeList(); closeCallout();
  return parts.join("");
}

// ─── STATE ───────────────────────────────────────────────────────────────────

function loadState() {
  try { const raw = localStorage.getItem(STORAGE_KEY); return raw ? JSON.parse(raw) : {}; }
  catch (e) { return {}; }
}
function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
}
function stateKey(day, secKey) { return `d${day}_${secKey}`; }
function prereqStateKey(groupId, itemKey) { return `prereq_${groupId}_${itemKey}`; }

// ─── RENDER ──────────────────────────────────────────────────────────────────

function buildUI() {
  weekTabs.innerHTML = "";
  weekSections.innerHTML = "";

  // ── Prerequisites tab (index 0, active by default) ──
  const prereqTab = document.createElement("button");
  prereqTab.className = "week-tab prereq-tab active";
  prereqTab.innerHTML = "📋 Prerequisites";
  prereqTab.setAttribute("role", "tab");
  prereqTab.addEventListener("click", () => showTab(0));
  weekTabs.appendChild(prereqTab);

  const prereqSection = document.createElement("div");
  prereqSection.className = "week active";
  prereqSection.innerHTML = renderPrereqContent();
  weekSections.appendChild(prereqSection);

  // ── Sheets tab (index 1) ──
  const sheetsTab = document.createElement("button");
  sheetsTab.className = "week-tab";
  sheetsTab.innerHTML = "📝 Sheets";
  sheetsTab.setAttribute("role", "tab");
  sheetsTab.addEventListener("click", () => showTab(1));
  weekTabs.appendChild(sheetsTab);

  const sheetsSection = document.createElement("div");
  sheetsSection.className = "week";
  sheetsSection.innerHTML = renderSheetsContent();
  weekSections.appendChild(sheetsSection);

  // ── DBMS tab (index 2) ──
  const dbmsTab = document.createElement("button");
  dbmsTab.className = "week-tab";
  dbmsTab.innerHTML = "🗄️ DBMS";
  dbmsTab.setAttribute("role", "tab");
  dbmsTab.addEventListener("click", () => showTab(2));
  weekTabs.appendChild(dbmsTab);

  const dbmsSection = document.createElement("div");
  dbmsSection.className = "week";
  dbmsSection.innerHTML = renderDbmsContent();
  weekSections.appendChild(dbmsSection);

  // ── Week tabs (index 3..N+2) ──
  const weekCount = Math.ceil(DAYS.length / 7);
  for (let w = 0; w < weekCount; w++) {
    const startDay = w * 7 + 1;
    const endDay = Math.min((w + 1) * 7, DAYS.length);
    const tabIndex = w + 3;
    const tab = document.createElement("button");
    tab.className = "week-tab";
    tab.textContent = `Week ${w + 1}`;
    tab.setAttribute("role", "tab");
    tab.addEventListener("click", () => showTab(tabIndex));
    weekTabs.appendChild(tab);

    const section = document.createElement("div");
    section.className = "week";
    const daysInWeek = DAYS.filter((d) => d.day >= startDay && d.day <= endDay);
    section.innerHTML = `
      <div class="week__sub">Days ${startDay}–${endDay}</div>
      <div class="day-grid">${daysInWeek.map(renderDay).join("")}</div>
    `;
    weekSections.appendChild(section);
  }

  attachHandlers();
  restoreChecks();
  updatePrereqProgress();
  updateStats();
}

// ── Prerequisite section renderer ────────────────────────────────────────────

function renderPrereqContent() {
  const totalItems = PREREQ_GROUPS.reduce((s, g) => s + g.items.length, 0);
  return `
    <div class="prereq-hero">
      <div class="prereq-hero__text">
        <div class="prereq-badge">Start Here</div>
        <h2 class="prereq-title">Prerequisites Checklist</h2>
        <p class="prereq-sub">You know a programming language — now lock in these fundamentals before Day 1 of the 45-day roadmap. Check each topic once you're comfortable with it.</p>
      </div>
      <div class="prereq-progress-wrap">
        <div class="prereq-progress-label">
          <span id="prereqDone">0</span> / <span id="prereqTotal">${totalItems}</span> topics done
        </div>
        <div class="bar"><div class="bar__fill" id="prereqBar" style="width:0%"></div></div>
        <div class="prereq-pct" id="prereqPct">0%</div>
      </div>
    </div>
    <div class="prereq-grid">
      ${PREREQ_GROUPS.map(renderPrereqGroup).join("")}
    </div>
  `;
}

function renderPrereqGroup(group) {
  const items = group.items.map((item) => {
    const sid = prereqStateKey(group.id, item.key);
    const checked = state[sid] ? "checked" : "";
    return `
      <div class="prereq-item${state[sid] ? " done" : ""}" id="pi_${sid}">
        <label class="prereq-item__label">
          <input type="checkbox" class="prereq-cb" data-stateid="${sid}" data-piid="pi_${sid}" ${checked}>
          <div class="prereq-item__text">
            <span class="prereq-item__name">${escapeHtml(item.label)}</span>
            <span class="prereq-item__desc">${escapeHtml(item.desc)}</span>
          </div>
        </label>
      </div>
    `;
  }).join("");

  const qs = PREREQ_QUESTIONS[group.id] || [];
  const practiceHtml = qs.length > 0 ? renderPrereqPractice(qs) : "";

  return `
    <div class="prereq-group">
      <div class="prereq-group__head">
        <span class="prereq-group__icon">${group.icon}</span>
        <span class="prereq-group__title">${escapeHtml(group.title)}</span>
        <span class="prereq-group__count" id="pgc_${group.id}">0/${group.items.length}</span>
      </div>
      <div class="prereq-group__items">${items}</div>
      ${practiceHtml}
    </div>
  `;
}

function renderPrereqPractice(questions) {
  const rows = questions.map((q) => `
    <a class="pq-row pq-prereq-row" href="${escapeHtml(q.url)}" target="_blank" rel="noopener">
      <span class="pq-icon">🟢</span>
      <span class="pq-info">
        <span class="pq-title">${escapeHtml(q.title)}</span>
        <span class="pq-prereq-note">${escapeHtml(q.note)}</span>
      </span>
      <span class="pq-right"><span class="pq-badge pq-easy">Easy</span></span>
    </a>
  `).join("");

  return `
    <details class="pq-panel pq-prereq-panel">
      <summary>🟢 Practice (${questions.length} easy)</summary>
      <div class="pq-list">${rows}</div>
    </details>
  `;
}

// ── Day/Section renderers ─────────────────────────────────────────────────────

function renderDay(day) {
  const doneCount = day.sections.filter((s) => state[stateKey(day.day, s.key)]).length;
  const totalCount = day.sections.length;
  const practiceHtml = renderPracticePanel(day.day);
  return `
    <div class="day-card" id="day_${day.day}">
      <div class="day-header">
        <div>
          <div class="day-title">Day ${day.day}</div>
          <div class="day-meta">Week ${day.week}</div>
        </div>
        <div class="day-progress" id="dayProg_${day.day}">${doneCount}/${totalCount}</div>
      </div>
      <div class="day-body">
        <details class="day-details">
          <summary>View day details ▾</summary>
          <div class="day-sections">${day.sections.map((s) => renderSection(day.day, s)).join("")}</div>
        </details>
        ${practiceHtml}
      </div>
    </div>
  `;
}

function renderPracticePanel(dayNumber) {
  const data = PRACTICE[dayNumber];
  if (!data || !data.questions || data.questions.length === 0) return "";

  const diffColor = { Easy: "pq-easy", Medium: "pq-med", Hard: "pq-hard" };
  const cfColor = (rating) => {
    const r = parseInt(rating, 10);
    if (isNaN(r)) return "pq-cf";
    if (r < 1200) return "pq-cf pq-cf-easy";
    if (r < 1600) return "pq-cf pq-cf-med";
    if (r < 2000) return "pq-cf pq-cf-hard";
    return "pq-cf pq-cf-expert";
  };

  const rows = data.questions.map((q) => {
    const isLC = q.platform === "LeetCode";
    const badge = isLC
      ? `<span class="pq-badge ${diffColor[q.difficulty] || "pq-med"}">${q.difficulty}</span>`
      : `<span class="pq-badge ${cfColor(q.difficulty)}">CF ${q.difficulty}</span>`;
    const icon = isLC ? "🟡" : "🔵";
    const companies = q.companies
      ? q.companies.slice(0, 3).map((c) => `<span class="pq-company">${escapeHtml(c)}</span>`).join("")
      : "";
    return `
      <a class="pq-row" href="${escapeHtml(q.url)}" target="_blank" rel="noopener">
        <span class="pq-icon">${icon}</span>
        <span class="pq-info">
          <span class="pq-title">${escapeHtml(q.title)}</span>
          <span class="pq-meta">${companies}</span>
        </span>
        <span class="pq-right">${badge}</span>
      </a>
    `;
  }).join("");

  return `
    <details class="pq-panel">
      <summary>🎯 Practice Problems (${data.questions.length})</summary>
      <div class="pq-list">${rows}</div>
    </details>
  `;
}

function renderSection(dayNumber, section) {
  const id = stateKey(dayNumber, section.key);
  const checked = state[id] ? "checked" : "";
  return `
    <div class="section-card" data-section="${section.key}">
      <div class="section-head">
        <div class="section-title">${formatInline(section.title)}</div>
        <label class="section-check">
          <input type="checkbox" id="cb_${id}" data-stateid="${id}" ${checked}>
          Done
        </label>
      </div>
      <div class="section-body">${renderSectionBody(section.content)}</div>
    </div>
  `;
}

// ─── INTERACTION ─────────────────────────────────────────────────────────────

function attachHandlers() {
  // Day section checkboxes
  weekSections.addEventListener("change", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLInputElement) || target.type !== "checkbox") return;
    const id = target.dataset.stateid;
    if (!id) return;
    state[id] = target.checked;
    saveState();
    if (id.startsWith("prereq_")) {
      // Toggle done class on item
      const piEl = document.getElementById(target.dataset.piid);
      if (piEl) piEl.classList.toggle("done", target.checked);
      updatePrereqProgress();
    } else if (target.classList.contains("sheets-cb")) {
      // Toggle done style on the row
      const row = target.closest(".sheets-q-row");
      if (row) {
        row.classList.toggle("sheets-q-done", target.checked);
        const titleEl = row.querySelector(".pq-title");
        if (titleEl) titleEl.classList.toggle("pq-title-done", target.checked);
        const prefix = target.dataset.prefix;
        if (prefix === 'dbms') updateDbmsTracker();
        else updateSheetsTracker();
      }
    } else {
      updateDayProgress(id);
      updateStats();
    }
  });
}

function restoreChecks() {
  document.querySelectorAll("input[type=checkbox][data-stateid]").forEach((cb) => {
    cb.checked = !!state[cb.dataset.stateid];
    // Restore done class on prereq items
    if (cb.dataset.piid) {
      const piEl = document.getElementById(cb.dataset.piid);
      if (piEl) piEl.classList.toggle("done", cb.checked);
    }
  });
}

function showTab(index) {
  document.querySelectorAll(".week-tab").forEach((t, i) => t.classList.toggle("active", i === index));
  document.querySelectorAll(".week").forEach((w, i) => w.classList.toggle("active", i === index));
}

// ─── PROGRESS UPDATES ────────────────────────────────────────────────────────

function updatePrereqProgress() {
  let total = 0, done = 0;
  PREREQ_GROUPS.forEach((group) => {
    const groupDone = group.items.filter((item) => !!state[prereqStateKey(group.id, item.key)]).length;
    const el = document.getElementById(`pgc_${group.id}`);
    if (el) el.textContent = `${groupDone}/${group.items.length}`;
    done += groupDone;
    total += group.items.length;
  });
  const pct = total === 0 ? 0 : Math.round((done / total) * 100);
  const doneEl = document.getElementById("prereqDone");
  const barEl = document.getElementById("prereqBar");
  const pctEl = document.getElementById("prereqPct");
  if (doneEl) doneEl.textContent = done;
  if (barEl) barEl.style.width = `${pct}%`;
  if (pctEl) pctEl.textContent = `${pct}%`;
}

function updateDayProgress(stateId) {
  const dayMatch = stateId.match(/^d(\d+)_/);
  if (!dayMatch) return;
  const dayNumber = parseInt(dayMatch[1], 10);
  const day = DAYS.find((d) => d.day === dayNumber);
  if (!day) return;
  const doneCount = day.sections.filter((s) => state[stateKey(day.day, s.key)]).length;
  const el = document.getElementById(`dayProg_${dayNumber}`);
  if (el) el.textContent = `${doneCount}/${day.sections.length}`;
}

function updateStats() {
  let total = 0, done = 0;
  DAYS.forEach((day) => {
    const dayDone = day.sections.filter((s) => !!state[stateKey(day.day, s.key)]).length;
    total += day.sections.length;
    done += dayDone;
    const el = document.getElementById(`dayProg_${day.day}`);
    if (el) el.textContent = `${dayDone}/${day.sections.length}`;
  });
  const pct = total === 0 ? 0 : Math.round((done / total) * 100);
  if (statDone) statDone.textContent = done;
  if (statTotal) statTotal.textContent = total;
  if (statPct) statPct.textContent = `${pct}%`;
  if (overallBar) overallBar.style.width = `${pct}%`;
  if (overallPct) overallPct.textContent = `${pct}%`;
}

// ─── INIT ─────────────────────────────────────────────────────────────────────

async function init() {
  try {
    const [mdResponse, pqResponse, sheetsResponse, dbmsResponse] = await Promise.all([
      fetch("roadmap.md"),
      fetch("practice_questions.json").catch(() => null),
      fetch("sheets_questions.json").catch(() => null),
      fetch("dbms_questions.json").catch(() => null)
    ]);
    if (!mdResponse.ok) throw new Error("Failed to load roadmap markdown.");
    const markdown = await mdResponse.text();
    DAYS = parseDays(markdown);
    if (DAYS.length === 0) throw new Error("No days found in markdown.");

    // Load practice questions (non-fatal if missing)
    if (pqResponse && pqResponse.ok) {
      const pqData = await pqResponse.json();
      if (pqData && Array.isArray(pqData.days)) {
        pqData.days.forEach((d) => { PRACTICE[d.day] = d; });
      }
    }

    if (sheetsResponse && sheetsResponse.ok) {
      SHEETS_DATA = await sheetsResponse.json();
    }
    
    if (dbmsResponse && dbmsResponse.ok) {
      DBMS_DATA = await dbmsResponse.json();
    }

    buildUI();
  } catch (error) {
    console.error("Roadmap init error:", error);
    weekSections.innerHTML = `
      <div class="week active">
        <div class="week__sub">Could not load the roadmap file.</div>
        <div class="day-card"><div class="day-body">
          <div class="day-md">Open with a local server so the markdown can load.<br><small>${error.message}</small></div>
        </div></div>
      </div>
    `;
  }
}

// ── New Render Functions ──

function renderSheetsContent() {
  if (!SHEETS_DATA || !SHEETS_DATA.categories) return `<div class="prereq-hero"><div class="prereq-hero__text"><h2>Sheets Practice</h2><p>Data not available.</p></div></div>`;

  const totalQuestions = SHEETS_DATA.categories.reduce((acc, cat) => acc + cat.questions.length, 0);
  const doneQuestions = SHEETS_DATA.categories.reduce((acc, cat) => {
    return acc + cat.questions.filter((_, idx) => !!state[`sheet_${cat.id}_${idx}`]).length;
  }, 0);
  const overallPct = totalQuestions === 0 ? 0 : Math.round((doneQuestions / totalQuestions) * 100);

  return `
    <div class="prereq-hero">
      <div class="prereq-hero__text">
        <div class="prereq-badge">SDE Sheets</div>
        <h2 class="prereq-title">Popular Practice Sheets</h2>
        <p class="prereq-sub">Curated ${totalQuestions} questions from Top Sheets (CF Ladder, Striver's, NeetCode, Blind 75, Love Babbar).</p>
      </div>
      <div class="prereq-progress-wrap">
        <div class="prereq-progress-label">
          <span id="sheetsDone">${doneQuestions}</span> / <span id="sheetsTotal">${totalQuestions}</span> solved
        </div>
        <div class="bar"><div class="bar__fill" id="sheetsBar" style="width:${overallPct}%"></div></div>
        <div class="prereq-pct" id="sheetsPct">${overallPct}%</div>
      </div>
    </div>
    <div class="sheets-filter-bar" id="sheetsFilterBar">
      <button class="sheets-filter active" data-filter="all" onclick="filterSheets(this,'all')">All</button>
      <button class="sheets-filter" data-filter="Easy" onclick="filterSheets(this,'Easy')">🟢 Easy</button>
      <button class="sheets-filter" data-filter="Medium" onclick="filterSheets(this,'Medium')">🟡 Medium</button>
      <button class="sheets-filter" data-filter="Hard" onclick="filterSheets(this,'Hard')">🔴 Hard</button>
      <button class="sheets-filter" data-filter="LC" onclick="filterSheets(this,'LC')">LC Only</button>
      <button class="sheets-filter" data-filter="CF" onclick="filterSheets(this,'CF')">CF Only</button>
    </div>
    <div class="prereq-grid" style="grid-template-columns: 1fr;" id="sheetsCategoryGrid">
      ${SHEETS_DATA.categories.map(cat => renderCategoryList(cat, 'sheet')).join("")}
    </div>
  `;
}

function filterSheets(btn, filter) {
  document.querySelectorAll('.sheets-filter').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.sheets-q-row').forEach(row => {
    if (filter === 'all') { row.style.display = ''; return; }
    if (filter === 'LC') { row.style.display = row.dataset.platform === 'LC' ? '' : 'none'; return; }
    if (filter === 'CF') { row.style.display = row.dataset.platform === 'CF' ? '' : 'none'; return; }
    // Easy / Medium / Hard
    const lcRating = row.dataset.lcrating;
    const cfTag = row.dataset.cftag;
    const platform = row.dataset.platform;
    let match = false;
    if (platform === 'LC') match = lcRating === filter;
    else if (platform === 'CF') match = cfTag === filter;
    row.style.display = match ? '' : 'none';
  });
}

function renderDbmsContent() {
  if (!DBMS_DATA || !DBMS_DATA.categories) return `<div class="prereq-hero"><div class="prereq-hero__text"><h2>DBMS Practice</h2><p>Data not available.</p></div></div>`;

  const totalQuestions = DBMS_DATA.categories.reduce((acc, cat) => acc + cat.questions.length, 0);
  const doneQuestions = DBMS_DATA.categories.reduce((acc, cat) => {
    return acc + cat.questions.filter((_, idx) => !!state[`dbms_${cat.id}_${idx}`]).length;
  }, 0);
  const overallPct = totalQuestions === 0 ? 0 : Math.round((doneQuestions / totalQuestions) * 100);

  return `
    <div class="prereq-hero">
      <div class="prereq-hero__text">
        <div class="prereq-badge">DBMS &amp; SQL</div>
        <h2 class="prereq-title">DBMS Interview Prep</h2>
        <p class="prereq-sub">Curated ${totalQuestions} LeetCode SQL problems &amp; Core DBMS concepts — from SQL 50, Top Interview 150.</p>
      </div>
      <div class="prereq-progress-wrap">
        <div class="prereq-progress-label">
          <span id="dbmsDone">${doneQuestions}</span> / <span id="dbmsTotal">${totalQuestions}</span> solved
        </div>
        <div class="bar"><div class="bar__fill" id="dbmsBar" style="width:${overallPct}%"></div></div>
        <div class="prereq-pct" id="dbmsPct">${overallPct}%</div>
      </div>
    </div>
    <div class="sheets-filter-bar">
      <button class="sheets-filter active" onclick="filterDbms(this,'all')">All</button>
      <button class="sheets-filter" onclick="filterDbms(this,'Easy')">🟢 Easy</button>
      <button class="sheets-filter" onclick="filterDbms(this,'Medium')">🟡 Medium</button>
      <button class="sheets-filter" onclick="filterDbms(this,'Hard')">🔴 Hard</button>
      <button class="sheets-filter" onclick="filterDbms(this,'Theory')">📚 Theory</button>
    </div>
    <div class="prereq-grid" style="grid-template-columns: 1fr;">
      ${DBMS_DATA.categories.map(cat => renderCategoryList(cat, 'dbms')).join("")}
    </div>
  `;
}

function filterDbms(btn, filter) {
  // Only affect buttons within the same filter bar
  btn.closest('.sheets-filter-bar').querySelectorAll('.sheets-filter').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  // Scope to DBMS rows only (data-prefix=dbms)
  document.querySelectorAll('.sheets-q-row[data-prefix="dbms"]').forEach(row => {
    if (filter === 'all') { row.style.display = ''; return; }
    row.style.display = row.dataset.lcrating === filter ? '' : 'none';
  });
}

function updateDbmsTracker() {
  if (!DBMS_DATA || !DBMS_DATA.categories) return;
  let total = 0, done = 0;
  DBMS_DATA.categories.forEach(cat => {
    const catDone = cat.questions.filter((_, idx) => !!state[`dbms_${cat.id}_${idx}`]).length;
    total += cat.questions.length;
    done += catDone;
    const pct = cat.questions.length === 0 ? 0 : Math.round((catDone / cat.questions.length) * 100);
    const doneEl = document.getElementById(`catDone_dbms_${cat.id}`);
    const barEl = document.getElementById(`catBar_dbms_${cat.id}`);
    if (doneEl) doneEl.textContent = `${catDone}/${cat.questions.length}`;
    if (barEl) barEl.style.width = `${pct}%`;
  });
  const overallPct = total === 0 ? 0 : Math.round((done / total) * 100);
  const doneEl = document.getElementById('dbmsDone');
  const totalEl = document.getElementById('dbmsTotal');
  const barEl = document.getElementById('dbmsBar');
  const pctEl = document.getElementById('dbmsPct');
  if (doneEl) doneEl.textContent = done;
  if (totalEl) totalEl.textContent = total;
  if (barEl) barEl.style.width = `${overallPct}%`;
  if (pctEl) pctEl.textContent = `${overallPct}%`;
}

function cfTagLabel(q) {
  // Use explicit cfTag field if present, else derive from rating
  if (q.cfTag) return q.cfTag;
  const r = parseInt(q.rating, 10);
  if (isNaN(r)) return 'Unrated';
  if (r < 1200) return 'Easy';
  if (r < 1600) return 'Medium';
  if (r < 2000) return 'Hard';
  return 'Expert';
}

function renderCategoryList(category, prefix) {
  const diffColor = { Easy: "pq-easy", Medium: "pq-med", Hard: "pq-hard", Theory: "pq-med" };
  const cfTagColor = { Easy: "pq-cf pq-cf-easy", Medium: "pq-cf pq-cf-med", Hard: "pq-cf pq-cf-hard", Expert: "pq-cf pq-cf-expert", Unrated: "pq-cf" };

  const doneCat = category.questions.filter((_, idx) => !!state[`${prefix}_${category.id}_${idx}`]).length;

  const rows = category.questions.map((q, idx) => {
    const isLC = q.platform === "LC";
    const isCF = q.platform === "CF";
    let badge = "";
    if (isLC) {
      badge = `<span class="pq-badge ${diffColor[q.rating] || "pq-med"}">${q.rating}</span>`;
    } else if (isCF) {
      const tag = cfTagLabel(q);
      const tagCls = cfTagColor[tag] || "pq-cf";
      badge = `<span class="pq-badge ${tagCls}" title="CF Rating: ${q.rating}">${tag} <span style="opacity:0.7;font-size:9px">CF ${q.rating}</span></span>`;
    } else {
      badge = `<span class="pq-badge pq-med">${q.rating}</span>`;
    }

    const icon = isLC ? "🟡" : (isCF ? "🔵" : "📗");
    const companies = q.companies && q.companies.length > 0
      ? q.companies.slice(0, 3).map((c) => `<span class="pq-company">${escapeHtml(c)}</span>`).join("")
      : "";

    const sid = `${prefix}_${category.id}_${idx}`;
    const checked = state[sid] ? "checked" : "";
    const isDone = !!state[sid];
    const cfTag = isCF ? cfTagLabel(q) : '';
    // For DBMS theory rows, use rating field as lcrating for filter purposes
    const lcRatingAttr = isLC ? q.rating : (q.platform === 'Theory' ? q.rating : '');

    return `
      <div class="pq-row sheets-q-row${isDone ? ' sheets-q-done' : ''}" style="grid-template-columns: auto 22px 1fr auto;"
           data-platform="${q.platform}" data-lcrating="${lcRatingAttr}" data-cftag="${cfTag}" data-prefix="${prefix}" data-sid="${sid}">
        <input type="checkbox" class="prereq-cb sheets-cb" data-stateid="${sid}" data-catid="${prefix}_${category.id}" data-prefix="${prefix}" ${checked}>
        <span class="pq-icon">${icon}</span>
        <a class="pq-info" href="${escapeHtml(q.url)}" target="_blank" rel="noopener" style="text-decoration:none;">
          <span class="pq-title${isDone ? ' pq-title-done' : ''}">${escapeHtml(q.title)} <span class="pq-topic-tag">[${escapeHtml(q.topic)}]</span></span>
          <span class="pq-meta">${companies} <span class="pq-company" style="border-color:#4c1d95; color:#a78bfa;">${escapeHtml(q.sheet)}</span></span>
        </a>
        <span class="pq-right">${badge}</span>
      </div>
    `;
  }).join("");

  const catDoneId = `catDone_${prefix}_${category.id}`;
  const catBarId = `catBar_${prefix}_${category.id}`;
  const catPct = category.questions.length === 0 ? 0 : Math.round((doneCat / category.questions.length) * 100);

  return `
    <div class="prereq-group" style="padding-bottom:12px;" id="catGroup_${prefix}_${category.id}">
      <div class="prereq-group__head">
        <span class="prereq-group__icon">${category.icon}</span>
        <span class="prereq-group__title">${escapeHtml(category.title)}</span>
        <div style="display:flex;align-items:center;gap:10px;margin-left:auto;">
          <div style="width:80px;">
            <div class="bar" style="height:5px;"><div class="bar__fill" id="${catBarId}" style="width:${catPct}%"></div></div>
          </div>
          <span class="prereq-group__count" id="${catDoneId}">${doneCat}/${category.questions.length}</span>
        </div>
      </div>
      <div class="pq-list" style="padding:0 12px;">${rows}</div>
    </div>
  `;
}

function updateSheetsTracker() {
  if (!SHEETS_DATA || !SHEETS_DATA.categories) return;
  let total = 0, done = 0;
  SHEETS_DATA.categories.forEach(cat => {
    const catDone = cat.questions.filter((_, idx) => !!state[`sheet_${cat.id}_${idx}`]).length;
    total += cat.questions.length;
    done += catDone;
    const pct = cat.questions.length === 0 ? 0 : Math.round((catDone / cat.questions.length) * 100);
    const doneEl = document.getElementById(`catDone_sheet_${cat.id}`);
    const barEl = document.getElementById(`catBar_sheet_${cat.id}`);
    if (doneEl) doneEl.textContent = `${catDone}/${cat.questions.length}`;
    if (barEl) barEl.style.width = `${pct}%`;
  });
  const overallPct = total === 0 ? 0 : Math.round((done / total) * 100);
  const doneEl = document.getElementById('sheetsDone');
  const totalEl = document.getElementById('sheetsTotal');
  const barEl = document.getElementById('sheetsBar');
  const pctEl = document.getElementById('sheetsPct');
  if (doneEl) doneEl.textContent = done;
  if (totalEl) totalEl.textContent = total;
  if (barEl) barEl.style.width = `${overallPct}%`;
  if (pctEl) pctEl.textContent = `${overallPct}%`;
}

init();
