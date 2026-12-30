/* ============================================================================
   DM1 Exam Hub — Complete Chapters 1–4 Metadata & ALL End-of-Chapter Exercises
   Exhaustive theory lives in js/data-theory-full.js (window.DM1_THEORY).
   Covers: Ch.1 #1(a–j)–#5(a–g), Ch.2 #1–#17, Ch.3 #1–#9, Ch.4 #1–#4.
   ============================================================================ */
window.DM1_CHAPTERS = [
  {
    num: 1,
    accent: "c1",
    badgeEn: "Chapter 1 • 2.0 pts in Exam",
    badgeVi: "Chương 1 • Chiếm 2.0đ trong đề",
    titleEn: "Logic, Sets & Computer Applications",
    titleVi: "Logic, Tập hợp & Ứng dụng",
    descEn: "Propositional logic, truth tables, equivalence laws, CNF, predicates & quantifiers, binary bit strings & integer arithmetic, set identities, and bit-string set representation.",
    descVi: "Logic mệnh đề, bảng giá trị chân lý, luật tương đương, dạng chuẩn hội (CNF), vị từ & lượng từ, phép toán bit, cộng/nhân nhị phân, đại số tập hợp và biểu diễn xâu bit.",
    priorityIds: ["truth-tables"],
    exercises: [
      {
        id: "ch1-ex1", src: "PTIT Ch.1 Bài 1 (a–j)", teacher: true, teacherRef: "Video 0:00–1:00",
        tagEn: "All 10 Truth Tables", tagVi: "Đủ 10 bảng chân lý (1a–1j)",
        promptEn: "Construct full truth tables for all 10 compound propositions (overbars visually verified from PTIT PDF p.20):<br><strong>(a)</strong> $(p\\to q)\\leftrightarrow(\\neg q\\to\\neg p)$ &nbsp; <strong>(b)</strong> $(p\\to q)\\to(q\\to p)$ &nbsp; <strong>(c)</strong> $(p\\leftrightarrow q)\\lor(p\\oplus\\neg q)$ &nbsp; <strong>(d)</strong> $(p\\oplus q)\\to(p\\oplus\\neg q)$ &nbsp; <strong>(e)</strong> $(p\\leftrightarrow q)\\lor(p\\oplus\\neg q)$ <em>(dup. of c in book)</em><br><strong>(f)</strong> $(\\neg p\\leftrightarrow\\neg q)\\leftrightarrow(p\\leftrightarrow q)$ &nbsp; <strong>(g)</strong> $(p\\lor q)\\land\\neg r$ &nbsp; <strong>(h)</strong> $(p\\land q)\\lor\\neg r$ &nbsp; <strong>(i)</strong> $(p\\leftrightarrow q)\\lor(\\neg q\\leftrightarrow r)$ &nbsp; <strong>(j)</strong> $(\\neg p\\leftrightarrow\\neg q)\\leftrightarrow(q\\leftrightarrow r)$.",
        promptVi: "Lập bảng giá trị chân lý đầy đủ cho cả 10 mệnh đề 1a–1j (đã soát thanh phủ định trực tiếp trên ảnh gốc tr.20 giáo trình PTIT; lưu ý sách in câu 1e trùng hệt 1c).",
        truthExprs: [
          { label: "1a: (p → q) ↔ (¬q → ¬p)", expr: "(p → q) ↔ (¬q → ¬p)" },
          { label: "1b: (p → q) → (q → p)", expr: "(p → q) → (q → p)" },
          { label: "1c (=1e): (p ↔ q) ∨ (p ⊕ ¬q)", expr: "(p ↔ q) ∨ (p ⊕ ¬q)" },
          { label: "1d: (p ⊕ q) → (p ⊕ ¬q)", expr: "(p ⊕ q) → (p ⊕ ¬q)" },
          { label: "1f: (¬p ↔ ¬q) ↔ (p ↔ q)", expr: "(¬p ↔ ¬q) ↔ (p ↔ q)" },
          { label: "1g: (p ∨ q) ∧ ¬r (8 rows)", expr: "(p ∨ q) ∧ ¬r" },
          { label: "1h: (p ∧ q) ∨ ¬r (8 rows)", expr: "(p ∧ q) ∨ ¬r" },
          { label: "1i: (p ↔ q) ∨ (¬q ↔ r) (8 rows)", expr: "(p ↔ q) ∨ (¬q ↔ r)" },
          { label: "1j: (¬p ↔ ¬q) ↔ (q ↔ r) (8 rows)", expr: "(¬p ↔ ¬q) ↔ (q ↔ r)" }
        ],
        solEn: [
          "<strong>1a:</strong> Contrapositive law — all 4 rows T ⇒ <strong>Tautology</strong>.",
          "<strong>1b:</strong> False only at $(p=F, q=T)$ where $F\\to T = T$ and $T\\to F = F$ ⇒ <strong>Contingency</strong> (3 T, 1 F).",
          "<strong>1c (= 1e in textbook):</strong> Note $p \\oplus \\neg q \\equiv p \\leftrightarrow q$! So $(p\\leftrightarrow q) \\lor (p\\leftrightarrow q) \\equiv p\\leftrightarrow q = (T, F, F, T)$ ⇒ <strong>Contingency</strong> (2 T, 2 F). <em>(Warning: OCR often drops the bar on $\\neg q$, falsely making it look like a tautology!)</em>",
          "<strong>1d:</strong> Since $p\\oplus\\neg q \\equiv \\neg(p\\oplus q)$, this is $X\\to\\neg X \\equiv \\neg X = (T, F, F, T)$ ⇒ <strong>Contingency</strong>.",
          "<strong>1f:</strong> Negating both sides of $\\leftrightarrow$ preserves equivalence — all 4 rows T ⇒ <strong>Tautology</strong>.",
          "<strong>1g (8 rows):</strong> True iff $r=F$ AND at least one of $p,q$ is T → <strong>3 T, 5 F</strong> (Contingency).",
          "<strong>1h (8 rows):</strong> False iff $r=T$ AND not both $p,q$ are T → <strong>5 T, 3 F</strong> (Contingency).",
          "<strong>1i (8 rows):</strong> False iff $p\\neq q$ AND $\\neg q\\neq r$ (i.e. $q=r$) → <strong>6 T, 2 F</strong> (at T,F,F and F,T,T).",
          "<strong>1j (8 rows):</strong> Since $\\neg p\\leftrightarrow\\neg q \\equiv p\\leftrightarrow q$, simplifies to $(p\\leftrightarrow q)\\leftrightarrow(q\\leftrightarrow r) \\equiv (p\\leftrightarrow r)$ → <strong>4 T, 4 F</strong>."
        ],
        solVi: [
          "Xem trọn bộ <strong>9 bảng chân lý đầy đủ cột trung gian</strong> ở ngay bên dưới (1e trùng 1c trong sách). Cẩn thận đặc biệt câu <strong>1c/1e và 1d</strong> có thanh phủ định trên $q$ — khác hẳn không có thanh!"
        ]
      },
      {
        id: "ch1-ex2", src: "PTIT Ch.1 Bài 2 (a–c)", tagEn: "Truth Table Laws", tagVi: "Chứng minh luật bằng bảng",
        promptEn: "Prove using truth tables: (a) Commutative laws ($p\\lor q\\leftrightarrow q\\lor p$, $p\\land q\\leftrightarrow q\\land p$); (b) Associative laws; (c) Distributive law $p\\land(q\\lor r)\\leftrightarrow(p\\land q)\\lor(p\\land r)$.",
        promptVi: "Dùng bảng chân lý chứng minh: (a) Giao hoán; (b) Kết hợp; (c) Phân phối $p\\land(q\\lor r)\\Leftrightarrow(p\\land q)\\lor(p\\land r)$.",
        truthExprs: [
          { label: "2a-i: p ∨ q ↔ q ∨ p", expr: "(p ∨ q) ↔ (q ∨ p)" },
          { label: "2a-ii: p ∧ q ↔ q ∧ p", expr: "(p ∧ q) ↔ (q ∧ p)" },
          { label: "2b-i: (p ∨ q) ∨ r ↔ p ∨ (q ∨ r)", expr: "((p ∨ q) ∨ r) ↔ (p ∨ (q ∨ r))" },
          { label: "2b-ii: (p ∧ q) ∧ r ↔ p ∧ (q ∧ r)", expr: "((p ∧ q) ∧ r) ↔ (p ∧ (q ∧ r))" },
          { label: "2c: p ∧ (q ∨ r) ↔ (p ∧ q) ∨ (p ∧ r)", expr: "(p ∧ (q ∨ r)) ↔ ((p ∧ q) ∨ (p ∧ r))" }
        ],
        solEn: [
          "All 5 formulas evaluate to <strong>T on every row</strong> (4 rows for 2-variable laws, 8 rows for 3-variable laws), establishing equivalence."
        ],
        solVi: [
          "Toàn bộ 5 bảng tự động bên dưới đều cho cột cuối toàn <strong>T</strong> (Hằng đúng)."
        ]
      },
      {
        id: "ch1-ex3", src: "PTIT Ch.1 Bài 3 (a–c)", tagEn: "3-Variable Tautologies", tagVi: "3 hằng đúng 8 dòng",
        promptEn: "Prove using truth tables (8 rows each) that these are tautologies:<br>(a) $(X\\to(Y\\to Z))\\to((X\\to Y)\\to(X\\to Z))$ &nbsp; (b) $(X\\to Y)\\to((X\\to Z)\\to(X\\to(Y\\land Z)))$ &nbsp; (c) $(X\\to Z)\\to((Y\\to Z)\\to((X\\lor Y)\\to Z))$.",
        promptVi: "Chứng minh 3 công thức sau đồng nhất đúng bằng bảng chân lý 8 dòng.",
        truthExprs: [
          { label: "3a: Frege's Axiom", expr: "(X → (Y → Z)) → ((X → Y) → (X → Z))" },
          { label: "3b: Conjunction Intro", expr: "(X → Y) → ((X → Z) → (X → (Y ∧ Z)))" },
          { label: "3c: Disjunction Elim", expr: "(X → Z) → ((Y → Z) → ((X ∨ Y) → Z))" }
        ],
        solEn: [
          "<strong>3a:</strong> Suppose false → requires $X\\to(Y\\to Z)=T$ and $(X\\to Y)\\to(X\\to Z)=F \\implies X=T, Z=F, Y=T$, which gives $T\\to(T\\to F)=F$ (contradiction). All 8 rows T!",
          "<strong>3b:</strong> Suppose false → requires $X\\to Y=T, X\\to Z=T$, and $X\\to(Y\\land Z)=F \\implies X=T$ and $Y\\land Z=F$, contradicting $Y=T, Z=T$. All 8 rows T!",
          "<strong>3c:</strong> Suppose false → requires $X\\to Z=T, Y\\to Z=T, X\\lor Y=T, Z=F \\implies X=F, Y=F$, contradicting $X\\lor Y=T$. All 8 rows T!"
        ],
        solVi: [
          "Xem đủ 3 bảng 8 dòng ngay bên dưới — cột cuối đều toàn <strong>T</strong>! Phản chứng nhanh ở cột EN giúp kiểm tra sai sót khi kẻ bảng tay."
        ]
      },
      {
        id: "ch1-ex4", src: "PTIT Ch.1 Bài 4 (a–d)", hasErrata: true, tagEn: "Generalized Logic Laws", tagVi: "Quy nạp luật tổng quát",
        promptEn: "Prove the generalized logical equivalences for $n \\ge 1$ propositions:<br>(a) $X\\lor(Y_1\\land\\dots\\land Y_n)\\equiv(X\\lor Y_1)\\land\\dots\\land(X\\lor Y_n)$<br>(b) $X\\land(Y_1\\lor\\dots\\lor Y_n)\\equiv(X\\land Y_1)\\lor\\dots\\lor(X\\land Y_n)$<br>(c) $\\neg(X_1\\lor\\dots\\lor X_n)\\equiv\\neg X_1\\land\\dots\\land\\neg X_n$ &nbsp; (d) $\\neg(X_1\\land\\dots\\land X_n)\\equiv\\neg X_1\\lor\\dots\\lor\\neg X_n$.",
        promptVi: "Chứng minh luật phân phối và De Morgan tổng quát cho $n$ mệnh đề. <em>(Lưu ý sách tr.21 câu 4c gõ nhầm $\\overline{X_1}\\land\\overline{X_1}$ thay vì $\\overline{X_1}\\land\\overline{X_2}$!)</em>",
        solEn: [
          "<strong>Proof method: Mathematical Induction on $n$!</strong> Base cases $n=1$ (trivial) and $n=2$ (standard Distributive &amp; De Morgan laws, proved by truth tables).",
          "<strong>Inductive step (assume true for $n=k$, prove for $n=k+1$):</strong>",
          "• <strong>(a)</strong> $X\\lor((Y_1\\land\\dots\\land Y_k)\\land Y_{k+1}) \\equiv [X\\lor(Y_1\\land\\dots\\land Y_k)]\\land(X\\lor Y_{k+1})$ <span class=\"law-tag\">n=2 Distrib</span> $\\equiv (X\\lor Y_1)\\land\\dots\\land(X\\lor Y_k)\\land(X\\lor Y_{k+1})$ <span class=\"law-tag\">IH</span>.",
          "• <strong>(b)</strong> Dual of (a), swapping $\\lor \\leftrightarrow \\land$.",
          "• <strong>(c)</strong> $\\neg((X_1\\lor\\dots\\lor X_k)\\lor X_{k+1}) \\equiv \\neg(X_1\\lor\\dots\\lor X_k)\\land\\neg X_{k+1}$ <span class=\"law-tag\">n=2 De Morgan</span> $\\equiv \\neg X_1\\land\\dots\\land\\neg X_k\\land\\neg X_{k+1}$ <span class=\"law-tag\">IH</span>.",
          "• <strong>(d)</strong> Dual of (c), swapping $\\lor \\leftrightarrow \\land$."
        ],
        solVi: [
          "Dùng <strong>quy nạp toán học theo $n$</strong>: bước cơ sở $n=2$ (dùng luật gốc đã lập bảng chân lý), bước quy nạp nhóm $k$ mệnh đề đầu thành 1 khối rồi áp dụng lại trường hợp $n=2$."
        ]
      },
      {
        id: "ch1-ex5", src: "PTIT Ch.1 Bài 5 (a–g)", tagEn: "All 7 Set Proofs", tagVi: "Đủ 7 câu chứng minh tập hợp",
        promptEn: "For sets $A, B, C$, prove all 7 statements:<br>(a) $\\overline{A\\cap B\\cap C}=\\overline{A}\\cup\\overline{B}\\cup\\overline{C}$ &nbsp; (b) $(A\\cap B\\cap C)\\subseteq(A\\cap B)$ &nbsp; (c) $(A-B)-C\\subseteq(A-C)$<br>(d) $(A-C)\\cap(C-B)=\\emptyset$ &nbsp; (e) $(B-A)\\cup(C-A)=(B\\cup C)-A$ &nbsp; (f) $A-B=A\\cap\\overline{B}$ &nbsp; (g) $(A\\cap B)\\cup(A\\cap\\overline{B})=A$.",
        promptVi: "Chứng minh toàn bộ 7 câu (a)–(g) bằng luật tập hợp hoặc định nghĩa phần tử.",
        solEn: [
          "<strong>(a)</strong> $\\overline{(A\\cap B)\\cap C} = \\overline{A\\cap B}\\cup\\overline{C} = \\overline{A}\\cup\\overline{B}\\cup\\overline{C}$ <span class=\"law-tag\">De Morgan ×2</span>.",
          "<strong>(b)</strong> Take $x\\in A\\cap B\\cap C \\implies x\\in A \\land x\\in B \\land x\\in C \\implies x\\in A \\land x\\in B \\implies x\\in A\\cap B$.",
          "<strong>(c)</strong> Take $x\\in(A-B)-C \\implies x\\in A \\land x\\notin B \\land x\\notin C \\implies x\\in A \\land x\\notin C \\implies x\\in A-C$.",
          "<strong>(d)</strong> $(A\\cap\\overline{C})\\cap(C\\cap\\overline{B}) = (A\\cap\\overline{B})\\cap(\\overline{C}\\cap C)$ <span class=\"law-tag\">Comm + Assoc</span> $= (A\\cap\\overline{B})\\cap\\emptyset = \\emptyset$ <span class=\"law-tag\">Comp + Dom</span>.",
          "<strong>(e)</strong> $(B\\cap\\overline{A})\\cup(C\\cap\\overline{A}) = (B\\cup C)\\cap\\overline{A} = (B\\cup C)-A$ <span class=\"law-tag\">Distributive</span>.",
          "<strong>(f)</strong> $x\\in A-B \\iff x\\in A \\land x\\notin B \\iff x\\in A \\land x\\in\\overline{B} \\iff x\\in A\\cap\\overline{B}$.",
          "<strong>(g)</strong> $(A\\cap B)\\cup(A\\cap\\overline{B}) = A\\cap(B\\cup\\overline{B}) = A\\cap U = A$ <span class=\"law-tag\">Distrib + Comp + Id</span>."
        ],
        solVi: [
          "Đủ cả 7 lời giải từng bước kèm tên luật tương ứng ở cột EN (bám sát định nghĩa $A-B=A\\cap\\overline{B}$ và bao hàm $x\\in\\text{VT}\\implies x\\in\\text{VP}$)."
        ]
      }
    ]
  },

  {
    num: 2,
    accent: "c2",
    badgeEn: "Chapter 2 • 2.5 pts in Exam",
    badgeVi: "Chương 2 • Chiếm 2.5đ trong đề",
    titleEn: "Counting Principles & Recurrence Relations",
    titleVi: "Bài toán đếm & Hệ thức truy hồi",
    descEn: "Sum & Product rules, Inclusion-Exclusion, derangements, permutations/combinations, Stars & Bars, linear recurrences (order 1–4 & complex roots), Karatsuba, and Lucas ménage.",
    descVi: "Nguyên lý cộng/nhân, bù trừ, mất thứ tự Dₙ, tổ hợp lặp, giải hệ thức truy hồi (bậc 1–4, nghiệm phức), chia để trị và bài toán xếp khách của Lucas.",
    priorityIds: ["recurrence", "comb-rep"],
    exercises: [
      {
        id: "ch2-ex1", src: "PTIT Ch.2 Bài 1", tagEn: "Palindromes", tagVi: "Xâu đối xứng",
        promptEn: "Count the number of binary palindromes of length $n$ (strings reading the same forwards and backwards).",
        promptVi: "Đếm số xâu nhị phân độ dài $n$ là thuận nghịch độc (palindrome).",
        solEn: [
          "Once the first $\\lceil n/2 \\rceil$ bits are chosen freely (each has 2 choices: 0 or 1), the remaining $\\lfloor n/2 \\rfloor$ bits are uniquely forced by mirroring ($b_i = b_{n+1-i}$).",
          "• Even $n=2m$: $2^m$ strings. &nbsp; • Odd $n=2m+1$ (middle bit free): $2^{m+1}$ strings. Unified answer: <strong>$2^{\\lceil n/2 \\rceil}$</strong>."
        ],
        solVi: [
          "Nửa đầu (kể cả bit giữa nếu $n$ lẻ) gồm $\\lceil n/2\\rceil$ bit chọn tự do, nửa sau bị ép đối xứng ⇒ <strong>$2^{\\lceil n/2\\rceil}$</strong>."
        ]
      },
      {
        id: "ch2-ex2", src: "PTIT Ch.2 Bài 2 (a–c)", tagEn: "Permutations", tagVi: "Hoán vị xếp hàng",
        promptEn: "A bride, a groom, and 4 friends stand in a line for a photo. Count arrangements if:<br>(a) bride next to groom; &nbsp; (b) bride NOT next to groom; &nbsp; (c) bride anywhere to the right of the groom.",
        promptVi: "Cô dâu, chú rể và 4 bạn xếp hàng ngang: (a) cạnh nhau; (b) không cạnh nhau; (c) cô dâu bên phải chú rể.",
        solEn: [
          "<strong>(a)</strong> Glue bride &amp; groom into 1 block → $5!$ orders of 5 blocks, times $2!$ internal orders (BG or GB) $= 120\\times 2 = \\mathbf{240}$.",
          "<strong>(b)</strong> Total minus (a): $6! - 240 = 720 - 240 = \\mathbf{480}$.",
          "<strong>(c)</strong> By exact left-right symmetry, in half of all $6!$ permutations the bride stands to the right of the groom: $6!/2 = \\mathbf{360}$."
        ],
        solVi: [
          "<strong>(a)</strong> Buộc 2 người thành 1 khối: $5!\\times 2! = \\mathbf{240}$. <strong>(b)</strong> Phần bù: $6!-240=\\mathbf{480}$. <strong>(c)</strong> Đối xứng trái–phải: $6!/2=\\mathbf{360}$."
        ]
      },
      {
        id: "ch2-ex3", src: "PTIT Ch.2 Bài 3", tagEn: "PIE + Recurrence", tagVi: "Bù trừ & Xâu nhị phân",
        promptEn: "How many binary strings of length 10 contain five consecutive <code>0</code>s OR five consecutive <code>1</code>s?",
        promptVi: "Có bao nhiêu xâu nhị phân độ dài 10 chứa 5 số 0 liên tiếp HOẶC 5 số 1 liên tiếp?",
        solEn: [
          "Let $A$ = contains <code>00000</code>, $B$ = contains <code>11111</code>. By disjoint first-occurrence position of <code>00000</code>:<br>• Pos 1 (<code>00000xxxxx</code>): $2^5=32$; Pos 2 (<code>100000xxxx</code>): $2^4=16$; Pos 3 (<code>x100000xxx</code>): $2\\cdot 2^3=16$; Pos 4: $4\\cdot 2^2=16$; Pos 5: $8\\cdot 2^1=16$; Pos 6: $16\\cdot 2^0=16$.<br>Thus $|A| = 32 + 5(16) = 112$. By symmetry $|B| = 112$.",
          "<strong>Intersection $|A\\cap B|$:</strong> Total length is 10, so the only strings with both <code>00000</code> and <code>11111</code> are <code>0000011111</code> and <code>1111100000</code> ⇒ $|A\\cap B| = 2$.",
          "<strong>PIE:</strong> $|A\\cup B| = 112 + 112 - 2 = \\mathbf{222}$."
        ],
        solVi: [
          "Đếm theo vị trí bắt đầu ĐẦU TIÊN của cụm <code>00000</code>: $|A| = 32+16+16+16+16+16 = 112$. Tương tự $|B|=112$. Giao chỉ có đúng 2 xâu (<code>0000011111</code> và <code>1111100000</code>). Bù trừ: $112+112-2 = \\mathbf{222}$."
        ]
      },
      {
        id: "ch2-ex4", src: "PTIT Ch.2 Bài 4", tagEn: "PIE + Recurrence", tagVi: "Bù trừ & Xâu nhị phân",
        promptEn: "How many binary strings of length 8 contain three consecutive <code>0</code>s OR four consecutive <code>1</code>s?",
        promptVi: "Có bao nhiêu xâu nhị phân độ dài 8 chứa 3 số 0 liên tiếp HOẶC 4 số 1 liên tiếp?",
        solEn: [
          "<strong>$|A|$ (contains <code>000</code>, length 8):</strong> Recurrence $s_n=s_{n-1}+s_{n-2}+s_{n-3}+2^{n-3}$: $s_3=1, s_4=3, s_5=8, s_6=20, s_7=47, s_8=47+20+8+32 = \\mathbf{107}$.",
          "<strong>$|B|$ (contains <code>1111</code>, length 8):</strong> First occurrence at pos 1..5: $16 + 8 + 8 + 8 + 8 = \\mathbf{48}$. (Check recurrence $b_4=1,b_5=3,b_6=8,b_7=20,b_8=48$ ✓.)",
          "<strong>$|A\\cap B|$ (both <code>000</code> &amp; <code>1111</code>):</strong> 7 chars fixed leaving 1 extra char:<br>• <code>000</code> before <code>1111</code>: <code>00011110, 00011111, 00001111, 10001111</code> (4 strings).<br>• <code>1111</code> before <code>000</code>: <code>11110000, 11110001, 01111000, 11111000</code> (4 strings). Total $|A\\cap B| = \\mathbf{8}$.",
          "<strong>PIE:</strong> $|A\\cup B| = 107 + 48 - 8 = \\mathbf{147}$."
        ],
        solVi: [
          "$|A|=107$ (dùng truy hồi như Bank #38), $|B|=48$ (16+8+8+8+8), giao $|A\\cap B|=8$ (4 xâu <code>000</code> trước + 4 xâu <code>1111</code> trước). Bù trừ: $107+48-8 = \\mathbf{147}$."
        ]
      },
      {
        id: "ch2-ex5", src: "PTIT Ch.2 Bài 5", tagEn: "PIE 2-Set", tagVi: "Bù trừ 2 tập",
        promptEn: "Every student in DM1 is good at CS (38), Math (23), or both (7). How many students are in the class?",
        promptVi: "38 bạn giỏi Tin, 23 bạn giỏi Toán, 7 bạn giỏi cả hai. Hỏi lớp có bao nhiêu SV?",
        solEn: ["$|CS \\cup Math| = 38 + 23 - 7 = \\mathbf{54}$ students."],
        solVi: ["$|A\\cup B| = 38 + 23 - 7 = \\mathbf{54}$ sinh viên."]
      },
      {
        id: "ch2-ex6to10", src: "PTIT Ch.2 Bài 6–10", tagEn: "Ch.5 Excluded (Dirichlet)", tagVi: "Thuộc Chương 5 (Không thi!)",
        promptEn: "Exercises #6–#10 (divisibility pair in $n+1$ ints $\\le 2n$, Erdős-Szekeres, Ramsey $R(3,3)=6$, 102 heights, arm wrestler 75h/125 matches).",
        promptVi: "Các bài 6–10 là dạng chứng minh tồn tại bằng nguyên lý Dirichlet (thuộc Chương 5 — thầy xác nhận <strong>KHÔNG thi</strong>).",
        solEn: ["These 5 problems are pure <strong>Pigeonhole Principle (Dirichlet)</strong> proofs moved to Chapter 5 in the course syllabus. Skipped per your confirmed Chapters 1–4 exam scope."],
        solVi: ["Đây là 5 bài chứng minh tồn tại bằng <strong>nguyên lý Dirichlet</strong> (Chương 5). Thầy xác nhận ở mốc <code>5:24</code> video ôn thi là KHÔNG có trong đề thi cuối kỳ Ch.1–4!"]
      },
      {
        id: "ch2-ex11", src: "PTIT Ch.2 Bài 11 (a–c)", tagEn: "Non-Homog Recurrence", tagVi: "Truy hồi lương nhân viên",
        promptEn: "An employee starts in 1987 with salary \\$50,000. Each year they receive a \\$1,000 raise plus 5% of the previous year's salary. (a) Recurrence after $n$ years; (b) 1995 salary; (c) Closed form.",
        promptVi: "Khởi điểm năm 1987 là \\$50,000; mỗi năm tăng thêm \\$1,000 và 5% lương năm trước. (a) Hệ thức truy hồi; (b) Lương năm 1995; (c) Công thức tường minh.",
        solEn: [
          "<strong>(a)</strong> $P_n = 1.05\\,P_{n-1} + 1000$ ($n\\ge 1$), initial condition $P_0 = 50{,}000$.",
          "<strong>(c) Closed form:</strong> Homogeneous part $P_n^{(h)} = \\alpha(1.05)^n$. Try constant particular $P_n^{(p)} = A$: $A = 1.05A + 1000 \\implies -0.05A = 1000 \\implies A = -20{,}000$. Plug $n=0$: $\\alpha - 20{,}000 = 50{,}000 \\implies \\alpha = 70{,}000$. Answer: <strong>$P_n = 70{,}000\\,(1.05)^n - 20{,}000$</strong>.",
          "<strong>(b) Year 1995 ($n = 1995 - 1987 = 8$):</strong> $P_8 = 70{,}000\\,(1.05)^8 - 20{,}000 \\approx 70{,}000(1.4774554) - 20{,}000 = \\mathbf{\\$83{,}421.88}$."
        ],
        solVi: [
          "<strong>(a)</strong> $P_n = 1.05P_{n-1} + 1000,\\ P_0 = 50000$. <strong>(c)</strong> Nghiệm riêng hằng $A = -20000 \\Rightarrow \\mathbf{P_n = 70000(1.05)^n - 20000}$. <strong>(b)</strong> Năm 1995 ($n=8$): <strong>\\$83,421.88</strong>."
        ]
      },
      {
        id: "ch2-ex12", src: "PTIT Ch.2 Bài 12", tagEn: "Factorial Recurrence", tagVi: "Truy hồi hoán vị",
        promptEn: "Find a recurrence for the number of permutations $P_n$ of an $n$-element set and solve it.",
        promptVi: "Tìm hệ thức truy hồi cho số hoán vị $P_n$ của tập $n$ phần tử và giải.",
        solEn: ["To place element $n$ into any permutation of $\\{1..n-1\\}$, choose 1 of $n$ insertion slots: $P_n = n\\,P_{n-1}$ ($n\\ge 1$), $P_0 = 1$. Unrolling gives $P_n = n(n-1)\\cdots 2\\cdot 1 = \\mathbf{n!}$."],
        solVi: ["Chèn phần tử thứ $n$ vào $n$ khe của hoán vị $(n-1)$ phần tử: $P_n = n P_{n-1}, P_0=1 \\Rightarrow P_n = \\mathbf{n!}$."]
      },
      {
        id: "ch2-ex13", src: "PTIT Ch.2 Bài 13 (a–c)", tagEn: "Stamp Machine Recurrence", tagVi: "Máy bán tem tự động",
        promptEn: "A stamp machine accepts a \\$1 coin, a \\$1 bill, and a \\$5 bill (order matters!). (a) Find recurrence for $n$ dollars; (b) Initial conditions; (c) Ways to insert \\$10.",
        promptVi: "Máy bán tem nhận đồng xu \\$1, tờ tiền \\$1 và tờ tiền \\$5 (có kể thứ tự!). (a) Truy hồi; (b) Điều kiện đầu; (c) Số cách nạp \\$10.",
        solEn: [
          "<strong>(a)</strong> Look at the <em>last</em> item inserted: \\$1 coin ($a_{n-1}$), \\$1 bill ($a_{n-1}$), or \\$5 bill ($a_{n-5}$). Recurrence ($n\\ge 5$): <strong>$a_n = 2a_{n-1} + a_{n-5}$</strong>.",
          "<strong>(b)</strong> For $n &lt; 5$, no \\$5 bill fits, so each dollar is either coin or bill: $a_0=1,\\ a_1=2,\\ a_2=4,\\ a_3=8,\\ a_4=16$.",
          "<strong>(c) Compute to $n=10$:</strong> $a_5=32+1=33$; $a_6=66+2=68$; $a_7=136+4=140$; $a_8=280+8=288$; $a_9=576+16=592$; $a_{10}=2(592)+33 = \\mathbf{1{,}217}$. <em>(Check: 0 fives = $2^{10}=1024$; 1 five = $6\\cdot 2^5=192$; 2 fives = $1$; sum $=1217$ ✓!)</em>"
        ],
        solVi: [
          "<strong>(a)</strong> Vật cuối cùng là xu \\$1, tờ \\$1 hoặc tờ \\$5: <strong>$a_n = 2a_{n-1} + a_{n-5}$</strong> ($n\\ge 5$). <strong>(b)</strong> $a_0=1, a_1=2, a_2=4, a_3=8, a_4=16$. <strong>(c)</strong> $a_5=33, a_6=68, a_7=140, a_8=288, a_9=592, \\mathbf{a_{10}=1{,}217}$."
        ]
      },
      {
        id: "ch2-ex14", src: "PTIT Ch.2 Bài 14 (a–g)", tagEn: "All 7 Order-2 Recurrences", tagVi: "Đủ 7 câu truy hồi (14a–g)",
        promptEn: "Solve all 7 recurrence relations:<br>(a) $a_n=a_{n-1}+6a_{n-2}\\ (3,6)$ &nbsp; (b) $a_n=7a_{n-1}-6a_{n-2}\\ (2,1)$ &nbsp; (c) $a_n=6a_{n-1}-8a_{n-2}\\ (4,10)$<br>(d) $a_n=2a_{n-1}-a_{n-2}\\ (4,1)$ &nbsp; (e) $a_n=a_{n-2}\\ (5,-1)$ &nbsp; (f) $a_n=-6a_{n-1}-9a_{n-2}\\ (3,-3)$ &nbsp; (g) $a_{n+2}=-4a_{n+1}+5a_n\\ (2,8)$.",
        promptVi: "Giải trọn bộ 7 câu hệ thức truy hồi 14a–14g kèm bước kiểm chứng $a_2$.",
        solEn: [
          "<strong>(a)</strong> $r^2-r-6=0 \\implies r=3,-2$. $\\alpha_1+\\alpha_2=3,\\ 3\\alpha_1-2\\alpha_2=6 \\implies$ <strong>$a_n = \\frac{12}{5}3^n + \\frac{3}{5}(-2)^n$</strong>. (Check $a_2=24$ ✓)",
          "<strong>(b)</strong> $r^2-7r+6=0 \\implies r=1,6$. $\\alpha_1=\\frac{11}{5},\\ \\alpha_2=-\\frac{1}{5} \\implies$ <strong>$a_n = \\frac{11}{5} - \\frac{1}{5}\\cdot 6^n$</strong>. (Check $a_2=-5$ ✓)",
          "<strong>(c)</strong> $r^2-6r+8=0 \\implies r=2,4$. $\\alpha_1=3,\\ \\alpha_2=1 \\implies$ <strong>$a_n = 3\\cdot 2^n + 4^n$</strong>. (Check $a_2=28$ ✓)",
          "<strong>(d)</strong> $(r-1)^2=0 \\implies r_0=1$ (repeated). $\\alpha_1=4,\\ \\alpha_2=-3 \\implies$ <strong>$a_n = 4 - 3n$</strong>. (Check $a_2=-2$ ✓)",
          "<strong>(e)</strong> $r^2-1=0 \\implies r=1,-1$. $\\alpha_1=2,\\ \\alpha_2=3 \\implies$ <strong>$a_n = 2 + 3(-1)^n$</strong>. (Alternates $5,-1,5,-1,\\dots$ ✓)",
          "<strong>(f)</strong> $(r+3)^2=0 \\implies r_0=-3$ (repeated). $\\alpha_1=3,\\ \\alpha_2=-2 \\implies$ <strong>$a_n = (3-2n)(-3)^n$</strong>. (Check $a_2=-9$ ✓)",
          "<strong>(g)</strong> $r^2+4r-5=(r+5)(r-1)=0 \\implies r=1,-5$. $\\alpha_1=3,\\ \\alpha_2=-1 \\implies$ <strong>$a_n = 3 - (-5)^n$</strong>. (Check $a_2=-22$ ✓)"
        ],
        solVi: [
          "Đủ cả 7 nghiệm đã kiểm chứng $a_2$ — bạn có thể bấm kiểm tra lại từng câu trong <strong>Lab 02</strong>!"
        ]
      },
      {
        id: "ch2-ex15", src: "PTIT Ch.2 Bài 15", tagEn: "Complex Roots", tagVi: "Nghiệm phức liên hợp",
        promptEn: "Find the characteristic roots and closed-form solution for $a_n = 2a_{n-1} - 2a_{n-2}$ with $a_0=1,\\ a_1=2$.",
        promptVi: "Tìm nghiệm đặc trưng và công thức tường minh của $a_n = 2a_{n-1}-2a_{n-2}$, $a_0=1, a_1=2$.",
        solEn: [
          "Characteristic eq: $r^2 - 2r + 2 = 0 \\implies r = 1 \\pm i = \\sqrt{2}\\left(\\cos\\frac{\\pi}{4} \\pm i\\sin\\frac{\\pi}{4}\\right)$ ($\\rho=\\sqrt{2},\\ \\theta=\\frac{\\pi}{4}$).",
          "General form: $a_n = (\\sqrt{2})^n(\\alpha_1\\cos\\frac{n\\pi}{4} + \\alpha_2\\sin\\frac{n\\pi}{4})$. Plug $n=0 \\Rightarrow \\alpha_1=1$; plug $n=1 \\Rightarrow \\sqrt{2}(\\frac{1}{\\sqrt{2}}+\\frac{\\alpha_2}{\\sqrt{2}})=1+\\alpha_2=2 \\Rightarrow \\alpha_2=1$.",
          "Answer: <strong>$a_n = (\\sqrt{2})^n\\left(\\cos\\frac{n\\pi}{4} + \\sin\\frac{n\\pi}{4}\\right)$</strong>. Check $n=2$: $2(2)-2(1)=2 = 2(0+1)$ ✓; $n=3$: $0$ ✓."
        ],
        solVi: [
          "$r = 1\\pm i$ ($\\rho=\\sqrt{2}, \\theta=\\pi/4$). Giải điều kiện đầu được $\\alpha_1=1, \\alpha_2=1 \\Rightarrow \\mathbf{a_n = (\\sqrt{2})^n(\\cos\\frac{n\\pi}{4}+\\sin\\frac{n\\pi}{4})}$."
        ]
      },
      {
        id: "ch2-ex16", src: "PTIT Ch.2 Bài 16", tagEn: "Order 4 + Complex Roots", tagVi: "Bậc 4 (4 căn bậc 4 của 1)",
        promptEn: "Find the characteristic roots and solution of $a_n = a_{n-4}$ with $a_0=1,\\ a_1=0,\\ a_2=-1,\\ a_3=1$.",
        promptVi: "Tìm nghiệm đặc trưng và nghiệm tường minh của $a_n = a_{n-4}$ với $a_0=1, a_1=0, a_2=-1, a_3=1$.",
        solEn: [
          "Char eq: $r^4 - 1 = (r-1)(r+1)(r^2+1) = 0 \\implies r \\in \\{1,\\ -1,\\ i,\\ -i\\}$.",
          "Real general form: $a_n = \\alpha_1 + \\alpha_2(-1)^n + \\alpha_3\\cos\\frac{n\\pi}{2} + \\alpha_4\\sin\\frac{n\\pi}{2}$.",
          "System: $\\alpha_1+\\alpha_2+\\alpha_3=1$; $\\alpha_1-\\alpha_2+\\alpha_4=0$; $\\alpha_1+\\alpha_2-\\alpha_3=-1$; $\\alpha_1-\\alpha_2-\\alpha_4=1$. Solving yields $\\alpha_3=1,\\ \\alpha_4=-\\frac{1}{2},\\ \\alpha_1=\\frac{1}{4},\\ \\alpha_2=-\\frac{1}{4}$.",
          "Answer: <strong>$a_n = \\frac{1}{4} - \\frac{1}{4}(-1)^n + \\cos\\frac{n\\pi}{2} - \\frac{1}{2}\\sin\\frac{n\\pi}{2}$</strong> (cycles $1, 0, -1, 1$ every 4 steps ✓!)."
        ],
        solVi: [
          "4 nghiệm: $1, -1, i, -i$. Kết quả tuần hoàn chu kỳ 4: <strong>$a_n = \\frac{1}{4} - \\frac{1}{4}(-1)^n + \\cos\\frac{n\\pi}{2} - \\frac{1}{2}\\sin\\frac{n\\pi}{2}$</strong>."
        ]
      },
      {
        id: "ch2-ex17", src: "PTIT Ch.2 Bài 17", tagEn: "PIE Trick Question!", tagVi: "Câu hỏi bẫy mâu thuẫn!",
        promptEn: "A market report says 65,000 people will buy a modem, 1,250,000 will buy software, and 1,450,000 will buy a modem OR software. How many buy both?",
        promptVi: "Báo cáo nói 65.000 người mua modem, 1.250.000 mua phần mềm, và 1.450.000 mua ít nhất một trong hai. Hỏi bao nhiêu người mua cả hai?",
        solEn: ["Applying PIE: $|M\\cap S| = |M| + |S| - |M\\cup S| = 65{,}000 + 1{,}250{,}000 - 1{,}450{,}000 = \\mathbf{-135{,}000 < 0}$! <strong>Impossible!</strong> The report's numbers are inconsistent because $|M\\cup S|$ can never exceed $|M|+|S|=1{,}315{,}000$."],
        solVi: ["Tính ra $|M\\cap S| = -135{,}000 < 0$ → <strong>Báo cáo mâu thuẫn / vô lý!</strong> Vì hợp không thể lớn hơn tổng $65000+1250000=1315000$."]
      }
    ]
  },

  {
    num: 3,
    accent: "c3",
    badgeEn: "Chapter 3 • 2.5 pts in Exam",
    badgeVi: "Chương 3 • Chiếm 2.5đ trong đề",
    titleEn: "Algorithms, Complexity & Enumeration",
    titleVi: "Độ phức tạp & Bài toán liệt kê",
    descEn: "Big-O asymptotic notation, Sum/Product rules, Lexicographic Generation (binary, combinations, permutations), and Backtracking (including N-Queens & ALL Ch.3 exercises 1–9).",
    descVi: "Đánh giá độ phức tạp Big-O, quy tắc cộng/nhân, phương pháp sinh kế tiếp và quay lui (gồm Xếp hậu & đủ 9 bài tập cuối chương 1–9).",
    priorityIds: ["complexity", "generation", "branch-bound"],
    exercises: [
      {
        id: "ch3-ex1", src: "PTIT Ch.3 Bài 1", tagEn: "Backtracking + Zoom Tree", tagVi: "Quay lui không có 00",
        promptEn: "List all binary strings of length $n=5$ containing <strong>no two consecutive <code>0</code>s</strong>.",
        promptVi: "Liệt kê mọi xâu nhị phân độ dài 5 <strong>không chứa hai số 0 liên tiếp</strong>.",
        backtrackTree: { type: "bin", n: 5, k: 5, rule: "no00" },
        solEn: [
          "<strong>Pruning rule:</strong> When $x_{i-1}=0$, forbid $x_i=0$ immediately. Count $= F_7 = \\mathbf{13}$ strings.",
          "<strong>All 13 valid strings (lexicographic):</strong> <code>01010, 01011, 01101, 01110, 01111, 10101, 10110, 10111, 11010, 11011, 11101, 11110, 11111</code>."
        ],
        solVi: [
          "Cắt nhánh ngay khi $x_{i-1}=0$ và $x_i=0$. Đúng $F_7=\\mathbf{13}$ xâu hợp lệ — xem cây quay lui phóng to/thu nhỏ bên dưới!"
        ]
      },
      {
        id: "ch3-ex2", src: "PTIT Ch.3 Bài 2", tagEn: "Linear Diophantine Backtrack + C++", tagVi: "Liệt kê nghiệm nguyên + C++",
        promptEn: "Enumerate all vectors in $D = \\{(x_1,\\dots,x_n)\\in\\mathbb{Z}_+^n : \\sum_{j=1}^n a_j x_j = b\\}$ for positive integers $a_1,\\dots,a_n, b$.",
        promptVi: "Liệt kê tất cả nghiệm nguyên không âm của $\\sum_{j=1}^n a_j x_j = b$ ($a_j, b &gt; 0$).",
        solEn: [
          "At variable $i$ with remaining budget $rem = b - \\sum_{j&lt;i} a_j x_j$, try $x_i \\in [0 \\dots \\lfloor rem / a_i \\rfloor]$.",
          "At the last variable $i=n$, directly check if $rem \\bmod a_n = 0$; if so set $x_n = rem / a_n$ and output!"
        ],
        solVi: ["Tại biến $i$, duyệt $x_i$ từ $0$ đến $\\lfloor rem/a_i \\rfloor$. Ở biến cuối kiểm tra chia hết để tiết kiệm 1 tầng đệ quy."],
        cppTitle: "C++ Reference — Ch.3 Bài 2 (Linear Equation Enumeration)",
        cppCode: `#include <iostream>
using namespace std;

int n, b, a[50], x[50];

void Try(int i, int rem) {
    if (i == n) {
        if (rem % a[n] == 0) {
            x[n] = rem / a[n];
            for (int t = 1; t <= n; t++) cout << x[t] << (t < n ? " " : "\\n");
        }
        return;
    }
    int maxVal = rem / a[i];
    for (int v = 0; v <= maxVal; v++) {
        x[i] = v;
        Try(i + 1, rem - a[i] * v);
    }
}

int main() {
    cin >> n >> b;
    for (int i = 1; i <= n; i++) cin >> a[i];
    Try(1, b);
    return 0;
}`
      },
      {
        id: "ch3-ex3", src: "PTIT Ch.3 Bài 3", tagEn: "Magic Square (n=3,4) + C++", tagVi: "Ma phương bậc 3, 4 + C++",
        promptEn: "List all magic squares of order $n=3$ (and strategy for $n=4$) up to rotations/reflections. Magic constant $M(n) = n(n^2+1)/2$.",
        promptVi: "Liệt kê ma phương bậc 3 (tổng 15) và hướng dẫn cho bậc 4 (tổng 34) không trùng qua phép quay/đối xứng.",
        solEn: [
          "For $n=3$, $M(3)=15$, center cell must be $5$, and there is <strong>exactly 1 unique magic square</strong> up to the 8 symmetries of the square (<code>[2,9,4; 7,5,3; 6,1,8]</code>). Use row-sum pruning as soon as each row completes!",
          "For $n=4$, $M(4)=34$; there are <strong>880</strong> essentially different magic squares. Use canonical filter (e.g., compare against all 8 dihedral rotations/reflections) and early row/col/diagonal pruning."
        ],
        solVi: ["Bậc 3 chỉ có <strong>1 nghiệm duy nhất</strong> (sai khác phép quay/lật). Bậc 4 có <strong>880</strong> ma phương; cắt tỉa ngay khi đủ 1 hàng/cột vượt quá $M(n)$ hoặc khác $M(n)$."],
        cppTitle: "C++ Reference — Ch.3 Bài 3 (Order-3 Magic Square Backtrack)",
        cppCode: `#include <iostream>
using namespace std;

int g[3][3];
bool used[10];

bool checkColsDiags() {
    for (int c = 0; c < 3; c++)
        if (g[0][c] + g[1][c] + g[2][c] != 15) return false;
    return (g[0][0] + g[1][1] + g[2][2] == 15) &&
           (g[0][2] + g[1][1] + g[2][0] == 15);
}

void Try(int pos) {
    int r = pos / 3, c = pos % 3;
    for (int v = 1; v <= 9; v++) {
        if (used[v]) continue;
        g[r][c] = v; used[v] = true;
        bool ok = true;
        if (c == 2 && g[r][0] + g[r][1] + g[r][2] != 15) ok = false; // Row prune
        if (ok) {
            if (pos == 8) {
                if (checkColsDiags() && g[0][0] < g[0][2] && g[0][0] < g[2][0] && g[0][0] < g[2][2] && g[0][2] < g[2][0]) {
                    for (int i = 0; i < 3; i++) {
                        for (int j = 0; j < 3; j++) cout << g[i][j] << " ";
                        cout << "\\n";
                    }
                    cout << "---\\n";
                }
            } else Try(pos + 1);
        }
        used[v] = false;
    }
}

int main() { Try(0); return 0; }`
      },
      {
        id: "ch3-ex4", src: "PTIT Ch.3 Bài 4", tagEn: "Magic Triangle + C++", tagVi: "Tam giác thần bí + C++",
        promptEn: "Fill integers $1..3n-3$ into the first column, bottom row, and main diagonal of an $n\\times n$ grid so all 3 lines sum to $k$. Find one valid filling if it exists (e.g., $n=5, k=35$).",
        promptVi: "Điền các số $1..3n-3$ vào cột đầu, dòng cuối, đường chéo chính của lưới $n\\times n$ sao cho tổng mỗi cạnh bằng $k$.",
        solEn: [
          "There are $3n-3$ boundary cells (3 corners shared between pairs of sides!). Check feasibility: $3k = \\frac{(3n-3)(3n-2)}{2} + (\\text{sum of 3 corners})$.",
          "Backtrack by placing the 3 corners first, then filling each side sequentially with remaining unused numbers while pruning whenever partial sum exceeds $k$. Verify book example ($n=5, k=35$): col <code>11+10+9+1+4=35</code>, row <code>4+5+6+8+12=35</code>, diag <code>11+3+2+7+12=35</code> ✓."
        ],
        solVi: ["3 đỉnh dùng chung 2 cạnh nên tổng 3 cạnh = tổng $(1..3n-3)$ + tổng 3 đỉnh. Thử 3 đỉnh trước rồi quay lui từng cạnh, cắt ngay khi tổng vượt $k$."],
        cppTitle: "C++ Reference — Ch.3 Bài 4 (Magic Triangle Backtrack)",
        cppCode: `#include <iostream>
#include <vector>
using namespace std;

int n, k, m;
vector<int> vals; // 0..2: corners (top, botLeft, botRight), then 3*(n-2) inner cells
vector<bool> used;
bool found = false;

void Try(int idx, int sCol, int sRow, int sDiag) {
    if (found) return;
    if (idx == m) {
        if (sCol == k && sRow == k && sDiag == k) found = true;
        return;
    }
    int edge = (idx < 3) ? -1 : (idx - 3) / (n - 2); // 0=col, 1=row, 2=diag
    for (int v = 1; v <= m; v++) {
        if (used[v]) continue;
        int nc = sCol, nr = sRow, nd = sDiag;
        if (idx == 0) { nc += v; nd += v; }
        else if (idx == 1) { nc += v; nr += v; }
        else if (idx == 2) { nr += v; nd += v; }
        else if (edge == 0) nc += v;
        else if (edge == 1) nr += v;
        else nd += v;
        if (nc > k || nr > k || nd > k) continue; // Prune!
        vals[idx] = v; used[v] = true;
        Try(idx + 1, nc, nr, nd);
        if (found) return;
        used[v] = false;
    }
}

int main() {
    cin >> n >> k;
    m = 3 * n - 3;
    vals.assign(m, 0); used.assign(m + 1, false);
    Try(0, 0, 0, 0);
    if (!found) cout << "NO SOLUTION\\n";
    else { cout << "FOUND: "; for (int x : vals) cout << x << " "; cout << "\\n"; }
    return 0;
}`
      },
      {
        id: "ch3-ex5", src: "PTIT Ch.3 Bài 5", tagEn: "Longest Monotonic Subseq + C++", tagVi: "Dãy con đơn điệu dài nhất",
        promptEn: "Given $a_1,\\dots,a_n$ ($n\\le 100$), find the longest strictly increasing or decreasing subsequence (<code>tapcon.in</code> → <code>tapcon.out</code>).",
        promptVi: "Tìm dãy con tăng hoặc giảm dài nhất của dãy $a_1,\\dots,a_n$.",
        solEn: [
          "Solve both LIS (increasing) and LDS (decreasing) using $O(n^2)$ Dynamic Programming (much faster than $2^n$ backtracking!), then reconstruct the longer one.",
          "Textbook sample <code>7 1 3 8 9 6 12</code> → longest increasing is <strong><code>1 3 8 9 12</code> (length 5)</strong>. <em>(Note: textbook prints header <code>5</code> instead of <code>7</code>!)</em>"
        ],
        solVi: ["Dùng QHĐ $O(n^2)$ tìm cả LIS và LDS rồi chọn dãy dài hơn. (Lưu ý đề in nhầm số lượng $n=5$ cho 7 phần tử!)"],
        cppTitle: "C++ Reference — Ch.3 Bài 5 (Longest Increasing / Decreasing Subsequence)",
        cppCode: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

vector<int> longestSeq(const vector<int>& a, bool inc) {
    int n = a.size();
    vector<int> dp(n, 1), par(n, -1);
    int best = 0;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < i; j++) {
            bool ok = inc ? (a[j] < a[i]) : (a[j] > a[i]);
            if (ok && dp[j] + 1 > dp[i]) { dp[i] = dp[j] + 1; par[i] = j; }
        }
        if (dp[i] > dp[best]) best = i;
    }
    vector<int> res;
    for (int cur = best; cur != -1; cur = par[cur]) res.push_back(a[cur]);
    reverse(res.begin(), res.end());
    return res;
}

int main() {
    int n; cin >> n;
    vector<int> a(n); for (int &x : a) cin >> x;
    auto lis = longestSeq(a, true), lds = longestSeq(a, false);
    auto &ans = (lis.size() >= lds.size()) ? lis : lds;
    cout << ans.size() << "\\n";
    for (int x : ans) cout << x << " ";
    return 0;
}`
      },
      {
        id: "ch3-ex6", src: "PTIT Ch.3 Bài 6", tagEn: "Subset Sum + C++", tagVi: "Tập con có tổng bằng M",
        promptEn: "List all subsequences of $a_1,\\dots,a_n$ summing exactly to $M$. Sample: $N=7, M=50,\\ A=\\{5,10,15,20,25,30,35\\}$.",
        promptVi: "Tìm mọi dãy con có tổng đúng bằng $M$. Ví dụ $N=7, M=50, A=\\{5,10,15,20,25,30,35\\}$.",
        solEn: [
          "Sort ascending; backtrack choosing include/exclude (or next index $j$) while pruning immediately whenever partial sum $&gt; M$.",
          "<strong>All 7 exact subsets for $M=50$:</strong> <code>{20,30}, {15,35}, {10,15,25}, {5,20,25}, {5,15,30}, {5,10,35}, {5,10,15,20}</code>."
        ],
        solVi: ["Duyệt quay lui kèm cắt tỉa khi tổng hiện tại $&gt; M$. Đúng 7 tập con khớp hoàn toàn đáp án sách!"],
        cppTitle: "C++ Reference — Ch.3 Bài 6 (Subset Sum Backtracking)",
        cppCode: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int n, M, a[105];
vector<int> cur;

void Try(int idx, int sum) {
    if (sum == M) {
        for (int x : cur) cout << x << " ";
        cout << "\\n";
        return;
    }
    for (int j = idx; j < n; j++) {
        if (sum + a[j] > M) break; // Prune (array sorted ascending)
        cur.push_back(a[j]);
        Try(j + 1, sum + a[j]);
        cur.pop_back();
    }
}

int main() {
    cin >> n >> M;
    for (int i = 0; i < n; i++) cin >> a[i];
    sort(a, a + n);
    Try(0, 0);
    return 0;
}`
      },
      {
        id: "ch3-ex7", src: "PTIT Ch.3 Bài 7", tagEn: "Grid Lattice Paths + C++", tagVi: "Đường đi lưới n×m + C++",
        promptEn: "List all shortest paths from $(0,0)$ to $(n,m)$ moving only right (<code>0</code>) or up (<code>1</code>). Sample: $n=2, m=2$ outputs all $\\binom{4}{2}=6$ strings.",
        promptVi: "Liệt kê mọi đường đi ngắn nhất từ $(0,0)$ đến $(n,m)$ (sách gõ nhầm \"lên/xuống\", ví dụ <code>2 2</code> chứng minh là đi ngang <code>0</code> hoặc lên <code>1</code>!).",
        solEn: [
          "Equivalently list all binary strings of length $n+m$ containing exactly $n$ zeros and $m$ ones. Total paths $= \\binom{n+m}{n}$.",
          "Sample $2\\times 2$: <code>0011, 0101, 0110, 1001, 1010, 1100</code> ($\\binom{4}{2}=6$)."
        ],
        solVi: ["Tương đương sinh xâu nhị phân độ dài $n+m$ gồm đúng $n$ số 0 và $m$ số 1. Số đường đi = $\\binom{n+m}{n}$."],
        cppTitle: "C++ Reference — Ch.3 Bài 7 (Lattice Paths Backtracking)",
        cppCode: `#include <iostream>
using namespace std;

int n, m, path[200];

void Try(int i, int c0, int c1) {
    if (i == n + m) {
        for (int t = 0; t < n + m; t++) cout << path[t] << (t + 1 < n + m ? " " : "\\n");
        return;
    }
    if (c0 < n) { path[i] = 0; Try(i + 1, c0 + 1, c1); }
    if (c1 < m) { path[i] = 1; Try(i + 1, c0, c1 + 1); }
}

int main() {
    cin >> n >> m;
    Try(0, 0, 0);
    return 0;
}`
      },
      {
        id: "ch3-ex8", src: "PTIT Ch.3 Bài 8", tagEn: "Discrete sin Maximize + C++", tagVi: "Cực đại hàm sin + C++",
        promptEn: "Given $k$ discrete candidate sets $S_1,\\dots,S_k$, find $(x_1,\\dots,x_k)$ maximizing $\\sin(x_1+x_2+\\dots+x_k)$.",
        promptVi: "Tìm bộ giá trị rời rạc $(x_1,\\dots,x_k)$ sao cho $\\sin(x_1+\\dots+x_k)$ đạt cực đại.",
        solEn: ["Backtrack over all combinations $(x_1,\\dots,x_k) \\in S_1\\times\\dots\\times S_k$, evaluate <code>sin(sum)</code>, and track the best record <code>bestVal, bestX</code>. (Note: mathematically closest to $\\frac{\\pi}{2} + 2m\\pi$ achieves maximum!)"],
        solVi: ["Dùng quay lui duyệt hết bộ giá trị và cập nhật kỷ lục $\\sin(\\sum x_i)$ lớn nhất (gần $\\pi/2 + 2m\\pi$ nhất)."],
        cppTitle: "C++ Reference — Ch.3 Bài 8 (Maximize sin(sum))",
        cppCode: `#include <iostream>
#include <cmath>
#include <vector>
using namespace std;

int k;
vector<vector<double>> S;
vector<double> cur, bestX;
double bestVal = -2.0;

void Try(int i, double sum) {
    if (i == k) {
        double v = sin(sum);
        if (v > bestVal) { bestVal = v; bestX = cur; }
        return;
    }
    for (double val : S[i]) {
        cur[i] = val;
        Try(i + 1, sum + val);
    }
}

int main() {
    cin >> k; S.resize(k); cur.resize(k);
    for (int i = 0; i < k; i++) {
        int m; cin >> m; S[i].resize(m);
        for (double &x : S[i]) cin >> x;
    }
    Try(0, 0.0);
    cout << "max sin = " << bestVal << "\\n";
    for (double x : bestX) cout << x << " ";
    return 0;
}`
      },
      {
        id: "ch3-ex9", src: "PTIT Ch.3 Bài 9", tagEn: "Expression Operators + C++", tagVi: "Thay phép toán ? = N + C++",
        promptEn: "Given integers $M, N$, replace the 6 <code>?</code> operators in <code>((((((M?M)?M)?M)?M)?M)?M)</code> with <code>+, -, *, %, /</code> (integer div) to equal $N$.",
        promptVi: "Thay 6 dấu <code>?</code> bằng <code>+, -, *, %, /</code> sao cho biểu thức bằng đúng $N$ (báo nếu vô nghiệm).",
        solEn: ["There are $5^6 = 15{,}625$ operator tuples — tiny for backtracking! At each step $i=1..6$, try all 5 ops, skipping <code>/</code> and <code>%</code> if $M=0$. Compare final left-folded value against $N$."],
        solVi: ["Chỉ có $5^6 = 15{,}625$ tổ hợp phép toán! Duyệt quay lui 6 vị trí (lưu ý tránh chia/modulo cho 0 khi $M=0$)."],
        cppTitle: "C++ Reference — Ch.3 Bài 9 (Operator Search)",
        cppCode: `#include <iostream>
using namespace std;

long long M, N;
char ops[5] = {'+', '-', '*', '%', '/'};
char pick[6];
bool found = false;

void Try(int i, long long val) {
    if (i == 6) {
        if (val == N) {
            found = true;
            cout << "(((((( " << M;
            for (int t = 0; t < 6; t++) cout << " " << pick[t] << " " << M << ")";
            cout << " = " << N << "\\n";
        }
        return;
    }
    for (char op : ops) {
        if ((op == '/' || op == '%') && M == 0) continue; // Guard div/0
        long long nxt = val;
        if (op == '+') nxt += M;
        else if (op == '-') nxt -= M;
        else if (op == '*') nxt *= M;
        else if (op == '/') nxt /= M;
        else nxt %= M;
        pick[i] = op;
        Try(i + 1, nxt);
    }
}

int main() {
    cin >> M >> N;
    Try(0, M);
    if (!found) cout << "Impossible\\n";
    return 0;
}`
      }
    ]
  },

  {
    num: 4,
    accent: "c4",
    badgeEn: "Chapter 4 • 3.0 pts in Exam",
    badgeVi: "Chương 4 • Chiếm 3.0đ trong đề",
    titleEn: "Combinatorial Optimization (B&B & TSP)",
    titleVi: "Bài toán tối ưu (Nhánh cận & Rút gọn ma trận)",
    descEn: "Optimization models, Brute-Force limits, 0-1 Knapsack Branch & Bound, and Traveling Salesperson Problem (TSP) via Little's Matrix Reduction.",
    descVi: "Mô hình tối ưu tổ hợp, duyệt toàn bộ, Nhánh cận cho Cái túi 0-1 và Người du lịch (TSP) bằng kỹ thuật rút gọn ma trận.",
    priorityIds: ["branch-bound", "matrix-reduction"],
    exercises: [
      {
        id: "ch4-ex1a", src: "PTIT Ch.4 Bài 1a (= Bank #64)", teacher: true, teacherRef: "Video 4:17–5:07",
        tagEn: "0-1 Knapsack B&B", tagVi: "Cái túi 0-1 Nhánh cận",
        promptEn: "Solve using Branch &amp; Bound: $\\max 5x_1 + x_2 + 9x_3 + 3x_4$ s.t. $4x_1 + 2x_2 + 7x_3 + 3x_4 \\le 10,\\ x_j \\in \\{0,1\\}$.",
        promptVi: "Giải bằng Nhánh cận (trùng Ngân hàng #64).",
        knapsack: { capacity: 10, items: [{name:"x1",c:5,a:4},{name:"x2",c:1,a:2},{name:"x3",c:9,a:7},{name:"x4",c:3,a:3}] },
        solEn: ["Sorted order: $(x_3, x_1, x_4, x_2)$ (ratios $1.29, 1.25, 1.00, 0.50$). Optimal: <strong>$x^*=(0,0,1,1),\\ f^*=12$</strong> (weight $10$). See full tree &amp; DFS log below."],
        solVi: ["Thứ tự sắp xếp: $(x_3, x_1, x_4, x_2)$. Nghiệm tối ưu: <strong>$x^*=(0,0,1,1),\\ f^*=12$</strong>."]
      },
      {
        id: "ch4-ex1b", src: "PTIT Ch.4 Bài 1b (= Bank #65)", teacher: true, teacherRef: "Video 4:17–5:07",
        tagEn: "0-1 Knapsack B&B", tagVi: "Cái túi 0-1 Nhánh cận",
        promptEn: "Solve using Branch &amp; Bound: $\\max 7x_1 + 3x_2 + 2x_3 + x_4$ s.t. $5x_1 + 3x_2 + 6x_3 + 4x_4 \\le 12,\\ x_j \\in \\{0,1\\}$.",
        promptVi: "Giải bằng Nhánh cận (trùng Ngân hàng #65).",
        knapsack: { capacity: 12, items: [{name:"x1",c:7,a:5},{name:"x2",c:3,a:3},{name:"x3",c:2,a:6},{name:"x4",c:1,a:4}] },
        solEn: ["Already sorted ($1.40, 1.00, 0.33, 0.25$). Optimal: <strong>$x^*=(1,1,0,1),\\ f^*=11$</strong> (weight $12$)."],
        solVi: ["Đã xếp sẵn giảm dần. Nghiệm tối ưu: <strong>$x^*=(1,1,0,1),\\ f^*=11$</strong>."]
      },
      {
        id: "ch4-ex2", src: "PTIT Ch.4 Bài 2 (= Bank #66)", teacher: true, teacherRef: "Video 4:17–5:07",
        tagEn: "10-Item Knapsack B&B", tagVi: "Cái túi 10 món Nhánh cận",
        promptEn: "Solve the 10-item 0-1 Knapsack ($b=62$) using Branch &amp; Bound — full zoomable tree &amp; DFS trace below.",
        promptVi: "Giải bài Cái túi 10 đồ vật ($b=62$, trùng Ngân hàng #66) bằng Nhánh cận.",
        knapsack: { capacity: 62, items: [{name:"x1",c:30,a:15},{name:"x2",c:19,a:12},{name:"x3",c:13,a:9},{name:"x4",c:38,a:27},{name:"x5",c:20,a:15},{name:"x6",c:6,a:5},{name:"x7",c:8,a:8},{name:"x8",c:19,a:20},{name:"x9",c:10,a:12},{name:"x10",c:11,a:15}] },
        solEn: ["See the exact sorted table, complete DFS node trace, zoomable SVG tree, and verified optimal solution computed live below."],
        solVi: ["Xem bảng tỷ lệ, nhật ký DFS và cây phóng to/thu nhỏ tự động tính chính xác 100% ở dưới."]
      },
      {
        id: "ch4-ex3", src: "PTIT Ch.4 Bài 3 (= Bank #67)", teacher: true, teacherRef: "Video 4:17–5:24",
        tagEn: "6×6 TSP Matrix Reduction", tagVi: "TSP 6×6 Rút gọn ma trận",
        promptEn: "Solve the 6-city TSP using Matrix Reduction (Little's Algorithm).",
        promptVi: "Giải TSP 6×6 bằng kỹ thuật rút gọn ma trận (trùng Ngân hàng #67).",
        tspMatrix: [[null,31,15,23,10,17],[16,null,24,7,12,12],[34,3,null,25,54,25],[15,20,33,null,50,40],[16,10,32,3,null,23],[18,20,13,28,21,null]],
        solEn: ["See full initial reduction, penalty table $\\theta(i,j)$, and zoomable interactive search tree below (click nodes in Lab 07 for every intermediate matrix!)."],
        solVi: ["Xem ma trận rút gọn, hệ số phạt $\\theta(i,j)$ và cây phân nhánh phóng to/thu nhỏ ngay bên dưới."]
      },
      {
        id: "ch4-ex4", src: "PTIT Ch.4 Bài 4 (= Bank #68)", teacher: true, teacherRef: "Video 4:17–5:24",
        tagEn: "6×6 TSP Matrix Reduction", tagVi: "TSP 6×6 (2 nghiệm = 104)",
        promptEn: "Solve the 6-city TSP (PTIT pp.92–99) using Matrix Reduction.",
        promptVi: "Giải TSP 6×6 (trùng ví dụ mẫu PTIT tr.92–99 &amp; Ngân hàng #68).",
        tspMatrix: [[null,3,93,13,33,9],[4,null,77,42,21,16],[45,17,null,36,16,28],[39,90,80,null,56,7],[28,46,88,33,null,25],[3,88,18,46,92,null]],
        solEn: ["$LB_0 = 81$. Two optimal tours with cost <strong>104</strong>: <code>1→4→6→3→5→2→1</code> and <code>1→4→6→3→2→5→1</code>."],
        solVi: ["$LB_0=81$. Có <strong>2 hành trình tối ưu = 104</strong>: <code>1→4→6→3→5→2→1</code> và <code>1→4→6→3→2→5→1</code>."]
      }
    ]
  }
];
