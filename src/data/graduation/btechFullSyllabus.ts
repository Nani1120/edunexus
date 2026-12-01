import { StudyMaterial, Subject } from '../../types';

export const BTECH_GRAD_SUBJECTS: Subject[] = [
  {
    id: 'sub-grad-btech-cse-core',
    code: 'CS-FULL',
    name: 'B.Tech CSE/IT Complete Core (DSA, OS, DBMS, CN, CD, SE)',
    category: 'btech',
    branchOrStream: 'CSE / IT',
    semesterOrClass: 'Semesters 3–7',
    description: 'Full 5-Unit University Syllabus: Trees/Graphs/DP, OS Scheduling/Deadlocks/Virtual Memory, DBMS Normalization/ACID, Networks TCP/IP & Compiler Design.',
    iconName: 'Cpu',
    colorScheme: 'from-blue-600 to-indigo-700',
    totalChapters: 25,
    totalMaterials: 12,
    progressPercent: 75
  },
  {
    id: 'sub-grad-btech-ece-core',
    code: 'EC-FULL',
    name: 'B.Tech ECE Complete Core (Signals, EDC, Digital, 8086, VLSI)',
    category: 'btech',
    branchOrStream: 'ECE',
    semesterOrClass: 'Semesters 3–7',
    description: 'Full 5-Unit University Syllabus: Fourier/Laplace/Z-Transforms, BJT/MOSFET Amplifiers, K-Maps & FSMs, 8086 Assembly & CMOS VLSI Design.',
    iconName: 'Activity',
    colorScheme: 'from-amber-600 to-orange-700',
    totalChapters: 20,
    totalMaterials: 8,
    progressPercent: 60
  }
];

export const BTECH_FULL_SYLLABUS_MATERIALS: StudyMaterial[] = [
  {
    id: 'mat-grad-btech-m1m2-full',
    title: 'B.Tech 1st Year Full Syllabus: Engineering Mathematics I & II (Units 1 to 5 Complete)',
    description: 'Complete 5-unit university syllabus covering Linear Algebra, Eigenvalues, Mean Value Theorems, Multivariable Calculus, ODEs, PDEs, Vector Calculus & Laplace/Fourier Transforms with solved numericals.',
    category: 'btech',
    boardOrUniversity: 'JNTU / OU / VTU / Anna Univ / AKTU / Autonomous',
    course: 'B.Tech 1st Year (All Branches)',
    branchOrStream: 'Common (Sem 1 & 2)',
    semester: 1,
    subjectId: 'sub-btech-sem1-math',
    subjectName: 'Engineering Mathematics I & II (All Branches)',
    chapterTitle: 'Complete Units 1–5 Master Syllabus',
    materialType: 'pdf_notes',
    language: 'en',
    readTimeMinutes: 55,
    pageCount: 78,
    uploadDate: '2026-11-30',
    tags: ['Graduation', 'BTech', 'FullSyllabus', 'EnggMaths', 'Units1to5', 'Sem1', 'Sem2'],
    authorOrSource: 'EduNexus Engineering Mathematics Board',
    verificationStatus: 'official',
    isPremiumOnly: false,
    viewsCount: 12450,
    downloadsCount: 6820,
    bookmarksCount: 3410,
    contentBody: `# B.Tech Engineering Mathematics I & II — Complete Full-Syllabus Notes (Units 1–5)

## UNIT 1: Linear Algebra — Matrices, Rank & Eigen Systems
### 1.1 Rank of a Matrix & Echelon Form
The **rank** of a matrix A (denoted rho(A)) is the maximum number of linearly independent rows or columns.
- **Row Echelon Form (REF):** Reduced using elementary row transformations (R_i <-> R_j, R_i -> k R_i, R_i -> R_i + k R_j). Number of non-zero rows = Rank.
- **Normal Form (Canonical Form):** Reduce [A] to [I_r  0 ; 0  0] using both row and column operations.

### 1.2 Consistency of Linear System AX = B (Rouche-Capelli Theorem)
- **Consistent (Unique Solution):** rho(A) = rho([A|B]) = n (number of unknowns).
- **Consistent (Infinite Solutions):** rho(A) = rho([A|B]) < n. Let k = n - r free variables.
- **Inconsistent (No Solution):** rho(A) != rho([A|B]).
- **Homogeneous System (AX = 0):** Always consistent. Trivial solution (X = 0) if rho(A) = n; Non-trivial infinite solutions if rho(A) < n.

### 1.3 Eigenvalues, Eigenvectors & Cayley-Hamilton Theorem
- Characteristic equation: det(A - lambda * I) = 0.
- For each eigenvalue lambda_i, solve (A - lambda_i * I)X = 0 to get eigenvector X_i.
- **Cayley-Hamilton Theorem:** Every square matrix satisfies its own characteristic polynomial. Used to compute A^(-1) and higher powers A^4, A^5 without matrix multiplication.
- **Quadratic Form to Canonical Form:** Diagonalize symmetric matrix A via orthogonal transformation X = P Y where P is modal matrix of normalized eigenvectors. Signature = p - q; Index = p (positive eigenvalues).

---

## UNIT 2: Differential & Multivariable Calculus
### 2.1 Mean Value Theorems
1. **Rolle's Theorem:** If f(x) is continuous on [a,b], differentiable on (a,b), and f(a) = f(b), there exists c in (a,b) such that f'(c) = 0.
2. **Lagrange's Mean Value Theorem (LMVT):** f'(c) = [f(b) - f(a)] / (b - a).
3. **Cauchy's Mean Value Theorem:** [f(b) - f(a)] / [g(b) - g(a)] = f'(c) / g'(c).
4. **Taylor's & Maclaurin's Series:**
   f(x) = f(0) + x f'(0) + (x^2 / 2!) f''(0) + (x^3 / 3!) f'''(0) + ...

### 2.2 Partial Derivatives, Euler's Theorem & Jacobians
- **Euler's Theorem for Homogeneous Functions of degree n:**
  x (df/dx) + y (df/dy) = n f
- **Jacobian:** J(u, v / x, y) = det([[du/dx, du/dy], [dv/dx, dv/dy]]).
  - Property: J * J' = 1. If J = 0, u and v are functionally dependent.
- **Maxima & Minima of f(x, y):**
  1. Solve f_x = 0 and f_y = 0 for stationary points.
  2. Compute r = f_xx, s = f_xy, t = f_yy.
  3. If rt - s^2 > 0 and r > 0 -> **Local Minimum**.
  4. If rt - s^2 > 0 and r < 0 -> **Local Maximum**.
  5. If rt - s^2 < 0 -> **Saddle Point**.
- **Lagrange's Method of Undetermined Multipliers:** To optimize f(x,y,z) subject to g(x,y,z) = 0, construct F = f + lambda * g and solve F_x = F_y = F_z = 0 with g = 0.

---

## UNIT 3: Ordinary & Partial Differential Equations (ODEs & PDEs)
### 3.1 First-Order ODEs
- **Exact Differential Equation (M dx + N dy = 0):** Condition dM/dy = dN/dx. Solution: integral(M dx, y const) + integral(terms of N free from x) dy = C.
- **Linear ODE (dy/dx + P(x)y = Q(x)):** Integrating Factor IF = exp(integral P dx). Solution: y * IF = integral(Q * IF dx) + C.
- **Bernoulli's Equation:** dy/dx + Py = Q y^n -> Divide by y^n and substitute z = y^(1-n).

### 3.2 Higher-Order Linear ODEs with Constant Coefficients
Equation: f(D)y = Q(x), where D = d/dx. Total Solution: y = CF + PI.
- **Complementary Function (CF):** Solve auxiliary equation f(m) = 0:
  - Real distinct roots m1, m2 -> C1 e^(m1 x) + C2 e^(m2 x)
  - Equal roots m1 = m2 = m -> (C1 + C2 x) e^(mx)
  - Complex roots alpha +/- i*beta -> e^(alpha x) [C1 cos(beta x) + C2 sin(beta x)]
- **Particular Integral (PI) Shortcuts:**
  - For Q(x) = e^(ax): Replace D with a (if f(a)=0, multiply by x and differentiate f(D)).
  - For Q(x) = sin(ax) or cos(ax): Replace D^2 with -a^2.
  - Variation of Parameters: PI = u y1 + v y2 where W = y1 y2' - y2 y1' (Wronskian).

---

## UNIT 4: Multiple Integrals & Vector Calculus Theorems
### 4.1 Double & Triple Integrals
- **Change of Order of Integration:** Sketch region R, switch dx dy <-> dy dx with updated limits.
- **Polar Transformation:** x = r cos(theta), y = r sin(theta), dx dy = r dr d(theta).
- **Volume of Solid:** V = triple integral dz dy dx.

### 4.2 Vector Differential Operators
- **Gradient:** grad(phi) = i (dphi/dx) + j (dphi/dy) + k (dphi/dz) (gives normal vector to surface).
- **Divergence:** div(F) = del . F = dF1/dx + dF2/dy + dF3/dz (Solenoidal if div F = 0).
- **Curl:** curl(F) = del x F (Irrotational / Conservative if curl F = 0).

### 4.3 Integral Theorems (Most Important 10-Mark Exam Proofs)
1. **Green's Theorem (2D Plane):** integral_C (M dx + N dy) = double_integral_R (dN/dx - dM/dy) dx dy.
2. **Stokes' Theorem (Surface to Curve):** integral_C F . dr = double_integral_S (curl F) . n dS.
3. **Gauss Divergence Theorem (Volume to Closed Surface):** double_integral_S F . n dS = triple_integral_V (div F) dV.

---

## UNIT 5: Laplace & Fourier Transforms
### 5.1 Laplace Transform Formulas
L{f(t)} = F(s) = integral_0^infinity e^(-st) f(t) dt.
- L{1} = 1/s ; L{t^n} = n! / s^(n+1)
- L{e^(at)} = 1 / (s - a)
- L{sin(at)} = a / (s^2 + a^2) ; L{cos(at)} = s / (s^2 + a^2)
- **First Shifting Theorem:** L{e^(at) f(t)} = F(s - a).
- **Derivative Property:** L{y''(t)} = s^2 Y(s) - s y(0) - y'(0).
- **Convolution Theorem:** L^-1{F(s)G(s)} = integral_0^t f(u) g(t - u) du.

### 5.2 Important University Exam Questions (2-Mark & 10-Mark)
1. *(10M)* Diagonalize matrix A = [[1, 1, 3], [1, 5, 1], [3, 1, 1]] using orthogonal transformation.
2. *(10M)* Verify Green's Theorem in the plane for integral((x^2 - y^2)dx + 2xy dy) over square bounded by x=0, x=a, y=0, y=a.
3. *(10M)* Solve y'' + 4y = tan(2x) using the Method of Variation of Parameters.
4. *(10M)* Solve IVP: y'' + 2y' + 5y = e^(-t) sin(t), y(0)=0, y'(0)=1 using Laplace Transforms.
`
  },
  {
    id: 'mat-grad-btech-cse-dsa-full',
    title: 'B.Tech CSE/IT Full Syllabus: Data Structures & Algorithms (Units 1 to 5 Complete)',
    description: 'Complete 5-unit graduation notes: Asymptotic Analysis & Recurrences, Stacks/Queues/Linked Lists, AVL/Red-Black/B-Trees, Hashing & Heaps, Graphs & Dynamic Programming with full code.',
    category: 'btech',
    boardOrUniversity: 'JNTU / VTU / Anna Univ / GATE CS',
    course: 'B.Tech CSE / IT',
    branchOrStream: 'CSE / IT',
    semester: 3,
    subjectId: 'sub-btech-cse-dsa',
    subjectName: 'Data Structures & Algorithms',
    chapterTitle: 'Complete Units 1–5 Full Syllabus',
    materialType: 'pdf_notes',
    language: 'en',
    readTimeMinutes: 60,
    pageCount: 84,
    uploadDate: '2026-11-30',
    tags: ['Graduation', 'BTech', 'CSE', 'DSA', 'FullSyllabus', 'Trees', 'Graphs', 'DP'],
    authorOrSource: 'Prof. R. Narayana & GATE CS Panel',
    verificationStatus: 'official',
    isPremiumOnly: false,
    viewsCount: 15820,
    downloadsCount: 8410,
    bookmarksCount: 4120,
    contentBody: `# Data Structures & Algorithms — Complete Graduation Full Syllabus (Units 1–5)

## UNIT 1: Algorithm Analysis, Recursion & Linear Structures
### 1.1 Asymptotic Notations
- **Big-O (Upper Bound):** f(n) = O(g(n)) if 0 <= f(n) <= c*g(n) for all n >= n0.
- **Big-Omega (Lower Bound):** f(n) = Omega(g(n)) if f(n) >= c*g(n) >= 0.
- **Theta (Tight Bound):** f(n) = Theta(g(n)) if both O and Omega hold.
- **Master Theorem:** For T(n) = aT(n/b) + f(n), compare f(n) against n^(log_b a).

### 1.2 Linked Lists, Stacks & Queues
- **Singly vs Doubly vs Circular Linked List:** O(1) insertion/deletion at head; O(n) search.
- **Stack Applications:** Function Call Stack, Infix-to-Postfix conversion, Balanced Parentheses, Stock Span / Monotonic Stack.
- **Circular Queue:** Full when (rear + 1) % size == front; Empty when front == -1.

---

## UNIT 2: Sorting, Searching & Hashing
### 2.1 Sorting Algorithms Complexity Table
- **Merge Sort:** Time O(n log n) always, Space O(n), Stable = Yes.
- **Quick Sort:** Average O(n log n), Worst O(n^2) (sorted input without randomized pivot), Space O(log n), In-place = Yes.
- **Heap Sort:** Time O(n log n) always, Space O(1), In-place = Yes, Stable = No.
- **Counting / Radix Sort:** O(n + k) linear non-comparison sort.

### 2.2 Hashing & Collision Resolution
- **Open Addressing:** Linear Probing h(k, i) = (h'(k) + i) % m (Primary Clustering); Quadratic Probing (Secondary Clustering); Double Hashing h(k,i) = (h1(k) + i*h2(k)) % m.
- **Separate Chaining:** Each bucket holds a linked list. Expected search time = O(1 + alpha), where load factor alpha = n/m.

---

## UNIT 3: Non-Linear Trees (BST, AVL, Red-Black, B-Trees)
### 3.1 Binary Search Trees (BST)
- Inorder traversal yields elements in **sorted ascending order**.
- Deletion cases: Leaf node (remove), 1 child (bypass), 2 children (replace with Inorder Successor or Predecessor).

### 3.2 AVL Trees (Height-Balanced BST)
- Balance Factor BF(u) = height(u.left) - height(u.right) must be in {-1, 0, +1}.
- **Rotations:** LL (Right Rotate), RR (Left Rotate), LR (Left on child + Right on root), RL (Right on child + Left on root).
- Minimum nodes in AVL tree of height h: N(h) = N(h-1) + N(h-2) + 1 (Fibonacci bound -> height is strictly O(log n)).

### 3.3 B-Trees & B+ Trees (Disk Indexing)
- A B-Tree of order m: Every node has at most m children and at least ceil(m/2) children (except root). All leaves are at the **same depth**.
- In **B+ Trees**, actual data pointers reside ONLY in leaf nodes, and leaves are linked sequentially for fast range queries!

---

## UNIT 4: Graph Algorithms & Shortest Paths
### 4.1 Graph Traversals
- **BFS (Queue):** Finds shortest path in **unweighted** graphs. Time: O(V + E).
- **DFS (Stack/Recursion):** Used for Cycle Detection, Topological Sort (Kahn's or DFS finish time), Strongly Connected Components (Kosaraju / Tarjan).

### 4.2 Minimum Spanning Tree (MST)
- **Kruskal's Algorithm:** Sort edges by weight, greedily pick edges without cycles using **Disjoint Set Union (Union-Find with Path Compression)**. Time: O(E log E).
- **Prim's Algorithm:** Grow MST from a start vertex using a Min-Heap. Time: O((V + E) log V).

### 4.3 Shortest Paths
- **Dijkstra's Algorithm:** Greedy single-source shortest path for **non-negative** edge weights. O((V + E) log V).
- **Bellman-Ford Algorithm:** Handles **negative weights**, relaxes all E edges V-1 times. Detects negative weight cycles on V-th pass. Time: O(V * E).
- **Floyd-Warshall:** All-pairs shortest path via DP: dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j]). Time: O(V^3).

---

## UNIT 5: Dynamic Programming, Greedy & Backtracking
### 5.1 Dynamic Programming (Optimal Substructure + Overlapping Subproblems)
1. **0/1 Knapsack:** dp[i][w] = max(dp[i-1][w], val[i] + dp[i-1][w - wt[i]]).
2. **Longest Common Subsequence (LCS):** If s1[i]==s2[j], 1 + dp[i-1][j-1]; else max(dp[i-1][j], dp[i][j-1]).
3. **Matrix Chain Multiplication:** dp[i][j] = min_k (dp[i][k] + dp[k+1][j] + p[i-1]*p[k]*p[j]).

### 5.2 Backtracking & NP-Completeness
- **N-Queens & Graph Coloring:** State-space tree pruning when constraints fail.
- **P vs NP:** P (polynomial solvable), NP (polynomial verifiable), NP-Complete (SAT, 3-SAT, TSP decision, Clique, Vertex Cover).

### 5.3 University Exam Practice Set
1. *(10M)* Construct an AVL tree by inserting keys: 14, 17, 11, 7, 53, 4, 13, 12, 8, 60. Show every rotation step clearly.
2. *(10M)* Trace Dijkstra's algorithm and Kruskal's MST on a 6-vertex weighted graph.
3. *(10M)* Compare B-Tree vs B+ Tree and explain deletion in a B-Tree of order 5.
`
  },
  {
    id: 'mat-grad-btech-os-dbms-cn-full',
    title: 'B.Tech CSE/IT Full Syllabus: Operating Systems, DBMS & Computer Networks (Complete)',
    description: 'Comprehensive graduation notes covering CPU Scheduling, Deadlocks, Virtual Memory, Relational Algebra, SQL, BCNF Normalization, ACID Transactions, OSI/TCP-IP, Subnetting & Routing.',
    category: 'btech',
    boardOrUniversity: 'JNTU / OU / VTU / Anna Univ / GATE',
    course: 'B.Tech CSE / IT',
    branchOrStream: 'CSE / IT',
    semester: 5,
    subjectId: 'sub-grad-btech-cse-core',
    subjectName: 'B.Tech CSE/IT Complete Core (DSA, OS, DBMS, CN, CD, SE)',
    chapterTitle: 'OS, DBMS & CN Full University Notes',
    materialType: 'pdf_notes',
    language: 'en',
    readTimeMinutes: 65,
    pageCount: 92,
    uploadDate: '2026-11-30',
    tags: ['OperatingSystems', 'DBMS', 'ComputerNetworks', 'FullSyllabus', 'BTech', 'GATE'],
    authorOrSource: 'EduNexus Computer Science Faculty',
    verificationStatus: 'official',
    isPremiumOnly: false,
    viewsCount: 11240,
    downloadsCount: 5980,
    bookmarksCount: 2890,
    contentBody: `# B.Tech Core Systems Bundle: OS, DBMS & Computer Networks — Complete Syllabus

## PART I: OPERATING SYSTEMS (UNITS 1–5)
### Unit 1: Process Management & CPU Scheduling
- **Process States:** New -> Ready -> Running -> Waiting/Blocked -> Terminated.
- **PCB (Process Control Block):** Stores PID, Program Counter, CPU Registers, Scheduling info, Open File Descriptors.
- **Scheduling Algorithms:**
  - **FCFS:** Non-preemptive, suffers from Convoy Effect.
  - **SJF / SRTF:** Provably minimum average waiting time; risks starvation.
  - **Round Robin (RR):** Preemptive with time quantum q. Good response time.
  - **Calculations:** Turnaround Time (TAT) = Completion - Arrival; Waiting Time (WT) = TAT - Burst.

### Unit 2: Synchronization & Deadlocks
- **Critical Section Requirements:** Mutual Exclusion, Progress, Bounded Waiting.
- **Semaphores:** wait(S) and signal(S) atomic operations. Classic problems: Producer-Consumer, Readers-Writers, Dining Philosophers.
- **Deadlock Coffman Conditions:** Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait.
- **Banker's Algorithm:** Need[i] = Max[i] - Allocation[i]. Process can run if Need[i] <= Work; then Work += Allocation[i].

### Unit 3: Memory Management & Virtual Memory
- **Paging:** Logical address = (Page Number p, Offset d). Frame size = Page size. Avoids external fragmentation.
- **TLB Hit Ratio:** Effective Access Time (EAT) = h*(c + m) + (1 - h)*(c + 2m).
- **Page Replacement Algorithms:** FIFO (suffers from Belady's Anomaly), Optimal (theoretical best), LRU (Least Recently Used).
- **Thrashing:** Excessive paging activity when working set exceeds available physical frames.

---

## PART II: DATABASE MANAGEMENT SYSTEMS (UNITS 1–5)
### Unit 1: ER Model & Relational Algebra
- Entity types (Strong vs Weak), Cardinality (1:1, 1:N, M:N).
- Relational Algebra: Selection (sigma), Projection (pi), Union (U), Set Difference (-), Cartesian Product (x), Join (|><|).

### Unit 2: SQL & Normalization Theory
- **Normal Forms:**
  - **1NF:** Atomic values, no repeating groups.
  - **2NF:** In 1NF + No Partial Dependency (non-prime attribute depending on proper subset of candidate key).
  - **3NF:** In 2NF + No Transitive Dependency (A -> B -> C where B is non-key).
  - **BCNF:** For every non-trivial FD X -> Y, X MUST be a Superkey.
- **Lossless Join Decomposition:** R1 intersect R2 must be a superkey of either R1 or R2.

### Unit 3: Transactions & Concurrency Control
- **ACID Properties:** Atomicity (All or nothing), Consistency, Isolation, Durability.
- **Conflict Serializability:** Build Precedence Graph (edges Ti -> Tj for conflicting R-W, W-R, W-W on same data item). Serializable iff graph is acyclic!
- **Two-Phase Locking (2PL):** Growing phase (acquire locks) + Shrinking phase (release locks). Strict 2PL holds exclusive locks until commit/abort (prevents cascading rollbacks).

---

## PART III: COMPUTER NETWORKS (UNITS 1–5)
### Unit 1: OSI & TCP/IP Layers + Data Link Control
- **7 Layers:** Physical, Data Link, Network, Transport, Session, Presentation, Application.
- **Error Detection:** CRC (Cyclic Redundancy Check) using modulo-2 polynomial division.
- **ARQ Protocols:** Stop-and-Wait (Efficiency = 1/(1+2a)), Go-Back-N (Window <= 2^k - 1), Selective Repeat (Window <= 2^(k-1)).

### Unit 2: Network Layer & IP Subnetting
- **IPv4 Classful Ranges:** A (0-127), B (128-191), C (192-223).
- **CIDR Subnetting:** Host count = 2^(32 - prefix) - 2.
- **Routing:** Distance Vector (Bellman-Ford / RIP) vs Link State (Dijkstra / OSPF).

### Unit 3: Transport Layer (TCP & UDP)
- **TCP 3-Way Handshake:** SYN -> SYN-ACK -> ACK.
- **Congestion Control:** Slow Start (exponential growth cwnd *= 2 per RTT), Congestion Avoidance (AIMD linear cwnd += 1), Fast Retransmit (3 duplicate ACKs).
`
  },
  {
    id: 'mat-grad-btech-ai-ml-full',
    title: 'B.Tech AI & Data Science Full Syllabus: Machine Learning, Deep Learning & NLP (Units 1–5)',
    description: 'Complete graduation syllabus: Gradient Descent, Regularization (L1/L2), Decision Trees/Entropy, SVM Kernels, PCA, Backpropagation, CNNs, Transformers & Attention with Python code.',
    category: 'btech',
    boardOrUniversity: 'JNTU / VTU / IIT / Autonomous AI & DS',
    course: 'B.Tech AI & Data Science',
    branchOrStream: 'AI & Data Science',
    semester: 6,
    subjectId: 'sub-btech-ai-ml',
    subjectName: 'Machine Learning & Deep Learning',
    chapterTitle: 'Complete Units 1–5 AI & ML Syllabus',
    materialType: 'pdf_notes',
    language: 'en',
    readTimeMinutes: 50,
    pageCount: 68,
    uploadDate: '2026-11-30',
    tags: ['AI', 'MachineLearning', 'DeepLearning', 'Transformers', 'FullSyllabus', 'BTech'],
    authorOrSource: 'EduNexus AI Research & Curriculum Lab',
    verificationStatus: 'official',
    isPremiumOnly: false,
    viewsCount: 9120,
    downloadsCount: 4830,
    bookmarksCount: 2510,
    contentBody: `# B.Tech AI & Data Science — Complete Full-Syllabus Notes (Units 1–5)

## UNIT 1: Foundations of Machine Learning & Regression
- **Supervised vs Unsupervised vs Reinforcement Learning.**
- **Bias-Variance Tradeoff:** Total Error = Bias^2 + Variance + Irreducible Noise.
  - High Bias = Underfitting; High Variance = Overfitting.
- **Linear Regression & Cost Function (MSE):**
  J(theta) = (1/2m) * sum((h_theta(x^(i)) - y^(i))^2).
- **Gradient Descent Update:** theta_j := theta_j - alpha * (dJ / d(theta_j)).
- **Regularization:** Ridge (L2 penalty lambda * sum(w^2)) shrinks weights smoothly; Lasso (L1 penalty lambda * sum(|w|)) produces sparse feature selection.

## UNIT 2: Classification Algorithms & Ensemble Methods
- **Logistic Regression:** Sigmoid sigma(z) = 1 / (1 + e^(-z)); Binary Cross-Entropy Log Loss.
- **Decision Trees (ID3 / CART):**
  - Entropy H(S) = - sum(p_i * log2(p_i)).
  - Information Gain = H(Parent) - Weighted Avg H(Children).
  - Gini Impurity = 1 - sum(p_i^2).
- **Random Forest (Bagging) vs XGBoost (Gradient Boosting):** Bagging reduces variance via parallel trees; Boosting reduces bias sequentially on residual errors.
- **Support Vector Machines (SVM):** Maximizes margin 2 / ||w||. Kernel Trick K(x, z) = phi(x).phi(z) (RBF, Polynomial) handles non-linear separation.

## UNIT 3: Unsupervised Learning & Dimensionality Reduction
- **K-Means Clustering:** Assign points to nearest centroid -> Recompute centroid mean. Use Elbow Method / Silhouette Score for K.
- **Principal Component Analysis (PCA):** Compute Covariance Matrix -> Find Eigenvectors -> Project onto top k eigenvectors capturing max variance.

## UNIT 4: Neural Networks & Convolutional Networks (CNNs)
- **Backpropagation:** Chain rule propagating loss gradients from output layer backward to update weights.
- **Activation Functions:** ReLU max(0, x) solves vanishing gradient; Softmax converts logits to probability distribution.
- **CNN Architecture:** Convolution layers (feature extraction) -> Batch Norm -> ReLU -> Max Pooling (downsampling) -> Fully Connected Classifier.

## UNIT 5: Sequence Models, Transformers & Generative AI
- **RNN & LSTM:** Gates (Forget, Input, Output) with cell state memory mitigate vanishing gradients over long sequences.
- **Self-Attention Mechanism (Vaswani et al.):**
  Attention(Q, K, V) = softmax((Q * K^T) / sqrt(d_k)) * V
- **Evaluation Metrics:** Accuracy, Precision = TP/(TP+FP), Recall = TP/(TP+FN), F1 = 2PR/(P+R), ROC-AUC.
`
  },
  {
    id: 'mat-grad-btech-ece-eee-mech-civil-full',
    title: 'B.Tech Core Branches Master Syllabus: ECE, EEE, Mechanical & Civil (Units 1–5)',
    description: 'Complete multi-branch engineering graduation syllabus: ECE (Signals, 8086, VLSI), EEE (Machines, Control Systems, Bode Plots), Mechanical (Thermo, SOM, Mohr Circle), Civil (RCC IS 456, Geotech).',
    category: 'btech',
    boardOrUniversity: 'JNTU / VTU / Anna Univ / GATE',
    course: 'B.Tech ECE / EEE / MECH / CIVIL',
    branchOrStream: 'ECE / EEE / MECH / CIVIL',
    semester: 4,
    subjectId: 'sub-grad-btech-ece-core',
    subjectName: 'B.Tech ECE Complete Core (Signals, EDC, Digital, 8086, VLSI)',
    chapterTitle: 'Core Engineering Branches Units 1–5',
    materialType: 'pdf_notes',
    language: 'en',
    readTimeMinutes: 60,
    pageCount: 86,
    uploadDate: '2026-11-30',
    tags: ['ECE', 'EEE', 'Mechanical', 'Civil', 'FullSyllabus', 'BTech', 'GATE'],
    authorOrSource: 'EduNexus Multi-Disciplinary Engineering Faculty',
    verificationStatus: 'official',
    isPremiumOnly: false,
    viewsCount: 8940,
    downloadsCount: 4670,
    bookmarksCount: 2140,
    contentBody: `# B.Tech Core Engineering Branches — Complete Graduation Syllabus

## BRANCH 1: ELECTRONICS & COMMUNICATION (ECE)
### 1. Signals & Systems
- **LTI System Output:** Convolution y(t) = x(t) * h(t) = integral x(tau) h(t - tau) d(tau).
- **Fourier Transform:** X(jw) = integral x(t) e^(-jwt) dt. Sampling Theorem: f_s >= 2 f_max (Nyquist Rate).
- **Z-Transform:** Stability requires all poles of H(z) lie strictly inside the unit circle |z| < 1.

### 2. Microprocessors (8086) & VLSI
- **8086 Architecture:** BIU (6-byte instruction queue for pipelining + 20-bit physical address = Segment*10H + Offset) + EU (ALU, AX/BX/CX/DX, Flags).
- **CMOS Inverter:** PMOS pull-up network + NMOS pull-down network -> Ultra-low static power dissipation. Dynamic power P = C * V_dd^2 * f.

---

## BRANCH 2: ELECTRICAL & ELECTRONICS (EEE)
### 1. Electrical Machines & Power Systems
- **DC Motor Back EMF:** E_b = (P * Phi * Z * N) / (60 * A). Torque T proportional to Phi * I_a.
- **Transformer Efficiency:** eta = (kVA * cos(phi)) / (kVA * cos(phi) + P_i + k^2 P_cu).
- **Symmetrical Components (Fault Analysis):** Positive, Negative, Zero sequence networks. Line-to-Ground (L-G) fault is most common (~70%).

### 2. Control Systems
- **Routh-Hurwitz Criterion:** System is stable iff all elements in the first column of Routh array are strictly positive (no sign changes).
- **Bode & Nyquist Plots:** Gain Margin (GM) and Phase Margin (PM) measure relative stability; both must be positive for stable closed-loop operation.

---

## BRANCH 3: MECHANICAL ENGINEERING
### 1. Thermodynamics & Heat Transfer
- **First Law (Closed System):** dQ = dU + dW. Steady Flow Energy Equation (SFEE): h1 + v1^2/2 + gz1 + q = h2 + v2^2/2 + gz2 + w.
- **Clausius Inequality:** cyclic integral (dQ / T) <= 0 (Equality = Reversible, < 0 = Irreversible).
- **Conduction (Fourier's Law):** Q = -k A (dT/dx).

### 2. Strength of Materials (SOM)
- **Mohr's Circle:** Principal stresses sigma_1,2 = (sigma_x + sigma_y)/2 +/- sqrt(((sigma_x - sigma_y)/2)^2 + tau_xy^2).
- **Torsion Formula:** T / J = tau / R = (G * theta) / L.

---

## BRANCH 4: CIVIL ENGINEERING
### 1. Structural Analysis & RCC Design (IS 456:2000)
- **SFD & BMD:** Rate of change of Shear Force = -Load (dV/dx = -w); Rate of change of Bending Moment = Shear Force (dM/dx = V).
- **Singly Reinforced Beam:** Balanced neutral axis depth x_u,max / d = 0.53 (Fe250), 0.48 (Fe415), 0.46 (Fe500).
- **Two-Way vs One-Way Slab:** L_y / L_x < 2 -> Two-way slab (bends in both directions).

### 2. Geotechnical Engineering
- **Three-Phase Soil Relations:** e = V_v / V_s (Void Ratio), n = e / (1 + e) (Porosity), S * e = w * G_s.
- **Effective Stress (Terzaghi):** sigma' = sigma - u (pore water pressure).
- **Ultimate Bearing Capacity:** q_u = c N_c + gamma D_f N_q + 0.5 gamma B N_gamma.
`
  }
];
