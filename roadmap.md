# 📅 45-Day Placement Preparation Roadmap — Day-Wise
### Tailored for Dhairya Gothi | MNC Fresher Drives | Top + Mid Tier
> **Structure every day:** 🔢 Coding DSA → 📘 Core Subject → 🧮 Aptitude  
> **Rule:** Coding is non-negotiable daily. Theory increases week by week. Mocks & AI/ML in final weeks.

---

## ━━━━━━━━━━━━━━━━━━━━━━━━━━━
## WEEK 1 — Days 1–7
### Theme: Heavy DSA Coding · Light OS Theory · Quant Basics
> This week: 70% coding / 20% theory / 10% aptitude
---

### DAY 1
---

#### 🔢 Coding / DSA — Two Pointers Technique
- Concept of maintaining two index pointers (left/right or slow/fast)
- Two Sum II — sorted array, O(1) space: move left if sum < target, right if sum > target
- Valid Palindrome — ignore non-alphanumeric, compare inward
- Container With Most Water — always move the shorter wall pointer inward (greedy)
- Move Zeros to end — write pointer tracks next non-zero slot
- Remove Duplicates from Sorted Array — write pointer overwrites with next distinct value
- Three Sum — sort array, fix one element, run two pointer on rest; skip duplicates

👉 **Interview Focus**
- Why two pointers work only on sorted arrays (or specific structures)?
- Difference between slow/fast (cycle detection) vs left/right (search/shrink)
- Time complexity always O(N) — explain why

👉 **Practice Problems (LeetCode)**
- Two Sum II (#167), Valid Palindrome (#125), Container With Most Water (#11)
- Move Zeroes (#283), Remove Duplicates (#26), 3Sum (#15)

---

#### 📘 Core Subject: OS — Processes vs Threads
- **Process:** An independent program in execution with its own memory space (code, data, heap, stack)
- **Thread:** A lightweight unit of execution within a process; shares heap and code, has own stack and registers
- Process creation is expensive (fork, exec); thread creation is cheap (shared address space)
- Context switching between processes is heavier than between threads
- Multithreading advantages: responsiveness, resource sharing, economy, scalability
- Issues in multithreading: race condition, deadlock, synchronization overhead

👉 **Interview Focus**
- "Browser tabs are processes, not threads — why?" (isolation, crash safety)
- Why are threads called lightweight processes?
- When to use multithreading vs multiprocessing?
- How is communication done? (IPC for processes, shared memory for threads)

👉 **Test Questions**
- MCQ: Which of the following is NOT shared between threads? (Stack is NOT shared)
- Statement based: Identify correct/incorrect statements about threads
- True/False: Two threads of the same process share the heap segment

---

#### 🧮 Aptitude — Number System Basics
- Divisibility rules: 2 (last digit even), 3 (digit sum divisible by 3), 4 (last 2 digits), 5 (0 or 5), 9 (digit sum), 11 (alternating sum)
- LCM × HCF = Product of two numbers (only for two numbers)
- Unit digit patterns — cyclicity: 2→(2,4,8,6) cycle 4; 3→(3,9,7,1) cycle 4; 7→(7,9,3,1) cycle 4; 9→(9,1) cycle 2
- Factors of N = product of (p+1)(q+1)... where N = a^p × b^q...

👉 **Practice:** Solve 10 number system problems from IndiaBix (Number System section)

---

### DAY 2
---

#### 🔢 Coding / DSA — Sliding Window Technique
- Fixed window: maintain sum/count of last K elements; add right, subtract leftmost each step
- Variable window: expand right, shrink left when condition violated
- Max sum subarray of size K (fixed)
- Longest substring without repeating characters — HashSet + shrink left on duplicate
- Longest substring with at most K distinct characters — HashMap freq + shrink when > K distinct
- Minimum window substring — two pointers + need/have counter (hardest sliding window)
- Max consecutive 1s III (flip at most K zeros) — window of zeros, shrink when count > K

👉 **Interview Focus**
- How does sliding window reduce O(N²) to O(N)?
- Fixed vs variable window — when to use which?
- Can sliding window be used on non-arrays (strings, streams)?

👉 **Practice Problems (LeetCode)**
- Max Average Subarray I (#643), Longest Substring Without Repeating Chars (#3)
- Fruit Into Baskets (#904), Minimum Window Substring (#76)

---

#### 📘 Core Subject: OS — Process States & PCB
- **5 States:** New → Ready → Running → Waiting/Blocked → Terminated
- **Transitions:** Dispatch (Ready→Running), I/O request (Running→Waiting), I/O complete (Waiting→Ready), Preempt (Running→Ready)
- **PCB (Process Control Block):** PID, process state, program counter, CPU registers, memory limits, open file list, accounting info
- Context switch: save current process PCB, load next process PCB — pure overhead (no useful work done)
- Long-term scheduler (job scheduler) vs short-term scheduler (CPU scheduler) vs medium-term (swapper)

👉 **Interview Focus**
- What exactly is saved during a context switch?
- What is the difference between long-term and short-term scheduler?
- What happens when a process moves from Running to Waiting?

👉 **Test Questions**
- Diagram: Draw state transition diagram and label each arrow
- "A process voluntarily gives up CPU" → which transition? (Running → Waiting)
- MCQ: Which scheduler runs most frequently?

---

#### 🧮 Aptitude — LCM, HCF & Divisibility
- Euclidean algorithm for HCF: GCD(a, b) = GCD(b, a%b) until b=0
- LCM using prime factorization: take highest power of each prime
- Application: "When will two events coincide again?" → LCM of their periods
- Divisibility shortcut for 7: double last digit, subtract from rest; repeat

👉 **Practice:** 10 LCM/HCF problems from IndiaBix; focus on word problems not just calculation

---

### DAY 3
---

#### 🔢 Coding / DSA — Prefix Sum & Kadane's Algorithm
- **Prefix Sum array:** prefix[i] = prefix[i-1] + arr[i]; sum of range [l,r] = prefix[r] - prefix[l-1]
- Subarray sum equals K — prefix + HashMap: for each i, check if (prefixSum - K) exists in map; O(N)
- Product of array except self — left prefix product × right suffix product (no division)
- Count subarrays with XOR = K — same prefix trick but with XOR instead of sum
- **Kadane's Algorithm:** dp[i] = max(arr[i], dp[i-1] + arr[i]); track global maximum
- Maximum circular subarray = max(Kadane normal, totalSum - Kadane on negated array)
- Maximum product subarray — track both max and min product at each index (negatives can flip)

👉 **Interview Focus**
- Why do we store prefixSum - K in the map and not K itself?
- Why does Kadane's reset to arr[i] when dp[i-1] is negative?
- How to handle all-negative array in Kadane's?

👉 **Practice Problems (LeetCode)**
- Subarray Sum Equals K (#560), Product of Array Except Self (#238)
- Maximum Subarray (#53), Maximum Product Subarray (#152)

---

#### 📘 Core Subject: OS — CPU Scheduling (FCFS & SJF)
- **FCFS (First Come First Served):** Non-preemptive; processes served in arrival order; simple but Convoy Effect (long process blocks all short ones)
- **SJF (Shortest Job First):** Non-preemptive; picks shortest burst time next; optimal avg waiting time theoretically
- **SRTF (Shortest Remaining Time First):** Preemptive version of SJF; new arrival can preempt running process
- **Metrics:** Turnaround Time = Completion - Arrival; Waiting Time = Turnaround - Burst; Response Time = First CPU - Arrival
- Practice drawing Gantt charts for FCFS and SJF with 4-5 processes

👉 **Interview Focus**
- Why SJF is optimal but impractical? (Can't predict burst time in advance)
- What is the Convoy Effect and how does it hurt performance?
- Difference between preemptive and non-preemptive SJF?

👉 **Test Questions**
- Numerical: Given process table, draw Gantt chart and calculate avg waiting time for FCFS and SJF
- This type of numerical appears in almost every written test — practice 5+ examples

---

#### 🧮 Aptitude — Percentages
- % of a number: X% of Y = (X/100) × Y
- % change: ((New - Old) / Old) × 100
- Successive % change: If two successive changes of a% and b%, net = a + b + ab/100
- Percentage point vs percentage change (conceptual difference)

👉 **Practice:** 15 percentage problems from IndiaBix; time yourself to do each in under 60 seconds

---

### DAY 4
---

#### 🔢 Coding / DSA — Sorting Algorithms
- **Merge Sort:** Divide array in half recursively; merge two sorted halves; O(N logN), stable, O(N) extra space
- **Quick Sort:** Choose pivot (Lomuto: last element; Hoare: two pointers); partition around pivot; avg O(N logN), worst O(N²)
- **Dutch National Flag (Sort Colors):** Three pointers — low, mid, high; elements: 0s left of low, 1s between low-high, 2s right of high
- **Merge Intervals:** Sort by start time; if current.start ≤ last.end → merge (update end); else add to result
- **Kth Largest Element:** Min-heap of size K (root = Kth largest); or QuickSelect average O(N)
- Writing Merge Sort from scratch is a very common interview requirement — memorize the template

👉 **Interview Focus**
- Why is Quick Sort preferred over Merge Sort in practice despite same O(N logN)?
- When would you choose Merge Sort? (linked lists, stable sort requirement, external sort)
- What is the worst case of Quick Sort and how to avoid it? (Random pivot, median-of-three)

👉 **Practice Problems (LeetCode)**
- Sort Colors (#75), Merge Intervals (#56), Kth Largest Element (#215)
- Write Merge Sort completely on paper/IDE without reference

---

#### 📘 Core Subject: OS — CPU Scheduling (Round Robin & Priority)
- **Round Robin:** Each process gets a fixed time quantum; preemptive; good for time-sharing systems
- Effect of time quantum: large quantum → degenerates to FCFS; small quantum → too many context switches
- **Priority Scheduling:** Preemptive and non-preemptive versions; lower number = higher priority (convention varies)
- **Starvation:** Low priority processes may never execute in priority scheduling
- **Aging:** Gradually increase priority of waiting processes to solve starvation
- Multi-level Queue Scheduling: different queues for different process types (system, interactive, batch)

👉 **Interview Focus**
- What is the ideal time quantum for Round Robin? (Slightly larger than typical CPU burst)
- How does aging solve starvation?
- Compare all four schedulers: which minimizes waiting time, which is fairest?

👉 **Test Questions**
- Numerical: Draw Gantt chart for RR with quantum=2 given 4 processes
- MCQ: Which scheduling algorithm can lead to starvation? (Priority and SJF)

---

#### 🧮 Aptitude — Profit & Loss
- Profit = SP - CP; Loss = CP - SP
- Profit% = (Profit/CP) × 100; Loss% = (Loss/CP) × 100
- Discount is always on Marked Price (MP), not CP; SP = MP × (1 - Discount%/100)
- Dishonest shopkeeper formula: Profit% = [Error / (True measure - Error)] × 100
- Successive discounts d1%, d2%: equivalent single discount = d1 + d2 - (d1×d2)/100

👉 **Practice:** 15 profit & loss problems; focus on tricky ones involving discount + profit combination

---

### DAY 5
---

#### 🔢 Coding / DSA — Binary Search (Classic)
- Template: lo=0, hi=n-1; while lo≤hi: mid=(lo+hi)/2; adjust lo or hi based on condition
- Standard binary search — find exact element
- First and last position of element (lower bound / upper bound) — two separate binary search calls
- Search in rotated sorted array — check which half is sorted, then decide which half to search
- Find minimum in rotated sorted array — minimum is at the inflection point
- Find peak element — if mid > mid+1, peak is in left half; else right half

👉 **Interview Focus**
- What is the off-by-one error in binary search? (lo < hi vs lo <= hi; mid+1 vs mid)
- Why do we use mid = lo + (hi-lo)/2 instead of (lo+hi)/2? (Overflow prevention)
- How does binary search apply to non-array problems?

👉 **Practice Problems (LeetCode)**
- Binary Search (#704), Find First and Last Position (#34), Search in Rotated Array (#33)
- Find Minimum in Rotated Sorted Array (#153), Find Peak Element (#162)

---

#### 📘 Core Subject: OS — Synchronization & Critical Section
- **Critical Section Problem:** Code segment accessing shared resource; must ensure mutual exclusion
- **3 Requirements:** Mutual Exclusion (only one process at a time), Progress (no unnecessary blocking), Bounded Waiting (starvation-free)
- **Mutex:** Binary lock; only the thread that locked it can unlock it (ownership)
- **Semaphore:** Integer variable; P()/wait() decrements, V()/signal() increments; no ownership
- **Binary Semaphore vs Counting Semaphore:** Binary: 0 or 1; Counting: range 0..N (controls access to N resources)
- **Peterson's Solution:** Software-based solution using flag[] and turn variables; for two processes only
- Classic problems: Producer-Consumer (bounded buffer), Readers-Writers, Dining Philosophers

👉 **Interview Focus**
- Key difference: Mutex has ownership, semaphore does not — this matters!
- Can a semaphore be used as a mutex? (Binary semaphore can mimic mutex but lacks ownership)
- How does Producer-Consumer solve with semaphores? (empty, full, mutex)

👉 **Test Questions**
- Code snippet: Identify the race condition
- MCQ: Which mechanism prevents more than N threads from entering a section?
- Identify correct statements about mutex vs semaphore

---

#### 🧮 Aptitude — Ratio & Proportion
- If A:B = m:n, then A = m/(m+n) × Total
- Compound ratio: a:b and c:d → ac:bd
- Partnership profit sharing: proportional to (Capital × Time)
- Direct proportion: A ∝ B (more A = more B); Inverse proportion: A ∝ 1/B

👉 **Practice:** 12 ratio and proportion problems; include partnership questions (common in TCS/Accenture)

---

### DAY 6
---

#### 🔢 Coding / DSA — Binary Search on Answers
- Concept: When answer lies in a range, binary search on the answer and check feasibility
- Koko Eating Bananas — binary search on speed (1 to max); feasibility: Σ⌈pile/speed⌉ ≤ H
- Book Allocation / Painter's Partition — binary search on max pages per student; feasibility: can K students cover all books?
- Aggressive Cows — binary search on minimum distance; feasibility: can K cows be placed with at least that gap?
- Minimum days to make M bouquets — binary search on days; check enough adjacent bloomed flowers
- Square root using binary search — binary search on integers; stop when mid×mid ≤ N

👉 **Interview Focus**
- How do you identify that a problem needs "Binary Search on Answer"? (Minimize maximum / Maximize minimum phrasing)
- The feasibility check function must be monotonic — why?

👉 **Practice Problems (LeetCode)**
- Koko Eating Bananas (#875), Capacity to Ship Packages (#1011)
- Split Array Largest Sum (#410), Minimum Number of Days to Make Bouquets (#1482)

---

#### 📘 Core Subject: OS — Deadlocks
- **4 Necessary Conditions (all must hold simultaneously):**
  1. Mutual Exclusion — resource held in non-shareable mode
  2. Hold and Wait — process holds resource while waiting for another
  3. No Preemption — resources can't be forcibly taken
  4. Circular Wait — P1 waits for P2, P2 waits for P3, ..., Pn waits for P1
- **Resource Allocation Graph (RAG):** Request edge (process → resource), Assignment edge (resource → process); cycle → possible deadlock
- **Prevention:** Remove one of the 4 conditions; e.g., request all resources at once (removes Hold-and-Wait)
- **Avoidance:** Banker's Algorithm — check if granting a request leaves system in safe state
- **Detection + Recovery:** Allow deadlock, detect it, recover by process termination or resource preemption
- **Deadlock vs Starvation:** Deadlock = circular waiting (permanent); Starvation = indefinite postponing (can break)

👉 **Interview Focus**
- Give a real-life deadlock example (two trains on a single track facing each other)
- Difference between deadlock prevention vs avoidance?
- Basic Banker's Algorithm: given Allocation, Max, Available matrices — is system in safe state?

👉 **Test Questions**
- Given RAG diagram: is there a deadlock?
- Numerical: Banker's algorithm with 3 processes and 3 resources (very common in exams)

---

#### 🧮 Aptitude — Time, Speed & Distance
- Distance = Speed × Time (always)
- Relative speed: Same direction = |S1 - S2|; Opposite direction = S1 + S2
- Train problems: Time to cross a pole = Train length / Speed; Time to cross another train = Sum of lengths / Relative speed
- Boats & Streams: Downstream = B + S; Upstream = B - S; Still water speed = (D + U)/2

👉 **Practice:** 15 TSD problems; include at least 3 train problems and 3 boat problems

---

### DAY 7
---

#### 🔢 Coding / DSA — Hashing Patterns
- Two Sum — HashMap stores value→index; check if (target - num) exists before inserting; O(N)
- Group Anagrams — sort each string as key OR use char frequency array as key
- Longest Consecutive Sequence — HashSet; only start chains from numbers with no left neighbor (x-1 not in set)
- Top K Frequent Elements — freq HashMap + min-heap of size K; O(N logK)
- Majority Element — Boyer-Moore Voting: candidate + count; single pass; verify in second pass
- Subarray Sum Equals K — prefix HashMap: map[0]=1; for each i check if map[prefix-k] exists, then add prefix to map
- Longest Subarray with equal 0s and 1s — replace 0 with -1; find longest subarray with sum 0 using prefix hash

👉 **Interview Focus**
- Why do we initialize map with {0: 1} in subarray sum equals K?
- Boyer-Moore Voting — why does it work? (Majority element survives all cancellations)
- How would you handle collisions in a custom HashMap?

👉 **Practice Problems (LeetCode)**
- Two Sum (#1), Group Anagrams (#49), Longest Consecutive Sequence (#128)
- Top K Frequent Elements (#347), Subarray Sum Equals K (#560)

---

#### 📘 Core Subject: OS — Memory Management (Paging & Segmentation)
- **Logical (Virtual) address:** Generated by CPU; what process sees
- **Physical address:** Actual RAM location; set by MMU (Memory Management Unit)
- **Paging:** Divide memory into fixed-size frames (physical) and pages (logical); no external fragmentation; internal fragmentation possible
- **Page Table:** Maps page number → frame number; each process has its own page table
- **Address Translation:** Page number = Logical address / Page size; Offset = Logical address % Page size; Physical = Frame × Page size + Offset
- **TLB (Translation Lookaside Buffer):** Cache for page table; TLB hit → fast translation; TLB miss → full page table lookup
- **Segmentation:** Variable-size segments for code, stack, heap; external fragmentation but logical view
- **Virtual Memory:** Allows execution of processes larger than RAM; pages swapped in/out via demand paging

👉 **Interview Focus**
- Why does paging eliminate external fragmentation?
- TLB: what is effective access time with TLB hit ratio h? EAT = h×(TLB time + memory time) + (1-h)×(TLB time + 2×memory time)
- Difference between paging and segmentation?

👉 **Test Questions**
- Numerical: Given logical address 5000, page size 1024 — find page number and offset
- Numerical: Calculate physical address given page table entries

---

#### 🧮 Aptitude — Averages & Mixtures
- New average when element added: new_avg = (old_sum + new_val) / (n+1)
- If average of n numbers is A and one element x is replaced by y: new_avg = A + (y-x)/n
- Alligation / Mixture rule: find ratio to mix two solutions of different concentrations to get desired concentration
- Alligation formula: Ratio = (C2 - Cm) : (Cm - C1) where C1 < Cm < C2

👉 **Practice:** 12 averages + 10 mixture/alligation problems

---

## ━━━━━━━━━━━━━━━━━━━━━━━━━━━
## WEEK 2 — Days 8–14
### Theme: Coding continues heavy · DBMS theory · Quant advanced
> This week: 60% coding / 25% theory / 15% aptitude
---

### DAY 8
---

#### 🔢 Coding / DSA — Bit Manipulation
- Get bit k of n: (n >> k) & 1
- Set bit k: n | (1 << k)
- Clear bit k: n & ~(1 << k)
- Toggle bit k: n ^ (1 << k)
- Check power of 2: n > 0 && (n & (n-1)) == 0
- Single Number I (others appear twice): XOR all elements; duplicates cancel; result = unique number
- Single Number II (others appear thrice): Count set bits mod 3 for each bit position
- Number of 1-bits (Hamming weight): Brian Kernighan — n &= (n-1) removes last set bit; count loops
- Find two unique numbers when rest appear twice: XOR all → get XOR of two uniques → split by set bit → two separate XORs
- Subsets using bitmask: for i in 0 to 2^N-1, check each bit to include element

👉 **Interview Focus**
- XOR properties: a^a=0, a^0=a, XOR is associative and commutative
- Why does n & (n-1) clear the last set bit? (Subtracting 1 flips all bits from last set bit onwards)
- Practical use of bit manipulation: memory-efficient flag storage, fast even/odd check

👉 **Practice Problems (LeetCode)**
- Single Number (#136), Number of 1 Bits (#191), Reverse Bits (#190)
- Find Two Single Numbers (#260), Power of Two (#231)

---

#### 📘 Core Subject: OS — Page Replacement Algorithms
- **FIFO:** Replace oldest page in memory; simple but suffers Belady's Anomaly (more frames → more faults possible)
- **LRU (Least Recently Used):** Replace page not used for longest time; optimal approximation; implemented with HashMap + Doubly LL (O(1))
- **Optimal (OPT):** Replace page that won't be used for longest future time; theoretically best; impossible in practice (needs future knowledge)
- **Belady's Anomaly:** Adding more frames increases page faults with FIFO — counterintuitive
- **Page Fault:** Accessed page not in memory; requires disk I/O; expensive
- **Thrashing:** Process spends more time paging than executing; solution: working set model, reduce multiprogramming

👉 **Interview Focus**
- Which algorithm is best? (OPT theoretically; LRU practically; LRU ≈ OPT)
- How would you implement LRU? (HashMap for O(1) lookup + Doubly LL for O(1) insert/delete — this is also LeetCode #146!)
- What is Belady's Anomaly and which algorithm doesn't suffer from it? (LRU and OPT are stack algorithms — no Belady's)

👉 **Test Questions**
- Numerical: Given reference string and frame count, calculate page faults for FIFO, LRU, Optimal
- This is extremely common in every company written test — practice 5+ examples

---

#### 🧮 Aptitude — Time & Work
- Efficiency method: find LCM of all days; total work = LCM units; each person's rate = LCM/days per day
- A in 6 days, B in 4 days → LCM = 12; A does 2 units/day, B does 3 units/day; together 5 units/day → 12/5 days
- Pipes & Cisterns: Inlet = positive work rate; Outlet = negative work rate
- Alternate day work: A works day 1,3,5...; B works day 2,4,6...

👉 **Practice:** 15 time & work problems including pipes & cisterns

---

### DAY 9
---

#### 🔢 Coding / DSA — Stacks (Fundamentals + Monotonic)
- Valid Parentheses — push open brackets; on close bracket, check if top matches
- Min Stack — O(1) getMin: use auxiliary stack storing min so far, or encode (val - prevMin) in single stack
- Evaluate Reverse Polish Notation — push numbers; on operator, pop two and compute
- **Monotonic Stack:** Maintain stack in monotonically increasing or decreasing order
- Next Greater Element I & II (circular) — decreasing stack; for II iterate array twice
- Previous Smaller Element — pop while stack top >= current; push current
- Daily Temperatures — decreasing monotonic stack; store indices; for each popped index: days = i - popped_index
- Stock Span Problem — count consecutive days with price ≤ today; stack of (price, span)

👉 **Interview Focus**
- What makes a problem a "monotonic stack" problem? (Need previous/next greater/smaller in O(N))
- Why do we store indices and not values in daily temperatures?
- How do you handle circular array in Next Greater Element II?

👉 **Practice Problems (LeetCode)**
- Valid Parentheses (#20), Min Stack (#155), Daily Temperatures (#739)
- Next Greater Element I (#496), Next Greater Element II (#503), Stock Span (#901)

---

#### 📘 Core Subject: DBMS — ER Model & Relational Model
- **Entity:** Real-world object with attributes (e.g., Student, Course)
- **Attribute types:** Simple, Composite (Name → First, Last), Multivalued (Phone numbers), Derived (Age from DOB)
- **Relationship:** Association between entities; cardinality: 1:1, 1:N, M:N
- **ER Diagram symbols:** Rectangle (entity), Ellipse (attribute), Double ellipse (multivalued), Diamond (relationship), Line with crow's foot (cardinality)
- **Relational Model:** Data stored in tables (relations); rows = tuples; columns = attributes
- **Schema vs Instance:** Schema = structure (blueprint); Instance = actual data at a point in time
- **Mapping ER to Tables:** M:N relationship needs a separate junction table; 1:N foreign key in N-side table

👉 **Interview Focus**
- How would you design an ER diagram for an e-commerce system? (Customers, Orders, Products, Payments)
- Convert a given ER diagram to relational tables with correct primary/foreign keys
- When does a relationship become a separate table?

👉 **Test Questions**
- Draw ER for: Hospital (Patient, Doctor, Treatment); identify cardinalities
- Given ER diagram: convert to relational schema with all keys marked

---

#### 🧮 Aptitude — Simple & Compound Interest
- SI = P × R × T / 100
- CI = P × (1 + R/100)^T − P
- CI - SI for 2 years = P × (R/100)² → memorize this formula for quick questions
- CI - SI for 3 years = P × (R/100)² × (R/100 + 3)

👉 **Practice:** 12 SI/CI problems; many interview tests give tricky questions comparing SI and CI

---

### DAY 10
---

#### 🔢 Coding / DSA — Stacks Advanced (Histogram & Rain Water)
- **Largest Rectangle in Histogram:** Monotonic increasing stack of indices; when shorter bar found: pop, calculate area = height × (current_index - stack_top - 1); handle remaining stack after loop
- **Trapping Rain Water — Two Pointer method:** leftMax and rightMax arrays; water at i = min(leftMax[i], rightMax[i]) - height[i]; O(1) space with two pointer approach
- **Trapping Rain Water — Stack method:** Monotonic stack approach (alternate method; understand both)
- **Sum of Subarray Minimums:** Monotonic stack to find prev smaller and next smaller for each element
- Celebrity Problem: Use stack or two-pointer to find the person everyone knows but knows no one

👉 **Interview Focus**
- Largest Rectangle in Histogram is one of the hardest stack problems — trace through the algorithm step by step
- Two approaches for Rain Water — be able to explain the O(1) space two-pointer approach clearly

👉 **Practice Problems (LeetCode)**
- Largest Rectangle in Histogram (#84), Trapping Rain Water (#42)
- Sum of Subarray Minimums (#907)

---

#### 📘 Core Subject: DBMS — Keys & Normalization 1NF, 2NF
- **Super Key:** Any combination of attributes that uniquely identifies a tuple
- **Candidate Key:** Minimal super key (no redundant attributes); a table can have multiple
- **Primary Key:** Chosen candidate key; cannot be NULL; one per table
- **Foreign Key:** Attribute in one table referencing primary key of another; enforces referential integrity
- **1NF:** All attributes atomic (no repeating groups, no multi-valued attributes in one column)
- **2NF:** Must be in 1NF + no partial dependency (non-key attribute depends on part of composite key, not whole key)
- **Functional Dependency:** X → Y means X uniquely determines Y; if you know X, you know Y
- Finding partial dependency: check each non-key attribute against each part of the composite key

👉 **Interview Focus**
- Why do we need normalization? (Reduce redundancy, prevent update/insert/delete anomalies)
- Give a real example of a 2NF violation and how to fix it
- Difference between candidate key and primary key?

👉 **Test Questions**
- Given a table with composite key, identify partial dependencies and convert to 2NF
- MCQ: Which key type guarantees no NULL values? (Primary key)

---

#### 🧮 Aptitude — Permutation & Combination
- Permutation (order matters): nPr = n! / (n-r)!
- Combination (order does not matter): nCr = n! / (r! × (n-r)!)
- Circular arrangement: (n-1)! ways; for necklace (can flip): (n-1)!/2
- Arrangements with repetition: n items where one repeats p times, another q times: n!/(p!×q!)

👉 **Practice:** 12 P&C problems; focus on "how many ways to arrange" word problems

---

### DAY 11
---

#### 🔢 Coding / DSA — Queues & Heaps
- Sliding Window Maximum using Deque — stores indices; front = max; remove stale front; remove from back if smaller than current
- First non-repeating character in stream — queue + frequency array; front is answer if freq==1
- **Kth Largest Element** — min-heap of size K; when size > K, pop minimum; root = Kth largest
- **Merge K Sorted Lists** — min-heap of (value, list_index, node_index); O(N log K)
- **Find Median from Data Stream** — two heaps: max-heap for lower half, min-heap for upper half; medianize after each insert
- Task Scheduler (CPU cooldown) — most frequent task drives idle slots formula
- K Closest Points to Origin — max-heap of size K comparing squared distance

👉 **Interview Focus**
- Why use min-heap of size K to find Kth LARGEST? (Counterintuitive — explain the logic)
- How do two heaps give O(1) median? Explain the balancing invariant
- Deque for sliding window — why deque and not stack?

👉 **Practice Problems (LeetCode)**
- Sliding Window Maximum (#239), Kth Largest Element (#215), Merge K Sorted Lists (#23)
- Find Median from Data Stream (#295), Top K Frequent Elements (#347)

---

#### 📘 Core Subject: DBMS — Normalization 3NF & BCNF
- **3NF:** Must be in 2NF + no transitive dependency (non-key attribute depending on another non-key attribute)
- Example of transitive dependency: StudentID → ZipCode → City; City depends on ZipCode, not directly on StudentID
- **BCNF (Boyce-Codd NF):** Stricter than 3NF; every determinant must be a super key
- A table can be in 3NF but not BCNF; BCNF may cause loss of functional dependencies
- **Decomposition:** Must be lossless (can reconstruct original) and ideally dependency-preserving
- **Anomalies prevented by normalization:** Insertion anomaly, deletion anomaly, update anomaly

👉 **Interview Focus**
- When is 3NF sufficient vs when must we go to BCNF?
- Can BCNF decomposition always preserve all dependencies? (No — sometimes tradeoff)
- Give an example where 3NF ≠ BCNF

👉 **Test Questions**
- Given table and FDs: find highest normal form
- Decompose given table to 3NF or BCNF (very common in GATE-style questions)

---

#### 🧮 Aptitude — Probability Basics
- P(Event) = Favorable outcomes / Total outcomes
- P(A or B) = P(A) + P(B) - P(A and B)
- P(A and B) = P(A) × P(B) for independent events
- Complement: P(not A) = 1 - P(A)
- Common problems: cards (52 deck), dice (6 faces), balls from bag, coins

👉 **Practice:** 12 probability problems; standard types from IndiaBix

---

### DAY 12
---

#### 🔢 Coding / DSA — Linked List Fundamentals & Reversal
- Implement Singly LL from scratch: Node class + insert at head/tail/position, delete by value, print
- **Reverse LL Iteratively:** prev=null, curr=head; while curr: next=curr.next; curr.next=prev; prev=curr; curr=next; return prev
- **Reverse LL Recursively:** base case single node returns itself; reverse(head.next) then head.next.next = head; head.next = null
- **Reverse K Groups:** Count K nodes, reverse them, connect to recursive call on rest; handle remaining < K nodes
- **Reverse Between m and n:** Find (m-1)th node, reverse n-m+1 nodes, reconnect properly

👉 **Interview Focus**
- Trace through iterative reversal with a 4-node list — draw pointer movements
- How do you reverse a sublist without creating a new list?
- Edge cases: empty list, single node, reverse full list

👉 **Practice Problems (LeetCode)**
- Reverse Linked List (#206), Reverse Nodes in K-Group (#25)
- Reverse Linked List II (#92)

---

#### 📘 Core Subject: DBMS — SQL Part 1 (SELECT, JOINs)
- **SELECT syntax:** SELECT cols FROM table WHERE condition GROUP BY col HAVING condition ORDER BY col LIMIT n
- **INNER JOIN:** Returns rows where condition matches in both tables
- **LEFT JOIN:** All rows from left table + matched rows from right (NULL where no match)
- **RIGHT JOIN:** All rows from right + matched from left
- **FULL OUTER JOIN:** All rows from both; NULL where no match on either side
- **SELF JOIN:** Join table with itself using aliases — e.g., find employees with same salary, find managers
- **CROSS JOIN:** Cartesian product — every row of A combined with every row of B
- WHERE vs HAVING: WHERE filters before grouping; HAVING filters after grouping

👉 **Interview Focus**
- Write a query to find the second highest salary (without LIMIT or with subquery)
- Write a query to find employees who earn more than their manager (SELF JOIN)
- Difference: WHERE vs HAVING

👉 **Practice:** Solve 10 SQL problems on LeetCode (SQL section); must do #175, #176, #177, #181, #183

---

#### 🧮 Aptitude — Clocks & Calendars
- Minute hand gains 5.5 degrees per minute over hour hand
- Angle between hands at H hours M minutes: |30H - 5.5M|
- Number of times hands coincide in 12 hours: 11 times
- Odd days concept for calendar: Jan=3, Feb=0/1, March=3... Day of week calculation

👉 **Practice:** 10 clock problems + 5 calendar problems

---

### DAY 13
---

#### 🔢 Coding / DSA — Linked List Cycle, Merge & Advanced
- **Detect Cycle — Floyd's Algorithm:** slow moves 1, fast moves 2; if they meet → cycle exists
- **Find Cycle Entry Point:** After meeting, reset one pointer to head; both move 1 step; meeting point = cycle entry
- **Remove Cycle:** Detect entry → find last node of cycle → set its next = null
- **Find Intersection of Two LLs:** Switch heads at end; O(M+N), O(1) space
- **Merge Two Sorted LLs:** Dummy head approach; compare and link smaller node iteratively
- **Check Palindrome LL:** Find middle → reverse second half → compare → restore (important: restore after check)
- **Remove Nth Node from End:** Two pointer: fast goes N steps ahead; when fast=null, slow is at target
- **Copy List with Random Pointer:** Interleave original and clone nodes → set random pointers → separate

👉 **Interview Focus**
- Why does Floyd's algorithm work? (Mathematical proof involves modular arithmetic — know the idea)
- Palindrome check — how do you restore the list after checking? (Is it required in interviews? Discuss)

👉 **Practice Problems (LeetCode)**
- Linked List Cycle (#141), Linked List Cycle II (#142), Intersection (#160)
- Merge Two Sorted Lists (#21), Palindrome Linked List (#234)
- Copy List with Random Pointer (#138)

---

#### 📘 Core Subject: DBMS — SQL Part 2 (Subqueries, Window Functions)
- **Subquery (Non-Correlated):** Inner query runs once, result used by outer query
- **Correlated Subquery:** Inner query references outer query; runs once per outer row; slower
- **EXISTS vs IN:** EXISTS stops at first match (efficient for large tables); IN evaluates all matches
- **Window Functions:** Operate on a set of rows related to current row without collapsing rows
- RANK() — gaps in ranking when ties exist; DENSE_RANK() — no gaps; ROW_NUMBER() — unique sequential
- LAG(col, n) — value n rows before current; LEAD(col, n) — value n rows after
- PARTITION BY — divides rows into groups for window function, like GROUP BY but without collapsing
- OVER (PARTITION BY dept ORDER BY salary DESC) — essential syntax

👉 **Interview Focus**
- Write a query using DENSE_RANK to find employees with top 3 salaries per department
- Difference: RANK vs DENSE_RANK vs ROW_NUMBER
- When would you use LAG/LEAD? (Month-over-month comparison)

👉 **Practice:** LeetCode SQL — Rank Scores (#178), Department Top 3 Salaries (#185), Nth Highest Salary (#177)

---

#### 🧮 Aptitude — Logical Reasoning: Series & Coding-Decoding
- Number series: find difference pattern (1st diff, 2nd diff, ratio, alternating)
- Letter series: use A=1...Z=26; check +2, +3 jumps or alternating patterns
- Coding-Decoding: identify shift pattern (e.g., if COME=FPLH, each letter shifted +3)
- Symbol substitution: memorize which symbol = which operation

👉 **Practice:** 15 series problems + 10 coding-decoding problems from IndiaBix

---

### DAY 14
---

#### 🔢 Coding / DSA — Sort LL + LRU Cache
- **Sort Linked List using Merge Sort:** Find middle (slow-fast pointer), split, recursively sort each half, merge
- Why merge sort? O(N logN) without extra space; quick sort on LL is slow (no random access)
- **LRU Cache (LeetCode #146):** O(1) get and O(1) put; HashMap maps key→node; Doubly LL maintains usage order; Most recently used at head, least recently used at tail
- Add to front on access; on eviction, remove from tail; this is both OS (page replacement) and coding problem

👉 **Interview Focus**
- Why doubly linked list for LRU? (O(1) removal of any node — needs prev pointer)
- Walk through: get(key), put(key, value) — trace pointer movements
- LRU is both an OS concept (page replacement) and a coding problem — connect them!

👉 **Practice Problems (LeetCode)**
- Sort List (#148), LRU Cache (#146)

---

#### 📘 Core Subject: DBMS — Transactions, ACID & Isolation Levels
- **Transaction:** Sequence of operations treated as one logical unit
- **ACID Properties:**
  - Atomicity: All or nothing (rollback on failure)
  - Consistency: DB moves from one valid state to another
  - Isolation: Concurrent transactions don't interfere
  - Durability: Committed data persists even after crash
- **Concurrency Problems:**
  - Dirty Read: Reading uncommitted data of another transaction
  - Non-Repeatable Read: Same query returns different data within same transaction
  - Phantom Read: New rows appear between two reads in same transaction
- **Isolation Levels (weakest to strongest):**
  - Read Uncommitted → prevents nothing
  - Read Committed → prevents dirty reads
  - Repeatable Read → prevents dirty + non-repeatable reads
  - Serializable → prevents all three; highest isolation

👉 **Interview Focus**
- Explain ACID with a bank transfer example (debit one account, credit another)
- Which isolation level prevents phantom reads? (Serializable)
- Tradeoff: higher isolation = more consistency but lower concurrency/performance

👉 **Test Questions**
- MCQ: What does the "I" in ACID stand for and what problem does it solve?
- Given two concurrent transactions: identify which anomaly occurs

---

#### 🧮 Aptitude — Blood Relations & Direction Sense
- Blood relations: draw a family tree on paper; never solve mentally
- Common confusions: father's brother vs brother's father; maternal vs paternal
- Direction sense: draw each movement on paper; final position and direction

👉 **Practice:** 10 blood relation problems + 10 direction sense problems

---

## ━━━━━━━━━━━━━━━━━━━━━━━━━━━
## WEEK 3 — Days 15–21
### Theme: Trees + BST · Computer Networks · Logical Reasoning
> This week: 55% coding / 30% theory / 15% aptitude
---

### DAY 15
---

#### 🔢 Coding / DSA — Binary Trees: All Traversals
- **Inorder (Left-Root-Right):** Recursive + Iterative using stack (push left until null, pop+visit, go right)
- **Preorder (Root-Left-Right):** Iterative: push root, pop+visit, push right then left
- **Postorder (Left-Right-Root):** 2-stack approach (reverse of modified preorder: root,right,left)
- **Level Order (BFS):** Queue; null separator or size-based inner loop to separate levels
- **Zigzag Level Order:** Deque or direction flip per level
- **Vertical Order Traversal:** Map column → list of (row, val); sort within column; handle duplicates

👉 **Interview Focus**
- Why iterative inorder uses "push all lefts first" approach?
- How to separate levels in level order without null separator? (Track queue size at start of each level)
- Zigzag: when to use deque vs two separate lists?

👉 **Practice Problems (LeetCode)**
- Binary Tree Inorder (#94), Preorder (#144), Postorder (#145)
- Level Order (#102), Zigzag Level Order (#103), Vertical Order (#987)

---

#### 📘 Core Subject: CN — OSI Model (All 7 Layers)
- **Layer 7 — Application:** User-facing protocols; HTTP, HTTPS, FTP, SMTP, DNS; PDU = Data
- **Layer 6 — Presentation:** Encryption, compression, encoding/decoding; SSL/TLS lives here
- **Layer 5 — Session:** Establish, maintain, terminate sessions; session IDs, synchronization
- **Layer 4 — Transport:** End-to-end communication; TCP (reliable, ordered) and UDP (fast, unreliable); PDU = Segment
- **Layer 3 — Network:** Logical addressing and routing; IP protocol; routers operate here; PDU = Packet
- **Layer 2 — Data Link:** Physical addressing (MAC), framing, error detection; switches operate here; PDU = Frame
- **Layer 1 — Physical:** Raw bit transmission; cables, fiber, signals; hubs operate here; PDU = Bits
- Mnemonic: **A**ll **P**eople **S**eem **T**o **N**eed **D**ata **P**rocessing (Application → Physical)

👉 **Interview Focus**
- Which layer does encryption happen? (Presentation — Layer 6)
- Which layer do routers operate at? (Network — Layer 3)
- Why is the TCP/IP model considered better for practical implementation? (Combines layers, simpler)

👉 **Test Questions**
- MCQ: Which layer is responsible for end-to-end error correction? (Transport)
- Map each protocol to its OSI layer (DNS, IP, MAC, HTTP, SSL)

---

#### 🧮 Aptitude — Seating Arrangement (Linear)
- Start with the most constrained clue (exact position given)
- Build outward from fixed elements
- Use a visual row of seats; fill in deductively

👉 **Practice:** 8 linear seating arrangement problems; time: 5-6 min per puzzle

---

### DAY 16
---

#### 🔢 Coding / DSA — Binary Trees: Properties
- **Height:** max(height(left), height(right)) + 1; base case: null = -1 or 0 (be consistent)
- **Diameter:** Single pass — return height, but update diameter = max(diameter, left_height + right_height); do NOT do O(N²) solution
- **Check Balanced:** Return -1 up the chain if unbalanced; avoid recalculating heights
- **Check Symmetric / Mirror Tree:** isMirror(root.left, root.right) — check if they are mirror images recursively
- **LCA in Binary Tree:** If root==p or root==q return root; left_lca = LCA(root.left,...); right_lca = LCA(root.right,...); if both non-null → current root is LCA
- **Maximum Path Sum (any path):** Can include negative children — don't include if negative; track global max
- **Root to Leaf Paths:** DFS with path list; append on descent, remove on backtrack

👉 **Interview Focus**
- Why must diameter be solved in O(N) and not O(N²)? (Interviewer will ask to optimize)
- LCA — what if one of p,q is ancestor of the other?

👉 **Practice Problems (LeetCode)**
- Maximum Depth of Binary Tree (#104), Diameter (#543)
- Balanced Binary Tree (#110), Symmetric Tree (#101), LCA of BT (#236)
- Binary Tree Maximum Path Sum (#124), Path Sum II (#113)

---

#### 📘 Core Subject: CN — TCP vs UDP & Transport Layer
- **TCP (Transmission Control Protocol):** Connection-oriented; 3-way handshake (SYN, SYN-ACK, ACK); reliable (ACK, retransmit); ordered; flow control (sliding window); congestion control (slow start); 4-way termination (FIN, ACK, FIN, ACK)
- **UDP (User Datagram Protocol):** Connectionless; no handshake; unreliable (no ACK); faster; stateless; used for streaming, DNS queries, VoIP, gaming
- **Flow Control:** Prevent sender from overwhelming receiver; receiver advertises window size
- **Congestion Control:** Prevent network overload; TCP uses slow start → congestion avoidance → fast retransmit/recovery
- **Well-known ports:** HTTP=80, HTTPS=443, FTP=21, SSH=22, DNS=53, SMTP=25, POP3=110, IMAP=143

👉 **Interview Focus**
- When to use TCP vs UDP? (Reliability needed → TCP; speed/latency critical → UDP)
- Why does DNS use UDP? (Short queries, low latency; retries are cheap)
- Explain the 3-way handshake with the purpose of each step (SYN synchronizes seq numbers)

👉 **Test Questions**
- MCQ: Which protocol is used by email? (SMTP for sending, IMAP/POP3 for receiving)
- Fill in the blank: TCP uses ___ handshake to establish connection

---

#### 🧮 Aptitude — Seating Arrangement (Circular) & Venn Diagrams
- Circular: fix one person, arrange others relatively
- Facing center vs facing outward changes left/right interpretation
- Venn Diagrams: identify elements in only A, only B, only A∩B, all three for 3-set problems

👉 **Practice:** 6 circular seating + 6 Venn diagram problems

---

### DAY 17
---

#### 🔢 Coding / DSA — Binary Trees: Views & Boundary
- **Left View:** Level order — first node of each level; or DFS with level tracking (first visit at each level)
- **Right View:** Level order — last node of each level; or DFS going right first
- **Top View:** Horizontal distance (root=0, left=-1, right=+1); for each HD keep first node seen (BFS ensures top)
- **Bottom View:** Same HD approach but keep last node seen per HD (BFS)
- **Boundary Traversal:** Left boundary (excluding leaf) + all leaves (left to right) + right boundary reversed (excluding leaf)
- **Diagonal Traversal:** Group nodes by (row - col) value; same diagonal → same group

👉 **Interview Focus**
- Top View vs Bottom View: difference is keeping first vs last node per horizontal distance
- How to define "horizontal distance" for top/bottom view?

👉 **Practice Problems (LeetCode/GFG)**
- Binary Tree Right Side View (#199), Top View (GFG), Bottom View (GFG)
- Boundary Traversal (GFG)

---

#### 📘 Core Subject: CN — Network Layer (IP, Subnetting, NAT)
- **IP Address (IPv4):** 32-bit; written as 4 octets (192.168.1.1); classful: A(0.x), B(10.x), C(110.x), D(multicast), E(research)
- **CIDR Notation:** 192.168.1.0/24 → 24 bits for network, 8 bits for host; 2^8 = 256 addresses, 254 usable
- **Subnetting:** Borrow bits from host portion; /25 → 2^7 = 128 addresses per subnet; 126 usable
- **Private IP ranges:** 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16 — not routable on internet
- **NAT (Network Address Translation):** Maps private IP:port to public IP:port; enables multiple devices to share one public IP
- **Routing:** Static routing (manual); Dynamic routing (RIP uses Bellman-Ford/distance vector; OSPF uses Dijkstra/link state)

👉 **Interview Focus**
- Given 192.168.10.0/26 — how many usable hosts? (2^6 - 2 = 62)
- Why can't private IPs be routed on the internet? (No uniqueness guarantee)
- Difference between distance vector and link state routing?

👉 **Test Questions**
- Subnetting numerical: Given network and required subnets, find subnet mask
- MCQ: Which routing protocol uses Dijkstra's algorithm? (OSPF)

---

#### 🧮 Aptitude — Data Interpretation: Bar Graphs & Tables
- Extract exact values from bar graph; approximate if needed
- Calculate: percentage, ratio, difference, percentage change between values
- Table DI: rows × columns; calculate row totals, column totals, missing values

👉 **Practice:** 2 complete DI sets (bar graph + table); each set 5 questions, timed 8 min

---

### DAY 18
---

#### 🔢 Coding / DSA — BST Operations
- **Insert in BST:** Recursive: if null return new node; if val < root go left, else go right
- **Delete in BST:** 3 cases: (1) leaf node — return null; (2) one child — return that child; (3) two children — find inorder successor (leftmost in right subtree), copy its value, delete it
- **Validate BST:** Pass min/max bounds to each node; left subtree must have max=root.val; right subtree must have min=root.val; NOT just left < root < right
- **Kth Smallest Element:** Inorder traversal is sorted; count inorder nodes; stop at Kth
- **Floor and Ceil in BST:** Going right updates floor; going left updates ceil
- **Inorder Successor / Predecessor:** Successor = leftmost in right subtree; if no right subtree, successor is nearest ancestor where we went left

👉 **Interview Focus**
- Why does Validate BST fail if you only check left < root < right? (Doesn't account for entire subtree bounds)
- Delete with two children: why use inorder successor?

👉 **Practice Problems (LeetCode)**
- Validate Binary Search Tree (#98), Kth Smallest in BST (#230)
- Delete Node in BST (#450), Convert Sorted Array to BST (#108)

---

#### 📘 Core Subject: CN — Application Layer (DNS, HTTP/HTTPS)
- **DNS (Domain Name System):** Translates domain names to IP addresses; recursive vs iterative queries
- DNS resolution flow: Client → Recursive Resolver → Root DNS → TLD DNS (.com) → Authoritative DNS → IP address
- **HTTP:** Stateless protocol; methods: GET (retrieve), POST (create), PUT (replace), PATCH (update), DELETE (remove)
- **HTTP Status Codes:** 1xx (info), 2xx (success: 200 OK, 201 Created), 3xx (redirect: 301 Moved), 4xx (client error: 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found), 5xx (server error: 500 Internal Server Error)
- **HTTPS:** HTTP + TLS/SSL; TLS handshake: asymmetric encryption to exchange symmetric key, then symmetric for data transfer; prevents MITM attacks
- **SSL/TLS:** Certificate Authority (CA) signs certificate; client verifies certificate → establishes trust

👉 **Interview Focus**
- Walk through what happens when you type www.google.com and press Enter (DNS → TCP → TLS → HTTP → HTML → render)
- Why is HTTPS faster for repeated connections? (TLS session resumption)
- GET vs POST — key differences (idempotent, data in URL vs body, caching)

---

#### 🧮 Aptitude — Data Interpretation: Line Graphs & Pie Charts
- Line graphs: identify trends, calculate slope/change between years
- Pie charts: sector angle = (value/total) × 360; percentage = (value/total) × 100
- Combined DI: often a pie chart + table or bar + line; read both carefully before answering

👉 **Practice:** 2 combined DI sets (pie + table or line + bar); timed 10 min each

---

### DAY 19
---

#### 🔢 Coding / DSA — BST Advanced + Tree Reconstruction
- **LCA in BST (Simpler than BT):** If both values < root → go left; both > root → go right; else root is LCA
- **Two Sum in BST:** Inorder traversal to sorted array + two pointer; or BST Iterator (push leftmost to stack) for O(H) space
- **Convert Sorted Array to BST:** Mid of array = root; recurse on left half and right half for balance
- **Construct BT from Preorder + Inorder:** preorder[0] = root; find in inorder to split left/right subtrees; recurse
- **Construct BT from Postorder + Inorder:** postorder[last] = root; same split in inorder
- **Serialize and Deserialize BT:** Preorder with null markers; deserialize with queue of tokens

👉 **Interview Focus**
- Tree reconstruction: what makes preorder+inorder uniquely determine a tree? (Must have one traversal with root info + one with order info)

👉 **Practice Problems (LeetCode)**
- LCA of BST (#235), Two Sum BSTs (#653), Convert Sorted Array to BST (#108)
- Construct BT from Preorder & Inorder (#105), Serialize and Deserialize BT (#297)

---

#### 📘 Core Subject: CN — Data Link Layer & Physical Layer
- **Data Link Layer:** Framing (add header/trailer to packet), MAC addressing, error detection
- **MAC Address:** 48-bit hardware address; first 24 bits = OUI (manufacturer); unique per NIC
- **Error Detection:** Parity bit (single-bit error), CRC (cyclic redundancy check, polynomial division), Checksum
- **Switch vs Hub vs Router:** Hub: broadcasts to all ports; Switch: learns MAC table, sends only to destination port; Router: routes between networks using IP
- **ARP (Address Resolution Protocol):** Resolves IP to MAC; broadcast "who has IP X?" → reply with MAC
- **Ethernet:** Most common LAN technology; CSMA/CD for collision detection

👉 **Interview Focus**
- Why does a switch outperform a hub? (Unicast vs broadcast; reduces collision domain)
- What is the purpose of ARP? When is it used?
- Difference between a switch and a router?

---

#### 🧮 Aptitude — Syllogisms
- Draw all possible Venn diagrams for the given statements
- Check if conclusion is TRUE in ALL diagrams (definite) vs only some (possible, but not valid)
- Types: All, Some, No, Some not
- Watch for: "Some A are B" does NOT imply "Some B are A" (actually it does — practice this)

👉 **Practice:** 15 syllogism problems; IndiaBix Verbal section has good material

---

### DAY 20
---

#### 🔢 Coding / DSA — Graph Basics: BFS & DFS
- **Representations:** Adjacency List (O(V+E) space, better for sparse); Adjacency Matrix (O(V²) space, O(1) lookup)
- **BFS Template:** Queue + visited array; process level by level; distance array for shortest path
- **DFS Template:** Recursion or stack + visited array; goes deep before wide
- Number of Islands — BFS/DFS from each unvisited land cell; mark visited; count starts
- Flood Fill — DFS/BFS replacing old color; stop at boundary or different color
- Rotten Oranges — Multi-source BFS from all initially rotten oranges simultaneously; track levels = minutes
- 01 Matrix (distance to nearest 0) — Multi-source BFS from all 0 cells; update distance for 1 cells

👉 **Interview Focus**
- Why use BFS for shortest path in unweighted graph and not DFS?
- Multi-source BFS: add all sources to queue before starting BFS
- BFS gives shortest path in UNWEIGHTED graphs; for weighted, use Dijkstra

👉 **Practice Problems (LeetCode)**
- Number of Islands (#200), Flood Fill (#733), Rotten Oranges (#994), 01 Matrix (#542)

---

#### 📘 Core Subject: OOP — 4 Pillars with Code Examples
- **Encapsulation:** Private data + public methods; data hiding; class invariants; BankAccount class with private balance, public deposit/withdraw
- **Abstraction:** Hide implementation details; show only what's necessary; abstract class (partial impl + state) vs interface (pure contract)
- **Inheritance:** Reuse code; IS-A relationship; single → multilevel → hierarchical; Diamond problem in C++ (multiple inheritance) solved by virtual inheritance
- **Polymorphism:** Same interface, different behavior; Compile-time (method overloading — decided at compile time); Runtime (method overriding — decided at runtime via vtable)
- **C++ specifics:** Virtual functions + vtable; pure virtual = abstract function; vptr stored per object
- **Java specifics:** Single inheritance for classes; multiple inheritance via interfaces; @Override annotation

👉 **Interview Focus**
- Write code showing runtime polymorphism (Animal base class, Dog/Cat override speak())
- When would you use abstract class over interface? (Abstract: shared state + partial impl; Interface: pure contract, multiple inheritance)
- What is the vtable? Where is it stored? (Per class; object stores vptr to class's vtable)

👉 **Test Questions**
- Code: Identify which method gets called at runtime vs compile time
- MCQ: What is the output of this polymorphism code snippet?

---

#### 🧮 Aptitude — Statement & Conclusions + Cause-Effect
- Statement-Conclusion: conclusion must LOGICALLY follow from statement; not just probably or sometimes
- Assumption: not explicitly stated but must be true for statement to make sense
- Cause-Effect: determine if A causes B or B causes A or both are effects of a third cause

👉 **Practice:** 10 statement-conclusion + 10 cause-effect problems

---

### DAY 21
---

#### 🔢 Coding / DSA — Graphs: Cycle Detection + Bipartite
- **Cycle in Undirected Graph — BFS:** For each BFS, if visited neighbor ≠ parent → cycle
- **Cycle in Undirected Graph — DFS:** If visited neighbor ≠ parent → cycle
- **Cycle in Directed Graph — DFS:** Use recursion stack; if neighbor is in current DFS path → cycle; need separate visited and inStack arrays
- **Bipartite Check:** 2-colorable; BFS: color 0/1 alternating; if neighbor has same color → not bipartite
- **Bipartite definition:** Can divide all nodes into two groups with no edges within a group; all edges go between groups

👉 **Interview Focus**
- Why separate visited and inStack for directed cycle detection?
- Bipartite check = 2-coloring = no odd-length cycles; explain the connection

👉 **Practice Problems (LeetCode)**
- Graph Valid Tree (#261), Course Schedule (#207) — cycle in directed graph
- Is Graph Bipartite? (#785)

---

#### 📘 Core Subject: OOP — Advanced OOP & SOLID Principles
- **Constructor types:** Default (no args), Parameterized, Copy (creates copy from another object), Move (C++11, transfers ownership)
- **Shallow vs Deep Copy:** Shallow copies pointer (both objects share same memory); Deep copy creates new memory (use for classes with pointer members)
- **Rule of Three (C++):** If you define one of: destructor, copy constructor, copy assignment operator → define all three
- **SOLID:**
  - S: Single Responsibility — one class, one reason to change; UserManager should NOT handle auth + email + DB
  - O: Open/Closed — open for extension, closed for modification; use inheritance/interface for new behavior
  - L: Liskov Substitution — subclass must be substitutable for superclass; Square extends Rectangle violates LSP
  - I: Interface Segregation — no fat interfaces; don't force classes to implement unused methods
  - D: Dependency Inversion — high-level modules depend on abstractions, not concrete implementations

👉 **Interview Focus**
- Classic LSP violation: Square extends Rectangle; setting width changes height — violates substitutability
- How does DI (Dependency Inversion) relate to Dependency Injection (framework concept)? (Related but different)

---

#### 🧮 Aptitude — Aptitude Mixed Drill (Speed Round)
- Solve 20 questions across all topics covered in week 1-3 (percentages, P&L, TSD, Time-Work, Series)
- Time limit: 20 minutes (1 min per question)
- This simulates the speed required in real company aptitude tests

---

## ━━━━━━━━━━━━━━━━━━━━━━━━━━━
## WEEK 4 — Days 22–28
### Theme: Graphs Advanced · OOP/Design Patterns · Verbal Ability · Complete Core Theory
> This week: 50% coding / 35% theory / 15% aptitude — theory now equal importance
---

### DAY 22
---

#### 🔢 Coding / DSA — Topological Sort
- **Definition:** Linear ordering of vertices such that for every directed edge u→v, u comes before v; only for DAGs (Directed Acyclic Graphs)
- **Kahn's BFS (Indegree Method):** Calculate indegree of all nodes; enqueue all nodes with indegree 0; process: dequeue, add to result, reduce neighbors' indegree; if neighbor indegree becomes 0 → enqueue
- **DFS Method:** After visiting all neighbors, push current to stack; reverse stack = topological order
- **Cycle Detection via Kahn's:** If processed nodes < total nodes → cycle exists
- Course Schedule II — return topological order; return empty if cycle detected
- Alien Dictionary — build directed graph from adjacent words (first differing char gives order); apply topo sort

👉 **Interview Focus**
- When can topological sort NOT be applied? (Undirected graphs, graphs with cycles)
- Why does Kahn's algorithm detect cycles? (Unprocessed nodes remain if cycle exists)

👉 **Practice Problems (LeetCode)**
- Course Schedule (#207), Course Schedule II (#210), Alien Dictionary (#269)

---

#### 📘 Core Subject: OOP — Design Patterns
- **Singleton:** Only one instance; private constructor; static instance; lazy initialization; thread-safe with double-checked locking
- **Factory Method:** Subclass decides which object to create; Creator declares abstract factory method; avoids tight coupling to concrete classes
- **Abstract Factory:** Creates families of related objects; factory of factories
- **Observer:** Subject maintains list of observers; notifyAll() on state change; implements publish-subscribe; used in event systems, MVC
- **Strategy:** Encapsulate algorithms, make them interchangeable at runtime; Context holds Strategy interface reference; swap implementation without changing context
- **Decorator:** Add behavior without subclassing; wrap object with same interface; stacking decorators (Coffee + Milk + Sugar)

👉 **Interview Focus**
- Write Singleton pattern code (correctly handle thread safety in C++/Java)
- Difference between Factory Method and Abstract Factory?
- Real-world use of Observer: UI event listeners, notification systems

---

#### 🧮 Aptitude — Verbal Ability: Reading Comprehension
- First skim the passage (30 sec), then read each question before going back to passage
- Question types: main idea, author's tone, inference, specific detail, word meaning in context
- Tone: positive, negative, neutral, sarcastic, critical, appreciative — identify from word choice

👉 **Practice:** 2 full RC passages (350-400 words each) with 5 questions each; time: 12 min per passage

---

### DAY 23
---

#### 🔢 Coding / DSA — Shortest Path: Dijkstra & Bellman-Ford
- **Dijkstra's Algorithm:** For non-negative weighted graphs; min-heap (priority queue) of (distance, node); relax neighbors; O((V+E) log V)
- Template: dist[] init to INF; dist[src]=0; push (0, src); while queue: pop min, skip if outdated; relax each neighbor
- **Bellman-Ford:** For graphs with negative weights; relax ALL edges V-1 times; if relaxation possible on Vth pass → negative cycle detected; O(VE)
- **Floyd-Warshall:** All-pairs shortest path; O(V³); dp[i][j] updated through intermediate node k
- Word Ladder I — BFS on words (each word is a node; edges between 1-char-diff words; shortest path = BFS)
- Network Delay Time — single source Dijkstra; answer = max of all dist[] values

👉 **Interview Focus**
- Why doesn't Dijkstra work with negative weights? (Greedy assumption breaks)
- Bellman-Ford vs Dijkstra: when to use each?
- Time complexity comparison: Dijkstra with binary heap vs Fibonacci heap?

👉 **Practice Problems (LeetCode)**
- Network Delay Time (#743), Cheapest Flights Within K Stops (#787)
- Word Ladder (#127), Path With Minimum Effort (#1631)

---

#### 📘 Core Subject: CN — Routing, Error Detection & Firewall/VPN
- **Static Routing:** Admin manually configures routes; no overhead but not scalable
- **Dynamic Routing:** Routers exchange routing information automatically
- **RIP (Routing Information Protocol):** Distance vector; metric = hop count; Bellman-Ford; max 15 hops; slow convergence
- **OSPF (Open Shortest Path First):** Link state; uses Dijkstra; faster convergence; scales better; uses areas
- **BGP (Border Gateway Protocol):** Used between autonomous systems (ISPs); path vector protocol
- **Error Detection:** Parity (single bit), CRC (polynomial division), Checksum (sum of segments, complement)
- **Firewall:** Filters traffic by IP, port, protocol; stateless (packet filter) vs stateful (tracks connections)
- **VPN:** Encrypted tunnel over public internet; uses IPSec or SSL/TLS; creates virtual private network

👉 **Interview Focus**
- RIP vs OSPF: key differences in metric, convergence, scalability
- What is a firewall and at which OSI layer does it operate? (Layer 3/4; application firewall = Layer 7)

---

#### 🧮 Aptitude — Verbal: Para Jumbles & Sentence Correction
- Para Jumbles: identify the opener (no pronoun without antecedent, introduces topic), closer (conclusion/summary), and connection pairs (pronoun → noun, this → previous idea)
- Sentence Correction: common errors: subject-verb agreement (team is/are), tense consistency, pronoun reference, modifier placement

👉 **Practice:** 8 para jumbles + 10 sentence correction questions; IndiaBix Verbal section

---

### DAY 24
---

#### 🔢 Coding / DSA — DSU (Disjoint Set Union / Union-Find)
- **Find with Path Compression:** Flatten tree structure; each find call makes nodes point directly to root
- **Union by Rank:** Attach smaller tree under larger; prevents degenerate tall trees
- Together: O(α(N)) ≈ O(1) amortized per operation
- Detect Cycle in Undirected Graph — if find(u) == find(v) before union → edge creates cycle
- Number of Provinces / Friend Circles — union all connected; count distinct roots
- Redundant Connection — first edge where both endpoints already in same component
- Accounts Merge — union emails of same person; group by root; sort each group
- **Kruskal's MST:** Sort edges by weight; add if no cycle (DSU check); O(E log E)

👉 **Interview Focus**
- Explain path compression visually — draw before/after
- Kruskal's vs Prim's: Kruskal's sorts edges (better for sparse); Prim's grows tree (better for dense)

👉 **Practice Problems (LeetCode)**
- Number of Provinces (#547), Redundant Connection (#684), Accounts Merge (#721)

---

#### 📘 Core Subject: Software Engineering — SDLC & Testing
- **SDLC Phases:** Requirements → Design → Implementation → Testing → Deployment → Maintenance
- **Waterfall:** Sequential; no going back; good for fixed requirements; bad for changing requirements
- **Agile:** Iterative; sprints (1-4 weeks); adapt to change; daily standups, sprint planning, retrospective
- **Scrum roles:** Product Owner (defines backlog), Scrum Master (facilitates), Development Team
- **Testing types:** Unit (individual functions), Integration (modules together), System (whole app), Regression (re-test after changes), UAT (user acceptance), Performance, Security
- **CI/CD:** Continuous Integration (merge frequently, auto-build + test), Continuous Deployment (auto-deploy to production)
- **Version Control best practices:** Feature branches, meaningful commit messages, PR reviews, never commit secrets

👉 **Interview Focus**
- Difference between Agile and Waterfall?
- What is a sprint and what happens at the end of one? (Sprint review + retrospective)
- What is the difference between unit testing and integration testing?

---

#### 🧮 Aptitude — Verbal: Fill in the Blanks & Error Spotting
- Fill in blanks: eliminate clearly wrong options; choose most contextually appropriate; prefer formal/neutral tone
- Error spotting: check subject-verb, tense, article usage, prepositions, pronoun agreement

👉 **Practice:** 15 fill-in-the-blank + 10 error spotting questions

---

### DAY 25
---

#### 🔢 Coding / DSA — Backtracking: Subsets & Permutations
- **Subsets I (no duplicates):** At each index: include or exclude; 2^N subsets; DFS with start index
- **Subsets II (with duplicates):** Sort first; at same recursion level, skip if nums[i]==nums[i-1]
- **Permutations I (distinct):** Swap-based OR boolean visited array; N! permutations
- **Permutations II (with duplicates):** Sort + skip if nums[i]==nums[i-1] and !used[i-1]
- **Combination Sum I (reuse allowed):** At each step, try each candidate from current index; no increment on reuse
- **Combination Sum II (each used once):** Sort + skip duplicates at same level; increment to next index

👉 **Interview Focus**
- What makes subsets II require sorting? (To identify and skip duplicate elements at same recursion depth)
- Backtracking template: choose → explore → unchoose (restore state)

👉 **Practice Problems (LeetCode)**
- Subsets (#78), Subsets II (#90), Permutations (#46), Permutations II (#47)
- Combination Sum (#39), Combination Sum II (#40)

---

#### 📘 Core Subject: Software Engineering — Git & REST API Basics
- **Git commands:** git init, add, commit, push, pull, fetch, branch, checkout, merge, rebase, stash, reset, revert
- **Merge vs Rebase:** Merge: preserves history, creates merge commit; Rebase: rewrites history, cleaner linear log
- **Cherry-pick:** Apply a specific commit to another branch
- **Git reset:** --soft (keep changes staged), --mixed (keep changes unstaged), --hard (discard all changes)
- **REST API:** Stateless, client-server, uses HTTP; resources identified by URLs; standard methods (GET/POST/PUT/PATCH/DELETE)
- **Idempotency:** GET, PUT, DELETE are idempotent; POST is NOT; PATCH may or may not be
- **MVC:** Model (data), View (presentation), Controller (handles request, updates model, returns view)

👉 **Interview Focus**
- Merge vs rebase — when to use each? (Feature branches: rebase for clean history; main branch: merge to preserve)
- What does idempotency mean and why does it matter for REST APIs?

---

#### 🧮 Aptitude — Data Interpretation Full DI Set Practice
- Solve one complete DI set with 5-6 sub-questions under time pressure (8 min)
- Focus: speed of reading chart, accuracy of calculation, eliminate approximate vs exact where needed

👉 **Practice:** 3 complete DI sets from IndiaBix or AffairsCloud; timed

---

### DAY 26
---

#### 🔢 Coding / DSA — Backtracking: N-Queens & Word Search
- **N-Queens:** Place N queens on N×N board with no two attacking; track cols set, diag1 set (r-c), diag2 set (r+c); backtrack row by row
- **Word Search:** 4-directional DFS; mark cell visited before recursing (set to '#'); unmark on backtrack (restore original character)
- **Palindrome Partitioning:** Enumerate all ways to partition string into palindromes; check isPalindrome before recursing; output all valid lists
- **Letter Combinations of Phone Number:** Map digits to letters; DFS adding one letter per digit level
- **Generate Parentheses:** At each step: add '(' if open count < N; add ')' if close count < open count

👉 **Practice Problems (LeetCode)**
- N-Queens (#51), Word Search (#79), Palindrome Partitioning (#131)
- Letter Combinations (#17), Generate Parentheses (#22)

---

#### 📘 Core Subject: Web/Backend Basics — JWT, OAuth, Security
- **Authentication vs Authorization:** Auth = who are you? (login); Authorization = what can you do? (permissions)
- **Sessions:** Server stores session data; client has session ID in cookie; stateful
- **JWT (JSON Web Token):** header.payload.signature; signed with secret; stateless; store in httpOnly cookie (NOT localStorage — XSS risk); payload contains claims; verify signature on each request
- **OAuth 2.0:** Authorization framework; 4 flows: Authorization Code (most secure, for web apps), Implicit (deprecated), Client Credentials (server-to-server), Resource Owner Password Credentials
- **OAuth flow:** User → App → Auth Server (login + consent) → Auth Code → App exchanges code for Access Token → API call with token
- **CORS:** Cross-Origin Resource Sharing; browser security; server sets Access-Control-Allow-Origin header

👉 **Interview Focus**
- How does JWT verification work? (Re-sign header+payload with same secret; compare to signature)
- Why store JWT in httpOnly cookie and not localStorage? (XSS can't read httpOnly cookies)
- Explain OAuth 2.0 Authorization Code flow step by step (you have OAuth in your resume — prepare this thoroughly)

---

#### 🧮 Aptitude — Puzzles & Arrangements (Mixed)
- Practice 3-4 complex arrangement puzzles with multiple conditions
- These appear in Infosys and Wipro reasoning sections

👉 **Practice:** 4 complex arrangement puzzles; time: 10 min each

---

### DAY 27
---

#### 🔢 Coding / DSA — Tries (Prefix Tree)
- **Implement Trie:** Node has children[26] (or HashMap) + isEnd boolean; insert: follow/create path; search: follow path, check isEnd; startsWith: follow path, return true if reached end
- **Word Search II (Trie + Backtracking):** Build Trie from word list; DFS on grid matching Trie paths; pruning: if current Trie node has no children → stop early
- **Longest Word Built Character by Character:** Only add to result if word's prefix also exists in Trie; use BFS on Trie
- **Replace Words (root replacement):** Build Trie from roots; for each word in sentence, find shortest matching root prefix

👉 **Interview Focus**
- Time complexity of Trie: insert/search = O(L) where L = word length; space = O(total characters)
- When is Trie better than HashMap? (When you need prefix-based operations, autocomplete)

👉 **Practice Problems (LeetCode)**
- Implement Trie (#208), Word Search II (#212), Replace Words (#648)

---

#### 📘 Core Subject: System Design Basics — Scalability & Caching
- **Vertical Scaling:** Add more CPU/RAM to same server; simple but has physical limit; costly
- **Horizontal Scaling:** Add more servers; stateless services required; use load balancer
- **Load Balancer:** Distributes traffic; Round Robin, Least Connections, IP Hash (sticky sessions), Consistent Hashing (for distributed cache)
- **Caching:** Store frequently accessed data in fast memory; Cache-Aside (app checks cache, fetches DB on miss), Write-Through (write to cache + DB simultaneously), Write-Back (write to cache, async to DB)
- **Cache Eviction Policies:** LRU (least recently used), LFU (least frequently used), TTL (time-to-live)
- **Redis:** In-memory key-value store; supports strings, lists, sets, sorted sets; used for caching, session store, pub-sub

👉 **Interview Focus**
- What is the cache invalidation problem and how do you solve it? ("There are only two hard things in CS...")
- When would you use Write-Back vs Write-Through caching?
- Consistent hashing: why is it better than modular hashing for distributed systems?

---

#### 🧮 Aptitude — Vocabulary & Grammar (Verbal Round Prep)
- Synonyms/Antonyms: common 50 words list for placement exams
- Active/Passive voice transformation rules
- Direct/Indirect speech conversion rules

👉 **Practice:** 20 synonym/antonym + 10 active/passive + 10 direct/indirect speech questions

---

### DAY 28
---

#### 🔢 Coding / DSA — Advanced Graphs: Prim's & Bridges
- **Prim's MST:** Grow MST one vertex at a time; min-heap of (weight, vertex); similar structure to Dijkstra; start from any vertex; O((V+E) log V)
- **Kruskal's vs Prim's:** Kruskal's: sort edges, use DSU (better for sparse graphs); Prim's: adjacency list + heap (better for dense graphs)
- **Critical Connections (Bridges):** Tarjan's algorithm; disc[] (discovery time) and low[] (lowest reachable); bridge condition: low[v] > disc[u]
- **Strongly Connected Components — Kosaraju's:** Two-pass DFS; pass 1: finish order pushed to stack; pass 2: DFS on transposed graph in stack order; each DFS in pass 2 = one SCC

👉 **Practice Problems (LeetCode)**
- Min Cost to Connect All Points (#1584) — Prim's or Kruskal's
- Critical Connections in a Network (#1192) — Bridges

---

#### 📘 Core Subject: System Design — CAP Theorem & Databases
- **CAP Theorem:** Distributed system can guarantee at most 2 of 3: Consistency (all nodes see same data), Availability (every request gets a response), Partition Tolerance (works despite network failures)
- Network partitions always happen → must choose between Consistency (CP) or Availability (AP)
- CP systems: MongoDB (primary-only reads for consistency), HBase, ZooKeeper
- AP systems: Cassandra, DynamoDB, CouchDB
- **Database Sharding:** Split data horizontally across multiple DB instances; shard key selection is critical
- **Replication:** Master-slave (reads from slaves, writes to master); eventual consistency lag
- **SQL vs NoSQL choice:** SQL: ACID, complex queries, structured data; NoSQL: flexible schema, horizontal scale, high write throughput

👉 **Interview Focus**
- Explain CAP theorem with examples of CP vs AP systems
- When would you use MongoDB over MySQL? (Document data, horizontal scale, changing schema)
- What is eventual consistency?

---

#### 🧮 Aptitude — Full Mixed Mock #1 (Timed)
- Solve 40 questions across Quant + Reasoning + Verbal
- Time: 40 minutes (strictly timed)
- After: categorize errors by topic; note which topics need more work

---

## ━━━━━━━━━━━━━━━━━━━━━━━━━━━
## WEEK 5 — Days 29–35
### Theme: DP Coverage · System Design Complete · AI/ML Begins · Problem Solving Focus
> This week: 45% coding / 30% theory / 25% aptitude/mocks — shift toward consolidation
---

### DAY 29
---

#### 🔢 Coding / DSA — 1D Dynamic Programming
- **What makes a problem DP:** Overlapping subproblems + Optimal substructure
- Top-down (Memoization): recursion + cache; bottom-up (Tabulation): iterative table
- Fibonacci with both approaches — understand the difference clearly
- Climbing Stairs: dp[i] = dp[i-1] + dp[i-2]; space-optimize to O(1) with two variables
- **House Robber I:** dp[i] = max(dp[i-1], dp[i-2] + nums[i]); space: just two variables
- **House Robber II (circular):** Run House Robber on [0..n-2] and [1..n-1]; take max
- **Decode Ways:** dp[i] = valid single digit decoding + valid two digit decoding; edge cases: '0' at start, "00" invalid
- **Jump Game I (can reach end?):** Greedy: track maxReach; if i > maxReach → can't proceed
- **Jump Game II (minimum jumps):** Greedy: track currentEnd and farthest; count jumps when reaching currentEnd

👉 **Interview Focus**
- How do you decide whether to use top-down or bottom-up DP?
- Jump Game II: why is greedy O(N) correct here?

👉 **Practice Problems (LeetCode)**
- Climbing Stairs (#70), House Robber (#198), House Robber II (#213)
- Decode Ways (#91), Jump Game (#55), Jump Game II (#45)

---

#### 📘 Core Subject: System Design — Microservices, Message Queues & LLD
- **Monolith vs Microservices:** Monolith: single deployable unit, simpler initially; Microservices: independent services, scale separately, complex infra
- **When to use Microservices:** Large team, different scaling needs per service, independent deployments required
- **Message Queue:** Decouples producer and consumer; async processing; Kafka (log-based, high throughput, replay) vs RabbitMQ (message broker, ACK/NACK, traditional)
- **Rate Limiting:** Token Bucket (allows bursts, tokens added at rate R, consumed per request); Leaky Bucket (smooths rate, constant output); use Redis for distributed rate limiting
- **LLD — URL Shortener Design:**
  - Entities: UrlMapping (shortUrl, longUrl, createdAt, expiresAt)
  - API: POST /shorten → return short URL; GET /{shortCode} → redirect (301 or 302)
  - Encoding: Base62 (a-z, A-Z, 0-9) of auto-increment ID or MD5 hash first 7 chars
  - DB: MySQL for consistency; Redis cache for hot URLs

👉 **Interview Focus**
- Trade-offs of microservices vs monolith for a startup?
- Walk through LLD of URL shortener end-to-end (class diagram, API design, DB schema)

---

#### 🧮 Aptitude — Full Mock #2 + Company Paper TCS NQT Pattern
- Full 65-question TCS NQT mock (Quant + Verbal + Reasoning + Basic Coding MCQs)
- Time: 75 minutes
- NQT also has a coding section in C/Python — know basic I/O, array manipulation

---

### DAY 30
---

#### 🔢 Coding / DSA — 2D DP & Grid DP
- **Unique Paths I:** dp[i][j] = dp[i-1][j] + dp[i][j-1]; dp[0][j]=1, dp[i][0]=1; space optimize to 1D row
- **Unique Paths II (obstacles):** If obstacle: dp[i][j]=0; else same recurrence
- **Minimum Path Sum:** dp[i][j] = grid[i][j] + min(dp[i-1][j], dp[i][j-1])
- **Triangle (min path top to bottom):** Bottom-up from last row; dp[i] = triangle[row][i] + min(dp[i], dp[i+1])
- **Maximal Square:** dp[i][j] = 1 + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]) if matrix[i][j]=='1'
- **Dungeon Game:** Reverse DP from bottom-right; min health needed

👉 **Practice Problems (LeetCode)**
- Unique Paths (#62), Minimum Path Sum (#64), Triangle (#120)
- Maximal Square (#221), Dungeon Game (#174)

---

#### 📘 Core Subject: AI/ML — Supervised vs Unsupervised & Key Algorithms
- **Supervised Learning:** Labeled data (input + expected output); learns mapping function
  - Regression: predict continuous value (house price); Linear Regression (line of best fit), Ridge (L2 reg), Lasso (L1 reg)
  - Classification: predict category; Logistic Regression (sigmoid output → probability), Decision Tree (entropy/Gini splits), SVM (maximize margin), kNN (majority vote of K nearest)
- **Unsupervised Learning:** Unlabeled data; find hidden patterns
  - Clustering: K-Means (assign to nearest centroid, update centroid), DBSCAN (density-based)
  - Dimensionality Reduction: PCA (principal components)
- **Bias-Variance Tradeoff:** High bias = underfitting (model too simple); High variance = overfitting (model memorizes training data); sweet spot in between
- **Regularization:** L1 (Lasso — can zero out features); L2 (Ridge — shrinks but keeps all features); prevents overfitting

👉 **Interview Focus**
- How does a Decision Tree decide where to split? (Information Gain = Entropy before - Entropy after split)
- Difference between classification and regression?
- What is overfitting and how do you prevent it? (More data, regularization, dropout, cross-validation)

---

#### 🧮 Aptitude — Targeted Revision: Weak Topics from Mock #1 & #2
- Review error log from both mocks
- Spend 30 min drilling the two weakest topic areas with 15 problems each

---

### DAY 31
---

#### 🔢 Coding / DSA — Knapsack Family (DP)
- **0/1 Knapsack:** dp[i][w] = max(dp[i-1][w], dp[i-1][w-wt[i]] + val[i]); space optimize: iterate weight in reverse
- **Subset Sum:** Boolean DP; dp[j] = dp[j] || dp[j-nums[i]]; reverse loop for 0/1
- **Equal Partition Subset:** Target = sum/2; if sum is odd → false immediately; apply subset sum to sum/2
- **Count Subsets with Sum K:** Count DP instead of boolean; dp[j] += dp[j-nums[i]]
- **Coin Change I (minimum coins):** Unbounded knapsack; dp[i] = 1 + min(dp[i-coin] for each coin); forward loop
- **Coin Change II (number of ways):** for coins outer, for amount inner → order independent (vs permutations: amount outer)
- **Rod Cutting:** Unbounded knapsack; maximize value by cutting rod into pieces of various lengths

👉 **Interview Focus**
- Knapsack forward vs reverse loop: 0/1 needs reverse (each item used once); unbounded uses forward (items reusable)
- Coin Change I vs II: why different loop orders for combinations vs permutations?

👉 **Practice Problems (LeetCode)**
- Coin Change (#322), Coin Change II (#518), Partition Equal Subset Sum (#416)
- Last Stone Weight II (#1049), Target Sum (#494)

---

#### 📘 Core Subject: AI/ML — Neural Networks & Evaluation Metrics
- **Neural Network architecture:** Input layer → Hidden layers → Output layer; each layer = neurons + weights + bias + activation
- **Activation functions:** Sigmoid (0-1, binary output), ReLU (max(0,x), hidden layers, fast), Softmax (multiclass output, sums to 1), Tanh (-1 to 1)
- **Forward propagation:** Input × Weights + Bias → Activation; layer by layer to output
- **Backpropagation:** Compute gradients using chain rule; update weights to reduce loss
- **Gradient Descent variants:** SGD (one sample at a time, noisy), Mini-batch (common), Adam (adaptive lr, momentum, most used)
- **Evaluation Metrics:**
  - Confusion Matrix: TP, TN, FP, FN
  - Accuracy = (TP+TN) / Total (misleading for imbalanced data)
  - Precision = TP / (TP+FP) — how many predicted positive are actually positive
  - Recall = TP / (TP+FN) — how many actual positives were found
  - F1 Score = 2 × (Precision × Recall) / (Precision + Recall) — use when class imbalanced
  - ROC-AUC — model discrimination ability; 1.0 = perfect, 0.5 = random

👉 **Interview Focus**
- When to optimize Precision vs Recall? (Spam filter: high precision — don't misclassify ham; Medical diagnosis: high recall — don't miss positive cases)
- What is vanishing gradient problem? (Sigmoid/Tanh gradients near 0; deep networks can't learn; solved by ReLU, batch norm, skip connections)

---

#### 🧮 Aptitude — Full Mock #3 (Infosys Pattern)
- Infosys: heavy on mathematical ability and reasoning ability + 2 coding problems
- Time: 70 min
- After mock: review wrong answers, update error log

---

### DAY 32
---

#### 🔢 Coding / DSA — String DP (LCS Family)
- **LCS (Longest Common Subsequence):** 2D DP; if chars match: dp[i][j] = dp[i-1][j-1]+1; else max(dp[i-1][j], dp[i][j-1])
- **Print LCS:** Backtrack dp table from dp[m][n]; if match → include, else go to larger neighbor
- **Longest Common Substring (contiguous):** Reset to 0 when chars don't match; track max
- **Edit Distance:** 3 operations: insert, delete, replace; if match: dp[i-1][j-1]; if not: 1 + min(insert, delete, replace)
- **Shortest Common Supersequence length:** m + n - LCS; reconstruction: trace dp table
- **Minimum insertions/deletions to transform s1 → s2:** Deletions = m - LCS; Insertions = n - LCS
- **Wildcard Matching (*, ?):** '*' matches 0 or more chars; two options for '*': match 0 chars or match 1+ chars

👉 **Practice Problems (LeetCode)**
- LCS (#1143), Edit Distance (#72), Shortest Common Supersequence (#1092)
- Delete Operation for Two Strings (#583), Wildcard Matching (#44)

---

#### 📘 Core Subject: Generative AI & LLMs — Interview Ready
- **LLM (Large Language Model):** Neural network trained on massive text data; predicts next token; GPT, LLaMA, Claude, Gemini
- **Transformer Architecture:** Self-attention mechanism; Q, K, V matrices; attention score = softmax(QK^T/√d) × V; positional encoding for sequence order
- **BERT vs GPT:** BERT: bidirectional (sees both left and right context); best for classification, NER; GPT: autoregressive (left-to-right); best for generation
- **Tokens:** Not words — subword units; "playing" = ["play", "ing"]; context window = max tokens model processes
- **Hallucination:** Model generates confident but incorrect information; because it predicts statistically likely text, not factual truth; mitigation: RAG, grounding, RLHF
- **RAG (Retrieval Augmented Generation):** Embed documents → store in vector DB → on query: embed query → retrieve similar chunks → add to prompt → LLM answers with context; solves hallucination for specific domain knowledge
- **Prompt Engineering:** Zero-shot (no examples), Few-shot (2-3 examples in prompt), Chain-of-Thought ("let's think step by step"), System prompt (role/behavior setup)
- **Fine-tuning vs RAG:** Fine-tuning: expensive, knowledge baked into weights, static; RAG: dynamic, up-to-date, retrieval-augmented, cheaper to maintain

👉 **Interview Focus**
- "What is an LLM and how does it work?" — explain in 3 sentences (next-token prediction, transformer, trained on text)
- Why does RAG reduce hallucination? (Provides factual grounding in retrieved documents)
- Prompt engineering for your SmartFlow/Vasudha projects — how could LLMs help?

---

#### 🧮 Aptitude — Speed Drills + Accenture Pattern Mock
- Accenture: significant verbal section (50%) + quant + reasoning + communication questions
- Time: 60 min
- Note: Accenture also has a communication/speaking assessment — practice reading aloud

---

### DAY 33
---

#### 🔢 Coding / DSA — LIS & Stock DP
- **Longest Increasing Subsequence (LIS) — O(N²):** dp[i] = 1 + max(dp[j]) for all j<i where arr[j]<arr[i]
- **LIS — O(N log N):** Patience sorting; maintain tails array; binary search to find position of each element
- **Stock Problems — State Machine DP:**
  - Buy/Sell I (one transaction): track minPrice; max(profit, price - minPrice)
  - Buy/Sell II (unlimited): add profit whenever price[i] > price[i-1] (greedy)
  - Buy/Sell III (at most 2): 4 states: buy1, sell1, buy2, sell2; transition per day
  - Buy/Sell with Cooldown: 3 states: held, sold, rest; held=max(held, rest-price); sold=held+price; rest=max(rest, sold)
  - Buy/Sell with Transaction Fee: Like unlimited but subtract fee on sell

👉 **Practice Problems (LeetCode)**
- LIS (#300), Best Time to Buy and Sell Stock I-IV (#121, #122, #123, #188)
- Best Time with Cooldown (#309), Best Time with Fee (#714)

---

#### 📘 Core Subject: Responsible AI, Data Privacy & Practical AI Awareness
- **Responsible AI principles:** Fairness (no bias), Accountability, Transparency (explainability), Privacy, Safety
- **Bias in ML:** Training data reflects historical biases → model perpetuates them; Example: facial recognition performs worse on dark skin tones
- **AI Hallucination:** LLMs state false information confidently; critical in medical, legal, financial applications
- **Data Privacy:** GDPR, anonymization, differential privacy; model trained on private data can leak it (membership inference attacks)
- **Model Interpretability:** Black box (deep neural nets) vs interpretable (decision trees, linear models); SHAP, LIME for explaining black-box predictions
- **AI in your projects:** Vasudha: LLM for drug information? SmartFlow: computer vision (OpenCV + TF); connect your experience to these concepts

👉 **Interview Focus**
- "What are the limitations of AI you've experienced in your projects?"
- How do you handle AI bias in a system like SmartFlow? (Diverse training data, regular audits)
- "Have you used AI tools in your development workflow?" (GitHub Copilot, AI debugging — mention honestly)

---

#### 🧮 Aptitude — Company Mock #4 (Wipro NLTH Pattern)
- Wipro NLTH: 70 questions in 70 min; includes an essay writing section
- Practice: 50Q aptitude (40 min) + essay topic: "Impact of AI on jobs" (200 words in 20 min)

---

### DAY 34
---

#### 🔢 Coding / DSA — Tree DP & Interval DP
- **House Robber III (on tree):** For each node return pair (rob_with_node, rob_without_node); max of each combination; single DFS pass
- **Binary Tree Cameras:** DP with 3 states: has camera, covered (no camera), not covered; post-order traversal
- **Matrix Chain Multiplication (Interval DP):** dp[i][j] = min cost to multiply matrices i to j; try every split point k; O(N³)
- **Palindrome Partitioning II (min cuts):** dp[i] = min cuts for s[0..i]; precompute isPalin[j][i]; for each i, if s[0..i] is palindrome dp[i]=0, else dp[i] = 1 + min(dp[j-1]) for all j where s[j..i] is palindrome
- **Burst Balloons:** Reverse: choose which balloon to burst LAST in range [l,r]; dp[l][r] = max coins

👉 **Practice Problems (LeetCode)**
- House Robber III (#337), Binary Tree Cameras (#968)
- Matrix Chain Multiplication (GeeksForGeeks), Burst Balloons (#312)

---

#### 📘 Core Subject: Full-Stack Deep Dive for Tech Interviews (Your Resume)
- **React reconciliation:** Virtual DOM diffing; same key = reuse node; different key = unmount + remount
- **React Hooks:** useState (re-render on state change), useEffect (side effects, deps array), useCallback (memoize function), useMemo (memoize value), useRef (persistent mutable ref without re-render), useContext (consume context without prop drilling)
- **Node.js Event Loop:** Call Stack → Event Queue → Microtask Queue (Promises) → setTimeout/setInterval; Promises execute before setTimeout callbacks
- **Express.js Middleware:** req, res, next; error middleware has 4 params (err, req, res, next); order matters
- **MongoDB Aggregation Pipeline:** $match (filter), $group (aggregate), $project (shape output), $sort, $limit, $lookup (JOIN equivalent)
- **WebSockets vs HTTP polling:** WebSocket: persistent bidirectional connection; polling: repeated HTTP requests (inefficient for real-time)

👉 **Interview Focus**
- Explain useEffect with cleanup function — when is cleanup called? (Before next effect run or component unmount)
- Node.js is single-threaded but handles concurrent requests — how? (Non-blocking I/O, Event Loop, libuv thread pool for I/O operations)
- You built Vasudha with Blockchain + React + Node — prepare to explain the full architecture and your specific contributions

---

#### 🧮 Aptitude — Targeted Revision + Vocabulary Final List
- Revise all error-logged topics from all 4 mocks
- Practice 15 problems from weakest category
- Memorize final 30 vocabulary words for verbal section

---

### DAY 35
---

#### 🔢 Coding / DSA — Revision Day + Mixed Problem Solving
- Solve 5 problems across all topics: 1 Array/Hashing + 1 Tree + 1 Graph + 1 DP + 1 Linked List
- Focus on MEDIUM difficulty — this is the level companies test at
- No theory reading today — full coding focus
- Time each problem: aim to solve medium in under 20-25 minutes

👉 **Practice Problems (LeetCode)**
- LRU Cache (#146) — review
- Binary Tree Right Side View (#199) — review
- Number of Islands (#200) — review
- Coin Change (#322) — review
- 3Sum (#15) — review

---

#### 📘 Core Subject: Resume Deep Dive — Project Architecture Prep
- For each of your 3 projects (Vasudha, SmartFlow, Samvidhan Path), prepare:
  - Architecture diagram (draw on paper): which components, how they communicate
  - Your specific contribution vs team contribution
  - Tech stack rationale: why did you choose React? why MongoDB? why Blockchain?
  - Problems you faced and exactly how you solved them
  - Performance improvements: any metrics? (reduced latency? improved accuracy?)
  - What would you do differently now?
  - What happens if the server goes down? (fault tolerance discussion)

👉 **The interviewer WILL dig into your resume projects — be ready to go deep, not just surface level**

---

#### 🧮 Aptitude — Company Mock #5 (Cognizant GenC Pattern)
- Cognizant: moderate aptitude + focus on communication + programming MCQs
- Solve full mock: 60 questions in 60 min
- After: finalize error log; any topic appearing in multiple mocks → do 20 more problems before Day 42

---

## ━━━━━━━━━━━━━━━━━━━━━━━━━━━
## WEEK 6 — Days 36–42
### Theme: Full Revision · Hard Problem Solving · HR Prep · Company-Specific Final Sprint
> This week: 40% hard coding / 30% mock tests / 30% HR/AI/ML/Resume — final consolidation
---

### DAY 36
---

#### 🔢 Coding / DSA — Hard Problem Solving Sprint (Arrays, Hashing, Strings)
- LeetCode Hard: Median of Two Sorted Arrays (#4)
- LeetCode Medium: Longest Palindromic Substring (#5) — expand around center + Manacher's concept
- LeetCode Medium: Minimum Size Subarray Sum (#209) — sliding window
- Revisit: Maximum Sliding Window (#239) — trace through deque solution from scratch
- LeetCode Hard: Trapping Rain Water — implement O(1) space two pointer solution cleanly

👉 **Goal:** Solve 3-4 problems in 2 hours; simulate interview environment (no editorial, no hints)

---

#### 📘 Core Subject: AI/ML Revision + DBMS SQL Sprint
- Rapid revision: AI/ML flashcards — bias-variance, precision-recall, LLM concepts, RAG
- SQL sprint: solve 10 LeetCode SQL problems in 1 hour (focus on window functions + joins + subqueries)
- Review Vasudha's drug withdrawal period calculation — can explain it as an ML/rules-based system?

---

#### 🧮 Aptitude — Company Paper: TCS NQT Full Mock (Final)
- 65 questions, 75 minutes
- TCS NQT coding section: 2 coding problems in C/Python; practice basic array/string in 30 min
- Mandatory review: all wrong answers before moving to Day 37

---

### DAY 37
---

#### 🔢 Coding / DSA — Hard Problem Solving Sprint (Trees + Graphs)
- LeetCode Hard: Serialize and Deserialize Binary Tree (#297) — implement cleanly
- LeetCode Hard: Word Ladder II (#126) — BFS + backtracking
- LeetCode Medium: Clone Graph (#133) — DFS + HashMap for visited nodes
- LeetCode Hard: Critical Connections in Network (#1192) — Tarjan's bridges
- Review: Maximum Path Sum in BT (#124) — trace through the negative-handling logic

👉 **Goal:** Attempt Hard problems with 30 min each; if stuck after 15 min, look only at hints (not full solution)

---

#### 📘 Core Subject: OS + CN Rapid Revision
- OS flashcards: all scheduling algorithms (FCFS, SJF, RR, Priority) — be able to draw Gantt chart in 2 min
- OS: Banker's Algorithm — solve one numerical end-to-end
- CN: Walk through "what happens when you type google.com" from memory (DNS, TCP, TLS, HTTP)
- CN: OSI model mnemonic — recite all 7 layers with protocol example each

---

#### 🧮 Aptitude — Infosys Previous Paper (Full Mock)
- Infosys: 80 questions across reasoning, quant, verbal in 95 minutes
- Infosys has puzzle-heavy reasoning section — practice Arrangements + Data Sufficiency

---

### DAY 38
---

#### 🔢 Coding / DSA — Hard DP Sprint
- LeetCode Hard: Burst Balloons (#312) — implement interval DP from scratch
- LeetCode Hard: Regular Expression Matching (#10) — DP with '.' and '*'
- LeetCode Medium: Longest Common Subsequence (#1143) — also print the LCS
- LeetCode Hard: Edit Distance (#72) — also reconstruct the operations
- Stock problem IV (#188) — at most K transactions: general state machine DP

👉 **Goal:** DP problems take longer — do 2-3 in 2 hours; focus on correctly setting up recurrence relation first

---

#### 📘 Core Subject: Practical AI Awareness + GitHub Portfolio Review
- Review your GitHub profile: all repos should have good README (tech stack, what it does, how to run)
- SmartFlow repo: prepare to discuss the TensorFlow model architecture and training data
- Vasudha: prepare Blockchain traceability explanation simply ("each transaction is immutably recorded on-chain")
- AI tools used: be ready to say "I use GitHub Copilot for boilerplate, but I review every suggestion"
- Cloud certifications (Azure DP-900, Oracle OCI): be able to explain what each covers

---

#### 🧮 Aptitude — Accenture Full Mock + Communication Round Prep
- Accenture communication assessment: read a paragraph aloud, answer questions in English
- Practice: read 2 technical paragraphs aloud; record yourself; check clarity, pronunciation, pace
- Accenture aptitude mock: 90 questions, 90 minutes

---

### DAY 39
---

#### 🔢 Coding / DSA — Mixed Hard Problems (Company Favorites)
- Amazon favorite: LRU Cache (#146), Merge K Sorted Lists (#23), Trapping Rain Water (#42)
- Google favorite: Word Ladder (#127), Serialize/Deserialize Tree (#297), Meeting Rooms II (#253)
- Microsoft favorite: Validate BST (#98), Clone Graph (#133), 3Sum Closest (#16)
- Infosys/TCS frequent: Fibonacci DP, Basic sorting, Binary search, Linked list reversal

👉 **Do 3-4 company-tagged problems from LeetCode Premium or GFG interview section**

---

#### 📘 Core Subject: HR Preparation — Self Introduction & STAR Stories
- **2-minute self-intro structure:**
  - Who you are: "I'm Dhairya Gothi, final year CS student at VIT Bhopal with a CGPA of 8.63"
  - Core skills: "My expertise spans Full-Stack Web Development with React/Node.js, Machine Learning with TensorFlow, and Cloud platforms"
  - Top achievement: "I recently won Smart India Hackathon 2025 as National Runner-Up, and I hold a published patent for an AI traffic management system"
  - Why here: "I'm excited about [Company Name] because [specific recent project or initiative of theirs]"

- **STAR Stories for each project:**
  - **Vasudha (SIH):** Situation: Drug traceability gap in India. Task: Build national-level monitoring ecosystem in 36 hours. Action: Architected Blockchain traceability for 6 stakeholders, built Smart MRL Engine for withdrawal periods, integrated React frontend. Result: 1st Runner-Up against 1000+ teams; solution presented to Government Ministry.
  - **SmartFlow (Patent):** Situation: Manual traffic management inefficient at intersections. Task: AI-driven real-time traffic system. Action: Built OpenCV vehicle detection, TensorFlow prediction model, Flask+React monitoring dashboard. Result: Published patent by Government of India.
  - **Samvidhan Path:** Situation: Constitutional education is inaccessible. Task: Build interactive learning platform. Action: Built REST API backend with Express.js, MongoDB, dynamic quiz/timeline modules. Result: Production-deployed at samvidhan-path.vercel.app.

---

#### 🧮 Aptitude — Wipro NLTH Full Mock + Essay Practice
- Wipro mock: 70 questions in 70 min
- Essay writing: "The Role of AI in Healthcare" — 200 words, 15 minutes
- Essay tips: Introduction (define topic) → 2 body paragraphs (pros/cons or aspects) → Conclusion (balanced view)

---

### DAY 40
---

#### 🔢 Coding / DSA — 2 Full LeetCode Timed Mocks
- **Mock 1 (90 min):** 3 problems: 1 Easy + 1 Medium + 1 Medium; simulate OA environment
- **Mock 2 (90 min):** 3 problems: 1 Medium + 1 Medium + 1 Hard; push yourself
- No editorial assistance during mock; after: review and understand every solution
- Track: time to solve each, bugs made, edge cases missed

👉 **Use LeetCode's "Weekly Contest" archive or set up a custom contest with random problems**

---

#### 📘 Core Subject: HR — Behavioral Questions (Prepare Answers)
- "Tell me about a time you led a team" → Blockchain Club VITB lead, SIH team of 4, GSSoC mentor of 100+
- "Tell me about a failure or a mistake" → Give a real technical mistake (wrong architecture choice) + what you learned
- "Why this company?" → Research the company's recent projects; TCS digital transformation; Infosys Cobalt (cloud); Wipro FullStride Cloud
- "Where do you see yourself in 5 years?" → Grow from SDE to senior/tech lead; contribute to impactful products at scale
- "How do you handle tight deadlines?" → SIH: 36-hour hackathon with production-grade system delivered
- "What is your greatest strength?" → Problem-solving + quick learning; back with patent + SIH story
- Salary negotiation basics: research market rate (Glassdoor, Levels.fyi for freshers at target companies)

---

#### 🧮 Aptitude — HackerRank Company Test Kit Practice
- TCS CodeVita preparation: focus on algorithmic problems; TCS NQT coding section
- Infosys HackerRank InfyTQ preparation
- Practice submitting solutions on HackerRank interface (different from LeetCode)

---

### DAY 41
---

#### 🔢 Coding / DSA — Final Weak Areas Sprint
- Identify: which DSA topic had most errors in the past 6 weeks?
- Spend 1.5 hours solving 5 problems from that topic
- Revisit: any LeetCode problem you couldn't solve — look at solution, understand it, code it from scratch without looking

---

#### 📘 Core Subject: Communication Round Prep + GD (Group Discussion) Topics
- Common GD/JAM topics at Accenture/Wipro/Capgemini:
  - "AI will replace software engineers" — practice 2 min structured response
  - "Work from home vs office" — both sides
  - "Is coding important in the age of no-code tools?" — especially relevant for you
- Speaking tips: Initiate if you have a clear point; use data/examples; don't just agree with everyone; end with a synthesis

---

#### 🧮 Aptitude — Final Revision + All Error Logs Review
- Go through all 6 weeks of error logs from all mocks
- Categorize remaining weak areas
- Do 10 final problems from each weak area
- Goal: no topic should have >30% wrong rate going into Day 42

---

### DAY 42
---

#### 🔢 Coding / DSA — Final Mock Contest
- **Final LeetCode/HackerRank 2-hour mock contest**
- 3 problems: Easy (warm up) + Medium (main test) + Medium-Hard (stretch)
- After contest: review, document what you did well and what slipped

---

#### 📘 Core Subject: Final Full-Circle Revision (30 min rapid fire)
- OS: 3 scheduling numericals (FCFS, SJF, RR) — solve in 15 min
- DBMS: Write 5 SQL queries without reference (joins, window functions, subquery)
- CN: Recite OSI model + TCP 3-way handshake from memory
- OOP: Write Singleton + Factory + Observer patterns from scratch
- AI/ML: Explain LLM + RAG + Transformer in 60 seconds each

---

#### 🧮 Aptitude — Final Day: Confidence Drill
- Solve 20 questions — all topics, 15 minutes
- Target: 18/20 correct at this pace
- After: you are placement-ready

---

## ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## ━━━━━━━━━━━━━━━━━━━━━━━━━━━
## WEEK 7 — Days 43–45
### Theme: Final Polish · Light Revision · Confidence Boost
> This week: 30% coding / 30% theory / 40% mock + HR + confidence
---

### DAY 43
---

#### 🔢 Coding / DSA — Mixed Medium Set
- Solve 4 medium problems: 1 array/string, 1 tree, 1 graph, 1 DP
- Focus on clean code + edge cases
- Time limit: 25 min per problem

👉 **Interview Focus**
- Explain approach before coding
- State time + space complexity clearly

---

#### 📘 Core Subject: Core CS Rapid Fire
- OS: scheduling + deadlock quick recap
- DBMS: 5 SQL queries from memory
- CN: OSI + TCP handshake in 2 minutes
- OOP: 4 pillars with one example each

---

#### 🧮 Aptitude — Full Mock #6 (Final)
- 40 questions in 40 minutes
- Analyze errors and note final weak areas

---

### DAY 44
---

#### 🔢 Coding / DSA — Weak Area Repair
- Pick the single weakest topic from last mocks
- Solve 5 problems from that topic
- Revisit 1 previously unsolved problem and finish it

---

#### 📘 Core Subject: HR + Communication Sprint
- 30-sec intro + 1-min intro
- STAR story for 2 projects
- Why this company + why this role

---

#### 🧮 Aptitude — Speed Drill
- 20 questions in 15 minutes
- Target 18+ correct

---

### DAY 45
---

#### 🔢 Coding / DSA — Final Mock + Review
- 2-hour mock (3 problems)
- Post-mock: list 5 mistakes to avoid

---

#### 📘 Core Subject: Resume + AI/ML Recap
- Resume: 5-impact bullets + final polish
- AI/ML: 10-minute recap (LLM, RAG, metrics, bias)

---

#### 🧮 Aptitude — Confidence Drill
- 15 quick questions to finish strong

---

## ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## 📊 SUMMARY: WHAT YOU COVER IN 45 DAYS

| Domain | Topics Covered |
|--------|---------------|
| DSA/Coding | Arrays, Strings, Two Pointers, Sliding Window, Prefix Sum, Hashing, Bit Manipulation, Sorting, Binary Search, BS on Answers, Stacks (Monotonic), Queues, Heaps, Linked Lists (all), Trees (all traversals, properties, views, BST), Graphs (BFS, DFS, Topo Sort, Dijkstra, Bellman-Ford, Floyd-Warshall, DSU, MST, Bridges, SCCs), Backtracking (all patterns), Tries, DP (1D, 2D, Knapsack, String DP, Stock DP, Tree DP, Interval DP) |
| OS | Processes vs Threads, PCB, Scheduling (all algorithms + numericals), Synchronization, Deadlocks + Banker's, Memory Management, Page Replacement, File Systems, System Calls |
| DBMS | ER Model, Keys, Normalization (1NF-BCNF), SQL (all), Window Functions, Transactions, ACID, Isolation Levels, Indexing |
| CN | OSI + TCP/IP, TCP vs UDP, 3-way handshake, IP/Subnetting/NAT, DNS/HTTP/HTTPS/TLS, Routing, ARP, Error Detection, Firewall/VPN |
| OOP | 4 Pillars, Virtual Functions, SOLID, Design Patterns (Singleton, Factory, Observer, Strategy, Decorator) |
| SE | SDLC, Agile/Scrum, Testing types, CI/CD, Git workflow, REST APIs, JWT, OAuth, MVC |
| System Design | Scalability, Load Balancing, Caching, CAP Theorem, Sharding, Microservices, Message Queues, LLD (URL Shortener, Parking Lot, Rate Limiter) |
| AI/ML | Supervised/Unsupervised/RL, Key algorithms, Neural Networks, Backprop, Evaluation Metrics, LLMs, Transformers, BERT vs GPT, RAG, Prompt Engineering, Responsible AI |
| Aptitude | Full quant (all topics), Logical reasoning (all types), Verbal ability (all types), 5+ full company mocks |
| HR | Self-intro (multiple versions), STAR stories (3 projects), Behavioral questions, GD prep |

---

> **Remember:** Your published patent and SIH Runner-Up are rare at fresher level. Every interview, mention at least one. Let your projects speak first, then your skills.
