/* ============================================================================
   DM1 Exam Hub — EN–VI Glossary, Exam Writing Templates & Flashcards
   ============================================================================ */
window.DM1_GLOSSARY = [
  // Ch 1: Logic & Sets
  { ch: 1, en: "Proposition", vi: "Mệnh đề", note: "A declarative sentence that is either True or False, not both." },
  { ch: 1, en: "Truth Table", vi: "Bảng giá trị chân lý", note: "Table listing all 2^k truth combinations for k variables." },
  { ch: 1, en: "Negation (¬p)", vi: "Phép phủ định", note: "Reverses truth value of p." },
  { ch: 1, en: "Conjunction (p ∧ q)", vi: "Phép hội (VÀ)", note: "True only when both p and q are True." },
  { ch: 1, en: "Disjunction (p ∨ q)", vi: "Phép tuyển (HOẶC)", note: "True when at least one of p, q is True." },
  { ch: 1, en: "Exclusive OR (p ⊕ q)", vi: "Phép tuyển loại (XOR)", note: "True when exactly one of p, q is True." },
  { ch: 1, en: "Implication (p → q)", vi: "Phép kéo theo", note: "False ONLY when p is True and q is False." },
  { ch: 1, en: "Biconditional (p ↔ q)", vi: "Phép tương đương hai chiều", note: "True when p and q share the same truth value." },
  { ch: 1, en: "Tautology", vi: "Hằng đúng", note: "Always True under every truth assignment." },
  { ch: 1, en: "Contradiction", vi: "Mâu thuẫn (Hằng sai)", note: "Always False under every truth assignment." },
  { ch: 1, en: "Contingency", vi: "Mệnh đề khả thỏa / tiếp liên", note: "Neither a tautology nor a contradiction." },
  { ch: 1, en: "Conjunctive Normal Form (CNF)", vi: "Dạng chuẩn hội", note: "Conjunction (AND) of disjunctions (OR) of literals." },
  { ch: 1, en: "Predicate / Propositional Function", vi: "Vị từ / Hàm mệnh đề", note: "Statement with variables like P(x) defined over a domain." },
  { ch: 1, en: "Universal Quantifier (∀)", vi: "Lượng từ với mọi", note: "True iff P(x) holds for all x in the domain." },
  { ch: 1, en: "Existential Quantifier (∃)", vi: "Lượng từ tồn tại", note: "True iff P(x) holds for at least one x in the domain." },
  { ch: 1, en: "Counterexample", vi: "Phản ví dụ", note: "A single element making ∀x P(x) false." },
  { ch: 1, en: "Power Set P(S)", vi: "Tập lũy thừa", note: "Set of all subsets of S; |P(S)| = 2^|S|." },
  { ch: 1, en: "Cardinality |S|", vi: "Bản số (Số phần tử)", note: "Number of distinct elements in finite set S." },
  { ch: 1, en: "Symmetric Difference (A ⊕ B)", vi: "Hiệu đối xứng", note: "(A − B) ∪ (B − A) = (A ∪ B) − (A ∩ B)." },
  { ch: 1, en: "Cartesian Product (A × B)", vi: "Tích Đề-các", note: "Set of all ordered pairs (a, b) with a ∈ A, b ∈ B." },
  { ch: 1, en: "Complement (Ā)", vi: "Phần bù", note: "U − A; flipped bits in bit-string representation." },

  // Ch 2: Counting & Recurrence
  { ch: 2, en: "Sum Rule", vi: "Nguyên lý cộng", note: "Disjoint tasks: n₁ + n₂ + … + nₘ ways." },
  { ch: 2, en: "Product Rule", vi: "Nguyên lý nhân", note: "Sequential tasks: n₁ · n₂ · … · nₘ ways." },
  { ch: 2, en: "Principle of Inclusion-Exclusion (PIE)", vi: "Nguyên lý bù trừ", note: "|A∪B| = |A|+|B|−|A∩B|, generalizes with alternating signs." },
  { ch: 2, en: "Derangement (Dₙ)", vi: "Hoán vị mất thứ tự", note: "Permutation with no fixed points (aᵢ ≠ i for all i)." },
  { ch: 2, en: "Permutation (n!)", vi: "Hoán vị", note: "Ordered arrangement of all n distinct objects." },
  { ch: 2, en: "k-Permutation P(n, k)", vi: "Chỉnh hợp không lặp chập k", note: "n! / (n − k)! ordered selections without repetition." },
  { ch: 2, en: "k-Permutation with Repetition", vi: "Chỉnh hợp lặp chập k", note: "n^k ordered selections with repetition allowed." },
  { ch: 2, en: "Combination C(n, k)", vi: "Tổ hợp chập k", note: "n! / (k!(n − k)!) unordered selections without repetition." },
  { ch: 2, en: "Combination with Repetition", vi: "Tổ hợp lặp chập k", note: "C(n + k − 1, k) — Stars & Bars." },
  { ch: 2, en: "Recurrence Relation", vi: "Hệ thức truy hồi", note: "Equation expressing aₙ in terms of earlier terms." },
  { ch: 2, en: "Characteristic Equation", vi: "Phương trình đặc trưng", note: "r² − c₁r − c₂ = 0 obtained by substituting aₙ = rⁿ." },
  { ch: 2, en: "Repeated Root", vi: "Nghiệm bội / nghiệm kép", note: "Requires multiplying second term by n: (α₁ + α₂n)r₀ⁿ." },
  { ch: 2, en: "Initial Conditions", vi: "Điều kiện đầu", note: "Base values (e.g., a₀, a₁) used to solve for constants α₁, α₂." },
  { ch: 2, en: "Closed-form Solution", vi: "Công thức tường minh", note: "Explicit formula for aₙ directly in terms of n." },
  { ch: 2, en: "Divide-and-Conquer Recurrence", vi: "Hệ thức chia để trị", note: "f(n) = a·f(n/b) + g(n)." },

  // Ch 3: Enumeration & Complexity
  { ch: 3, en: "Time Complexity / Big-O", vi: "Độ phức tạp thời gian / Big-O", note: "Asymptotic upper bound: |f(x)| ≤ C|g(x)| for x ≥ n₀." },
  { ch: 3, en: "Active / Dominant Operation", vi: "Phép toán tích cực", note: "Operation executed most frequently inside an algorithm." },
  { ch: 3, en: "Lexicographic Order", vi: "Thứ tự từ điển", note: "Dictionary order comparing from left to right." },
  { ch: 3, en: "Generation Method", vi: "Phương pháp sinh", note: "Iterative next-configuration transition from first to last." },
  { ch: 3, en: "Pivot Index (i or j)", vi: "Chỉ số chốt", note: "Rightmost index where the next configuration changes." },
  { ch: 3, en: "Suffix Reversal", vi: "Lật ngược hậu tố (đoạn cuối)", note: "Reverse elements from j+1 to n in next-permutation." },
  { ch: 3, en: "Backtracking", vi: "Thuật toán quay lui", note: "Recursive DFS trial building partial solutions incrementally." },
  { ch: 3, en: "Pruning (Backtracking)", vi: "Cắt tỉa nhánh", note: "Abandoning a partial branch once a constraint is violated." },
  { ch: 3, en: "Availability Array (bⱼ)", vi: "Mảng đánh dấu chưa xét", note: "Boolean flags tracking unused elements in permutation backtracking." },

  // Ch 4: Optimization
  { ch: 4, en: "Combinatorial Optimization", vi: "Tối ưu tổ hợp", note: "Finding x* ∈ D minimizing/maximizing f(x) over finite set D." },
  { ch: 4, en: "Feasible Set (D)", vi: "Tập phương án chấp nhận được", note: "All configurations satisfying problem constraints." },
  { ch: 4, en: "Incumbent / Best Record (f_best)", vi: "Kỷ lục hiện tại", note: "Best objective value found so far during search." },
  { ch: 4, en: "Branch and Bound (B&B)", vi: "Thuật toán nhánh cận", note: "Backtracking + optimistic bound function g to prune subtrees." },
  { ch: 4, en: "Upper Bound (g) / Lower Bound (LB)", vi: "Cận trên (max) / Cận dưới (min)", note: "Optimistic estimate of any completion in the subtree." },
  { ch: 4, en: "0-1 Knapsack Problem", vi: "Bài toán cái túi 0-1", note: "xⱼ ∈ {0,1}; maximize value subject to weight ≤ b." },
  { ch: 4, en: "Traveling Salesperson Problem (TSP)", vi: "Bài toán người du lịch", note: "Shortest Hamiltonian cycle visiting every city once." },
  { ch: 4, en: "Matrix Reduction", vi: "Kỹ thuật rút gọn ma trận", note: "Subtract row & column mins to produce tight LB and zero entries." },
  { ch: 4, en: "Penalty θ(i, j)", vi: "Hệ số phạt θ(i, j)", note: "Min cost increase if zero-edge (i, j) is excluded." },
  { ch: 4, en: "Subtour Elimination", vi: "Ngăn cấm chu trình con", note: "Setting closing edge A[jₖ, i₁] = ∞ after including (iᵤ, jᵥ)." },
  { ch: 4, en: "Infeasible", vi: "Không khả thi (vi phạm ràng buộc)", note: "e.g., remaining knapsack capacity w < 0." }
];

window.DM1_TEMPLATES = [
  {
    ch: 1,
    titleEn: "Proving Logical Equivalence (No Truth Tables)",
    titleVi: "Mẫu câu chứng minh tương đương logic",
    template: "LHS ≡ [expression]  (by De Morgan's Law)\n    ≡ [expression]  (by Double Negation Law)\n    ≡ [expression]  (by Distributive Law)\n    ≡ [expression]  (by Negation / Identity Law) = RHS.\nTherefore, the given logical equivalence holds."
  },
  {
    ch: 1,
    titleEn: "Negating Quantified Statements",
    titleVi: "Mẫu câu phủ định mệnh đề có lượng từ",
    template: "¬[ ∀x ∈ ℝ, ∃y ∈ ℝ, (P(x,y) ∧ Q(x,y)) ]\n≡ ∃x ∈ ℝ, ∀y ∈ ℝ, ¬(P(x,y) ∧ Q(x,y))   (Quantifier negation)\n≡ ∃x ∈ ℝ, ∀y ∈ ℝ, (¬P(x,y) ∨ ¬Q(x,y))  (De Morgan's Law)\nNote: For implication, ¬(A → B) ≡ A ∧ ¬B."
  },
  {
    ch: 2,
    titleEn: "Solving 2nd-Order Recurrence Relation",
    titleVi: "Mẫu trình bày giải hệ thức truy hồi bậc 2",
    template: "The characteristic equation is: r² − c₁r − c₂ = 0.\nSolving gives [two distinct roots r₁, r₂ / repeated root r₀].\nHence, the general solution is: aₙ = [α₁r₁ⁿ + α₂r₂ⁿ / (α₁ + α₂n)r₀ⁿ].\nApplying initial conditions:\n• n = 0: [equation 1] = a₀\n• n = 1: [equation 2] = a₁\nSolving yields α₁ = ..., α₂ = ....\nThus, aₙ = [closed-form]. (Check n = 2: matches!)"
  },
  {
    ch: 2,
    titleEn: "Stars & Bars with Bounds",
    titleVi: "Mẫu trình bày tổ hợp lặp có cận",
    template: "Substitute yᵢ = xᵢ − lᵢ ≥ 0 for each lower bound xᵢ ≥ lᵢ.\nThe equation becomes: y₁ + ... + yₙ = k', with upper bounds yᵢ ≤ u'ᵢ.\nWithout upper bounds: |U| = C(n + k' − 1, k') = ...\nLet Bᵢ be the property yᵢ ≥ u'ᵢ + 1. By Inclusion-Exclusion:\nAnswer = |U| − Σ|Bᵢ| + Σ|Bᵢ ∩ Bⱼ| − ... = ..."
  },
  {
    ch: 3,
    titleEn: "Formal Big-O Proof",
    titleVi: "Mẫu chứng minh độ phức tạp Big-O",
    template: "For all n ≥ 1, we have:\n  |f(n)| = |aₖnᵏ + ... + a₀| ≤ (|aₖ| + ... + |a₀|)·nᵏ = C·nᵏ.\nChoosing witnesses C = ... > 0 and n₀ = 1, by definition f(n) = O(nᵏ)."
  },
  {
    ch: 3,
    titleEn: "Lexicographic Trace (NO Pseudocode!)",
    titleVi: "Mẫu ghi bước sinh kế tiếp (cấm pseudocode)",
    template: "• Combination (n, k): Upper bounds (n−k+i) are (...).\n  Step t: From (...), rightmost index i with aᵢ < n−k+i is i = ... .\n  Set aᵢ ← aᵢ + 1 and reset aⱼ = aᵢ + j − i for j > i ⇒ (...).\n• Permutation (n):\n  Step t: Rightmost pivot j with aⱼ < aⱼ₊₁ is j = ... .\n  Smallest element > aⱼ to its right is aₖ = ... . Swap aⱼ ↔ aₖ ⇒ (...).\n  Reverse suffix aⱼ₊₁..ₙ ⇒ (...)."
  },
  {
    ch: 4,
    titleEn: "Knapsack B&B Pruning Justification",
    titleVi: "Mẫu giải thích cắt nhánh Bài toán Cái túi",
    template: "Sort items descending by value-to-weight ratio cⱼ/aⱼ: ...\nAt node xₖ = ... : σ = ..., remaining weight w = ... .\nUpper bound g = σ + w·(cₖ₊₁/aₖ₊₁) = ... .\nSince g ≤ f_best (or w < 0, infeasible), this branch is PRUNED.\nConclusion: Optimal solution x* = (...), optimal value f* = ..."
  },
  {
    ch: 4,
    titleEn: "TSP Matrix Reduction Step",
    titleVi: "Mẫu trình bày rút gọn ma trận TSP",
    template: "Row minimums r = (...), Σr = ... . Column minimums s = (...), Σs = ... .\nInitial lower bound LB₀ = Σr + Σs = ... .\nPenalties θ(i, j) for zero entries: θ(..., ...) = ... (maximum).\nBranch on edge (r, c):\n• Include (r, c): delete row r, col c; block subtour (jₖ, i₁) = ∞; reduce ⇒ LB = ... .\n• Exclude (r, c): set A[r, c] = ∞ ⇒ LB = LB_parent + θ(r, c) = ... .\nPrune any branch with LB ≥ BestCost."
  }
];

window.DM1_FLASHCARDS = [
  { id: "fc-1", ch: 1, tag: "Truth Table", front: "When is implication $p \\to q$ FALSE?", back: "<strong>EN:</strong> ONLY when $p = T$ and $q = F$.<br><br><strong>VI:</strong> DUY NHẤT khi $p$ đúng (T) và $q$ sai (F). Cả 3 trường hợp còn lại đều Đúng!" },
  { id: "fc-2", ch: 1, tag: "Logic Laws", front: "Negation of implication $\\neg(p \\to q)$?", back: "<strong>EN:</strong> $p \\land \\neg q$ (NOT $\\neg p \\to \\neg q$!).<br><br><strong>VI:</strong> $p \\land \\neg q$ (giữ nguyên $p$, phủ định $q$, đổi $\\to$ thành $\\land$)." },
  { id: "fc-3", ch: 1, tag: "Logic Laws", front: "Distinguish Identity vs. Domination Laws (Watch PTIT typo!)", back: "<strong>Identity:</strong> $p \\land T \\equiv p$, $p \\lor F \\equiv p$<br><strong>Domination:</strong> $p \\lor T \\equiv T$, $p \\land F \\equiv F$" },
  { id: "fc-4", ch: 1, tag: "Quantifiers", front: "Negate $\\forall x \\in D,\\, \\exists y \\in D,\\, P(x, y)$", back: "<strong>EN:</strong> $\\exists x \\in D,\\, \\forall y \\in D,\\, \\neg P(x, y)$<br><br><strong>VI:</strong> Đổi $\\forall \\leftrightarrow \\exists$ và phủ định vị từ bên trong." },
  { id: "fc-5", ch: 1, tag: "CNF", front: "3 steps to convert to Conjunctive Normal Form (CNF)?", back: "1) Eliminate $\\to, \\leftrightarrow$ ($p\\to q \\equiv \\neg p \\lor q$).<br>2) Push $\\neg$ inward (De Morgan + Double Neg).<br>3) Distribute $\\lor$ over $\\land$." },
  { id: "fc-6", ch: 1, tag: "Sets", front: "Set identities for $A - B$ and $A \\oplus B$", back: "$A - B = A \\cap \\overline{B}$<br>$A \\oplus B = (A - B) \\cup (B - A) = (A \\cup B) - (A \\cap B)$" },
  { id: "fc-7", ch: 1, tag: "Sets", front: "If $|S| = n$, what is $|\\mathcal{P}(S)|$?", back: "$|\\mathcal{P}(S)| = 2^n$.<br>For $|S| = 5$: $2^5 = 32$, and $|\\mathcal{P}(S) \\times S| = 32 \\times 5 = 160$." },
  { id: "fc-8", ch: 2, tag: "Counting", front: "Derangement formula $D_n$ & values $D_1..D_5$", back: "$D_n = n!\\sum_{k=0}^n \\frac{(-1)^k}{k!} = (n-1)(D_{n-1}+D_{n-2})$<br>$D_1=0, D_2=1, D_3=2, D_4=9, D_5=44$." },
  { id: "fc-9", ch: 2, tag: "Stars & Bars", front: "Formula for non-negative integer solutions to $x_1+\\dots+x_n = k$?", back: "$C(n + k - 1,\\, k) = C(n + k - 1,\\, n - 1)$<br><strong>VI:</strong> Tổ hợp lặp chập $k$ từ $n$ loại ($n$ biến, tổng $k$)." },
  { id: "fc-10", ch: 2, tag: "Stars & Bars", front: "How to handle $x_i \\le u_i$ in Stars & Bars?", back: "<strong>EN:</strong> Define bad event $B_i: x_i \\ge u_i + 1$, then apply Inclusion-Exclusion.<br><br><strong>VI:</strong> Phủ định cận trên phải <strong>+1</strong> rồi dùng nguyên lý bù trừ." },
  { id: "fc-11", ch: 2, tag: "Recurrence", front: "Characteristic equation of $a_n = c_1 a_{n-1} + c_2 a_{n-2}$?", back: "$r^2 - c_1 r - c_2 = 0$ (watch the MINUS signs!)." },
  { id: "fc-12", ch: 2, tag: "Recurrence", front: "General solution for repeated root $r_0$?", back: "$a_n = (\\alpha_1 + \\alpha_2 n)\\, r_0^n$<br><strong>VI:</strong> Nhớ nhân thêm $n$ ở số hạng thứ 2!" },
  { id: "fc-13", ch: 2, tag: "Recurrence", front: "General solution for complex roots $r = \\rho(\\cos\\theta \\pm i\\sin\\theta)$?", back: "$a_n = \\rho^n(\\alpha_1 \\cos n\\theta + \\alpha_2 \\sin n\\theta)$" },
  { id: "fc-14", ch: 2, tag: "Counting", front: "Divisible by $a$ or $b$ (not both) in $1..N$?", back: "$|D_a| + |D_b| - 2|D_{\\text{lcm}(a,b)}|$<br>(Subtracts intersection TWICE!)" },
  { id: "fc-15", ch: 3, tag: "Big-O", front: "Formal definition of $f(x) = O(g(x))$?", back: "$\\exists C > 0, n_0$ such that $|f(x)| \\le C|g(x)|$ for all $x \\ge n_0$." },
  { id: "fc-16", ch: 3, tag: "Big-O", front: "Order of growth from fastest to slowest?", back: "$1 < \\log\\log n < \\log n < n < n\\log n < n^2 < n^3 < 2^n < n!$" },
  { id: "fc-17", ch: 3, tag: "Big-O", front: "Complexity of Bubble Sort & Euclid's GCD?", back: "Bubble Sort: $O(n^2)$ ($n(n-1)/2$ comparisons).<br>Euclid's GCD: $O(\\log(\\min(a,b)))$." },
  { id: "fc-18", ch: 3, tag: "Generation", front: "Next binary string rule?", back: "Scan right-to-left for rightmost $0$ at $i$. Flip $b_i = 1$, set all $b_{j>i} = 0$." },
  { id: "fc-19", ch: 3, tag: "Generation", front: "Upper bound at position $i$ for $k$-combination of $\\{1..n\\}$?", back: "$n - k + i$. Find rightmost $a_i < n-k+i$, increment $a_i$, set $a_j = a_i + j - i$." },
  { id: "fc-20", ch: 3, tag: "Generation", front: "4 steps of next lexicographic permutation?", back: "1) Rightmost $j: a_j < a_{j+1}$.<br>2) Rightmost $k: a_k > a_j$.<br>3) Swap $a_j \\leftrightarrow a_k$.<br>4) Reverse $a_{j+1..n}$." },
  { id: "fc-21", ch: 3, tag: "Backtracking", front: "Candidate range for $c_i$ in $k$-combination backtracking?", back: "$c_{i-1} + 1 \\le c_i \\le n - k + i$ (with sentinel $c_0 = 0$)." },
  { id: "fc-22", ch: 3, tag: "Backtracking", front: "Diagonal indices for N-Queens at cell $(i, j)$?", back: "Same main diagonal: $i - j + n$ (const).<br>Same anti-diagonal: $i + j - 1$ (const)." },
  { id: "fc-23", ch: 4, tag: "B&B Knapsack", front: "Sorting order & upper bound $g$ in 0-1 Knapsack B&B?", back: "Sort descending by $c_j / a_j$.<br>$g = \\sigma + w \\cdot \\frac{c_{k+1}}{a_{k+1}}$." },
  { id: "fc-24", ch: 4, tag: "B&B Knapsack", front: "When do you prune a node in maximization B&B?", back: "When infeasible ($w < 0$) OR when $g \\le f_{\\text{best}}$." },
  { id: "fc-25", ch: 4, tag: "TSP", front: "Number of distinct tours starting at fixed city 1?", back: "$(n - 1)!$ directed Hamiltonian cycles." },
  { id: "fc-26", ch: 4, tag: "TSP Reduction", front: "How to compute penalty $\\theta(i, j)$ for a zero entry?", back: "$\\theta(i,j) = \\min_{k \\ne j} A[i,k] + \\min_{l \\ne i} A[l,j]$.<br>(Include OTHER zeros — if another 0 exists, that min is 0!)" },
  { id: "fc-27", ch: 4, tag: "TSP Reduction", front: "How to update LB when EXCLUDING branching edge $(r, c)$?", back: "Set $A[r, c] = \\infty$ (keep matrix size).<br>$LB_{\\text{exclude}} = LB_{\\text{parent}} + \\theta(r, c)$." },
  { id: "fc-28", ch: 4, tag: "TSP Reduction", front: "Subtour blocking rule when INCLUDING edge $(i_u, j_v)$?", back: "Trace backward from $i_u$ to path start $i_1$ and forward from $j_v$ to path end $j_k$. Set $A[j_k, i_1] = \\infty$." }
];
