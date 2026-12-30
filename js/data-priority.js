/* ============================================================================
   DM1 Exam Hub — 7 Priority Exam Topics Data (Bilingual EN / VI)
   Grounded in PTIT Textbook Chapters 1–4 + Rosen + 10 Mock Exam Sets
   ============================================================================ */
window.DM1_PRIORITY = [
  {
    id: "truth-tables",
    num: "01",
    chapter: 1,
    labId: "lab-truth",
    badgeEn: "Ch 1 • Logic",
    badgeVi: "Chương 1 • Logic",
    titleEn: "Truth Tables & Logical Operators",
    titleVi: "Bảng giá trị chân lý & Phép toán mệnh đề",
    weightEn: "Very High (Foundations + Proof Check)",
    weightVi: "Rất cao (Nền tảng & Kiểm tra tương đương)",
    summaryEn: "A truth table enumerates all $2^k$ truth assignments for $k$ atomic propositions to evaluate compound formulas, prove equivalences, and classify tautologies, contradictions, or contingencies.",
    summaryVi: "Bảng chân lý liệt kê toàn bộ $2^k$ tổ hợp đúng/sai của $k$ mệnh đề nguyên tử nhằm tính giá trị mệnh đề phức hợp, chứng minh tương đương logic, hằng đúng (tautology), mâu thuẫn (contradiction).",
    formulas: [
      { labelEn: "Implication Equivalence", labelVi: "Tương đương phép kéo theo", tex: "$$p \\to q \\equiv \\neg p \\lor q$$" },
      { labelEn: "Biconditional & XOR", labelVi: "Tương đương & Tuyển loại (XOR)", tex: "$$p \\leftrightarrow q \\equiv (p \\to q) \\land (q \\to p) \\equiv \\neg(p \\oplus q)$$" },
      { labelEn: "De Morgan's Laws", labelVi: "Luật De Morgan", tex: "$$\\neg(p \\land q) \\equiv \\neg p \\lor \\neg q, \\qquad \\neg(p \\lor q) \\equiv \\neg p \\land \\neg q$$" },
      { labelEn: "Number of Rows", labelVi: "Số dòng của bảng", tex: "$$\\text{Rows} = 2^k \\quad (k = 2 \\to 4,\\ k = 3 \\to 8,\\ k = 4 \\to 16)$$" }
    ],
    operatorTable: [
      ["p", "q", "¬p", "p ∧ q", "p ∨ q", "p ⊕ q", "p → q", "p ↔ q"],
      ["T", "T", "F", "T", "T", "F", "T", "T"],
      ["T", "F", "F", "F", "T", "T", "F", "F"],
      ["F", "T", "T", "F", "T", "T", "T", "F"],
      ["F", "F", "T", "F", "F", "F", "T", "T"]
    ],
    stepsEn: [
      "List all $k$ distinct variables in alphabetical order and create $2^k$ rows in standard descending order (TT, TF, FT, FF — or binary 11, 10, 01, 00). Never miss a combination.",
      "Follow operator precedence strictly: $\\neg$ (highest) $\\to$ $\\land$ $\\to$ $\\lor, \\oplus$ $\\to$ $\\to$ $\\to$ $\\leftrightarrow$ (lowest), evaluating innermost parentheses first.",
      "Add one column per intermediate sub-expression so graders can verify partial credit even if the final column has a slip.",
      "Classify the final column: all T = <strong>Tautology</strong>; all F = <strong>Contradiction</strong>; mixed T/F = <strong>Contingency</strong>. Two formulas are equivalent ($A \\equiv B$) iff their final columns match identically."
    ],
    stepsVi: [
      "Liệt kê $k$ biến phân biệt theo thứ tự chữ cái và tạo đúng $2^k$ dòng theo thứ tự chuẩn (T,T; T,F; F,T; F,F hoặc 1→0) để tránh sót trường hợp.",
      "Tuân thủ nghiêm thứ tự ưu tiên phép toán: $\\neg$ (cao nhất) $\\to$ $\\land$ $\\to$ $\\lor, \\oplus$ $\\to$ $\\to$ $\\to$ $\\leftrightarrow$ (thấp nhất); tính trong ngoặc trước.",
      "Tạo cột riêng cho từng mệnh đề con trung gian — vừa dễ kiểm soát lỗi, vừa lấy trọn điểm thành phần.",
      "Kết luận theo cột cuối: toàn T = <strong>Hằng đúng (Tautology)</strong>; toàn F = <strong>Mâu thuẫn (Contradiction)</strong>; lẫn T/F = <strong>Tiếp liên/Khả thỏa</strong>. Hai mệnh đề tương đương ($A \\equiv B$) khi 2 cột cuối giống hệt nhau."
    ],
    trapsEn: [
      "<strong>Implication trap:</strong> $F \\to T$ and $F \\to F$ are BOTH <strong>True</strong>! Only $T \\to F$ is False.",
      "<strong>Textbook errata (PTIT p.9 Table 1.4):</strong> The printed table mistakenly writes $p \\land F \\equiv p$ instead of $p \\lor F \\equiv p$. Remember: Identity is $p \\land T \\equiv p$ and $p \\lor F \\equiv p$; Domination is $p \\lor T \\equiv T$ and $p \\land F \\equiv F$.",
      "<strong>Exam instruction check:</strong> If a prompt explicitly says <em>\"using logical equivalence laws (not truth tables)\"</em>, you MUST use algebraic laws — truth tables score 0! Conversely, if it asks for a truth table, build every intermediate column."
    ],
    trapsVi: [
      "<strong>Bẫy phép kéo theo:</strong> $F \\to T$ và $F \\to F$ đều cho kết quả <strong>ĐÚNG (T)</strong>! Duy nhất $T \\to F$ là Sai (F).",
      "<strong>Lỗi in giáo trình PTIT (tr.9 Bảng 1.4):</strong> Sách in nhầm $p \\land F \\Leftrightarrow p$. Chính xác phải là: Đồng nhất ($p \\land T \\equiv p$, $p \\lor F \\equiv p$); Nuốt ($p \\lor T \\equiv T$, $p \\land F \\equiv F$).",
      "<strong>Đọc kỹ đề thi:</strong> Nếu đề ghi <em>\"not truth tables\"</em> thì bắt buộc chứng minh bằng luật tương đương. Nếu đề yêu cầu bảng chân lý thì phải kẻ đủ cột trung gian."
    ],
    workedEn: "Show $(p \\to q) \\leftrightarrow (\\neg q \\to \\neg p)$ is a tautology (PTIT Ch.1 Ex 1a): build columns $p, q, \\neg p, \\neg q, p\\to q, \\neg q\\to\\neg p$, and biconditional. Rows: TT→T↔T(T), TF→F↔F(T), FT→T↔T(T), FF→T↔T(T). All T ⇒ Tautology (Contrapositive Law).",
    workedVi: "Chứng minh $(p \\to q) \\leftrightarrow (\\neg q \\to \\neg p)$ là hằng đúng (Bài 1a Ch.1 PTIT): lập đủ cột trung gian. 4 dòng đều cho cột $p\\to q$ và $\\neg q\\to\\neg p$ lần lượt là (T,F,T,T) trùng khớp nhau ⇒ cột cuối toàn T ⇒ Hằng đúng (Luật phản đảo)."
  },
  {
    id: "recurrence",
    num: "02",
    chapter: 2,
    labId: "lab-recurrence",
    badgeEn: "Ch 2 • Recurrence",
    badgeVi: "Chương 2 • Truy hồi",
    titleEn: "Linear Recurrence Relations",
    titleVi: "Hệ thức truy hồi tuyến tính hệ số hằng",
    weightEn: "Guaranteed on Exam (1.5 pts in every mock set!)",
    weightVi: "Chắc chắn ra thi (1.5đ ở cả 10/10 đề mẫu!)",
    summaryEn: "Solve second-order (and higher-order) linear homogeneous recurrence relations with constant coefficients using the characteristic equation $r^2 - c_1 r - c_2 = 0$, plus modeling binary-string recurrences and basic non-homogeneous forms.",
    summaryVi: "Giải hệ thức truy hồi tuyến tính thuần nhất hệ số hằng bậc 2 (và bậc $k$) bằng phương trình đặc trưng $r^2 - c_1 r - c_2 = 0$, kết hợp lập hệ thức truy hồi đếm xâu nhị phân và dạng không thuần nhất cơ bản.",
    formulas: [
      { labelEn: "Characteristic Equation", labelVi: "Phương trình đặc trưng", tex: "$$a_n = c_1 a_{n-1} + c_2 a_{n-2} \\implies r^2 - c_1 r - c_2 = 0$$" },
      { labelEn: "Case 1: Distinct Real Roots (r₁ ≠ r₂)", labelVi: "TH1: Hai nghiệm thực phân biệt", tex: "$$a_n = \\alpha_1 r_1^n + \\alpha_2 r_2^n$$" },
      { labelEn: "Case 2: Repeated Root (r₀)", labelVi: "TH2: Nghiệm kép", tex: "$$a_n = (\\alpha_1 + \\alpha_2 n)\\, r_0^n$$" },
      { labelEn: "Case 3: Complex Roots r = ρ(cos θ ± i sin θ)", labelVi: "TH3: Nghiệm phức liên hợp", tex: "$$a_n = \\rho^n (\\alpha_1 \\cos n\\theta + \\alpha_2 \\sin n\\theta)$$" }
    ],
    stepsEn: [
      "Move all terms to one side or read $c_1, c_2$ directly from $a_n = c_1 a_{n-1} + c_2 a_{n-2}$. Form the characteristic equation $r^2 - c_1 r - c_2 = 0$ (watch the minus signs!).",
      "Solve the quadratic equation (factoring or quadratic formula) and determine which case applies: distinct real roots, repeated root, or complex conjugate roots.",
      "Write the general closed-form solution with unknown constants $\\alpha_1, \\alpha_2$ (remember to multiply by $n$ in the repeated-root case!).",
      "Substitute $n=0$ and $n=1$ using initial conditions $a_0, a_1$ to solve the $2\\times 2$ linear system for $\\alpha_1, \\alpha_2$.",
      "<strong>Mandatory sanity check:</strong> Compute $a_2$ from the recurrence AND from your closed-form formula. If they match, your signs and constants are correct!"
    ],
    stepsVi: [
      "Xác định đúng hệ số $c_1, c_2$ từ $a_n = c_1 a_{n-1} + c_2 a_{n-2}$. Lập phương trình đặc trưng $r^2 - c_1 r - c_2 = 0$ (đặc biệt cẩn thận dấu trừ!).",
      "Giải phương trình bậc hai để phân loại: 2 nghiệm thực phân biệt, nghiệm kép, hay 2 nghiệm phức liên hợp.",
      "Viết nghiệm tổng quát chứa hằng số $\\alpha_1, \\alpha_2$ (nhớ nhân thêm $n$ ở nghiệm kép!).",
      "Thay $n=0$ và $n=1$ từ điều kiện đầu $a_0, a_1$ để giải hệ 2 phương trình tìm $\\alpha_1, \\alpha_2$.",
      "<strong>Bước kiểm chứng bắt buộc:</strong> Tính $a_2$ (và $a_3$) bằng cả công thức truy hồi gốc và công thức nghiệm vừa tìm — khớp nhau mới chắc chắn đúng 100%!"
    ],
    trapsEn: [
      "<strong>Sign flip trap:</strong> For $a_n = 5a_{n-1} - 6a_{n-2}$, the equation is $r^2 - 5r + 6 = 0$ (NOT $r^2 + 5r - 6 = 0$).",
      "<strong>Textbook errata (PTIT p.34–37):</strong> p.34 prints $r^2 - c_1r + c_2 = 0$ (should be $-c_2$); p.36 prints $r^2 - 6r - 9 = 0$ (should be $+9$); p.37 complex example prints $r^2 + 2r + 4 = 0$ and wrong constants $c_1=1, c_2=\\sqrt{3}$ for $a_n=2a_{n-1}-4a_{n-2}, a_0=4, a_1=4$ (true answer: $a_n = 4 \\cdot 2^n \\cos(n\\pi/3)$!).",
      "<strong>Non-homogeneous quick rule:</strong> For $a_n = c_1 a_{n-1} + f(n)$, compute $a_n = a_n^{(h)} + a_n^{(p)}$. E.g. for $a_n = a_{n-1} + 2^n$ ($a_0=1$), try $a_n^{(p)} = A\\cdot 2^n \\implies A\\cdot 2^n = A\\cdot 2^{n-1} + 2^n \\implies A=2$, so $a_n = 2^{n+1} - 1$."
    ],
    trapsVi: [
      "<strong>Bẫy đổi dấu:</strong> Từ $a_n = 5a_{n-1} - 6a_{n-2}$ chuyển vế sang trái được $a_n - 5a_{n-1} + 6a_{n-2} = 0 \\implies r^2 - 5r + 6 = 0$.",
      "<strong>Lỗi in giáo trình PTIT (tr.34–37):</strong> Tr.34 in nhầm $+c_2$ (đúng là $-c_2$); tr.36 in nhầm $r^2 - 6r - 9 = 0$ (đúng là $+9$); tr.37 ví dụ nghiệm phức $a_n = 2a_{n-1}-4a_{n-2}, a_0=4, a_1=4$ sách giải nhầm $c_1=1, c_2=\\sqrt{3}$ (đúng là $a_n = 4\\cdot 2^n \\cos(n\\pi/3)$!).",
      "<strong>Mở rộng truy hồi không thuần nhất:</strong> $a_n = a_n^{(h)} + a_n^{(p)}$. Với câu $a_n = a_{n-1} + 2n + 3$ (Bài 50a) hoặc $+2^n$ (Bài 51a), có thể giải bằng sai phân/cộng dồn rất nhanh rồi quy nạp kiểm tra."
    ],
    workedEn: "SET 04 P2(b): $a_n = 6a_{n-1} - 9a_{n-2}$, $a_0=1, a_1=6$. Characteristic eq: $r^2 - 6r + 9 = (r-3)^2 = 0 \\implies r_0=3$ (repeated). Form: $a_n = (\\alpha_1 + \\alpha_2 n)3^n$. Plug $n=0$: $\\alpha_1=1$. Plug $n=1$: $3(1+\\alpha_2)=6 \\implies \\alpha_2=1$. Answer: $a_n = (1+n)3^n$. Check $n=2$: $6(6)-9(1)=27 = 3\\cdot 9$. ✓",
    workedVi: "Đề 04 Bài 2(b): $a_n = 6a_{n-1} - 9a_{n-2}$, $a_0=1, a_1=6$. PTĐT: $r^2 - 6r + 9 = (r-3)^2 = 0 \\implies$ nghiệm kép $r_0=3$. Dạng $a_n = (\\alpha_1 + \\alpha_2 n)3^n$. Thay $n=0 \\Rightarrow \\alpha_1=1$; $n=1 \\Rightarrow 3(1+\\alpha_2)=6 \\Rightarrow \\alpha_2=1$. Kết quả: $a_n = (1+n)3^n$. Thử $n=2$: $36-9=27 = (1+2)3^2$. ✓"
  },
  {
    id: "comb-rep",
    num: "03",
    chapter: 2,
    labId: "lab-stars",
    badgeEn: "Ch 2 • Stars & Bars",
    badgeVi: "Chương 2 • Tổ hợp lặp",
    titleEn: "Combinations with Repetition (Stars & Bars)",
    titleVi: "Tổ hợp lặp & Phương trình nghiệm nguyên",
    weightEn: "High (Core PTIT Exam Bank #34–37, #54, #61, #63)",
    weightVi: "Cao (Trọng tâm ngân hàng PTIT Bài 34–37, 54, 61, 63)",
    summaryEn: "Count unordered selections of $k$ objects from $n$ types with repetition allowed — equivalently, the number of non-negative integer solutions to $x_1 + x_2 + \\dots + x_n = k$, including lower and upper bounds using variable substitution and Inclusion-Exclusion.",
    summaryVi: "Đếm số cách chọn không thứ tự $k$ phần tử từ $n$ loại có lặp lại — tương đương đếm số nghiệm nguyên không âm của phương trình $x_1 + x_2 + \\dots + x_n = k$, kể cả khi có ràng buộc cận dưới ($x_i \\ge l_i$) và cận trên ($x_i \\le u_i$).",
    formulas: [
      { labelEn: "Standard Stars & Bars", labelVi: "Công thức chuẩn tổ hợp lặp", tex: "$$K(n, k) = C(n + k - 1,\\, k) = C(n + k - 1,\\, n - 1) = \\binom{n+k-1}{k}$$" },
      { labelEn: "With Lower Bounds xᵢ ≥ lᵢ", labelVi: "Có cận dưới xᵢ ≥ lᵢ", tex: "$$y_i = x_i - l_i \\ge 0 \\implies \\sum y_i = k - \\sum l_i = k' \\implies \\binom{n + k' - 1}{k'}$$" },
      { labelEn: "With Upper Bound xᵢ ≤ uᵢ (PIE)", labelVi: "Có cận trên xᵢ ≤ uᵢ (Bù trừ)", tex: "$$|\\overline{B_1} \\cap \\dots \\cap \\overline{B_m}| = |U| - \\sum |B_i| + \\sum |B_i \\cap B_j| - \\dots$$" }
    ],
    stepsEn: [
      "Identify clearly what is <strong>$n$ (number of variables/types/bins)</strong> and what is <strong>$k$ (total sum/items/stars)</strong>. Do NOT swap them!",
      "<strong>Apply ALL lower bounds first:</strong> Substitute $y_i = x_i - l_i \\ge 0$ and reduce the RHS to $k' = k - \\sum l_i$. (Also translate every upper bound $x_i \\le u_i$ into $y_i \\le u_i - l_i$!)",
      "If there are NO upper bounds, answer immediately: $\\binom{n + k' - 1}{k'}$ (or 0 if $k' < 0$).",
      "If there ARE upper bounds $y_i \\le u'_i$, define \"bad event\" $B_i: y_i \\ge u'_i + 1$. Use Inclusion-Exclusion: Total $-$ (sum of 1 bad) $+$ (sum of 2 bad) $-$ (sum of 3 bad)... Each term simply shifts the RHS down by $(u'_i + 1)$!"
    ],
    stepsVi: [
      "Xác định cực chuẩn đâu là <strong>$n$ (số biến / số loại / số hộp)</strong> và đâu là <strong>$k$ (tổng cần đạt / số vật giống nhau)</strong>. Đừng bao giờ đảo ngược!",
      "<strong>Xử lý cận dưới trước tiên:</strong> Đặt $y_i = x_i - l_i \\ge 0$ và rút tổng vế phải còn $k' = k - \\sum l_i$. (Nhớ đổi luôn cận trên thành $y_i \\le u_i - l_i$!)",
      "Nếu không còn cận trên, áp dụng ngay: $\\binom{n + k' - 1}{k'}$ (bằng 0 nếu $k' < 0$).",
      "Nếu có cận trên $y_i \\le u'_i$, đặt biến cố xấu $B_i: y_i \\ge u'_i + 1$. Áp dụng Nguyên lý bù trừ: Tổng $-$ (1 biến cố xấu) $+$ (2 biến cố xấu) $-$ ... Mỗi lần vi phạm chỉ cần trừ thêm $(u'_i + 1)$ ở vế phải!"
    ],
    trapsEn: [
      "<strong>Swapping n and k:</strong> For $x_1 + x_2 + x_3 = 11$, there are $n=3$ types and $k=11$ items → $C(3+11-1, 11) = C(13, 2) = 78$ (NOT $C(13, 10)$? Wait: $C(13, 11)=C(13,2)=78$; trap is writing $C(11+3-1, 3) = C(13,3)$!).",
      "<strong>Forgetting +1 in bad events:</strong> The complement of $x_3 \\le 5$ is $x_3 \\ge \\mathbf{6}$ (NOT $x_3 \\ge 5$).",
      "<strong>Forgetting to adjust upper bound after lower bound shift:</strong> For $1 \\le x_1 \\le 5$, setting $y_1 = x_1 - 1$ makes the bad event $y_1 \\ge 5$ (i.e. $x_1 \\ge 6$), NOT $y_1 \\ge 6$!"
    ],
    trapsVi: [
      "<strong>Bẫy nhầm n và k:</strong> Với $x_1 + x_2 + x_3 = 11$: $n=3, k=11 \\implies C(3+11-1, 11) = C(13, 2) = 78$. Rất hay sai thành $C(n+k-1, n)$ = $C(13, 3)$ (sai! Phải là $n-1$ hoặc $k$).",
      "<strong>Bẫy thiếu +1 khi phủ định cận trên:</strong> Phủ định của $x_3 \\le 5$ là $x_3 \\ge \\mathbf{6}$ (không phải $\\ge 5$!).",
      "<strong>Bẫy quên trừ cận dưới ở biến cố xấu:</strong> Với $1 \\le x_1 \\le 5$, sau khi đặt $y_1 = x_1 - 1$, điều kiện trở thành $0 \\le y_1 \\le 4$, nên biến cố xấu là $y_1 \\ge 5$ (tức $x_1 \\ge 6$)."
    ],
    workedEn: "PTIT Ex #34(b): $x_1 + x_2 + x_3 = 13$ with $x_1 \\ge 0, x_2 \\ge 3, 0 \\le x_3 \\le 5$. First shift $y_2 = x_2 - 3 \\ge 0 \\implies x_1 + y_2 + x_3 = 10$ ($x_3 \\le 5$). Unbounded total: $C(3+10-1, 10) = C(12, 2) = 66$. Bad ($x_3 \\ge 6$): shift $z_3 = x_3 - 6 \\implies x_1 + y_2 + z_3 = 4 \\implies C(3+4-1, 4) = C(6, 2) = 15$. Answer: $66 - 15 = 51$.",
    workedVi: "Bài 34(b) PTIT: $x_1+x_2+x_3=13$, $x_1\\ge 0, x_2\\ge 3, 0\\le x_3\\le 5$. Đặt $y_2 = x_2-3 \\ge 0 \\implies x_1+y_2+x_3=10$. Tổng (bỏ cận trên): $C(12, 2) = 66$. Trường hợp xấu $x_3 \\ge 6$: $x_1+y_2+z_3=4 \\implies C(6, 2) = 15$. Kết quả: $66 - 15 = 51$."
  },
  {
    id: "complexity",
    num: "04",
    chapter: 3,
    labId: "lab-bigo",
    badgeEn: "Ch 3 • Big-O",
    badgeVi: "Chương 3 • Độ phức tạp",
    titleEn: "Algorithm Complexity & Big-O Notation",
    titleVi: "Độ phức tạp tính toán & Ký hiệu Big-O",
    weightEn: "High (Theory + Code Analysis + Proofs)",
    weightVi: "Cao (Định nghĩa + Quy tắc + Phân tích vòng lặp)",
    summaryEn: "Measure how an algorithm's runtime grows with input size $n$ independently of hardware using Big-O notation ($|f(x)| \\le C|g(x)|$ for $x \\ge n_0$), sum/product rules, and counting the dominant (\"active\") operation.",
    summaryVi: "Đánh giá tốc độ tăng thời gian chạy của thuật toán theo kích thước đầu vào $n$ (độc lập phần cứng) qua ký hiệu $O(g(n))$, quy tắc tổng, quy tắc nhân và đếm số lần thực hiện phép toán tích cực.",
    formulas: [
      { labelEn: "Formal Big-O Definition", labelVi: "Định nghĩa chính quy Big-O", tex: "$$f(x) = O(g(x)) \\iff \\exists C > 0,\\, \\exists n_0 : |f(x)| \\le C\\cdot |g(x)| \\quad \\forall x \\ge n_0$$" },
      { labelEn: "Sum Rule (Sequential Code)", labelVi: "Quy tắc tổng (Lệnh tuần tự)", tex: "$$O(f_1(n) + f_2(n)) = O\\big(\\max(g_1(n), g_2(n))\\big)$$" },
      { labelEn: "Product Rule (Nested Loops)", labelVi: "Quy tắc nhân (Vòng lặp lồng)", tex: "$$O(f_1(n) \\cdot f_2(n)) = O(g_1(n) \\cdot g_2(n))$$" },
      { labelEn: "Growth Hierarchy", labelVi: "Thứ tự tăng độ phức tạp", tex: "$$O(1) < O(\\log \\log n) < O(\\log n) < O(n) < O(n\\log n) < O(n^2) < O(n^3) < O(2^n) < O(n!)$$" }
    ],
    stepsEn: [
      "Identify the <strong>dominant (active) operation</strong> — typically the comparison or arithmetic inside the innermost loop.",
      "For sequential blocks, apply the <strong>Sum Rule</strong>: keep only the fastest-growing term and drop constant coefficients.",
      "For nested loops, count exact iterations as a summation $\\sum$ (e.g. $\\sum_{i=1}^{n-1}(n-i) = \\frac{n(n-1)}{2}$ for Bubble Sort) or multiply independent loop bounds via the <strong>Product Rule</strong>.",
      "For formal proofs (\"prove $3n^2+5n+2 = O(n^2)$\"), pick a clean witness pair $(C, n_0)$, e.g. for $n \\ge 1$: $3n^2+5n+2 \\le 3n^2+5n^2+2n^2 = 10n^2$, so $C=10, n_0=1$."
    ],
    stepsVi: [
      "Xác định <strong>phép toán tích cực</strong> — thường là phép so sánh/cộng bên trong vòng lặp sâu nhất.",
      "Với các đoạn lệnh nối tiếp, áp dụng <strong>Quy tắc tổng</strong>: chỉ giữ số hạng bậc lớn nhất và bỏ hằng số nhân.",
      "Với vòng lặp lồng nhau, viết tổng $\\sum$ số lần lặp (vd Bubble Sort: $\\frac{n(n-1)}{2}$) hoặc nhân các cận nếu độc lập bằng <strong>Quy tắc nhân</strong>.",
      "Khi chứng minh bằng định nghĩa (vd chứng minh $3n^2+5n+2 = O(n^2)$), chỉ ra rõ cặp nhân chứng $(C, n_0)$: với $n \\ge 1$, $3n^2+5n+2 \\le 10n^2$, chọn $C=10, n_0=1$."
    ],
    trapsEn: [
      "<strong>Log base doesn't matter in Big-O:</strong> $\\log_a n = (\\log_a b)\\log_b n$, so always write $O(\\log n)$ without specifying base.",
      "<strong>Big-O is an upper bound (not necessarily tight):</strong> $5n = O(n^2)$ is technically true, though exams always ask for the <em>tightest</em> (smallest) standard order $O(n)$.",
      "<strong>Loops doubling/halving the counter:</strong> <code>for(i=1; i&lt;n; i*=2)</code> runs $\\lfloor\\log_2 n\\rfloor + 1$ times $\\Rightarrow O(\\log n)$, NOT $O(n)$! Also watch Bubble Sort inner bound in PTIT p.50: it says \"n-1\" for i=2 in a minor typo — true count is $n-2$, total $(n-1)+(n-2)+\\dots+1 = n(n-1)/2 = O(n^2)$."
    ],
    trapsVi: [
      "<strong>Cơ số log không quan trọng:</strong> Vì $\\log_a n = \\log_a b \\cdot \\log_b n$ (chỉ khác hằng số), luôn viết gọn $O(\\log n)$.",
      "<strong>Big-O là cận trên nhưng phải chọn bậc chặt nhất:</strong> $5n = O(n^2)$ đúng về lý thuyết nhưng khi thi luôn phải trả lời bậc nhỏ nhất chặt nhất là $O(n)$.",
      "<strong>Vòng lặp nhân đôi / chia đôi:</strong> <code>for(i=1; i&lt;n; i*=2)</code> chạy $O(\\log n)$, KHÔNG phải $O(n)$! Chú ý lỗi in nhỏ PTIT tr.50: dòng i=2 ghi \"n-1 phép so sánh\" (đúng là $n-2$)."
    ],
    workedEn: "PTIT Ch.3 Ex 2 (Bubble Sort): Outer loop $i=1..n-1$, inner loop $j=i+1..n$. Total comparisons $= (n-1)+(n-2)+\\dots+1 = \\frac{n(n-1)}{2} \\le \\frac{1}{2}n^2 \\implies O(n^2)$ ($C=1/2, n_0=1$).",
    workedVi: "VD 2 Ch.3 PTIT (Bubble Sort): Vòng ngoài $i=1..n-1$, vòng trong $j=i+1..n$. Tổng số phép so sánh $= (n-1)+(n-2)+\\dots+1 = \\frac{n(n-1)}{2} \\le n^2 \\Rightarrow O(n^2)$."
  },
  {
    id: "generation",
    num: "05",
    chapter: 3,
    labId: "lab-gen",
    badgeEn: "Ch 3 • Generation",
    badgeVi: "Chương 3 • PP Sinh",
    titleEn: "Lexicographic Generation Method",
    titleVi: "Phương pháp sinh theo thứ tự từ điển",
    weightEn: "Guaranteed on Exam (2.5 pts — NO pseudocode!)",
    weightVi: "Chắc chắn ra thi (2.5đ — CẤM viết mã giả/code!)",
    summaryEn: "Construct the next combinatorial configuration immediately following the current one in lexicographic order, given two conditions: (1) a defined order with first &amp; last configurations, and (2) a next-step algorithm.",
    summaryVi: "Sinh cấu hình tổ hợp kế tiếp ngay sau cấu hình hiện tại theo thứ tự từ điển. Áp dụng được khi có: (1) thứ tự xác định kèm cấu hình đầu &amp; cuối; (2) quy tắc biến đổi từ cấu hình hiện tại sang kế tiếp.",
    formulas: [
      { labelEn: "Binary String (len n)", labelVi: "Xâu nhị phân độ dài n", tex: "$$\\text{First: } 00\\dots0 \\quad \\text{Last: } 11\\dots1 \\quad \\text{Rule: rightmost } b_i=0 \\to 1,\\; b_{j>i}\\to 0$$" },
      { labelEn: "k-Combination of {1..n}", labelVi: "Tổ hợp chập k của {1..n}", tex: "$$\\text{Upper bound at pos } i: \\; n - k + i \\quad|\\quad \\text{Rightmost } a_i < n-k+i:\\; a_i\\!+\\!+,\\; a_j = a_i + j - i$$" },
      { labelEn: "Permutation of {1..n}", labelVi: "Hoán vị của {1..n}", tex: "$$\\text{Rightmost } j: a_j < a_{j+1};\\; \\text{swap } a_j \\leftrightarrow \\min\\{a_k>a_j\\,:\\,k>j\\};\\; \\text{reverse } a_{j+1..n}$$" }
    ],
    stepsEn: [
      "<strong>Combinations ($n, k$):</strong> FIRST write the upper bounds vector $(n-k+1,\\dots,n)$! Scan right-to-left for largest $i$ with $a_i < n-k+i$. Increment $a_i$ by 1, then reset every $a_j = a_i + j - i$ for $j = i+1..k$.",
      "<strong>Permutations ($n$):</strong> Scan right-to-left for largest pivot $j$ where $a_j < a_{j+1}$. Scan right-to-left again for first $a_k > a_j$. Swap $a_j$ and $a_k$. Reverse the suffix $a_{j+1..n}$!",
      "<strong>Binary strings ($n$):</strong> Scan right-to-left for rightmost $0$ at index $i$. Flip $b_i = 1$, and set all trailing bits $b_{j>i} = 0$.",
      "<strong>Integer partitions (PTIT p.61):</strong> Reverse-lex order from $(n)$ to $(1,1,\\dots,1)$. Find rightmost $C_i > 1$, decrement $C_i$ by 1, redistribute $D = k - i + 1$ as $R = \\lfloor D/C_i\\rfloor$ copies of $C_i$ plus remainder $S = D \\bmod C_i$.",
      "<strong>Exam rule:</strong> Write explicit prose steps (state pivot index $i$, comparison, swap/update, suffix reversal) — <strong>NO pseudocode or C++/Python code</strong>."
    ],
    stepsVi: [
      "<strong>Tổ hợp chập $k$ của $n$:</strong> Ghi ngay dãy cận trên $(n-k+1, \\dots, n)$! Duyệt phải→trái tìm $i$ đầu tiên có $a_i < n-k+i$. Tăng $a_i$ lên 1, rồi gán $a_j = a_i + j - i$ với $j = i+1..k$.",
      "<strong>Hoán vị $n$ phần tử:</strong> Duyệt phải→trái tìm $j$ đầu tiên có $a_j < a_{j+1}$. Lại duyệt phải→trái tìm $a_k > a_j$ đầu tiên (tức số nhỏ nhất lớn hơn $a_j$ bên phải). Đổi chỗ $a_j \\leftrightarrow a_k$. <strong>Lật ngược</strong> đoạn $a_{j+1..n}$.",
      "<strong>Xâu nhị phân độ dài $n$:</strong> Duyệt phải→trái tìm bit $0$ đầu tiên ở vị trí $i$. Đổi $b_i = 1$, đặt toàn bộ các bit bên phải $b_{j>i} = 0$.",
      "<strong>Phân chia số nguyên $n$ (PTIT tr.61):</strong> Tìm $i$ phải nhất có $C_i > 1$, giảm $C_i$ đi 1, đặt $D = k - i + 1$, chia $R = D \\text{ div } C_i$, $S = D \\bmod C_i$, điền $R$ số $C_i$ và thêm $S$ nếu $S > 0$.",
      "<strong>Quy tắc phòng thi:</strong> Diễn giải bằng lời từng bước (chỉ rõ chỉ số chốt $i$, phép đổi chỗ, đảo hậu tố) — <strong>TUYỆT ĐỐI không viết pseudocode hay code C++</strong>."
    ],
    trapsEn: [
      "<strong>Permutation trap — forgetting to reverse the suffix:</strong> After swapping $a_j$ and $a_k$, the suffix is strictly decreasing, so reversing it sorts it into ascending order (smallest next permutation!).",
      "<strong>Permutation trap — swapping with the WRONG element:</strong> Swap $a_j$ with the <em>smallest</em> element greater than $a_j$ to its right — NOT with $a_{j+1}$ and NOT with the max!",
      "<strong>Combination trap — setting tail to $a_j = a_j+1$:</strong> Always reset $a_{i+1} = a_i+1,\\, a_{i+2} = a_i+2, \\dots$, NOT keeping the old large tail values!"
    ],
    trapsVi: [
      "<strong>Bẫy hoán vị — quên đảo ngược hậu tố:</strong> Sau khi đổi chỗ $a_j$ với $a_k$, đoạn $a_{j+1..n}$ vẫn giảm dần, phải lật ngược thành tăng dần mới ra hoán vị kế tiếp nhỏ nhất!",
      "<strong>Bẫy hoán vị — chọn nhầm $a_k$:</strong> Phải đổi với số <em>nhỏ nhất lớn hơn $a_j$</em> ở bên phải (vì đoạn phải giảm dần nên quét từ phải sang trái gặp số đầu tiên $> a_j$ là đúng luôn).",
      "<strong>Bẫy tổ hợp — giữ nguyên phần đuôi:</strong> Khi tăng $a_i$ lên 1, phần đuôi bắt buộc phải kéo về liên tiếp sát sau $a_i$: $a_i+1, a_i+2, \\dots$"
    ],
    workedEn: "PTIT p.59: Next permutation after $(3, 6, 2, 5, 4, 1)$. Scan right: $4>1, 5>4, 2<5 \\implies j=3 (a_3=2)$. Smallest $>2$ in $\\{5,4,1\\}$ is $a_5=4$. Swap $a_3, a_5 \\to (3, 6, 4, 5, 2, 1)$. Reverse suffix $(5,2,1) \\to (1,2,5)$. Result: <strong>(3, 6, 4, 1, 2, 5)</strong>.",
    workedVi: "VD PTIT tr.59: Hoán vị kế tiếp của $(3, 6, 2, 5, 4, 1)$. Duyệt phải→trái: $a_3=2 < a_4=5 \\implies j=3$. Trong $\\{5,4,1\\}$, số nhỏ nhất $>2$ là $a_5=4$. Đổi chỗ được $(3,6,4,5,2,1)$. Lật ngược $(5,2,1)$ thành $(1,2,5)$. Kết quả: <strong>(3, 6, 4, 1, 2, 5)</strong>."
  },
  {
    id: "branch-bound",
    num: "06",
    chapter: 4,
    labId: "lab-knapsack",
    badgeEn: "Ch 4 • Branch & Bound",
    badgeVi: "Chương 4 • Nhánh cận",
    titleEn: "Branch and Bound (0-1 Knapsack)",
    titleVi: "Thuật toán Nhánh cận (Bài toán Cái túi 0-1)",
    weightEn: "Guaranteed on Exam (3.0 pts in Sets 02, 04, 06, 08, 10!)",
    weightVi: "Chắc chắn ra thi (3.0đ trong Đề 02, 04, 06, 08, 10!)",
    summaryEn: "Solve discrete maximization/minimization problems without checking every leaf by computing an optimistic bound $g$ at every partial solution and pruning subtrees that cannot beat the best incumbent $f_{\\text{best}}$.",
    summaryVi: "Giải bài toán tối ưu tổ hợp mà không cần vét cạn toàn bộ bằng cách tính hàm đánh giá cận $g$ tại mỗi phương án bộ phận và <strong>cắt bỏ (prune)</strong> những nhánh chắc chắn không tốt hơn kỷ lục hiện tại $f_{\\text{best}}$.",
    formulas: [
      { labelEn: "Step 0: Sort Descending by Unit Value", labelVi: "Sắp xếp giảm dần theo đơn giá", tex: "$$\\frac{c_1}{a_1} \\ge \\frac{c_2}{a_2} \\ge \\dots \\ge \\frac{c_n}{a_n}$$" },
      { labelEn: "Optimistic Upper Bound (Maximization)", labelVi: "Công thức cận trên (Bài toán Max)", tex: "$$g(u_1,\\dots,u_k) = \\sigma_k + w_k \\cdot \\frac{c_{k+1}}{a_{k+1}}$$" },
      { labelEn: "State Variables & Pruning Rule", labelVi: "Biến trạng thái & Điều kiện cắt nhánh", tex: "$$\\sigma_k = \\sum_{i=1}^k c_i u_i, \\quad w_k = b - \\sum_{i=1}^k a_i u_i \\quad|\\quad \\text{Prune if } w_k < 0 \\text{ or } g \\le f_{\\text{best}}$$" }
    ],
    stepsEn: [
      "Compute ratios $c_j / a_j$ for ALL items and <strong>reorder variables in descending ratio order</strong>. (Keep track of original indices if returning $x^*$ in original order!)",
      "Initialize root with $f_{\\text{best}} = -\\infty$, $\\sigma = 0$, remaining capacity $w = b$.",
      "Explore depth-first (DFS), trying $x_k = 1$ (take) BEFORE $x_k = 0$ (skip) so you quickly find a strong incumbent $f_{\\text{best}}$.",
      "At each node: check feasibility ($w \\ge 0$). If $w < 0$, mark <strong>INFEASIBLE / PRUNED</strong>. If it's a leaf ($k = n$), update $f_{\\text{best}}$ and $x^*$ if $\\sigma > f_{\\text{best}}$. Otherwise compute $g = \\sigma + w \\cdot (c_{k+1}/a_{k+1})$.",
      "<strong>Prune rule:</strong> If $g \\le f_{\\text{best}}$ (for single optimal solution), prune immediately and clearly write the reason, e.g. <em>PRUNED ($14.5 \\le 15$)</em>. At the end, state $x^*$ and $f^*$!"
    ],
    stepsVi: [
      "Tính tỷ lệ $c_j / a_j$ cho tất cả đồ vật và <strong>sắp xếp giảm dần</strong> (nhớ ghi chú thứ tự biến mới nếu có hoán vị như Đề 08!).",
      "Khởi tạo gốc: kỷ lục $f_{\\text{best}} = -\\infty$, tổng giá trị $\\sigma = 0$, trọng lượng còn lại $w = b$.",
      "Duyệt theo chiều sâu (DFS), ưu tiên nhánh $x_k = 1$ (chọn) trước $x_k = 0$ (bỏ) để sớm tạo kỷ lục cao giúp cắt nhánh mạnh.",
      "Tại mỗi nút: nếu $w < 0$ → loại ngay (<strong>Infeasible / Không khả thi</strong>). Nếu đã đến lá ($k=n$) và $\\sigma > f_{\\text{best}}$ thì cập nhật kỷ lục mới. Ngược lại tính cận trên $g = \\sigma + w \\cdot (c_{k+1}/a_{k+1})$.",
      "<strong>Điều kiện cắt nhánh:</strong> Nếu $g \\le f_{\\text{best}}$, cắt bỏ luôn và ghi rõ lý do trên cây (vd <em>PRUNED: $14.5 \\le 15$</em>). Cuối bài kết luận rõ $x^*$ và $f^*$!"
    ],
    trapsEn: [
      "<strong>Forgetting to sort by $c_j / a_j$ first!</strong> Without sorting, the upper bound $g$ is INVALID and you could falsely prune the true optimum! (Classic trap in Mock Set 08 where $x_1(2.0), x_3(2.0), x_2(1.67)$!)",
      "<strong>Textbook errata (PTIT p.84):</strong> Text writes $x^* = (1,1,0,1)$ which has weight $5+3+4=12 > 8$ (infeasible!). The tree on p.86 correctly shows $x^* = (1,1,0,0),\\ f^* = 15$.",
      "<strong>Reporting $x^*$ in wrong variable order:</strong> In Set 08, branching order is $(x_1, x_3, x_2)$, so leaf $x_1=0, x_3=1, x_2=1$ is still written in original index order $x^* = (0, 1, 1)$."
    ],
    trapsVi: [
      "<strong>Quên sắp xếp theo $c_j / a_j$!</strong> Nếu không sắp xếp giảm dần, công thức cận trên $g$ sẽ SAI và cắt nhầm nghiệm tối ưu! (Điển hình Đề 08 phải xếp $(x_1, x_3, x_2)$!)",
      "<strong>Lỗi in giáo trình PTIT (tr.84):</strong> Phần chữ in nhầm $x^*=(1,1,0,1)$ (tổng nặng 12 &gt; 8, vô lý!). Cây hình 4.4 tr.86 ghi đúng là $x^*=(1,1,0,0),\\ f^*=15$.",
      "<strong>Nhầm thứ tự chỉ số $x^*$ khi kết luận:</strong> Dù duyệt theo thứ tự $(x_1, x_3, x_2)$ nhưng khi kết luận nghiệm gốc vẫn phải trả theo thứ tự $(x_1, x_2, x_3)$!"
    ],
    workedEn: "SET 02 P4: $\\max 10x_1+5x_2+3x_3+6x_4$, $5x_1+3x_2+2x_3+4x_4 \\le 8$. Ratios: $2.0 > 1.67 > 1.5 = 1.5$. $x_1=1 (\\sigma=10,w=3,g=15) \\to x_2=1 (\\sigma=15,w=0) \\implies f_{\\text{best}}=15$. $x_2=0: g=10+3(1.5)=14.5 \\le 15$ (Pruned). $x_1=0: g=0+8(5/3)=13.33 \\le 15$ (Pruned). Optimal: $x^*=(1,1,0,0), f^*=15$.",
    workedVi: "Đề 02 Bài 4: Tỷ lệ $2.0 > 1.67 > 1.5 = 1.5$. Nhánh $x_1=1, x_2=1$ đạt lá $(1,1,0,0)$ với $f_{\\text{best}}=15$. Nhánh $x_1=1, x_2=0$ có $g=14.5 \\le 15$ bị cắt. Nhánh $x_1=0$ có $g=13.33 \\le 15$ bị cắt. Nghiệm tối ưu: $x^*=(1,1,0,0), f^*=15$."
  },
  {
    id: "matrix-reduction",
    num: "07",
    chapter: 4,
    labId: "lab-tsp",
    badgeEn: "Ch 4 • TSP Reduction",
    badgeVi: "Chương 4 • Rút gọn ma trận",
    titleEn: "Matrix Reduction Technique (TSP Branch & Bound)",
    titleVi: "Kỹ thuật rút gọn ma trận (Người du lịch TSP)",
    weightEn: "Guaranteed on Exam (3.0 pts in Sets 01, 03, 05, 07, 09!)",
    weightVi: "Chắc chắn ra thi (3.0đ trong Đề 01, 03, 05, 07, 09!)",
    summaryEn: "Little's Branch &amp; Bound algorithm for TSP: subtract row and column minimums to obtain a tight lower bound $LB$, evaluate zero-entry penalties $\\theta(i,j)$ to pick the best branching edge, and split into Include vs. Exclude subproblems while forbidding subtours.",
    summaryVi: "Thuật toán nhánh cận có rút gọn ma trận cho TSP: trừ giá trị nhỏ nhất của từng dòng và từng cột để tạo cận dưới $LB$ rất chặt, tính hệ số phạt $\\theta(i,j)$ tại mọi ô bằng 0 để chọn cạnh phân nhánh tối ưu, chia nhánh Có chọn / Không chọn và chặn chu trình con.",
    formulas: [
      { labelEn: "Initial Lower Bound (LB₀)", labelVi: "Cận dưới ban đầu (LB₀)", tex: "$$LB_0 = \\sum_{i=1}^n r_i + \\sum_{j=1}^n s_j$$" },
      { labelEn: "Zero-Entry Penalty θ(i, j)", labelVi: "Hệ số phạt θ(i, j) tại ô 0", tex: "$$\\theta(i, j) = \\min_{k \\ne j} A[i, k] + \\min_{l \\ne i} A[l, j]$$" },
      { labelEn: "Exclude Branch Lower Bound", labelVi: "Cận dưới nhánh KHÔNG chọn (r, c)", tex: "$$LB_{\\text{exclude}(r,c)} = LB_{\\text{parent}} + \\theta(r, c)$$" },
      { labelEn: "Include Branch Reduction", labelVi: "Cận dưới nhánh CÓ chọn (r, c)", tex: "$$LB_{\\text{include}(r,c)} = LB_{\\text{parent}} + \\text{Reduce}(A' \\text{ without row } r,\\text{ col } c,\\text{ subtour}=\\infty)$$" }
    ],
    stepsEn: [
      "<strong>Row Reduction:</strong> For each row $i$, find $r_i = \\min_j C[i,j]$ (ignoring $\\infty$), subtract $r_i$ from every finite entry in row $i$.",
      "<strong>Column Reduction:</strong> On the row-reduced matrix, for each column $j$, find $s_j = \\min_i C'[i,j]$ (ignoring $\\infty$), subtract $s_j$. Compute $LB_0 = \\sum r_i + \\sum s_j$. Every row and column now has at least one 0.",
      "<strong>Compute Penalties $\\theta(i,j)$:</strong> For EVERY zero entry $(i,j)$, add the smallest <em>other</em> finite entry in row $i$ and the smallest <em>other</em> finite entry in column $j$ (if another 0 exists in that row/col, that min is 0!). Pick $(r, c)$ with <strong>maximum</strong> $\\theta(r,c)$.",
      "<strong>Branch Left — Include $(r, c)$:</strong> Delete row $r$ and column $c$. <strong>Forbid subtours:</strong> follow chosen edges backward from $r$ to start $i_1$ and forward from $c$ to end $j_k$, and set $A[j_k, i_1] = \\infty$ (if both still exist!). Reduce the smaller matrix and add its reduction sum to $LB$.",
      "<strong>Branch Right — Exclude $(r, c)$:</strong> Set $A[r, c] = \\infty$ in the parent matrix (same size). Its lower bound is immediately $LB_{\\text{parent}} + \\theta(r,c)$. When the matrix shrinks to $2 \\times 2$, read off the only 2 remaining edges directly, form the full tour, and prune any open node with $LB \\ge \\text{BestCost}$."
    ],
    stepsVi: [
      "<strong>Rút gọn theo dòng:</strong> Với mỗi dòng $i$, tìm $r_i = \\min$ (bỏ qua $\\infty$), trừ toàn bộ các phần tử hữu hạn của dòng $i$ đi $r_i$.",
      "<strong>Rút gọn theo cột:</strong> Trên ma trận vừa trừ dòng, tìm $s_j = \\min$ của từng cột $j$ và trừ đi. Tính $LB_0 = \\sum r_i + \\sum s_j$. Lúc này mọi dòng và cột đều có ít nhất một số 0.",
      "<strong>Tính phạt $\\theta(i,j)$:</strong> Tại MỌI ô có giá trị 0, cộng phần tử nhỏ nhất <em>còn lại</em> của dòng $i$ với phần tử nhỏ nhất <em>còn lại</em> của cột $j$ (nếu có số 0 khác thì min đó bằng 0!). Chọn cạnh $(r, c)$ có $\\theta(r, c)$ <strong>lớn nhất</strong>.",
      "<strong>Nhánh trái — Có chọn $(r, c)$:</strong> Xóa dòng $r$ và cột $c$. <strong>Chặn chu trình con:</strong> truy ngược từ $r$ về đầu đoạn $i_1$ và xuôi từ $c$ tới cuối đoạn $j_k$, gán $A[j_k, i_1] = \\infty$ (nếu còn nằm trong ma trận). Rút gọn lại ma trận nhỏ hơn và cộng vào $LB$.",
      "<strong>Nhánh phải — Không chọn $(r, c)$:</strong> Gán $A[r, c] = \\infty$ (giữ nguyên kích thước). Cận dưới tăng đúng bằng $LB_{\\text{cha}} + \\theta(r,c)$. Khi ma trận còn $2 \\times 2$, lấy ngay 2 cạnh duy nhất còn lại để hoàn tất chu trình, rồi cắt mọi nhánh mở có $LB \\ge \\text{BestCost}$."
    ],
    trapsEn: [
      "<strong>Forgetting to include a SECOND zero when computing $\\theta$:</strong> If row $i$ has zeros at $(i,2)$ and $(i,4)$, the minimum \"other\" entry in row $i$ is <strong>0</strong> (NOT the smallest nonzero entry!).",
      "<strong>Missing subtour prohibition (general case):</strong> When you have already selected $(4,6)$ and $(6,3)$, you must block <strong>$(3,4) = \\infty$</strong> — NOT just $(3,6)$ and $(6,4)$!",
      "<strong>Mock Exam PDF error alert (SET 03 P4):</strong> The friend's PDF forgot column 4's minimum $s_4 = 10$ and wrote $LB_0 = 104$. The TRUE value is $s=(0,0,41,10),\\ \\sum s=51 \\implies LB_0 = 63 + 51 = \\mathbf{114}$ (which matches optimal tour $1\\to4\\to3\\to2\\to1 = 114$!)."
    ],
    trapsVi: [
      "<strong>Tính sai $\\theta$ khi có 2 số 0 cùng dòng/cột:</strong> Nếu dòng $i$ có hai số 0 ở $(i,2)$ và $(i,4)$ thì phần tử nhỏ nhất <em>khác ô đang xét</em> trên dòng $i$ là <strong>0</strong> (chứ không phải số dương nhỏ nhất!).",
      "<strong>Chặn thiếu chu trình con:</strong> Nếu đã chọn $(4,6)$ và $(6,3)$ thì đường đi đang là $4\\to6\\to3$, bắt buộc phải cấm <strong>$(3,4) = \\infty$</strong>!",
      "<strong>CẢNH BÁO SAI SÓT ĐỀ MẪU PDF (SET 03 Bài 4):</strong> Đề mẫu của bạn quên trừ $s_4 = 10$ ở cột 4 nên ghi $LB_0 = 104$. Giá trị ĐÚNG là $s = (0,0,41,10),\\ \\sum s = 51 \\implies LB_0 = 63 + 51 = \\mathbf{114}$ (trùng khớp hành trình tối ưu $1\\to4\\to3\\to2\\to1 = 114$!)."
    ],
    workedEn: "SET 01 P4: $r=(10,5,6,8),\\sum r=29$; $s=(0,0,1,0),\\sum s=1 \\implies LB_0=30$. Max penalty $\\theta(3,1)=6+0=6$. Include $(3,1)$ (block $(1,3)=\\infty$): reduce 3×3 by $3+2=5 \\implies LB=35$. Optimal tour $1\\to2\\to4\\to3\\to1$ has cost $10+10+9+6=35$; Exclude $(3,1)$ has $LB=36>35$ (Pruned!).",
    workedVi: "Đề 01 Bài 4: $r=(10,5,6,8),\\sum r=29$; $s=(0,0,1,0),\\sum s=1 \\implies LB_0=30$. Phạt lớn nhất $\\theta(3,1)=6+0=6$. Chọn $(3,1)$ (cấm $(1,3)=\\infty$): rút gọn ma trận 3×3 thêm $3+2=5 \\implies LB=35$. Hành trình $1\\to2\\to4\\to3\\to1 = 35$; nhánh bỏ $(3,1)$ có $LB=36>35$ bị cắt!"
  }
];
