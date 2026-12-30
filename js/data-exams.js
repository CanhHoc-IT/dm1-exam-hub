/* ============================================================================
   DM1 Exam Hub — All 10 Mock Exam Sets (SET 01 – SET 10) — v2 FULL DEPTH
   Complete exam-paper grading-rubric EN–VI solutions, explicit law tags,
   n=2 sanity checks, live backtracking SVGs, zoomable Knapsack B&B & TSP trees!
   Verified errata preserved: SET 03 P4 LB₀=114, SET 06 P2a password vs integer.
   ============================================================================ */
window.DM1_EXAMS = [
  // ========================= SET 01 =========================
  {
    id: "set-01",
    code: "SET 01",
    titleEn: "Mock Exam Set 01",
    titleVi: "Đề mẫu số 01",
    tags: ["Equivalence", "Bit Strings", "Recurrence", "Comb Gen", "TSP Reduction"],
    rubric: "P1 (2.0: a=1.0, b=1.0) | P2 (2.5: a=1.0, b=1.5) | P3 (2.5: 0.5 setup + 0.5/step) | P4 (3.0: reduction=1.0, branching=1.25, tree & tour=0.75)",
    problems: [
      {
        num: "Problem 1", pts: "2.0 pts", ch: 1, labelEn: "Logic & Sets", labelVi: "Logic & Tập hợp",
        promptEn: "(a) Using logical equivalence laws (not truth tables), show that $\\neg(p \\lor (\\neg p \\land q)) \\equiv \\neg p \\land \\neg q$.<br>(b) Let $U = \\{1,2,3,4,5,6,7,8\\}$. Given $A = \\{1,3,5,7\\}$ and $B = \\{2,3,6,7\\}$, represent $A$ and $B$ as 8-bit strings and compute the bit string for $(A \\cup B) \\cap \\overline{B}$.",
        promptVi: "(a) Dùng các luật tương đương logic (không lập bảng chân lý), chứng minh $\\neg(p \\lor (\\neg p \\land q)) \\equiv \\neg p \\land \\neg q$.<br>(b) Cho $U=\\{1..8\\}$, $A=\\{1,3,5,7\\}$, $B=\\{2,3,6,7\\}$. Biểu diễn $A, B$ bằng xâu 8 bit và tính xâu bit của $(A \\cup B) \\cap \\overline{B}$.",
        solEn: [
          "<strong>(a) Step-by-step algebraic proof:</strong>",
          "$\\text{LHS} = \\neg(p \\lor (\\neg p \\land q)) \\equiv \\neg p \\land \\neg(\\neg p \\land q)$ <span class=\"law-tag\">De Morgan</span>",
          "$\\equiv \\neg p \\land (\\neg\\neg p \\lor \\neg q)$ <span class=\"law-tag\">De Morgan</span>",
          "$\\equiv \\neg p \\land (p \\lor \\neg q)$ <span class=\"law-tag\">Double Negation</span>",
          "$\\equiv (\\neg p \\land p) \\lor (\\neg p \\land \\neg q)$ <span class=\"law-tag\">Distributive</span>",
          "$\\equiv F \\lor (\\neg p \\land \\neg q)$ <span class=\"law-tag\">Negation</span> $\\equiv \\neg p \\land \\neg q = \\text{RHS}$ <span class=\"law-tag\">Identity</span>.",
          "<strong>(b) Bit-string encoding over ordered $U=(1,2,3,4,5,6,7,8)$:</strong><br>Bit $i = 1 \\iff i \\in S$. So $A =$ <code>10101010</code>, $B =$ <code>01100110</code>.",
          "Complement (bitwise NOT): $\\overline{B} =$ <code>10011001</code>. Union (bitwise OR): $A \\cup B =$ <code>10101010 | 01100110 = 11101110</code>.",
          "Intersection (bitwise AND): $(A \\cup B) \\cap \\overline{B} =$ <code>11101110 &amp; 10011001 = 10001000</code>, which corresponds to $\\{1, 5\\}$. <em>(Check algebraically: $(A\\cup B)\\cap\\overline{B} = A\\cap\\overline{B} = A - B = \\{1,5\\}$ ✓!)</em>"
        ],
        solVi: [
          "<strong>(a)</strong> Áp dụng đúng 6 bước ghi rõ tên luật như cột EN (đúng ví dụ mẫu tr.9 giáo trình PTIT!).",
          "<strong>(b)</strong> Ánh xạ từng phần tử $1..8$: $A =$ <code>10101010</code>, $B =$ <code>01100110</code>, đảo bit được $\\overline{B} =$ <code>10011001</code>.",
          "OR từng cột được $A\\cup B =$ <code>11101110</code>; AND với $\\overline{B}$ được <code>10001000</code> $= \\{1, 5\\}$. (Kiểm tra nhanh: $A - B = \\{1,3,5,7\\} - \\{2,3,6,7\\} = \\{1,5\\}$ ✓!)"
        ]
      },
      {
        num: "Problem 2", pts: "2.5 pts", ch: 2, labelEn: "Counting & Recurrence", labelVi: "Đếm & Truy hồi",
        promptEn: "(a) How many integers between 1 and 300 (inclusive) are divisible by 3 or 5, but not both?<br>(b) Solve $a_n = 5a_{n-1} - 6a_{n-2}$ for $n \\ge 2$, with $a_0 = 2$ and $a_1 = 5$.",
        promptVi: "(a) Có bao nhiêu số nguyên từ 1 đến 300 chia hết cho 3 hoặc 5, nhưng không chia hết cho cả hai?<br>(b) Giải $a_n = 5a_{n-1} - 6a_{n-2}$ ($n \\ge 2$), $a_0 = 2, a_1 = 5$.",
        solEn: [
          "<strong>(a) Exclusive-OR Inclusion-Exclusion:</strong> Let $D_k$ be multiples of $k$ in $[1..300]$. $|D_3| = \\lfloor 300/3 \\rfloor = 100$, $|D_5| = \\lfloor 300/5 \\rfloor = 60$. Since $\\mathrm{lcm}(3,5)=15$, $|D_3\\cap D_5| = |D_{15}| = \\lfloor 300/15 \\rfloor = 20$.",
          "Because multiples of 15 are counted once in $D_3$ and once in $D_5$, to exclude them completely we subtract $|D_{15}|$ <strong>twice</strong>: $|D_3 \\oplus D_5| = 100 + 60 - 2(20) = \\mathbf{120}$.",
          "<strong>(b) Characteristic equation:</strong> Rewrite $a_n - 5a_{n-1} + 6a_{n-2} = 0 \\implies r^2 - 5r + 6 = 0 \\implies (r-2)(r-3) = 0 \\implies r_1=2,\\ r_2=3$ (distinct real roots).",
          "General solution: $a_n = \\alpha_1 2^n + \\alpha_2 3^n$. Apply initial conditions:<br>• $n=0$: $\\alpha_1 + \\alpha_2 = 2$ &nbsp; (1)<br>• $n=1$: $2\\alpha_1 + 3\\alpha_2 = 5$ &nbsp; (2)<br>Compute $(2) - 2\\times(1)$: $\\alpha_2 = 5 - 4 = 1$, hence $\\alpha_1 = 2 - 1 = 1$.",
          "Closed form: <strong>$a_n = 2^n + 3^n$</strong>. <strong>Sanity check $n=2$:</strong> Recurrence gives $5(5)-6(2)=13$; formula gives $2^2+3^2=4+9=13$ ✓!"
        ],
        solVi: [
          "<strong>(a)</strong> Đếm riêng bội của 3 (100 số), bội của 5 (60 số), bội chung 15 (20 số). Vì đề hỏi <em>\"nhưng không cả hai\"</em> nên trừ giao <strong>2 lần</strong>: $100 + 60 - 2(20) = \\mathbf{120}$.",
          "<strong>(b)</strong> PTĐT $r^2 - 5r + 6 = 0 \\Rightarrow r_1=2, r_2=3$. Giải hệ $\\alpha_1+\\alpha_2=2$ và $2\\alpha_1+3\\alpha_2=5$ được $\\alpha_1=1, \\alpha_2=1 \\Rightarrow \\mathbf{a_n = 2^n + 3^n}$. Thử $n=2$: $5(5)-6(2)=13 = 4+9$ ✓."
        ]
      },
      {
        num: "Problem 3", pts: "2.5 pts", ch: 3, labelEn: "Generation Method", labelVi: "Phương pháp sinh",
        promptEn: "Using the lexicographic generation algorithm (step-by-step trace, <strong>no pseudocode</strong>), generate the next 4 3-combinations of $\\{1,2,3,4,5,6\\}$ starting immediately after $(1,3,6)$. State the pivot index $i$ and update rule at each step.",
        promptVi: "Dùng thuật toán sinh theo thứ tự từ điển (không viết mã giả), sinh 4 tổ hợp chập 3 tiếp theo của $\\{1..6\\}$ ngay sau $(1,3,6)$. Nêu rõ chỉ số chốt $i$ và quy tắc cập nhật ở từng bước.",
        solEn: [
          "<strong>Setup ($n=6, k=3$):</strong> Maximum possible value at position $i$ is $n-k+i$, giving upper bounds $(4, 5, 6)$ for positions $(1, 2, 3)$.",
          "<strong>Step 1 — from $(1,3,6)$:</strong> Scan right: $a_3=6$ (at max 6), $a_2=3 &lt; 5$ ⇒ pivot <strong>$i=2$</strong>. Increment $a_2 \\leftarrow 3+1=4$, reset $a_3 = a_2 + (3-2) = 5$ ⇒ <strong>$(1,4,5)$</strong>.",
          "<strong>Step 2 — from $(1,4,5)$:</strong> $a_3=5 &lt; 6$ ⇒ pivot <strong>$i=3$</strong>. Increment $a_3 \\leftarrow 6$ (no trailing elements) ⇒ <strong>$(1,4,6)$</strong>.",
          "<strong>Step 3 — from $(1,4,6)$:</strong> $a_3=6$ (max), $a_2=4 &lt; 5$ ⇒ pivot <strong>$i=2$</strong>. Increment $a_2 \\leftarrow 5$, reset $a_3 = 5+1=6$ ⇒ <strong>$(1,5,6)$</strong>.",
          "<strong>Step 4 — from $(1,5,6)$:</strong> $a_3=6$ (max), $a_2=5$ (max), $a_1=1 &lt; 4$ ⇒ pivot <strong>$i=1$</strong>. Increment $a_1 \\leftarrow 2$, reset $a_2 = 2+1=3,\\ a_3 = 2+2=4$ ⇒ <strong>$(2,3,4)$</strong>."
        ],
        solVi: [
          "<strong>Thiết lập ($n=6, k=3$):</strong> Dãy cận trên $n-k+i = (4,5,6)$. Quét từ phải sang tìm vị trí đầu tiên chưa chạm cận trên, tăng lên 1, đặt lại các vị trí sau nối tiếp tăng dần: <strong>$(1,4,5) \\to (1,4,6) \\to (1,5,6) \\to (2,3,4)$</strong>."
        ]
      },
      {
        num: "Problem 4", pts: "3.0 pts", ch: 4, labelEn: "TSP Matrix Reduction", labelVi: "TSP Rút gọn ma trận",
        promptEn: "Solve the TSP using Branch and Bound with Matrix Reduction. Show row/column reduction constants, penalty values $\\theta(i,j)$ for zero entries, and draw the search tree.",
        promptVi: "Giải bài toán Người du lịch (TSP) bằng Nhánh cận & Rút gọn ma trận. Trình bày hằng số rút gọn dòng/cột, hệ số phạt $\\theta(i,j)$ và vẽ cây tìm kiếm.",
        tspMatrix: [[null,10,15,20],[5,null,9,10],[6,13,null,12],[8,8,9,null]],
        solEn: [
          "<strong>Step 1 — Initial reduction:</strong> Row mins $r = (10, 5, 6, 8) \\implies \\sum r = 29$. Subtract rows, leaving col mins $s = (0, 0, 1, 0) \\implies \\sum s = 1$. Thus <strong>$LB_0 = 29 + 1 = 30$</strong>.",
          "<strong>Step 2 — Penalties at zeros:</strong> Inspect the live reduced matrix + red max penalty cell below. Maximum penalty is at zero <strong>$(3,1)$</strong>: row 3 min (excluding col 1) is $6$, col 1 min (excluding row 3) is $0$, so $\\theta(3,1) = 6 + 0 = \\mathbf{6}$.",
          "<strong>Step 3 — Branch on $(3,1)$:</strong><br>• <em>Include $(3,1)$:</em> delete row 3 &amp; col 1, forbid subtour edge $(1,3)=\\infty$. Re-reducing the 3×3 matrix adds $3 + 2 = 5 \\implies LB = 35$. Next edge yields optimal tour <strong>$1 \\to 2 \\to 4 \\to 3 \\to 1$, Cost $= 10+10+9+6 = \\mathbf{35}$</strong>.<br>• <em>Exclude $(3,1)$:</em> $LB = LB_0 + \\theta(3,1) = 30 + 6 = 36 &gt; 35 \\implies$ <strong>PRUNED</strong>! Click any node in the zoomable tree below to inspect its exact reduced matrix."
        ],
        solVi: [
          "Trừ dòng $r=(10,5,6,8)$ ($\\sum r=29$), trừ cột $s=(0,0,1,0)$ ($\\sum s=1$) $\\Rightarrow \\mathbf{LB_0 = 30}$. Phạt lớn nhất $\\theta(3,1)=6$. Nhánh chọn $(3,1)$ rút gọn thêm 5 được $LB=35$ và ra hành trình tối ưu <strong>$1\\to2\\to4\\to3\\to1 = 35$</strong>; nhánh bỏ $(3,1)$ có $LB=36 &gt; 35$ bị cắt bỏ!"
        ]
      }
    ]
  },

  // ========================= SET 02 =========================
  {
    id: "set-02",
    code: "SET 02",
    titleEn: "Mock Exam Set 02",
    titleVi: "Đề mẫu số 02",
    tags: ["Quantifiers", "Set Laws", "Recurrence", "Backtracking", "Knapsack B&B"],
    rubric: "P1 (2.0: a=1.0, b=1.0) | P2 (2.5: a=1.0, b=1.5) | P3 (2.5: pruning rule=0.5, trace & 8 strings=2.0) | P4 (3.0: sorting=0.5, bounds & tree=2.0, conclusion=0.5)",
    problems: [
      {
        num: "Problem 1", pts: "2.0 pts", ch: 1, labelEn: "Logic & Sets", labelVi: "Logic & Tập hợp",
        promptEn: "(a) Negate $\\forall x \\in \\mathbb{R},\\, \\exists y \\in \\mathbb{R},\\, (x + y > 0 \\land xy \\le 1)$.<br>(b) Prove using set laws that $(B - A) \\cup (C - A) = (B \\cup C) - A$.",
        promptVi: "(a) Phủ định $\\forall x \\in \\mathbb{R},\\, \\exists y \\in \\mathbb{R},\\, (x + y > 0 \\land xy \\le 1)$.<br>(b) Dùng luật tập hợp chứng minh $(B - A) \\cup (C - A) = (B \\cup C) - A$.",
        solEn: [
          "<strong>(a)</strong> Push $\\neg$ through each quantifier and connective:<br>$\\neg[\\forall x\\in\\mathbb{R},\\exists y\\in\\mathbb{R},(x+y&gt;0 \\land xy\\le 1)] \\equiv \\exists x\\in\\mathbb{R},\\forall y\\in\\mathbb{R},\\neg(x+y&gt;0 \\land xy\\le 1)$ <span class=\"law-tag\">Quantifier Neg ×2</span>",
          "$\\equiv \\exists x\\in\\mathbb{R},\\forall y\\in\\mathbb{R},(\\neg(x+y&gt;0) \\lor \\neg(xy\\le 1))$ <span class=\"law-tag\">De Morgan</span>",
          "$\\equiv \\mathbf{\\exists x\\in\\mathbb{R},\\,\\forall y\\in\\mathbb{R},\\,(x+y\\le 0 \\lor xy&gt;1)}$.",
          "<strong>(b)</strong> $(B - A) \\cup (C - A) = (B \\cap \\overline{A}) \\cup (C \\cap \\overline{A})$ <span class=\"law-tag\">Def. −</span> $= (B \\cup C) \\cap \\overline{A}$ <span class=\"law-tag\">Distributive</span> $= (B \\cup C) - A$ <span class=\"law-tag\">Def. −</span>."
        ],
        solVi: [
          "<strong>(a)</strong> Đổi $\\forall\\leftrightarrow\\exists$, đổi $\\land\\to\\lor$ theo De Morgan, đảo dấu bất đẳng thức ($&gt;\\to\\le$, $\\le\\to&gt;$).",
          "<strong>(b)</strong> Thay $X-A = X\\cap\\overline{A}$ rồi đặt $\\cap\\overline{A}$ ra ngoài theo luật phân phối."
        ]
      },
      {
        num: "Problem 2", pts: "2.5 pts", ch: 2, labelEn: "Counting & Recurrence", labelVi: "Đếm & Truy hồi",
        promptEn: "(a) A bride, a groom, and 4 friends stand in a row. How many ways can they stand if the bride and groom must <strong>not</strong> stand next to each other?<br>(b) Solve $a_n = 7a_{n-1} - 6a_{n-2}$ for $n \\ge 2$, given $a_0 = 2$ and $a_1 = 7$.",
        promptVi: "(a) Cô dâu, chú rể và 4 người bạn xếp thành 1 hàng. Có bao nhiêu cách xếp sao cho cô dâu và chú rể <strong>không</strong> đứng cạnh nhau?<br>(b) Giải $a_n = 7a_{n-1} - 6a_{n-2}$, $a_0=2, a_1=7$.",
        solEn: [
          "<strong>(a) Complement Rule:</strong> Total unconstrained permutations of 6 people $= 6! = 720$. Adjacent arrangements: tie bride &amp; groom into 1 block (5 blocks to arrange in $5!=120$ ways) $\\times\\ 2!=2$ internal orders (BG or GB) $= 240$. Valid $= 720 - 240 = \\mathbf{480}$.",
          "<strong>(b)</strong> Characteristic eq: $r^2 - 7r + 6 = (r-1)(r-6) = 0 \\implies r_1=1, r_2=6$. General form: $a_n = \\alpha_1 \\cdot 1^n + \\alpha_2 \\cdot 6^n = \\alpha_1 + \\alpha_2 6^n$.",
          "System: $\\alpha_1 + \\alpha_2 = 2$ (1) and $\\alpha_1 + 6\\alpha_2 = 7$ (2). Subtract $(2)-(1)$: $5\\alpha_2=5 \\implies \\alpha_2=1 \\implies \\alpha_1=1$.",
          "Answer: <strong>$a_n = 1 + 6^n$</strong>. <strong>Sanity check $n=2$:</strong> $7(7)-6(2)=37$; formula $1+36=37$ ✓!"
        ],
        solVi: [
          "<strong>(a)</strong> Lấy tổng $6!=720$ trừ số cách đứng cạnh $5!\\times 2!=240$ được <strong>480</strong>.",
          "<strong>(b)</strong> $r=1,6 \\Rightarrow \\alpha_1=1, \\alpha_2=1 \\Rightarrow \\mathbf{a_n = 1 + 6^n}$. Kiểm tra $n=2$: $49-12=37=1+36$ ✓."
        ]
      },
      {
        num: "Problem 3", pts: "2.5 pts", ch: 3, labelEn: "Backtracking + SVG Tree", labelVi: "Quay lui (có cây trực quan)",
        promptEn: "Using backtracking (step-by-step trace, <strong>no pseudocode</strong>), list all binary strings of length $n = 4$ with <strong>no two consecutive 0s</strong>. Clearly mark pruned branches.",
        promptVi: "Dùng quay lui (không viết mã giả), liệt kê mọi xâu nhị phân độ dài $n=4$ <strong>không chứa 2 số 0 liên tiếp</strong>. Đánh dấu rõ nhánh bị cắt.",
        backtrackTree: { type: "bin", n: 4, k: 4, rule: "no00" },
        solEn: [
          "<strong>Pruning rule:</strong> For $i \\ge 2$, reject candidate $x_i = 0$ immediately whenever $x_{i-1} = 0$.",
          "<strong>Subtree $x_1 = 0$:</strong> $x_2=0$ (PRUNED). $x_2=1$: $x_3=0 \\to x_4=0$ (PRUNED), $x_4=1$ ⇒ <strong><code>0101</code></strong>; $x_3=1 \\to x_4=0$ ⇒ <strong><code>0110</code></strong>, $x_4=1$ ⇒ <strong><code>0111</code></strong>.",
          "<strong>Subtree $x_1 = 1$:</strong> $x_2=0 \\to x_3=0$ (PRUNED), $x_3=1 \\to$ <strong><code>1010, 1011</code></strong>; $x_2=1 \\to x_3=0$ ($x_4=0$ PRUNED, $x_4=1$ ⇒ <strong><code>1101</code></strong>), $x_3=1 \\to$ <strong><code>1110, 1111</code></strong>.",
          "<strong>Total: 8 valid strings</strong> ($F_6 = 8$): <code>0101, 0110, 0111, 1010, 1011, 1101, 1110, 1111</code>. See exact pruning tree below!"
        ],
        solVi: [
          "Luật cắt tỉa: cấm đặt $x_i=0$ khi $x_{i-1}=0$. Đúng $F_6=\\mathbf{8}$ xâu hợp lệ — xem cây quay lui tô đỏ nhánh bị cắt ngay bên dưới!"
        ]
      },
      {
        num: "Problem 4", pts: "3.0 pts", ch: 4, labelEn: "Knapsack B&B", labelVi: "Nhánh cận Cái túi",
        promptEn: "Solve the 0-1 Knapsack Problem using Branch and Bound (sort by $c_j/a_j$ descending, $g = \\sigma + w \\cdot c_{k+1}/a_{k+1}$):<br>$\\max f(x) = 10x_1 + 5x_2 + 3x_3 + 6x_4 \\quad \\text{s.t.} \\quad 5x_1 + 3x_2 + 2x_3 + 4x_4 \\le 8,\\; x_j \\in \\{0,1\\}$.",
        promptVi: "Giải bài toán Cái túi 0-1 bằng Nhánh cận (xếp $c_j/a_j$ giảm dần) và vẽ cây tìm kiếm.",
        knapsack: { capacity: 8, items: [{name:"x1",c:10,a:5},{name:"x2",c:5,a:3},{name:"x3",c:3,a:2},{name:"x4",c:6,a:4}] },
        solEn: [
          "<strong>Step 1 — Ratios (already sorted):</strong> $x_1(10/5=2.0) &gt; x_2(5/3\\approx 1.67) &gt; x_3(3/2=1.5) = x_4(6/4=1.5)$.",
          "<strong>Step 2 — DFS trace:</strong> Root $g=8\\cdot 2=16$. Branch $x_1=1$ ($\\sigma=10, w=3, g=15$) → $x_2=1$ ($\\sigma=15, w=0, g=15$) → $x_3=0, x_4=0$ yields <strong>$f_{\\text{best}}=15$</strong> at $(1,1,0,0)$. All other nodes ($x_2=0$ has $g=14.5\\le 15$; $x_1=0$ has $g=13.33\\le 15$) are pruned!",
          "<strong>Optimal: $x^* = (1, 1, 0, 0),\\ f^* = 15$</strong> (weight $8 \\le 8$; fixes PTIT p.84 text typo!)."
        ],
        solVi: [
          "Sắp xếp sẵn $2.0 &gt; 1.67 &gt; 1.5 = 1.5$. Nhánh $x_1=1, x_2=1$ đạt $w=0, \\sigma=15$ — mọi nhánh còn lại có $g\\le 15$ bị cắt sạch! Đáp án: <strong>$(1,1,0,0),\\ f^*=15$</strong> (chính là bài sửa lỗi tr.84 PTIT)."
        ]
      }
    ]
  },

  // ========================= SET 03 =========================
  {
    id: "set-03",
    code: "SET 03",
    titleEn: "Mock Exam Set 03",
    titleVi: "Đề mẫu số 03",
    tags: ["CNF", "Power Set", "Recurrence", "Perm Gen", "TSP Reduction"],
    hasErrata: true,
    errataEn: "<strong>Correction to Friend's Mock Exam PDF (P4):</strong> The PDF states column minimums <code>s = (0, 0, 41, 0), LB₀ = 104</code>. However, after row reduction, column 4 is <code>(10, 38, 19, ∞)</code> so <strong>s₄ = 10</strong>! True <code>∑s = 51</code> and <strong>LB₀ = 63 + 51 = 114</strong> (matching the exact optimal tour cost <code>1→4→3→2→1 = 13+80+17+4 = 114</code>!). Below is the 100% corrected solution.",
    errataVi: "<strong>Hiệu đính lỗi trong file PDF đề mẫu (Bài 4):</strong> PDF ghi <code>s = (0, 0, 41, 0), LB₀ = 104</code> là <strong>bị thiếu cột 4</strong>! Sau khi trừ dòng, cột 4 là <code>(10, 38, 19, ∞)</code> nên <strong>s₄ = 10</strong>, suy ra <code>∑s = 51</code> và <strong>LB₀ = 63 + 51 = 114</strong> (khớp hoàn toàn hành trình tối ưu <code>1→4→3→2→1 = 114</code>!).",
    rubric: "P1 (2.0: a=1.0, b=1.0) | P2 (2.5: a=1.0, b=1.5) | P3 (2.5: 0.5 rules + 2.0 trace) | P4 (3.0: reduction=1.0, penalties=1.0, split tree=1.0)",
    problems: [
      {
        num: "Problem 1", pts: "2.0 pts", ch: 1, labelEn: "Logic & Sets", labelVi: "Logic & Tập hợp",
        promptEn: "(a) Convert $(p \\to q) \\lor \\neg(r \\lor \\neg s)$ into Conjunctive Normal Form (CNF).<br>(b) If $|S| = 5$, find $|\\mathcal{P}(S)|$ and $|\\mathcal{P}(S) \\times S|$.",
        promptVi: "(a) Chuyển $(p \\to q) \\lor \\neg(r \\lor \\neg s)$ về dạng chuẩn hội (CNF).<br>(b) Nếu $|S|=5$, tính $|\\mathcal{P}(S)|$ và $|\\mathcal{P}(S) \\times S|$.",
        solEn: [
          "<strong>(a) 3-step CNF conversion:</strong><br>1) $(\\neg p \\lor q) \\lor \\neg(r \\lor \\neg s)$ <span class=\"law-tag\">Implication</span><br>2) $(\\neg p \\lor q) \\lor (\\neg r \\land \\neg\\neg s) \\equiv (\\neg p \\lor q) \\lor (\\neg r \\land s)$ <span class=\"law-tag\">De Morgan + Double Neg</span><br>3) <strong>$(\\neg p \\lor q \\lor \\neg r) \\land (\\neg p \\lor q \\lor s)$</strong> <span class=\"law-tag\">Distributive</span>.",
          "<strong>(b)</strong> $|\\mathcal{P}(S)| = 2^{|S|} = 2^5 = \\mathbf{32}$. By Cartesian cardinality rule $|A\\times B|=|A|\\cdot|B|$: $|\\mathcal{P}(S) \\times S| = 32 \\times 5 = \\mathbf{160}$."
        ],
        solVi: [
          "<strong>(a)</strong> Đủ 3 bước chuyển CNF: khử $\\to$ → De Morgan + Phủ định kép → Phân phối $\\lor$ qua $\\land$.",
          "<strong>(b)</strong> $|\\mathcal{P}(S)|=32$, $|\\mathcal{P}(S)\\times S|=32\\times 5=\\mathbf{160}$."
        ]
      },
      {
        num: "Problem 2", pts: "2.5 pts", ch: 2, labelEn: "Counting & Recurrence", labelVi: "Đếm & Truy hồi",
        promptEn: "(a) How many integers from 1 to 1000 are divisible by 7 or 11?<br>(b) Solve $a_n = 6a_{n-1} - 8a_{n-2}$ for $n \\ge 2$, with $a_0 = 3$ and $a_1 = 8$.",
        promptVi: "(a) Có bao nhiêu số nguyên từ 1 đến 1000 chia hết cho 7 hoặc 11?<br>(b) Giải $a_n = 6a_{n-1} - 8a_{n-2}$, $a_0=3, a_1=8$.",
        solEn: [
          "<strong>(a) PIE:</strong> $|D_7|=\\lfloor 1000/7\\rfloor=142$, $|D_{11}|=\\lfloor 1000/11\\rfloor=90$, $|D_{77}|=\\lfloor 1000/77\\rfloor=12$. Total $= 142+90-12 = \\mathbf{220}$.",
          "<strong>(b)</strong> Char eq: $r^2 - 6r + 8 = (r-2)(r-4) = 0 \\implies r_1=2, r_2=4$. System: $\\alpha_1+\\alpha_2=3$ and $2\\alpha_1+4\\alpha_2=8 \\implies 2\\alpha_2=2 \\implies \\alpha_2=1, \\alpha_1=2$.",
          "Answer: <strong>$a_n = 2\\cdot 2^n + 4^n = 2^{n+1} + 4^n$</strong>. <strong>Check $n=2$:</strong> $6(8)-8(3)=24$; formula $8+16=24$ ✓!"
        ],
        solVi: [
          "<strong>(a)</strong> $142+90-12=\\mathbf{220}$. <strong>(b)</strong> $r=2,4 \\Rightarrow \\alpha_1=2,\\alpha_2=1 \\Rightarrow \\mathbf{a_n = 2^{n+1}+4^n}$. Thử $n=2$: $48-24=24=8+16$ ✓."
        ]
      },
      {
        num: "Problem 3", pts: "2.5 pts", ch: 3, labelEn: "Generation Method", labelVi: "PP Sinh hoán vị",
        promptEn: "Using the lexicographic permutation generation algorithm (step-by-step trace, <strong>no pseudocode</strong>), find the next 3 permutations of $\\{1,2,3,4\\}$ after $(1,4,3,2)$.",
        promptVi: "Dùng thuật toán sinh hoán vị từ điển (không mã giả), tìm 3 hoán vị kế tiếp của $(1,4,3,2)$.",
        solEn: [
          "<strong>Step 1 — from $(1,4,3,2)$:</strong> Scan right: $3&gt;2, 4&gt;3, 1&lt;4 \\implies$ pivot $j=1$ ($a_1=1$). Smallest $&gt;1$ on right is $a_4=2$. Swap $a_1\\leftrightarrow a_4 \\to (2,4,3,1)$. Reverse suffix $(4,3,1) \\to$ <strong>$(2,1,3,4)$</strong>.",
          "<strong>Step 2 — from $(2,1,3,4)$:</strong> Pivot $j=3$ ($3&lt;4$). Swap $a_3\\leftrightarrow a_4$ (1-element suffix unchanged) $\\to$ <strong>$(2,1,4,3)$</strong>.",
          "<strong>Step 3 — from $(2,1,4,3)$:</strong> Pivot $j=2$ ($1&lt;4$). Smallest $&gt;1$ on right is $a_4=3$. Swap $a_2\\leftrightarrow a_4 \\to (2,3,4,1)$. Reverse suffix $(4,1) \\to$ <strong>$(2,3,1,4)$</strong>."
        ],
        solVi: [
          "<strong>Bước 1:</strong> chốt $j=1$, đổi $1\\leftrightarrow 2$, lật $(4,3,1)$ ⇒ <strong>(2,1,3,4)</strong>. <strong>Bước 2:</strong> chốt $j=3$, đổi $3\\leftrightarrow 4$ ⇒ <strong>(2,1,4,3)</strong>. <strong>Bước 3:</strong> chốt $j=2$, đổi $1\\leftrightarrow 3$, lật $(4,1)$ ⇒ <strong>(2,3,1,4)</strong>."
        ]
      },
      {
        num: "Problem 4", pts: "3.0 pts", ch: 4, labelEn: "TSP Matrix Reduction", labelVi: "TSP Rút gọn ma trận",
        promptEn: "Perform initial row/column reduction, find $LB_0$, compute $\\theta(i,j)$ for all zero entries, and draw the first branching split on the edge with maximum penalty.",
        promptVi: "Rút gọn dòng/cột ban đầu, tìm $LB_0$, tính $\\theta(i,j)$ tại mọi ô 0 và vẽ bước phân nhánh đầu tiên theo cạnh có phạt lớn nhất.",
        tspMatrix: [[null,3,93,13],[4,null,77,42],[45,17,null,36],[39,90,80,null]],
        solEn: [
          "<strong>Step 1 — Row reduction:</strong> $r=(3, 4, 17, 39),\\ \\sum r = 63$. Matrix after rows: <code>[∞,0,90,10; 0,∞,73,38; 28,0,∞,19; 0,51,41,∞]</code>.",
          "<strong>Step 2 — Column reduction (WATCH COL 4!):</strong> $s=(0, 0, 41, \\mathbf{10}),\\ \\sum s = 51$. True <strong>$LB_0 = 63 + 51 = 114$</strong> (NOT 104!).",
          "<strong>Step 3 — Penalties $\\theta(i,j)$ &amp; split:</strong> Max penalty at $(4,3)$: $\\theta(4,3) = 0 + 32 = \\mathbf{32}$. Exclude $(4,3) \\implies LB = 114+32 = 146$. Include $(4,3)$ (forbid $(3,4)=\\infty$) keeps $LB=114$, yielding optimal tour <strong>$1\\to4\\to3\\to2\\to1$, Cost = 114</strong>!"
        ],
        solVi: [
          "Sau khi trừ dòng $r=(3,4,17,39)$ ($\\sum=63$), <strong>cột 4 là $(10,38,19,\\infty)$ nên $s_4=10$</strong>! Do đó $\\sum s = 51 \\Rightarrow \\mathbf{LB_0=114}$. Phạt max $\\theta(4,3)=32$. Nhánh chọn $(4,3)$ cho hành trình tối ưu <strong>$1\\to4\\to3\\to2\\to1 = 114$</strong> (bằng đúng $LB_0$!)."
        ]
      }
    ]
  },

  // ========================= SET 04 =========================
  {
    id: "set-04",
    code: "SET 04",
    titleEn: "Mock Exam Set 04",
    titleVi: "Đề mẫu số 04",
    tags: ["Equivalence", "Sym Diff", "Recurrence (Repeated)", "Backtracking", "Knapsack B&B"],
    rubric: "P1 (2.0: a=1.0, b=1.0) | P2 (2.5: a=1.0, b=1.5) | P3 (2.5: bounds=0.5, tree & 6 configs=2.0) | P4 (3.0: ratios=0.5, tree=2.0, conclusion=0.5)",
    problems: [
      {
        num: "Problem 1", pts: "2.0 pts", ch: 1, labelEn: "Logic & Sets", labelVi: "Logic & Tập hợp",
        promptEn: "(a) Prove using logical equivalences that $(p \\to r) \\land (q \\to r) \\equiv (p \\lor q) \\to r$.<br>(b) Given $A=\\{1,2,3,4\\}, B=\\{3,4,5,6\\}$, find $A \\oplus B$ and $(A-B)\\times(B-A)$.",
        promptVi: "(a) Chứng minh $(p \\to r) \\land (q \\to r) \\equiv (p \\lor q) \\to r$.<br>(b) Tìm $A \\oplus B$ và $(A-B)\\times(B-A)$.",
        solEn: [
          "<strong>(a)</strong> $(p\\to r)\\land(q\\to r) \\equiv (\\neg p\\lor r)\\land(\\neg q\\lor r)$ <span class=\"law-tag\">Implication ×2</span> $\\equiv (\\neg p\\land\\neg q)\\lor r$ <span class=\"law-tag\">Distributive</span> $\\equiv \\neg(p\\lor q)\\lor r$ <span class=\"law-tag\">De Morgan</span> $\\equiv (p\\lor q)\\to r$ <span class=\"law-tag\">Implication</span>.",
          "<strong>(b)</strong> $A-B = \\{1,2\\}$, $B-A = \\{5,6\\}$. Symmetric difference: $A\\oplus B = (A-B)\\cup(B-A) = \\mathbf{\\{1,2,5,6\\}}$. Cartesian product: $(A-B)\\times(B-A) = \\mathbf{\\{(1,5),(1,6),(2,5),(2,6)\\}}$ (size $2\\times 2=4$)."
        ],
        solVi: [
          "<strong>(a)</strong> Khử $\\to$ hai lần → phân phối ngược → De Morgan → đưa về $\\to$.",
          "<strong>(b)</strong> $A-B=\\{1,2\\}, B-A=\\{5,6\\} \\Rightarrow A\\oplus B = \\{1,2,5,6\\}$, tích Đề-các gồm 4 cặp."
        ]
      },
      {
        num: "Problem 2", pts: "2.5 pts", ch: 2, labelEn: "Counting & Recurrence", labelVi: "Đếm & Truy hồi",
        promptEn: "(a) A committee of 4 is chosen from 5 men and 4 women. How many committees contain at least 1 woman?<br>(b) Solve $a_n = 6a_{n-1} - 9a_{n-2}$ ($n \\ge 2$), $a_0=1, a_1=6$.",
        promptVi: "(a) Chọn 4 người từ 5 nam và 4 nữ sao cho có ít nhất 1 nữ.<br>(b) Giải $a_n = 6a_{n-1} - 9a_{n-2}$, $a_0=1, a_1=6$.",
        solEn: [
          "<strong>(a)</strong> Total 4-person committees from 9 people $= \\binom{9}{4} = \\frac{9\\cdot 8\\cdot 7\\cdot 6}{24} = 126$. All-male committees $= \\binom{5}{4} = 5$. At least 1 woman $= 126 - 5 = \\mathbf{121}$.",
          "<strong>(b)</strong> Char eq: $r^2 - 6r + 9 = (r-3)^2 = 0 \\implies r_0=3$ (repeated root, mult. 2). General: $a_n = (\\alpha_1 + \\alpha_2 n)3^n$. Plug $n=0$: $\\alpha_1=1$. Plug $n=1$: $3(1+\\alpha_2)=6 \\implies 1+\\alpha_2=2 \\implies \\alpha_2=1$. Answer: <strong>$a_n = (1+n)3^n$</strong>. <strong>Check $n=2$:</strong> $6(6)-9(1)=27$; formula $(1+2)3^2=27$ ✓!"
        ],
        solVi: [
          "<strong>(a)</strong> $C(9,4)-C(5,4)=126-5=\\mathbf{121}$. <strong>(b)</strong> Nghiệm kép $r_0=3 \\Rightarrow \\mathbf{a_n = (1+n)3^n}$. Thử $n=2$: $36-9=27$ ✓."
        ]
      },
      {
        num: "Problem 3", pts: "2.5 pts", ch: 3, labelEn: "Backtracking + SVG Tree", labelVi: "Quay lui Tổ hợp",
        promptEn: "Using backtracking (no pseudocode), enumerate all 2-combinations of $\\{1,2,3,4\\}$ where $c_{i-1}+1 \\le c_i \\le n-k+i$. Draw the backtracking tree.",
        promptVi: "Dùng quay lui liệt kê tất cả tổ hợp chập 2 của $\\{1,2,3,4\\}$ với $c_{i-1}+1 \\le c_i \\le n-k+i$.",
        backtrackTree: { type: "comb", n: 4, k: 2, rule: "" },
        solEn: [
          "<strong>Bounds ($n=4, k=2, c_0=0$):</strong> $c_1 \\in [1..3]$; $c_2 \\in [c_1+1..4]$.",
          "<strong>DFS trace:</strong> $c_1=1 \\to c_2\\in\\{2,3,4\\}$ giving <code>(1,2),(1,3),(1,4)</code>; $c_1=2 \\to c_2\\in\\{3,4\\}$ giving <code>(2,3),(2,4)</code>; $c_1=3 \\to c_2=4$ giving <code>(3,4)</code>. Total $\\binom{4}{2}=\\mathbf{6}$ combinations — see tree below!"
        ],
        solVi: [
          "Cận $c_1\\in[1..3], c_2\\in[c_1+1..4]$, sinh đủ 6 tổ hợp theo thứ tự từ điển (xem cây ngay bên dưới!)."
        ]
      },
      {
        num: "Problem 4", pts: "3.0 pts", ch: 4, labelEn: "Knapsack B&B", labelVi: "Nhánh cận Cái túi",
        promptEn: "Solve the 0-1 Knapsack Problem using Branch and Bound:<br>$\\max f(x) = 12x_1 + 8x_2 + 6x_3 \\quad \\text{s.t.} \\quad 4x_1 + 3x_2 + 3x_3 \\le 6,\\; x_j \\in \\{0,1\\}$.",
        promptVi: "Giải bài toán Cái túi 0-1 bằng Nhánh cận và vẽ cây tìm kiếm đầy đủ.",
        knapsack: { capacity: 6, items: [{name:"x1",c:12,a:4},{name:"x2",c:8,a:3},{name:"x3",c:6,a:3}] },
        solEn: [
          "<strong>Ratios:</strong> $x_1(12/4=3.0) &gt; x_2(8/3\\approx 2.67) &gt; x_3(6/3=2.0)$ (already sorted!).",
          "<strong>DFS insight:</strong> Branch $x_1=1$ reaches $(1,0,0)$ with $f_{\\text{best}}=12$ (since $x_2=1$ or $x_3=1$ overflows $w&lt;0$!). Then branch $x_1=0$ has $g = 6\\cdot(8/3) = 16 &gt; 12$, so we MUST expand it! It discovers $(0,1,1)$ with <strong>$f^* = 8+6 = \\mathbf{14}$</strong> (weight $3+3=6$)."
        ],
        solVi: [
          "Tỷ lệ $3 &gt; 2.67 &gt; 2$. Nhánh $x_1=1$ chỉ cho $f=12$ (vì thêm món nào cũng quá tải), nhưng nhánh $x_1=0$ có $g=16&gt;12$ nên phải mở rộng và tìm thấy tối ưu <strong>$(0,1,1),\\ f^*=14$</strong>!"
        ]
      }
    ]
  },

  // ========================= SET 05 =========================
  {
    id: "set-05",
    code: "SET 05",
    titleEn: "Mock Exam Set 05",
    titleVi: "Đề mẫu số 05",
    tags: ["Predicates", "Bitwise", "PIE 3-set", "Binary Gen", "TSP Reduction"],
    rubric: "P1 (2.0: a=1.0, b=1.0) | P2 (2.5: a=1.0, b=1.5) | P3 (2.5: 0.5 rule + 2.0 trace) | P4 (3.0: reduction=1.0, branching & tree=2.0)",
    problems: [
      {
        num: "Problem 1", pts: "2.0 pts", ch: 1, labelEn: "Logic & Sets", labelVi: "Vị từ & Bit",
        promptEn: "(a) Let $Q(x,y,z)$ be \"$x^2 = y^2 + z^2$\". Find truth values of $Q(3,2,1)$, $Q(5,4,3)$, and $\\exists x,y,z \\in \\mathbb{Z}^+,\\, Q(x,y,z)$.<br>(b) Given 6-bit strings $A = 110101$ and $B = 011011$, find $A\\cap B, A\\cup B, A\\oplus B$.",
        promptVi: "(a) Cho $Q(x,y,z): x^2=y^2+z^2$. Xác định chân lý $Q(3,2,1)$, $Q(5,4,3)$ và $\\exists x,y,z\\in\\mathbb{Z}^+, Q(x,y,z)$.<br>(b) Tìm $A\\cap B, A\\cup B, A\\oplus B$ của 2 xâu 6 bit.",
        solEn: [
          "<strong>(a)</strong> $Q(3,2,1)$: $3^2=9$ vs $2^2+1^2=5$ ($9\\neq 5$) ⇒ <strong>False</strong>. $Q(5,4,3)$: $25 = 16+9$ ⇒ <strong>True</strong>. Existential statement $\\exists x,y,z\\in\\mathbb{Z}^+,\\, Q(x,y,z)$: <strong>True</strong> (witness $(5,4,3)$).",
          "<strong>(b)</strong> Bit-by-bit on <code>110101</code> and <code>011011</code>:<br>• AND ($A\\cap B$) = <strong><code>010001</code></strong><br>• OR ($A\\cup B$) = <strong><code>111111</code></strong><br>• XOR ($A\\oplus B$) = <strong><code>101110</code></strong>."
        ],
        solVi: [
          "<strong>(a)</strong> $Q(3,2,1)$ Sai, $Q(5,4,3)$ Đúng ⇒ tồn tại ít nhất 1 bộ nghiệm nên $\\exists$ Đúng.",
          "<strong>(b)</strong> AND: <code>010001</code>, OR: <code>111111</code>, XOR: <code>101110</code>."
        ]
      },
      {
        num: "Problem 2", pts: "2.5 pts", ch: 2, labelEn: "Counting & Recurrence", labelVi: "Bù trừ 3 tập & Truy hồi",
        promptEn: "(a) How many integers in $\\{1,2,\\dots,60\\}$ are divisible by 2, 3, or 5?<br>(b) Solve $a_n = 4a_{n-1} - 4a_{n-2}$ ($n \\ge 2$), $a_0=2, a_1=6$.",
        promptVi: "(a) Có bao nhiêu số nguyên từ 1 đến 60 chia hết cho 2, 3 hoặc 5?<br>(b) Giải $a_n = 4a_{n-1} - 4a_{n-2}$, $a_0=2, a_1=6$.",
        solEn: [
          "<strong>(a) 3-set PIE:</strong> $|D_2|=30,\\ |D_3|=20,\\ |D_5|=12$; pairwise $|D_6|=10,\\ |D_{10}|=6,\\ |D_{15}|=4$; triple $|D_{30}|=2$. Total $= (30+20+12) - (10+6+4) + 2 = 62 - 20 + 2 = \\mathbf{44}$.",
          "<strong>(b)</strong> $r^2 - 4r + 4 = (r-2)^2 = 0 \\implies r_0=2$ (repeated). $a_n = (\\alpha_1+\\alpha_2 n)2^n$. $a_0=2\\Rightarrow\\alpha_1=2$; $a_1=6\\Rightarrow 2(2+\\alpha_2)=6\\Rightarrow\\alpha_2=1$. Answer: <strong>$a_n = (2+n)2^n$</strong>. <strong>Check $n=2$:</strong> $4(6)-4(2)=16$; formula $4\\cdot 4=16$ ✓!"
        ],
        solVi: [
          "<strong>(a)</strong> $62 - 20 + 2 = \\mathbf{44}$. <strong>(b)</strong> Nghiệm kép $r_0=2 \\Rightarrow \\mathbf{a_n = (2+n)2^n}$. Thử $n=2$: khớp 16 ✓."
        ]
      },
      {
        num: "Problem 3", pts: "2.5 pts", ch: 3, labelEn: "Generation Method", labelVi: "Sinh xâu nhị phân",
        promptEn: "Using the binary string generation algorithm (no pseudocode), generate the next 5 binary strings of length 4 immediately after <code>0110</code>.",
        promptVi: "Dùng thuật toán sinh xâu nhị phân (không mã giả), sinh 5 xâu kế tiếp ngay sau <code>0110</code>.",
        solEn: [
          "Rule: scan right-to-left for rightmost <code>0</code> at index $i$, set $b_i=1$, reset all $b_j=0$ for $j&gt;i$.",
          "1) <code>0110</code> → $i=4$ ⇒ <strong><code>0111</code></strong> (7); 2) <code>0111</code> → $i=1$, reset $b_2..b_4=0$ ⇒ <strong><code>1000</code></strong> (8); 3) <code>1000</code> → $i=4$ ⇒ <strong><code>1001</code></strong> (9); 4) <code>1001</code> → $i=3$, reset $b_4=0$ ⇒ <strong><code>1010</code></strong> (10); 5) <code>1010</code> → $i=4$ ⇒ <strong><code>1011</code></strong> (11)."
        ],
        solVi: [
          "Decimal kiểm chứng: 6 → <strong>7, 8, 9, 10, 11</strong> = <code>0111, 1000, 1001, 1010, 1011</code>."
        ]
      },
      {
        num: "Problem 4", pts: "3.0 pts", ch: 4, labelEn: "TSP Matrix Reduction", labelVi: "TSP Rút gọn ma trận",
        promptEn: "Solve the symmetric TSP using Branch and Bound with Matrix Reduction and draw the search tree.",
        promptVi: "Giải bài toán TSP đối xứng bằng Nhánh cận & Rút gọn ma trận.",
        tspMatrix: [[null,4,8,7],[4,null,5,6],[8,5,null,3],[7,6,3,null]],
        solEn: [
          "Row mins $r=(4,4,3,3),\\ \\sum r=14$; Col mins after rows $s=(0,0,0,0) \\implies LB_0 = \\mathbf{14}$.",
          "Max penalty tied at $\\theta(1,2)=\\theta(2,1)=\\mathbf{5}$. Branch on $(1,2)$: include gives optimal tour <strong>$1\\to2\\to3\\to4\\to1$, Cost = 19</strong> (reverse tour $1\\to4\\to3\\to2\\to1$ also costs 19!). Exclude has $LB = 14+5=19$ (pruned for single optimum). Inspect all reduced matrices below!"
        ],
        solVi: [
          "$LB_0 = 14$. Phạt lớn nhất bằng 5 tại $(1,2)$ và $(2,1)$. Hành trình tối ưu <strong>$1\\to2\\to3\\to4\\to1 = 19$</strong> (chiều ngược lại cũng 19!)."
        ]
      }
    ]
  },

  // ========================= SET 06 =========================
  {
    id: "set-06",
    code: "SET 06",
    titleEn: "Mock Exam Set 06",
    titleVi: "Đề mẫu số 06",
    tags: ["Equivalence", "Cardinality", "Passwords", "Perm Backtrack", "Knapsack B&B"],
    rubric: "P1 (2.0: a=1.0, b=1.0) | P2 (2.5: a=1.0, b=1.5) | P3 (2.5: tree & 6 perms) | P4 (3.0: ratios=0.5, tree=2.0, conclusion=0.5)",
    problems: [
      {
        num: "Problem 1", pts: "2.0 pts", ch: 1, labelEn: "Logic & Sets", labelVi: "Logic & Tập hợp",
        promptEn: "(a) Show that $p \\to (q \\to r) \\equiv (p \\land q) \\to r$ using equivalence laws.<br>(b) If $|A|=4, |B|=5, |A\\cap B|=2$, find $|A\\cup B|$ and $|(A-B)\\times B|$.",
        promptVi: "(a) Chứng minh $p \\to (q \\to r) \\equiv (p \\land q) \\to r$.<br>(b) Nếu $|A|=4, |B|=5, |A\\cap B|=2$, tìm $|A\\cup B|$ và $|(A-B)\\times B|$.",
        solEn: [
          "<strong>(a) Exportation Law:</strong> $p\\to(q\\to r) \\equiv \\neg p\\lor(\\neg q\\lor r)$ <span class=\"law-tag\">Imp ×2</span> $\\equiv (\\neg p\\lor\\neg q)\\lor r$ <span class=\"law-tag\">Associative</span> $\\equiv \\neg(p\\land q)\\lor r$ <span class=\"law-tag\">De Morgan</span> $\\equiv (p\\land q)\\to r$ <span class=\"law-tag\">Implication</span>.",
          "<strong>(b)</strong> $|A\\cup B| = |A|+|B|-|A\\cap B| = 4+5-2 = \\mathbf{7}$. $|A-B| = |A|-|A\\cap B| = 4-2 = 2 \\implies |(A-B)\\times B| = 2\\times 5 = \\mathbf{10}$."
        ],
        solVi: [
          "<strong>(a)</strong> Luật xuất khẩu (Exportation) gồm 4 bước ghi rõ tên luật.",
          "<strong>(b)</strong> $|A\\cup B|=7$; $|A-B|=2 \\Rightarrow 2\\times 5=\\mathbf{10}$."
        ]
      },
      {
        num: "Problem 2", pts: "2.5 pts", ch: 2, labelEn: "Counting & Recurrence", labelVi: "Đếm & Truy hồi",
        promptEn: "(a) How many 4-character passwords can be formed using digits 0–9 if digits cannot repeat and the password must be an even number?<br>(b) Solve $a_n = a_{n-1} + 6a_{n-2}$ ($n \\ge 2$), $a_0=3, a_1=4$.",
        promptVi: "(a) Có bao nhiêu mật khẩu 4 ký tự từ chữ số 0–9 không lặp lại và là số chẵn?<br>(b) Giải $a_n = a_{n-1} + 6a_{n-2}$, $a_0=3, a_1=4$.",
        solEn: [
          "<strong>(a) Password (leading 0 allowed, e.g. <code>0124</code>):</strong> Choose last digit first (even: <code>0,2,4,6,8</code> → 5 choices), then fill remaining 3 positions without repetition ($9\\times 8\\times 7 = 504$ choices): $5\\times 504 = \\mathbf{2{,}520}$.<br><em>(Important exam wording check: if \"4-digit integer\" forbidding leading 0, split last=0 [$9\\cdot 8\\cdot 7=504$] + last$\\in\\{2,4,6,8\\}$ [$4\\cdot 8\\cdot 8\\cdot 7=1792$] = <strong>2,296</strong>!)</em>",
          "<strong>(b)</strong> $r^2 - r - 6 = (r-3)(r+2) = 0 \\implies r_1=3, r_2=-2$. System: $\\alpha_1+\\alpha_2=3$ and $3\\alpha_1-2\\alpha_2=4 \\implies 5\\alpha_1=10 \\implies \\alpha_1=2, \\alpha_2=1$. Answer: <strong>$a_n = 2\\cdot 3^n + (-2)^n$</strong>. <strong>Check $n=2$:</strong> $4+18=22$; formula $18+4=22$ ✓!"
        ],
        solVi: [
          "<strong>(a)</strong> Mật khẩu được phép mở đầu bằng 0 → <strong>2,520</strong>. (Nếu đề là số tự nhiên 4 chữ số khác 0 ở đầu → <strong>2,296</strong>!)",
          "<strong>(b)</strong> $r=3,-2 \\Rightarrow \\mathbf{a_n = 2\\cdot 3^n + (-2)^n}$. Thử $n=2$: khớp 22 ✓."
        ]
      },
      {
        num: "Problem 3", pts: "2.5 pts", ch: 3, labelEn: "Backtracking + SVG Tree", labelVi: "Quay lui Hoán vị",
        promptEn: "Using backtracking (no pseudocode), enumerate all permutations of $\\{1,2,3\\}$. Show availability status $b_j$ (unused/used) and draw the tree.",
        promptVi: "Dùng quay lui liệt kê mọi hoán vị của $\\{1,2,3\\}$, ghi rõ mảng đánh dấu $b_j$.",
        backtrackTree: { type: "perm", n: 3, k: 3, rule: "" },
        solEn: [
          "Init $b = [T, T, T]$. DFS order: $p_1=1\\ (b=[F,T,T]) \\to$ <code>(1,2,3), (1,3,2)</code>; restore $b=[T,T,T]$; $p_1=2 \\to$ <code>(2,1,3), (2,3,1)</code>; $p_1=3 \\to$ <code>(3,1,2), (3,2,1)</code>. Total $3!=\\mathbf{6}$ permutations — see tree below!"
        ],
        solVi: [
          "Nhớ ghi rõ việc đặt <code>b[j]=false</code> trước khi đệ quy và trả lại <code>b[j]=true</code> sau khi quay lui!"
        ]
      },
      {
        num: "Problem 4", pts: "3.0 pts", ch: 4, labelEn: "Knapsack B&B", labelVi: "Nhánh cận Cái túi",
        promptEn: "Solve the 0-1 Knapsack Problem using Branch and Bound:<br>$\\max f(x) = 15x_1 + 10x_2 + 6x_3 \\quad \\text{s.t.} \\quad 5x_1 + 4x_2 + 3x_3 \\le 7,\\; x_j \\in \\{0,1\\}$.",
        promptVi: "Giải bài toán Cái túi 0-1 bằng Nhánh cận và vẽ cây tìm kiếm.",
        knapsack: { capacity: 7, items: [{name:"x1",c:15,a:5},{name:"x2",c:10,a:4},{name:"x3",c:6,a:3}] },
        solEn: [
          "Ratios: $x_1(3.0) &gt; x_2(2.5) &gt; x_3(2.0)$ (sorted!). Branch $x_1=1$ yields $(1,0,0), f_{\\text{best}}=15$. Branch $x_1=0$ has $g = 7\\cdot 2.5 = 17.5 &gt; 15$, expands to $(0,1,1)$ with <strong>$f^* = 10+6 = \\mathbf{16}$</strong> (weight $4+3=7$)."
        ],
        solVi: [
          "Nhánh $x_1=1$ ra kỷ lục 15; nhánh $x_1=0$ có $g=17.5&gt;15$ nên phải duyệt tiếp và tìm được tối ưu <strong>$(0,1,1),\\ f^*=16$</strong>!"
        ]
      }
    ]
  },

  // ========================= SET 07 =========================
  {
    id: "set-07",
    code: "SET 07",
    titleEn: "Mock Exam Set 07",
    titleVi: "Đề mẫu số 07",
    tags: ["Quantifiers", "De Morgan Sets", "PIE", "Comb Gen", "TSP Reduction"],
    rubric: "P1 (2.0: a=1.0, b=1.0) | P2 (2.5: a=1.0, b=1.5) | P3 (2.5: 0.5 setup + 0.5/step) | P4 (3.0: reduction=1.0, tree & tour=2.0)",
    problems: [
      {
        num: "Problem 1", pts: "2.0 pts", ch: 1, labelEn: "Logic & Sets", labelVi: "Logic & Tập hợp",
        promptEn: "(a) Negate $\\exists x \\in \\mathbb{Z},\\, \\forall y \\in \\mathbb{Z},\\, (x < y \\to x^2 < y^2)$.<br>(b) Prove using set laws that $\\overline{A \\cup (B \\cap C)} = (\\overline{A} \\cap \\overline{B}) \\cup (\\overline{A} \\cap \\overline{C})$.",
        promptVi: "(a) Phủ định $\\exists x \\in \\mathbb{Z},\\, \\forall y \\in \\mathbb{Z},\\, (x < y \\to x^2 < y^2)$.<br>(b) Chứng minh $\\overline{A \\cup (B \\cap C)} = (\\overline{A} \\cap \\overline{B}) \\cup (\\overline{A} \\cap \\overline{C})$.",
        solEn: [
          "<strong>(a)</strong> $\\neg[\\exists x\\in\\mathbb{Z},\\forall y\\in\\mathbb{Z},(x&lt;y\\to x^2&lt;y^2)] \\equiv \\forall x\\in\\mathbb{Z},\\exists y\\in\\mathbb{Z},\\neg(x&lt;y\\to x^2&lt;y^2)$ <span class=\"law-tag\">Quantifier Neg</span> $\\equiv \\mathbf{\\forall x\\in\\mathbb{Z},\\,\\exists y\\in\\mathbb{Z},\\,(x&lt;y \\land x^2\\ge y^2)}$ <span class=\"law-tag\">¬(p→q) ≡ p∧¬q</span>.",
          "<strong>(b)</strong> $\\overline{A\\cup(B\\cap C)} = \\overline{A}\\cap\\overline{B\\cap C}$ <span class=\"law-tag\">De Morgan</span> $= \\overline{A}\\cap(\\overline{B}\\cup\\overline{C})$ <span class=\"law-tag\">De Morgan</span> $= (\\overline{A}\\cap\\overline{B})\\cup(\\overline{A}\\cap\\overline{C})$ <span class=\"law-tag\">Distributive</span>."
        ],
        solVi: [
          "<strong>(a)</strong> Nhớ công thức phủ định phép kéo theo $\\neg(p\\to q) \\equiv p \\land \\neg q$ (nhiều bạn nhầm thành $\\to$ là mất điểm!).",
          "<strong>(b)</strong> De Morgan 2 lần rồi dùng luật phân phối."
        ]
      },
      {
        num: "Problem 2", pts: "2.5 pts", ch: 2, labelEn: "Counting & Recurrence", labelVi: "Bù trừ & Truy hồi",
        promptEn: "(a) How many integers in $\\{1,2,\\dots,210\\}$ are divisible by neither 3 nor 7?<br>(b) Solve $a_n = 8a_{n-1} - 15a_{n-2}$ ($n \\ge 2$), $a_0=2, a_1=8$.",
        promptVi: "(a) Có bao nhiêu số từ 1 đến 210 không chia hết cho cả 3 lẫn 7?<br>(b) Giải $a_n = 8a_{n-1} - 15a_{n-2}$, $a_0=2, a_1=8$.",
        solEn: [
          "<strong>(a)</strong> Complement of PIE: $|D_3|=70, |D_7|=30, |D_{21}|=10 \\implies |D_3\\cup D_7|=70+30-10=90$. Neither $= 210 - 90 = \\mathbf{120}$.",
          "<strong>(b)</strong> $r^2 - 8r + 15 = (r-3)(r-5)=0 \\implies r_1=3, r_2=5$. System: $\\alpha_1+\\alpha_2=2,\\ 3\\alpha_1+5\\alpha_2=8 \\implies 2\\alpha_2=2 \\implies \\alpha_1=1, \\alpha_2=1$. Answer: <strong>$a_n = 3^n + 5^n$</strong>. <strong>Check $n=2$:</strong> $64-30=34 = 9+25$ ✓!"
        ],
        solVi: [
          "<strong>(a)</strong> $210 - (70+30-10) = \\mathbf{120}$. <strong>(b)</strong> $r=3,5 \\Rightarrow \\mathbf{a_n = 3^n + 5^n}$. Thử $n=2$: khớp 34 ✓."
        ]
      },
      {
        num: "Problem 3", pts: "2.5 pts", ch: 3, labelEn: "Generation Method", labelVi: "PP Sinh tổ hợp",
        promptEn: "Generate the next 4 3-combinations of $\\{1,2,3,4,5\\}$ after $(1,2,5)$ (no pseudocode).",
        promptVi: "Sinh 4 tổ hợp chập 3 tiếp theo của $\\{1..5\\}$ sau $(1,2,5)$.",
        solEn: [
          "Upper bounds $(n-k+i) = (3, 4, 5)$:",
          "1) $(1,2,5)$: pivot $i=2$ ($2&lt;4$) ⇒ $a_2=3, a_3=4$ → <strong>$(1,3,4)$</strong>.<br>2) $(1,3,4)$: pivot $i=3$ ($4&lt;5$) ⇒ <strong>$(1,3,5)$</strong>.<br>3) $(1,3,5)$: pivot $i=2$ ($3&lt;4$) ⇒ $a_2=4, a_3=5$ → <strong>$(1,4,5)$</strong>.<br>4) $(1,4,5)$: pivot $i=1$ ($1&lt;3$) ⇒ $a_1=2, a_2=3, a_3=4$ → <strong>$(2,3,4)$</strong>."
        ],
        solVi: [
          "Cận trên $(3,4,5)$: <strong>(1,3,4) → (1,3,5) → (1,4,5) → (2,3,4)</strong>."
        ]
      },
      {
        num: "Problem 4", pts: "3.0 pts", ch: 4, labelEn: "TSP Matrix Reduction", labelVi: "TSP Rút gọn ma trận",
        promptEn: "Perform row/column reduction, find $LB_0$, compute $\\theta(i,j)$, and solve the TSP using Branch and Bound with Matrix Reduction.",
        promptVi: "Rút gọn ma trận, tìm $LB_0$, tính $\\theta(i,j)$ và giải TSP đầy đủ.",
        tspMatrix: [[null,2,9,10],[1,null,6,4],[15,7,null,8],[6,3,12,null]],
        solEn: [
          "Row mins $r=(2,1,7,3),\\ \\sum r=13$; Col mins $s=(0,0,5,1),\\ \\sum s=6 \\implies LB_0 = \\mathbf{19}$.",
          "Max penalty tied at $\\theta(2,1)=\\theta(4,2)=3$. Solving yields optimal tour <strong>$1\\to3\\to4\\to2\\to1$, Cost = $9+8+3+1 = \\mathbf{21}$</strong>. Inspect every intermediate matrix on the zoomable tree below!"
        ],
        solVi: [
          "$LB_0 = 13 + 6 = 19$. Hành trình tối ưu: <strong>$1\\to3\\to4\\to2\\to1 = 21$</strong>."
        ]
      }
    ]
  },

  // ========================= SET 08 =========================
  {
    id: "set-08",
    code: "SET 08",
    titleEn: "Mock Exam Set 08",
    titleVi: "Đề mẫu số 08",
    tags: ["CNF", "Derangements", "Recurrence", "Backtracking", "Knapsack (Reorder!)"],
    rubric: "P1 (2.0: a=1.0, b=1.0) | P2 (2.5: a=1.0, b=1.5) | P3 (2.5: pruning=0.5, 11 strings=2.0) | P4 (3.0: sorting=0.5, tree=2.0, conclusion=0.5)",
    problems: [
      {
        num: "Problem 1", pts: "2.0 pts", ch: 1, labelEn: "Logic & Sets", labelVi: "CNF & Tập hợp",
        promptEn: "(a) Convert $\\neg(p \\to q) \\lor (r \\to s)$ into CNF.<br>(b) Given $A=\\{a,b,c\\}, B=\\{b,c,d\\}$, find $(A\\cup B)-(A\\cap B)$ and $|\\mathcal{P}(A\\cap B)|$.",
        promptVi: "(a) Chuyển $\\neg(p \\to q) \\lor (r \\to s)$ về CNF.<br>(b) Tìm $(A\\cup B)-(A\\cap B)$ và $|\\mathcal{P}(A\\cap B)|$.",
        solEn: [
          "<strong>(a)</strong> $\\neg(\\neg p\\lor q)\\lor(\\neg r\\lor s)$ <span class=\"law-tag\">Imp ×2</span> $\\equiv (p\\land\\neg q)\\lor(\\neg r\\lor s)$ <span class=\"law-tag\">De Morgan + Double Neg</span> $\\equiv$ <strong>$(p\\lor\\neg r\\lor s)\\land(\\neg q\\lor\\neg r\\lor s)$</strong> <span class=\"law-tag\">Distributive</span>.",
          "<strong>(b)</strong> $A\\cup B=\\{a,b,c,d\\},\\ A\\cap B=\\{b,c\\} \\implies (A\\cup B)-(A\\cap B)=\\mathbf{\\{a,d\\}}$. $|\\mathcal{P}(A\\cap B)| = 2^{|\\{b,c\\}|} = 2^2 = \\mathbf{4}$."
        ],
        solVi: [
          "<strong>(a)</strong> Đủ 3 bước CNF ra <strong>$(p\\lor\\neg r\\lor s)\\land(\\neg q\\lor\\neg r\\lor s)$</strong>. <strong>(b)</strong> $\\{a,d\\}$ và $2^2=4$."
        ]
      },
      {
        num: "Problem 2", pts: "2.5 pts", ch: 2, labelEn: "Derangements & Recurrence", labelVi: "Mất thứ tự & Truy hồi",
        promptEn: "(a) How many derangements of 4 elements exist? Use the Principle of Inclusion-Exclusion.<br>(b) Solve $a_n = 2a_{n-1} + 3a_{n-2}$ ($n \\ge 2$), $a_0=2, a_1=2$.",
        promptVi: "(a) Tính số mất thứ tự $D_4$ bằng nguyên lý bù trừ.<br>(b) Giải $a_n = 2a_{n-1} + 3a_{n-2}$, $a_0=2, a_1=2$.",
        solEn: [
          "<strong>(a)</strong> Let $A_i$ = permutations fixing element $i$. $N_0=4!=24$, $N_1=\\binom{4}{1}3!=24$, $N_2=\\binom{4}{2}2!=12$, $N_3=\\binom{4}{3}1!=4$, $N_4=\\binom{4}{4}0!=1$. PIE: $D_4 = 24 - 24 + 12 - 4 + 1 = \\mathbf{9}$.",
          "<strong>(b)</strong> $r^2 - 2r - 3 = (r-3)(r+1)=0 \\implies r_1=3, r_2=-1$. System: $\\alpha_1+\\alpha_2=2,\\ 3\\alpha_1-\\alpha_2=2 \\implies 4\\alpha_1=4 \\implies \\alpha_1=1, \\alpha_2=1$. Answer: <strong>$a_n = 3^n + (-1)^n$</strong>. <strong>Check $n=2$:</strong> $4+6=10 = 9+1$ ✓!"
        ],
        solVi: [
          "<strong>(a)</strong> Trình bày rõ $N_k=\\binom{4}{k}(4-k)!$: $D_4 = 24-24+12-4+1 = \\mathbf{9}$. <strong>(b)</strong> $\\mathbf{a_n = 3^n + (-1)^n}$. Thử $n=2$: khớp 10 ✓."
        ]
      },
      {
        num: "Problem 3", pts: "2.5 pts", ch: 3, labelEn: "Backtracking + SVG Tree", labelVi: "Quay lui đếm bit 1",
        promptEn: "Using backtracking (no pseudocode), list all binary strings of length $n=4$ containing <strong>at most two 1s</strong>. Mark pruned branches when count of 1s exceeds 2.",
        promptVi: "Dùng quay lui liệt kê xâu nhị phân độ dài 4 có <strong>nhiều nhất 2 bit 1</strong>.",
        backtrackTree: { type: "bin", n: 4, k: 4, rule: "max2ones" },
        solEn: [
          "<strong>Pruning rule:</strong> Track running count <code>ones</code>; prune immediately if assigning $x_i=1$ yields <code>ones = 3</code>.",
          "<strong>Count check:</strong> $\\binom{4}{0}+\\binom{4}{1}+\\binom{4}{2} = 1+4+6 = \\mathbf{11}$ valid strings: <code>0000, 0001, 0010, 0011, 0100, 0101, 0110, 1000, 1001, 1010, 1100</code>. See exact pruning tree below!"
        ],
        solVi: [
          "Cắt nhánh ngay khi số bit 1 vượt quá 2 → đúng 11 xâu hợp lệ (kiểm chứng $C(4,0)+C(4,1)+C(4,2)=11$!)."
        ]
      },
      {
        num: "Problem 4", pts: "3.0 pts", ch: 4, labelEn: "Knapsack B&B (Reordered!)", labelVi: "Nhánh cận (Phải sắp xếp!)",
        promptEn: "Solve using Branch and Bound (<strong>watch sorting!</strong>):<br>$\\max f(x) = 8x_1 + 5x_2 + 4x_3 \\quad \\text{s.t.} \\quad 4x_1 + 3x_2 + 2x_3 \\le 5,\\; x_j \\in \\{0,1\\}$.",
        promptVi: "Giải bài toán Cái túi 0-1 (lưu ý sắp xếp lại thứ tự biến $x_1, x_3, x_2$!).",
        knapsack: { capacity: 5, items: [{name:"x1",c:8,a:4},{name:"x2",c:5,a:3},{name:"x3",c:4,a:2}] },
        solEn: [
          "<strong>TRAP — MUST REORDER!</strong> Ratios: $x_1(8/4=2.0),\\ x_3(4/2=2.0),\\ x_2(5/3\\approx 1.67) \\implies$ branch in order <strong>$(x_1, x_3, x_2)$</strong>!",
          "First leaf $(x_1=1, x_3=0, x_2=0)$ gives $f_{\\text{best}}=8$. Branch $x_1=0$ has $g=5\\cdot 2.0 = 10 &gt; 8$, expands to $(x_1=0, x_3=1, x_2=1)$ giving <strong>$f^* = 4+5 = \\mathbf{9}$</strong> (weight $2+3=5$).",
          "<strong>Conclusion in ORIGINAL variable order $(x_1, x_2, x_3)$:</strong> <strong>$x^* = (0, 1, 1),\\ f^* = 9$</strong>!"
        ],
        solVi: [
          "<strong>Bẫy kinh điển:</strong> phải đổi thứ tự xét thành <strong>$(x_1, x_3, x_2)$</strong>! Khi kết luận nhớ đổi về đúng thứ tự gốc $(x_1,x_2,x_3)$: <strong>$(0,1,1),\\ f^*=9$</strong>!"
        ]
      }
    ]
  },

  // ========================= SET 09 =========================
  {
    id: "set-09",
    code: "SET 09",
    titleEn: "Mock Exam Set 09",
    titleVi: "Đề mẫu số 09",
    tags: ["Tautology", "Bit Strings", "Recurrence (Repeated)", "Perm Gen", "TSP Reduction"],
    rubric: "P1 (2.0: a=1.0, b=1.0) | P2 (2.5: a=1.0, b=1.5) | P3 (2.5: 0.5 rules + 2.0 trace) | P4 (3.0: reduction=1.0, tree & tour=2.0)",
    problems: [
      {
        num: "Problem 1", pts: "2.0 pts", ch: 1, labelEn: "Logic & Sets", labelVi: "Hằng đúng & Bit",
        promptEn: "(a) Using equivalence laws, prove that $((p \\lor q) \\land \\neg p) \\to q$ is a tautology.<br>(b) Represent $A=\\{2,4,6\\}$ and $B=\\{1,2,3\\}$ as 6-bit strings over $U=\\{1..6\\}$, then compute $\\overline{A}\\cap B$.",
        promptVi: "(a) Chứng minh $((p \\lor q) \\land \\neg p) \\to q$ là hằng đúng.<br>(b) Biểu diễn $A, B$ bằng 6 bit và tính $\\overline{A}\\cap B$.",
        solEn: [
          "<strong>(a)</strong> $((p\\lor q)\\land\\neg p)\\to q \\equiv ((p\\land\\neg p)\\lor(q\\land\\neg p))\\to q$ <span class=\"law-tag\">Distributive</span> $\\equiv (F\\lor(q\\land\\neg p))\\to q$ <span class=\"law-tag\">Negation</span> $\\equiv (q\\land\\neg p)\\to q$ <span class=\"law-tag\">Identity</span> $\\equiv \\neg(q\\land\\neg p)\\lor q$ <span class=\"law-tag\">Imp</span> $\\equiv (\\neg q\\lor p)\\lor q$ <span class=\"law-tag\">De Morgan + Double Neg</span> $\\equiv (\\neg q\\lor q)\\lor p \\equiv T\\lor p \\equiv T$ <span class=\"law-tag\">Neg + Dom</span>.",
          "<strong>(b)</strong> $A =$ <code>010101</code>, $\\overline{A} =$ <code>101010</code>, $B =$ <code>111000</code> $\\implies \\overline{A}\\cap B =$ <code>101010 &amp; 111000 = 101000</code> $= \\mathbf{\\{1, 3\\}}$."
        ],
        solVi: [
          "<strong>(a)</strong> Đủ các bước ghi rõ tên luật từ phân phối → bù → đồng nhất → khử kéo theo → De Morgan → luật nuốt ra $T$.",
          "<strong>(b)</strong> $\\overline{A}\\cap B =$ <code>101000</code> $= \\{1,3\\}$."
        ]
      },
      {
        num: "Problem 2", pts: "2.5 pts", ch: 2, labelEn: "Counting & Recurrence", labelVi: "Bù trừ & Truy hồi",
        promptEn: "(a) How many integers between 1 and 100 (inclusive) are divisible by 4 or 6?<br>(b) Solve $a_n = 10a_{n-1} - 25a_{n-2}$ ($n \\ge 2$), $a_0=1, a_1=10$.",
        promptVi: "(a) Có bao nhiêu số từ 1 đến 100 chia hết cho 4 hoặc 6?<br>(b) Giải $a_n = 10a_{n-1} - 25a_{n-2}$, $a_0=1, a_1=10$.",
        solEn: [
          "<strong>(a) Watch $\\mathrm{lcm}(4,6) = 12$ (NOT 24!):</strong> $|D_4|=25, |D_6|=16, |D_{12}|=8 \\implies 25 + 16 - 8 = \\mathbf{33}$.",
          "<strong>(b)</strong> $r^2 - 10r + 25 = (r-5)^2 = 0 \\implies r_0=5$ (repeated). $a_n = (\\alpha_1+\\alpha_2 n)5^n$. $a_0=1\\Rightarrow\\alpha_1=1$; $a_1=10\\Rightarrow 5(1+\\alpha_2)=10\\Rightarrow\\alpha_2=1$. Answer: <strong>$a_n = (1+n)5^n$</strong>. <strong>Check $n=2$:</strong> $100-25=75 = 3\\cdot 25$ ✓!"
        ],
        solVi: [
          "<strong>(a)</strong> BCNN(4,6)=12 ⇒ $25+16-8=\\mathbf{33}$. <strong>(b)</strong> Nghiệm kép $r_0=5 \\Rightarrow \\mathbf{a_n = (1+n)5^n}$. Thử $n=2$: khớp 75 ✓."
        ]
      },
      {
        num: "Problem 3", pts: "2.5 pts", ch: 3, labelEn: "Generation Method", labelVi: "PP Sinh hoán vị",
        promptEn: "Find the next 3 permutations of $\\{1,2,3,4\\}$ after $(2,4,3,1)$ (no pseudocode).",
        promptVi: "Tìm 3 hoán vị tiếp theo của $(2,4,3,1)$.",
        solEn: [
          "1) $(2,4,3,1)$: pivot $j=1$ ($2&lt;4$). Smallest $&gt;2$ on right is $a_3=3$. Swap $a_1\\leftrightarrow a_3 \\to (3,4,2,1)$. Reverse $(4,2,1) \\to$ <strong>$(3,1,2,4)$</strong>.",
          "2) $(3,1,2,4)$: pivot $j=3$ ($2&lt;4$). Swap $a_3\\leftrightarrow a_4 \\to$ <strong>$(3,1,4,2)$</strong>.",
          "3) $(3,1,4,2)$: pivot $j=2$ ($1&lt;4$). Smallest $&gt;1$ on right is $a_4=2$. Swap $a_2\\leftrightarrow a_4 \\to (3,2,4,1)$. Reverse $(4,1) \\to$ <strong>$(3,2,1,4)$</strong>."
        ],
        solVi: [
          "<strong>(3,1,2,4) → (3,1,4,2) → (3,2,1,4)</strong> (mỗi bước ghi rõ chốt $j$, đổi chỗ và lật ngược đuôi!)."
        ]
      },
      {
        num: "Problem 4", pts: "3.0 pts", ch: 4, labelEn: "TSP Matrix Reduction", labelVi: "TSP Rút gọn ma trận",
        promptEn: "Perform initial reduction, find $LB_0$, compute $\\theta(i,j)$, and solve the TSP using Branch and Bound with Matrix Reduction.",
        promptVi: "Rút gọn ma trận, tính $\\theta(i,j)$ và giải TSP đầy đủ.",
        tspMatrix: [[null,7,3,12],[3,null,6,14],[5,8,null,6],[9,3,5,null]],
        solEn: [
          "Row mins $r=(3,3,5,3),\\ \\sum r=14$; Col mins $s=(0,0,0,1),\\ \\sum s=1 \\implies LB_0 = \\mathbf{15}$.",
          "Max penalty at $(3,4)$: $\\theta(3,4)=0+8=8$. Optimal tour <strong>$1\\to3\\to4\\to2\\to1$, Cost = $3+6+3+3 = \\mathbf{15}$</strong> — hits $LB_0$ directly so every excluded branch ($LB\\ge 23$) is immediately pruned!"
        ],
        solVi: [
          "$LB_0 = 15$, phạt max $\\theta(3,4)=8$, thu ngay hành trình <strong>$1\\to3\\to4\\to2\\to1 = 15$</strong> chạm đúng cận dưới!"
        ]
      }
    ]
  },

  // ========================= SET 10 =========================
  {
    id: "set-10",
    code: "SET 10",
    titleEn: "Mock Exam Set 10",
    titleVi: "Đề mẫu số 10",
    tags: ["Counterexample", "Set Laws", "Anagrams", "Comb Backtrack", "Knapsack B&B"],
    rubric: "P1 (2.0: a=1.0, b=1.0) | P2 (2.5: a=1.0, b=1.5) | P3 (2.5: bounds=0.5, tree & 4 configs=2.0) | P4 (3.0: ratios=0.5, tree=2.0, conclusion=0.5)",
    problems: [
      {
        num: "Problem 1", pts: "2.0 pts", ch: 1, labelEn: "Logic & Sets", labelVi: "Phản ví dụ & Tập hợp",
        promptEn: "(a) Let $P(x)$ be \"$x^2 + x + 41$ is prime\". Find truth values of $\\forall x \\in \\{0,1,2,3\\},\\, P(x)$ and $\\forall x \\in \\mathbb{N},\\, P(x)$ (give a counterexample if false).<br>(b) Prove using set laws that $A \\cap (B - A) = \\emptyset$.",
        promptVi: "(a) Cho $P(x)$: \"$x^2+x+41$ nguyên tố\". Xác định chân lý trên $\\{0,1,2,3\\}$ và $\\mathbb{N}$.<br>(b) Chứng minh $A \\cap (B - A) = \\emptyset$.",
        solEn: [
          "<strong>(a)</strong> Check $x=0\\to 41,\\ x=1\\to 43,\\ x=2\\to 47,\\ x=3\\to 53$ — all prime ⇒ $\\forall x\\in\\{0,1,2,3\\}, P(x)$ is <strong>True</strong>. Over $\\mathbb{N}$: <strong>False</strong>, counterexample $x=40$: $40^2+40+41 = 40(41)+41 = 41^2 = 1681$ (composite!).",
          "<strong>(b)</strong> $A \\cap (B - A) = A \\cap (B \\cap \\overline{A})$ <span class=\"law-tag\">Def. −</span> $= (A \\cap \\overline{A}) \\cap B$ <span class=\"law-tag\">Comm + Assoc</span> $= \\emptyset \\cap B$ <span class=\"law-tag\">Complement</span> $= \\emptyset$ <span class=\"law-tag\">Domination</span>."
        ],
        solVi: [
          "<strong>(a)</strong> Trên $\\{0,1,2,3\\}$ đều nguyên tố (Đúng); trên $\\mathbb{N}$ Sai vì phản ví dụ $x=40 \\Rightarrow 41^2$ (hợp số).",
          "<strong>(b)</strong> Đổi hiệu thành giao bù → giao hoán/kết hợp → $A\\cap\\overline{A}=\\emptyset$ → luật nuốt ra $\\emptyset$."
        ]
      },
      {
        num: "Problem 2", pts: "2.5 pts", ch: 2, labelEn: "Counting & Recurrence", labelVi: "Hoán vị lặp & Truy hồi",
        promptEn: "(a) How many distinct strings can be formed by rearranging all letters of <code>LEVEL</code>?<br>(b) Solve $a_n = 3a_{n-1} + 4a_{n-2}$ ($n \\ge 2$), $a_0=3, a_1=2$.",
        promptVi: "(a) Có bao nhiêu xâu phân biệt khi sắp xếp các chữ cái của từ <code>LEVEL</code>?<br>(b) Giải $a_n = 3a_{n-1} + 4a_{n-2}$, $a_0=3, a_1=2$.",
        solEn: [
          "<strong>(a) Multiset permutation:</strong> Total length 5 with letter counts <code>L:2, E:2, V:1</code> $\\implies \\dfrac{5!}{2!\\,2!\\,1!} = \\dfrac{120}{4} = \\mathbf{30}$ distinct strings.",
          "<strong>(b)</strong> $r^2 - 3r - 4 = (r-4)(r+1)=0 \\implies r_1=4, r_2=-1$. System: $\\alpha_1+\\alpha_2=3,\\ 4\\alpha_1-\\alpha_2=2 \\implies 5\\alpha_1=5 \\implies \\alpha_1=1, \\alpha_2=2$. Answer: <strong>$a_n = 4^n + 2(-1)^n$</strong>. <strong>Check $n=2$:</strong> $3(2)+4(3)=18 = 16+2$ ✓!"
        ],
        solVi: [
          "<strong>(a)</strong> Hoán vị lặp: $5!/(2!\\cdot 2!\\cdot 1!) = \\mathbf{30}$. <strong>(b)</strong> $r=4,-1 \\Rightarrow \\mathbf{a_n = 4^n + 2(-1)^n}$. Thử $n=2$: khớp 18 ✓."
        ]
      },
      {
        num: "Problem 3", pts: "2.5 pts", ch: 3, labelEn: "Backtracking + SVG Tree", labelVi: "Quay lui Tổ hợp",
        promptEn: "Using backtracking (no pseudocode), enumerate all 3-combinations of $\\{1,2,3,4\\}$. Draw the complete search tree.",
        promptVi: "Dùng quay lui liệt kê mọi tổ hợp chập 3 của $\\{1,2,3,4\\}$ và vẽ cây tìm kiếm.",
        backtrackTree: { type: "comb", n: 4, k: 3, rule: "" },
        solEn: [
          "<strong>Bounds ($n=4, k=3$):</strong> $c_1\\in[1..2]$, $c_2\\in[c_1+1..3]$, $c_3\\in[c_2+1..4]$.",
          "<strong>4 valid combinations:</strong> <code>(1,2,3), (1,2,4), (1,3,4), (2,3,4)</code> — see complete tree below!"
        ],
        solVi: [
          "Đủ $\\binom{4}{3}=4$ tổ hợp, xem cây tìm kiếm đầy đủ ngay bên dưới!"
        ]
      },
      {
        num: "Problem 4", pts: "3.0 pts", ch: 4, labelEn: "Knapsack B&B", labelVi: "Nhánh cận Cái túi",
        promptEn: "Solve the 0-1 Knapsack Problem using Branch and Bound:<br>$\\max f(x) = 14x_1 + 9x_2 + 6x_3 \\quad \\text{s.t.} \\quad 7x_1 + 5x_2 + 4x_3 \\le 10,\\; x_j \\in \\{0,1\\}$.",
        promptVi: "Giải bài toán Cái túi 0-1 bằng Nhánh cận và vẽ cây tìm kiếm.",
        knapsack: { capacity: 10, items: [{name:"x1",c:14,a:7},{name:"x2",c:9,a:5},{name:"x3",c:6,a:4}] },
        solEn: [
          "Ratios: $x_1(14/7=2.0) &gt; x_2(9/5=1.8) &gt; x_3(6/4=1.5)$ (already sorted!).",
          "Branch $x_1=1$ gives $(1,0,0),\\ f_{\\text{best}}=14$ ($w=3$, neither $x_2$ nor $x_3$ fits). Branch $x_1=0$ has $g=10\\cdot 1.8=18&gt;14$, expands to $(0,1,1)$ with <strong>$f^*=9+6=\\mathbf{15}$</strong> (weight $5+4=9\\le 10$)."
        ],
        solVi: [
          "Tỷ lệ $2.0 &gt; 1.8 &gt; 1.5$. Nhánh $x_1=1$ chỉ được 14; nhánh $x_1=0$ có $g=18&gt;14$ nên mở ra và tìm được nghiệm tối ưu <strong>$(0,1,1),\\ f^*=15$</strong>!"
        ]
      }
    ]
  }
];
