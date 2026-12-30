/* ============================================================================
   DM1 Exam Hub — Complete PTIT Final Exam Bank (#1–#68, PTIT pp. 109–119)
   Full step-by-step bilingual EN–VI solutions — NO brief answers!
   Note: Pure Ch.5 Dirichlet sub-questions (#30b–33b) are marked excluded.
   ============================================================================ */
window.DM1_BANK = [
  // ===================== BANK #1–#12: LOGIC & SETS =====================
  {
    id: "b1", num: "#1", ch: 1, teacher: true, teacherRef: "Video 0:00–1:00",
    tagEn: "Truth Table • Commutative", tagVi: "Bảng chân lý • Giao hoán",
    promptEn: "Use truth tables to prove the Commutative Laws:<br>(a) $p \\lor q \\leftrightarrow q \\lor p$ &nbsp;&nbsp; (b) $p \\land q \\leftrightarrow q \\land p$.",
    promptVi: "Dùng bảng chân lý để chứng minh luật giao hoán:<br>(a) $p \\lor q \\leftrightarrow q \\lor p$ &nbsp;&nbsp; (b) $p \\land q \\leftrightarrow q \\land p$.",
    truthExprs: [
      { label: "(a) p ∨ q ↔ q ∨ p", expr: "(p ∨ q) ↔ (q ∨ p)" },
      { label: "(b) p ∧ q ↔ q ∧ p", expr: "(p ∧ q) ↔ (q ∧ p)" }
    ],
    solEn: [
      "<strong>Variables:</strong> $k = 2$ ($p, q$), so each truth table has $2^2 = 4$ rows ordered TT, TF, FT, FF.",
      "<strong>(a) Disjunction:</strong> Evaluate $p \\lor q = (T, T, T, F)$ and $q \\lor p = (T, T, T, F)$. Comparing row-by-row, the biconditional $(p \\lor q) \\leftrightarrow (q \\lor p)$ is $(T, T, T, T)$ — a <strong>Tautology</strong>, proving $p \\lor q \\equiv q \\lor p$.",
      "<strong>(b) Conjunction:</strong> Evaluate $p \\land q = (T, F, F, F)$ and $q \\land p = (T, F, F, F)$. The biconditional $(p \\land q) \\leftrightarrow (q \\land p)$ is $(T, T, T, T)$ — a <strong>Tautology</strong>, proving $p \\land q \\equiv q \\land p$."
    ],
    solVi: [
      "Có 2 biến $p, q \\implies 2^2 = 4$ dòng (TT, TF, FT, FF). Xem bảng đầy đủ từng cột trung gian ngay bên dưới.",
      "<strong>(a)</strong> Cột $p\\lor q$ và $q\\lor p$ đều bằng $(T,T,T,F) \\implies$ cột $\\leftrightarrow$ toàn <strong>T</strong> (Hằng đúng) $\\implies$ điều phải chứng minh.",
      "<strong>(b)</strong> Cột $p\\land q$ và $q\\land p$ đều bằng $(T,F,F,F) \\implies$ cột $\\leftrightarrow$ toàn <strong>T</strong> (Hằng đúng)."
    ]
  },
  {
    id: "b2", num: "#2", ch: 1, tagEn: "Truth Table • Associative", tagVi: "Bảng chân lý • Kết hợp",
    promptEn: "Use truth tables to prove the Associative Laws:<br>(a) $(p \\lor q) \\lor r \\leftrightarrow p \\lor (q \\lor r)$ &nbsp;&nbsp; (b) $(p \\land q) \\land r \\leftrightarrow p \\land (q \\land r)$.",
    promptVi: "Dùng bảng chân lý để chứng minh luật kết hợp:<br>(a) $(p \\lor q) \\lor r \\leftrightarrow p \\lor (q \\lor r)$ &nbsp;&nbsp; (b) $(p \\land q) \\land r \\leftrightarrow p \\land (q \\land r)$.",
    truthExprs: [
      { label: "(a) (p ∨ q) ∨ r ↔ p ∨ (q ∨ r)", expr: "((p ∨ q) ∨ r) ↔ (p ∨ (q ∨ r))" },
      { label: "(b) (p ∧ q) ∧ r ↔ p ∧ (q ∧ r)", expr: "((p ∧ q) ∧ r) ↔ (p ∧ (q ∧ r))" }
    ],
    solEn: [
      "<strong>Variables:</strong> $k = 3$ ($p, q, r$), giving $2^3 = 8$ rows from TTT down to FFF.",
      "<strong>(a)</strong> Compute intermediate columns $(p \\lor q)$ and $(q \\lor r)$, then both sides. Both columns equal F only at $(F,F,F)$ and T on the other 7 rows ⇒ biconditional is all T (<strong>Tautology</strong>).",
      "<strong>(b)</strong> Compute $(p \\land q)$ and $(q \\land r)$, then both sides. Both columns equal T only at $(T,T,T)$ and F on the other 7 rows ⇒ biconditional is all T (<strong>Tautology</strong>)."
    ],
    solVi: [
      "Có 3 biến $p, q, r \\implies 2^3 = 8$ dòng. Bảng chi tiết bên dưới hiển thị đủ mọi cột trung gian.",
      "<strong>(a)</strong> Hai vế chỉ F tại dòng (F,F,F), 7 dòng còn lại đều T ⇒ trùng khớp toàn bộ ⇒ Hằng đúng.",
      "<strong>(b)</strong> Hai vế chỉ T tại dòng (T,T,T), 7 dòng còn lại đều F ⇒ trùng khớp toàn bộ ⇒ Hằng đúng."
    ]
  },
  {
    id: "b3", num: "#3", ch: 1, tagEn: "Truth Table • Distributive", tagVi: "Bảng chân lý • Phân phối",
    promptEn: "Use truth tables to prove the Distributive Laws:<br>(a) $p \\lor (q \\land r) \\leftrightarrow (p \\lor q) \\land (p \\lor r)$ &nbsp;&nbsp; (b) $p \\land (q \\lor r) \\leftrightarrow (p \\land q) \\lor (p \\land r)$.",
    promptVi: "Dùng bảng chân lý để chứng minh luật phân phối:<br>(a) $p \\lor (q \\land r) \\leftrightarrow (p \\lor q) \\land (p \\lor r)$ &nbsp;&nbsp; (b) $p \\land (q \\lor r) \\leftrightarrow (p \\land q) \\lor (p \\land r)$.",
    truthExprs: [
      { label: "(a) p ∨ (q ∧ r) ↔ (p ∨ q) ∧ (p ∨ r)", expr: "(p ∨ (q ∧ r)) ↔ ((p ∨ q) ∧ (p ∨ r))" },
      { label: "(b) p ∧ (q ∨ r) ↔ (p ∧ q) ∨ (p ∧ r)", expr: "(p ∧ (q ∨ r)) ↔ ((p ∧ q) ∨ (p ∧ r))" }
    ],
    solEn: [
      "<strong>(a)</strong> Across all $2^3 = 8$ assignments, both $p \\lor (q \\land r)$ and $(p \\lor q) \\land (p \\lor r)$ evaluate to $(T,T,T,T,T,F,F,F)$ (from TTT to FFF). Hence the biconditional column is all T — <strong>Tautology</strong>.",
      "<strong>(b)</strong> Across all 8 assignments, both sides evaluate to $(T,T,T,F,F,F,F,F)$. Hence the biconditional column is all T — <strong>Tautology</strong>."
    ],
    solVi: [
      "Cả (a) và (b) đều có 3 biến (8 dòng). Xem bảng tự động đầy đủ từng cột con ở bên dưới — cột cuối đều là toàn <strong>T</strong> (Hằng đúng)."
    ]
  },
  {
    id: "b4", num: "#4", ch: 1, tagEn: "Truth Table • De Morgan", tagVi: "Bảng chân lý • De Morgan",
    promptEn: "Use truth tables to prove De Morgan's Laws:<br>(a) $\\neg(p \\land q) \\leftrightarrow \\neg p \\lor \\neg q$ &nbsp;&nbsp; (b) $\\neg(p \\lor q) \\leftrightarrow \\neg p \\land \\neg q$.",
    promptVi: "Dùng bảng chân lý để chứng minh luật De Morgan:<br>(a) $\\overline{p \\land q} \\Leftrightarrow \\overline{p} \\lor \\overline{q}$ &nbsp;&nbsp; (b) $\\overline{p \\lor q} \\Leftrightarrow \\overline{p} \\land \\overline{q}$.",
    truthExprs: [
      { label: "(a) ¬(p ∧ q) ↔ ¬p ∨ ¬q", expr: "¬(p ∧ q) ↔ (¬p ∨ ¬q)" },
      { label: "(b) ¬(p ∨ q) ↔ ¬p ∧ ¬q", expr: "¬(p ∨ q) ↔ (¬p ∧ ¬q)" }
    ],
    solEn: [
      "<strong>(a)</strong> For rows (TT, TF, FT, FF): $p \\land q = (T,F,F,F) \\implies \\neg(p \\land q) = (F,T,T,T)$. Meanwhile $\\neg p = (F,F,T,T)$, $\\neg q = (F,T,F,T) \\implies \\neg p \\lor \\neg q = (F,T,T,T)$. Identical ⇒ <strong>Tautology</strong>.",
      "<strong>(b)</strong> $p \\lor q = (T,T,T,F) \\implies \\neg(p \\lor q) = (F,F,F,T)$. Meanwhile $\\neg p \\land \\neg q = (F,F,F,T)$. Identical ⇒ <strong>Tautology</strong>."
    ],
    solVi: [
      "<strong>(a)</strong> Hai vế đều cho $(F,T,T,T)$ ⇒ cột cuối toàn T ⇒ Hằng đúng.",
      "<strong>(b)</strong> Hai vế đều cho $(F,F,F,T)$ ⇒ cột cuối toàn T ⇒ Hằng đúng."
    ]
  },
  {
    id: "b5", num: "#5", ch: 1, tagEn: "Truth Table • Tautologies", tagVi: "Bảng chân lý • Hằng đúng",
    promptEn: "Use truth tables to prove each implication is a tautology:<br>(a) $(p \\land q) \\to p$ &nbsp;&nbsp; (b) $p \\to (p \\lor q)$ &nbsp;&nbsp; (c) $\\neg p \\to (p \\to q)$.",
    promptVi: "Dùng bảng chân lý để chứng minh các mệnh đề kéo theo sau là hằng đúng:<br>(a) $(p \\land q) \\to p$ &nbsp;&nbsp; (b) $p \\to (p \\lor q)$ &nbsp;&nbsp; (c) $\\overline{p} \\to (p \\to q)$.",
    truthExprs: [
      { label: "(a) (p ∧ q) → p", expr: "(p ∧ q) → p" },
      { label: "(b) p → (p ∨ q)", expr: "p → (p ∨ q)" },
      { label: "(c) ¬p → (p → q)", expr: "¬p → (p → q)" }
    ],
    solEn: [
      "<strong>(a) Simplification:</strong> $p \\land q$ is T only on row TT where $p = T$, so $(p \\land q) \\to p$ is $(T,T,T,T)$ ⇒ <strong>Tautology</strong>.",
      "<strong>(b) Addition:</strong> Whenever $p = T$, $p \\lor q = T$, so $p \\to (p \\lor q)$ is $(T,T,T,T)$ ⇒ <strong>Tautology</strong>.",
      "<strong>(c) Vacuous proof:</strong> Whenever $\\neg p = T$, $p = F$, which forces $p \\to q = T$. Hence all 4 rows evaluate to <strong>T</strong> (Tautology)."
    ],
    solVi: [
      "Cả 3 câu đều có 2 biến (4 dòng) và cột cuối toàn <strong>T</strong>: (a) Luật rút gọn (Simplification), (b) Luật bổ sung (Addition), (c) Từ tiền đề sai suy ra mọi điều (Nguyên lý nổ)."
    ]
  },
  {
    id: "b6", num: "#6", ch: 1, tagEn: "Truth Table • Tautologies", tagVi: "Bảng chân lý • Hằng đúng",
    promptEn: "Use truth tables to prove each implication is a tautology:<br>(a) $(p \\land q) \\to (p \\to q)$ &nbsp;&nbsp; (b) $\\neg(p \\to q) \\to p$ &nbsp;&nbsp; (c) $\\neg(p \\to q) \\to \\neg q$.",
    promptVi: "Dùng bảng chân lý để chứng minh là hằng đúng:<br>(a) $(p \\land q) \\to (p \\to q)$ &nbsp;&nbsp; (b) $\\overline{p \\to q} \\to p$ &nbsp;&nbsp; (c) $\\overline{p \\to q} \\to \\overline{q}$.",
    truthExprs: [
      { label: "(a) (p ∧ q) → (p → q)", expr: "(p ∧ q) → (p → q)" },
      { label: "(b) ¬(p → q) → p", expr: "¬(p → q) → p" },
      { label: "(c) ¬(p → q) → ¬q", expr: "¬(p → q) → ¬q" }
    ],
    solEn: [
      "<strong>(a)</strong> $p \\land q = (T,F,F,F)$ and $p \\to q = (T,F,T,T)$. The only row with True premise is TT, where conclusion is also T ⇒ all 4 rows T.",
      "<strong>(b)</strong> $\\neg(p \\to q) = (F,T,F,F)$ is T only at TF, where $p = T$ ⇒ all 4 rows T.",
      "<strong>(c)</strong> $\\neg(p \\to q)$ is T only at TF, where $q = F \\implies \\neg q = T$ ⇒ all 4 rows T."
    ],
    solVi: [
      "Lưu ý thanh phủ định trên cả ngoặc $\\overline{p \\to q}$ ở câu (b) và (c) (đã kiểm tra trực tiếp trên ảnh PDF tr.110!). Cả 3 bảng 4 dòng đều cho cột cuối toàn <strong>T</strong>."
    ]
  },
  {
    id: "b7", num: "#7", ch: 1, tagEn: "Truth Table • Rules of Inference", tagVi: "Bảng chân lý • Quy tắc suy luận",
    promptEn: "Use truth tables to prove each inference rule is a tautology:<br>(a) $[\\neg p \\land (p \\lor q)] \\to q$ &nbsp; (b) $[(p \\to q) \\land (q \\to r)] \\to (p \\to r)$<br>(c) $[p \\land (p \\to q)] \\to q$ &nbsp; (d) $[(p \\lor q) \\land (p \\to r) \\land (q \\to r)] \\to r$.",
    promptVi: "Dùng bảng chân lý để chứng minh là hằng đúng:<br>(a) $[\\overline{p} \\land (p \\lor q)] \\to q$ &nbsp; (b) $[(p \\to q) \\land (q \\to r)] \\to (p \\to r)$<br>(c) $[p \\land (p \\to q)] \\to q$ &nbsp; (d) $[(p \\lor q) \\land (p \\to r) \\land (q \\to r)] \\to r$.",
    truthExprs: [
      { label: "(a) Disjunctive Syllogism", expr: "(¬p ∧ (p ∨ q)) → q" },
      { label: "(b) Hypothetical Syllogism (8 rows)", expr: "((p → q) ∧ (q → r)) → (p → r)" },
      { label: "(c) Modus Ponens", expr: "(p ∧ (p → q)) → q" },
      { label: "(d) Proof by Cases (8 rows)", expr: "((p ∨ q) ∧ (p → r) ∧ (q → r)) → r" }
    ],
    solEn: [
      "<strong>(a) Disjunctive Syllogism:</strong> $\\neg p \\land (p \\lor q)$ is T only at FT, where $q=T$ ⇒ Tautology.",
      "<strong>(b) Hypothetical Syllogism (8 rows):</strong> Whenever both $p\\to q$ and $q\\to r$ are T, $p=T$ forces $q=T$ then $r=T$, so $p\\to r=T$ on every row ⇒ Tautology.",
      "<strong>(c) Modus Ponens:</strong> $p \\land (p\\to q)$ is T only at TT, where $q=T$ ⇒ Tautology.",
      "<strong>(d) Constructive Dilemma / Proof by Cases (8 rows):</strong> Whenever $p\\lor q=T$, at least one of $p, q$ is T; combined with $p\\to r$ and $q\\to r$, we must have $r=T$ ⇒ Tautology."
    ],
    solVi: [
      "Đây là 4 quy tắc suy luận kinh điển: (a) Tam đoạn luận tuyển (4 dòng), (b) Tam đoạn luận giả định (8 dòng), (c) Modus Ponens (4 dòng), (d) Chứng minh theo trường hợp (8 dòng). Tất cả cột cuối đều toàn <strong>T</strong>!"
    ]
  },
  {
    id: "b8", num: "#8", ch: 1, tagEn: "Logical Equivalence", tagVi: "Chứng minh tương đương",
    promptEn: "Prove that each pair of propositions is logically equivalent:<br>(a) $(p \\leftrightarrow q) \\equiv (p \\land q) \\lor (\\neg p \\land \\neg q)$ &nbsp; (b) $(p \\to q) \\equiv (\\neg q \\to \\neg p)$<br>(c) $\\neg(p \\oplus q) \\equiv (p \\leftrightarrow q)$ &nbsp; (d) $\\neg(p \\leftrightarrow q) \\equiv (\\neg p \\leftrightarrow q)$.",
    promptVi: "Chứng minh các cặp mệnh đề sau tương đương logic:<br>(a) $(p \\leftrightarrow q) \\Leftrightarrow (p \\land q) \\lor (\\overline{p} \\land \\overline{q})$ &nbsp; (b) $(p \\to q) \\Leftrightarrow (\\overline{q} \\to \\overline{p})$<br>(c) $\\overline{p \\oplus q} \\Leftrightarrow (p \\leftrightarrow q)$ &nbsp; (d) $\\overline{p \\leftrightarrow q} \\Leftrightarrow (\\overline{p} \\leftrightarrow q)$.",
    truthExprs: [
      { label: "(a) Verify with table", expr: "(p ↔ q) ↔ ((p ∧ q) ∨ (¬p ∧ ¬q))" },
      { label: "(b) Verify Contrapositive", expr: "(p → q) ↔ (¬q → ¬p)" },
      { label: "(c) Verify ¬XOR ↔ IFF", expr: "¬(p ⊕ q) ↔ (p ↔ q)" },
      { label: "(d) Verify ¬(p↔q) ↔ (¬p↔q)", expr: "¬(p ↔ q) ↔ (¬p ↔ q)" }
    ],
    solEn: [
      "<strong>(a)</strong> $p \\leftrightarrow q \\equiv (p\\to q) \\land (q\\to p)$ <span class=\"law-tag\">Biconditional</span> $\\equiv (\\neg p \\lor q) \\land (\\neg q \\lor p)$ <span class=\"law-tag\">Implication</span> $\\equiv ((\\neg p\\lor q)\\land\\neg q)\\lor((\\neg p\\lor q)\\land p)$ <span class=\"law-tag\">Distributive</span> $\\equiv (\\neg p\\land\\neg q)\\lor(q\\land\\neg q)\\lor(\\neg p\\land p)\\lor(q\\land p)$ <span class=\"law-tag\">Distributive</span> $\\equiv (\\neg p\\land\\neg q)\\lor F\\lor F\\lor(p\\land q)$ <span class=\"law-tag\">Negation</span> $\\equiv (p\\land q)\\lor(\\neg p\\land\\neg q)$ <span class=\"law-tag\">Identity + Comm</span>.",
      "<strong>(b)</strong> $\\neg q \\to \\neg p \\equiv \\neg(\\neg q) \\lor \\neg p$ <span class=\"law-tag\">Implication</span> $\\equiv q \\lor \\neg p$ <span class=\"law-tag\">Double Neg</span> $\\equiv \\neg p \\lor q$ <span class=\"law-tag\">Commutative</span> $\\equiv p \\to q$ <span class=\"law-tag\">Implication</span>.",
      "<strong>(c)</strong> By definition $p \\oplus q \\equiv (p \\land \\neg q) \\lor (\\neg p \\land q)$. Then $\\neg(p\\oplus q) \\equiv \\neg(p\\land\\neg q)\\land\\neg(\\neg p\\land q)$ <span class=\"law-tag\">De Morgan</span> $\\equiv (\\neg p\\lor q)\\land(p\\lor\\neg q)$ <span class=\"law-tag\">De Morgan + Double Neg</span> $\\equiv (p\\to q)\\land(q\\to p)$ <span class=\"law-tag\">Implication</span> $\\equiv p\\leftrightarrow q$ <span class=\"law-tag\">Biconditional</span>.",
      "<strong>(d)</strong> From (a), $\\neg(p\\leftrightarrow q) \\equiv \\neg[(p\\land q)\\lor(\\neg p\\land\\neg q)] \\equiv (\\neg p\\lor\\neg q)\\land(p\\lor q)$ <span class=\"law-tag\">De Morgan</span> $\\equiv (\\neg p\\land q)\\lor(p\\land\\neg q)$ <span class=\"law-tag\">Distrib + Neg + Id</span> $\\equiv (\\neg p\\land q)\\lor(\\neg(\\neg p)\\land\\neg q) \\equiv (\\neg p \\leftrightarrow q)$."
    ],
    solVi: [
      "Mỗi câu đều được chứng minh bằng cả biến đổi luật tương đương (ăn trọn điểm ngay cả khi cấm lập bảng) và bảng chân lý kiểm chứng ở dưới!"
    ]
  },
  {
    id: "b9", num: "#9", ch: 1, tagEn: "Algebraic Proof (No Table)", tagVi: "Không dùng bảng chân lý",
    promptEn: "<strong>Without truth tables</strong>, prove each implication from #5 and #6 is a tautology:<br>(a) $(p\\land q)\\to p$ &nbsp; (b) $p\\to(p\\lor q)$ &nbsp; (c) $\\neg p\\to(p\\to q)$<br>(d) $(p\\land q)\\to(p\\to q)$ &nbsp; (e) $\\neg(p\\to q)\\to p$ &nbsp; (f) $\\neg(p\\to q)\\to\\neg q$.",
    promptVi: "<strong>Không dùng bảng chân lý</strong>, chứng minh 6 mệnh đề kéo theo sau là hằng đúng (giống câu 5 &amp; 6).",
    solEn: [
      "<strong>(a)</strong> $(p\\land q)\\to p \\equiv \\neg(p\\land q)\\lor p$ <span class=\"law-tag\">Implication</span> $\\equiv (\\neg p\\lor\\neg q)\\lor p$ <span class=\"law-tag\">De Morgan</span> $\\equiv (\\neg p\\lor p)\\lor\\neg q$ <span class=\"law-tag\">Comm + Assoc</span> $\\equiv T\\lor\\neg q$ <span class=\"law-tag\">Negation</span> $\\equiv T$ <span class=\"law-tag\">Domination</span>.",
      "<strong>(b)</strong> $p\\to(p\\lor q) \\equiv \\neg p\\lor(p\\lor q)$ <span class=\"law-tag\">Implication</span> $\\equiv (\\neg p\\lor p)\\lor q$ <span class=\"law-tag\">Associative</span> $\\equiv T\\lor q$ <span class=\"law-tag\">Negation</span> $\\equiv T$ <span class=\"law-tag\">Domination</span>.",
      "<strong>(c)</strong> $\\neg p\\to(p\\to q) \\equiv \\neg(\\neg p)\\lor(\\neg p\\lor q)$ <span class=\"law-tag\">Implication ×2</span> $\\equiv p\\lor(\\neg p\\lor q)$ <span class=\"law-tag\">Double Neg</span> $\\equiv (p\\lor\\neg p)\\lor q$ <span class=\"law-tag\">Assoc</span> $\\equiv T\\lor q$ <span class=\"law-tag\">Negation</span> $\\equiv T$ <span class=\"law-tag\">Domination</span>.",
      "<strong>(d)</strong> $(p\\land q)\\to(p\\to q) \\equiv \\neg(p\\land q)\\lor(\\neg p\\lor q)$ <span class=\"law-tag\">Implication ×2</span> $\\equiv (\\neg p\\lor\\neg q)\\lor(\\neg p\\lor q)$ <span class=\"law-tag\">De Morgan</span> $\\equiv \\neg p\\lor(\\neg q\\lor q)$ <span class=\"law-tag\">Comm + Assoc + Idemp</span> $\\equiv \\neg p\\lor T$ <span class=\"law-tag\">Negation</span> $\\equiv T$ <span class=\"law-tag\">Domination</span>.",
      "<strong>(e)</strong> $\\neg(p\\to q)\\to p \\equiv \\neg\\neg(p\\to q)\\lor p$ <span class=\"law-tag\">Implication</span> $\\equiv (p\\to q)\\lor p$ <span class=\"law-tag\">Double Neg</span> $\\equiv (\\neg p\\lor q)\\lor p$ <span class=\"law-tag\">Implication</span> $\\equiv (\\neg p\\lor p)\\lor q$ <span class=\"law-tag\">Comm + Assoc</span> $\\equiv T\\lor q \\equiv T$ <span class=\"law-tag\">Neg + Dom</span>.",
      "<strong>(f)</strong> $\\neg(p\\to q)\\to\\neg q \\equiv (p\\to q)\\lor\\neg q$ <span class=\"law-tag\">Imp + Double Neg</span> $\\equiv (\\neg p\\lor q)\\lor\\neg q$ <span class=\"law-tag\">Implication</span> $\\equiv \\neg p\\lor(q\\lor\\neg q)$ <span class=\"law-tag\">Assoc</span> $\\equiv \\neg p\\lor T \\equiv T$ <span class=\"law-tag\">Neg + Dom</span>."
    ],
    solVi: [
      "Mẹo chung cực nhanh: bước 1 luôn khử $A\\to B \\equiv \\neg A\\lor B$, bước 2 dùng De Morgan/phủ định kép, bước 3 gom $x \\lor \\neg x \\equiv T$, bước 4 dùng luật nuốt $T \\lor Y \\equiv T$. Xem đủ 6 chuỗi biến đổi ghi rõ tên luật ở cột EN (áp dụng trực tiếp cho bài thi tiếng Anh!)."
    ]
  },
  {
    id: "b10", num: "#10", ch: 1, tagEn: "Algebraic Proof (No Table)", tagVi: "Không dùng bảng chân lý",
    promptEn: "<strong>Without truth tables</strong>, prove each inference rule from #7 is a tautology:<br>(a) $[\\neg p\\land(p\\lor q)]\\to q$ &nbsp; (b) $[(p\\to q)\\land(q\\to r)]\\to(p\\to r)$<br>(c) $[p\\land(p\\to q)]\\to q$ &nbsp; (d) $[(p\\lor q)\\land(p\\to r)\\land(q\\to r)]\\to r$.",
    promptVi: "<strong>Không dùng bảng chân lý</strong>, chứng minh 4 quy tắc suy luận ở Bài #7 là hằng đúng.",
    solEn: [
      "<strong>(a)</strong> $[\\neg p\\land(p\\lor q)]\\to q \\equiv \\neg[\\neg p\\land(p\\lor q)]\\lor q$ <span class=\"law-tag\">Imp</span> $\\equiv (p\\lor(\\neg p\\land\\neg q))\\lor q$ <span class=\"law-tag\">De Morgan ×2</span> $\\equiv ((p\\lor\\neg p)\\land(p\\lor\\neg q))\\lor q$ <span class=\"law-tag\">Distrib</span> $\\equiv (T\\land(p\\lor\\neg q))\\lor q$ <span class=\"law-tag\">Neg</span> $\\equiv p\\lor(\\neg q\\lor q)$ <span class=\"law-tag\">Id + Assoc</span> $\\equiv p\\lor T \\equiv T$ <span class=\"law-tag\">Neg + Dom</span>.",
      "<strong>(b)</strong> $\\neg[(\\neg p\\lor q)\\land(\\neg q\\lor r)]\\lor(\\neg p\\lor r)$ <span class=\"law-tag\">Imp</span> $\\equiv [(p\\land\\neg q)\\lor(q\\land\\neg r)]\\lor(\\neg p\\lor r)$ <span class=\"law-tag\">De Morgan ×2</span> $\\equiv [(p\\land\\neg q)\\lor\\neg p]\\lor[(q\\land\\neg r)\\lor r]$ <span class=\"law-tag\">Comm + Assoc</span> $\\equiv [(p\\lor\\neg p)\\land(\\neg q\\lor\\neg p)]\\lor[(q\\lor r)\\land(\\neg r\\lor r)]$ <span class=\"law-tag\">Distrib</span> $\\equiv (\\neg q\\lor\\neg p)\\lor(q\\lor r)$ <span class=\"law-tag\">Neg + Id</span> $\\equiv (\\neg q\\lor q)\\lor\\neg p\\lor r \\equiv T$ <span class=\"law-tag\">Neg + Dom</span>.",
      "<strong>(c)</strong> $\\neg[p\\land(\\neg p\\lor q)]\\lor q$ <span class=\"law-tag\">Imp</span> $\\equiv \\neg p\\lor(p\\land\\neg q)\\lor q$ <span class=\"law-tag\">De Morgan ×2</span> $\\equiv [(\\neg p\\lor p)\\land(\\neg p\\lor\\neg q)]\\lor q$ <span class=\"law-tag\">Distrib</span> $\\equiv (\\neg p\\lor\\neg q)\\lor q$ <span class=\"law-tag\">Neg + Id</span> $\\equiv \\neg p\\lor(\\neg q\\lor q) \\equiv T$ <span class=\"law-tag\">Neg + Dom</span>.",
      "<strong>(d)</strong> $\\neg[(p\\lor q)\\land(\\neg p\\lor r)\\land(\\neg q\\lor r)]\\lor r$ <span class=\"law-tag\">Imp</span> $\\equiv [(\\neg p\\land\\neg q)\\lor(p\\land\\neg r)\\lor(q\\land\\neg r)]\\lor r$ <span class=\"law-tag\">De Morgan</span> $\\equiv (\\neg p\\land\\neg q)\\lor[(p\\lor q)\\land\\neg r]\\lor r$ <span class=\"law-tag\">Distrib</span> $\\equiv (\\neg p\\land\\neg q)\\lor[((p\\lor q)\\lor r)\\land(\\neg r\\lor r)]$ <span class=\"law-tag\">Distrib</span> $\\equiv (\\neg p\\land\\neg q)\\lor(p\\lor q)\\lor r$ <span class=\"law-tag\">Neg + Id</span> $\\equiv \\neg(p\\lor q)\\lor(p\\lor q)\\lor r$ <span class=\"law-tag\">De Morgan</span> $\\equiv T\\lor r \\equiv T$ <span class=\"law-tag\">Neg + Dom</span>."
    ],
    solVi: [
      "Mẹo giải cực gọn cho câu (b) và (d): sau khi khử $\\to$ và đẩy De Morgan vào tiền đề, hãy <em>bắt cặp</em> $(p\\land\\neg q)$ với $\\neg p$, $(q\\land\\neg r)$ với $r$ bằng luật phân phối — mọi biến tự triệt tiêu thành $T$! Ghi đầy đủ tên từng luật như cột EN để đạt điểm tuyệt đối."
    ]
  },
  {
    id: "b11", num: "#11", ch: 1, tagEn: "Algebraic Proof (No Table)", tagVi: "Không dùng bảng chân lý",
    promptEn: "<strong>Without truth tables</strong>, prove the four equivalences in #8:<br>(a) $(p\\leftrightarrow q)\\equiv(p\\land q)\\lor(\\neg p\\land\\neg q)$ &nbsp; (b) $(p\\to q)\\equiv(\\neg q\\to\\neg p)$<br>(c) $\\neg(p\\oplus q)\\equiv(p\\leftrightarrow q)$ &nbsp; (d) $\\neg(p\\leftrightarrow q)\\equiv(\\neg p\\leftrightarrow q)$.",
    promptVi: "<strong>Không dùng bảng chân lý</strong>, chứng minh 4 cặp tương đương ở Bài #8.",
    solEn: [
      "<strong>(a)</strong> Identical algebraic chain to #8(a): expand $(p\\to q)\\land(q\\to p) \\equiv (\\neg p\\lor q)\\land(\\neg q\\lor p)$, distribute twice, kill $q\\land\\neg q=F$ and $\\neg p\\land p=F$, leaving $(p\\land q)\\lor(\\neg p\\land\\neg q)$.",
      "<strong>(b)</strong> $\\neg q\\to\\neg p \\equiv \\neg\\neg q\\lor\\neg p \\equiv q\\lor\\neg p \\equiv \\neg p\\lor q \\equiv p\\to q$ (Imp → Double Neg → Comm → Imp).",
      "<strong>(c)</strong> $\\neg(p\\oplus q) \\equiv \\neg[(p\\land\\neg q)\\lor(\\neg p\\land q)] \\equiv (\\neg p\\lor q)\\land(p\\lor\\neg q) \\equiv (p\\to q)\\land(q\\to p) \\equiv p\\leftrightarrow q$.",
      "<strong>(d)</strong> $\\text{RHS} = (\\neg p\\leftrightarrow q) \\equiv (\\neg p\\land q)\\lor(\\neg\\neg p\\land\\neg q)$ <span class=\"law-tag\">from (a)</span> $\\equiv (\\neg p\\land q)\\lor(p\\land\\neg q)$. Meanwhile $\\text{LHS} = \\neg[(p\\land q)\\lor(\\neg p\\land\\neg q)] \\equiv (\\neg p\\lor\\neg q)\\land(p\\lor q)$ <span class=\"law-tag\">De Morgan</span> $\\equiv (\\neg p\\land p)\\lor(\\neg p\\land q)\\lor(\\neg q\\land p)\\lor(\\neg q\\land q)$ <span class=\"law-tag\">Distributive</span> $\\equiv F\\lor(\\neg p\\land q)\\lor(p\\land\\neg q)\\lor F \\equiv (\\neg p\\land q)\\lor(p\\land\\neg q) = \\text{RHS}$ <span class=\"law-tag\">Negation + Identity</span>."
    ],
    solVi: [
      "Xem từng bước chứng minh hoàn toàn không dùng bảng chân lý ở cột EN (nhớ dòng cuối câu d: $(\\neg p\\lor\\neg q)\\land(p\\lor q) = (\\neg p\\land p)\\lor(\\neg p\\land q)\\lor(\\neg q\\land p)\\lor(\\neg q\\land q) = F\\lor(\\neg p\\land q)\\lor(p\\land\\neg q)\\lor F$)."
    ]
  },
  {
    id: "b12s", num: "#12 (Sets)", ch: 1, hasErrata: true, tagEn: "Set Identities • Errata!", tagVi: "Tập hợp • Có lỗi đề!",
    promptEn: "For sets $A, B, C$, prove:<br>(a) $(B-A)\\cup(C-A)=(B\\cup C)-A$ &nbsp; (b) $A-B=A\\cap\\overline{B}$ &nbsp; (c) $(A\\cap B)\\cup(A\\cap\\overline{B})=A$<br>(d) $A\\cup(B\\cup C)=(A\\cup B)\\cup C$ &nbsp; (e) $(A-B)-C=(A-B)-(B-C)$ <em>(check validity!)</em>.",
    promptVi: "Cho các tập $A, B, C$, chứng minh (a)–(e). <em>(Cẩn thận câu e có lỗi in trong sách PTIT!)</em>",
    solEn: [
      "<strong>(a)</strong> $(B-A)\\cup(C-A) = (B\\cap\\overline{A})\\cup(C\\cap\\overline{A})$ <span class=\"law-tag\">Def. −</span> $= (B\\cup C)\\cap\\overline{A}$ <span class=\"law-tag\">Distributive</span> $= (B\\cup C)-A$.",
      "<strong>(b)</strong> $x\\in A-B \\iff x\\in A \\land x\\notin B \\iff x\\in A \\land x\\in\\overline{B} \\iff x\\in A\\cap\\overline{B}$.",
      "<strong>(c)</strong> $(A\\cap B)\\cup(A\\cap\\overline{B}) = A\\cap(B\\cup\\overline{B})$ <span class=\"law-tag\">Distributive</span> $= A\\cap U$ <span class=\"law-tag\">Complement</span> $= A$ <span class=\"law-tag\">Identity</span>.",
      "<strong>(d)</strong> $x\\in A\\cup(B\\cup C) \\iff x\\in A \\lor (x\\in B \\lor x\\in C) \\iff (x\\in A \\lor x\\in B) \\lor x\\in C$ <span class=\"law-tag\">Assoc of ∨</span> $\\iff x\\in(A\\cup B)\\cup C$.",
      "<strong>(e) ERRATA — Statement is FALSE!</strong> Take counterexample $A=\\{1\\},\\ B=\\emptyset,\\ C=\\{1\\}$. Then $\\text{LHS} = (\\{1\\}-\\emptyset)-\\{1\\} = \\emptyset$, while $\\text{RHS} = (\\{1\\}-\\emptyset)-(\\emptyset-\\{1\\}) = \\{1\\}-\\emptyset = \\{1\\} \\neq \\emptyset$!<br><strong>Corrected identity:</strong> $(A-B)-C = (A-C)-(B-C)$. Proof: $\\text{RHS} = (A\\cap\\overline{C})\\cap\\overline{B\\cap\\overline{C}} = (A\\cap\\overline{C})\\cap(\\overline{B}\\cup C) = (A\\cap\\overline{B}\\cap\\overline{C})\\cup(A\\cap\\overline{C}\\cap C) = A\\cap\\overline{B}\\cap\\overline{C} = (A-B)-C$."
    ],
    solVi: [
      "<strong>Cảnh báo lỗi in PTIT tr.110 (#12e):</strong> Đề in $(A-B)-C = (A-B)-(B-C)$ là <strong>SAI</strong>! Phản ví dụ: $A=\\{1\\}, B=\\emptyset, C=\\{1\\} \\implies$ VT $=\\emptyset$, VP $=\\{1\\}$.<br><strong>Đẳng thức đúng:</strong> $(A-B)-C = (A-C)-(B-C)$ (chứng minh ở cột EN)."
    ]
  },

  // ===================== BANK #12(dup)–#19: CH 3 ENUMERATION =====================
  {
    id: "b12p", num: "#12 (Perm)", ch: 3, teacher: true, teacherRef: "Video 2:47–3:45 (Ex 3)",
    tagEn: "Permutation Gen • Prose + C++", tagVi: "Sinh hoán vị • Có code C++",
    promptEn: "(a) Present the lexicographic next-permutation algorithm for $\\{1,\\dots,n\\}$ (in prose — no code for exams).<br>(b) Find the next 4 permutations immediately after <code>568397421</code> ($n=9$).<br>(c) Write a C++ program listing all permutations of $1, 2, \\dots, n$.",
    promptVi: "(a) Trình bày thuật toán sinh hoán vị kế tiếp của $1..n$.<br>(b) Tìm 4 hoán vị liền kề tiếp theo của <code>568397421</code>.<br>(c) Viết chương trình C++ liệt kê mọi hoán vị của $1..n$.",
    solEn: [
      "<strong>(a) Next-Permutation Algorithm (exam prose):</strong> First config: $(1,2,\\dots,n)$; last config: $(n,n-1,\\dots,1)$. From current permutation $(a_1,\\dots,a_n)$: (1) Scan right-to-left from $j=n-1$ down to $1$ for the largest index $j$ with $a_j &lt; a_{j+1}$. If $j=0$, terminate. (2) Scan right-to-left from $k=n$ to find the rightmost index $k &gt; j$ with $a_k &gt; a_j$ (since suffix is descending, this is the smallest element greater than $a_j$). (3) Swap $a_j \\leftrightarrow a_k$. (4) Reverse the suffix $a_{j+1}, a_{j+2}, \\dots, a_n$ into ascending order.",
      "<strong>(b) Step 1 — from <code>568397421</code>:</strong> Scan right: $2&gt;1, 4&gt;2, 7&gt;4, 9&gt;7, 3&lt;9 \\implies$ pivot $j=4$ ($a_4=3$). Smallest element $&gt;3$ in suffix <code>97421</code> is $a_7=4$. Swap $a_4\\leftrightarrow a_7 \\to$ <code>568497321</code>. Reverse suffix <code>97321</code> $\\to$ <strong><code>568412379</code></strong>.",
      "<strong>Step 2 — from <code>568412379</code>:</strong> Pivot $j=8$ ($a_8=7 &lt; a_9=9$). Swap $a_8\\leftrightarrow a_9$ (1-element suffix unchanged) $\\to$ <strong><code>568412397</code></strong>.",
      "<strong>Step 3 — from <code>568412397</code>:</strong> Pivot $j=7$ ($a_7=3 &lt; a_8=9$). Smallest $&gt;3$ in <code>97</code> is $a_9=7$. Swap $a_7\\leftrightarrow a_9 \\to$ <code>568412793</code>. Reverse suffix <code>93</code> $\\to$ <strong><code>568412739</code></strong>.",
      "<strong>Step 4 — from <code>568412739</code>:</strong> Pivot $j=8$ ($a_8=3 &lt; a_9=9$). Swap $a_8\\leftrightarrow a_9 \\to$ <strong><code>568412793</code></strong>."
    ],
    solVi: [
      "<strong>(a) Thuật toán 4 bước:</strong> (1) Tìm $j$ lớn nhất sao cho $a_j &lt; a_{j+1}$; (2) Tìm $a_k$ nhỏ nhất còn lớn hơn $a_j$ ở bên phải $j$; (3) Đổi chỗ $a_j \\leftrightarrow a_k$; (4) <strong>Lật ngược đoạn cuối</strong> $a_{j+1}\\dots a_n$.",
      "<strong>(b) 4 hoán vị tiếp theo của <code>568397421</code>:</strong><br>1) <code>568412379</code> (chốt $j=4$: $3\\leftrightarrow 4$, lật <code>97321</code>→<code>12379</code>)<br>2) <code>568412397</code> (chốt $j=8$: $7\\leftrightarrow 9$)<br>3) <code>568412739</code> (chốt $j=7$: $3\\leftrightarrow 7$, lật <code>93</code>→<code>39</code>)<br>4) <code>568412793</code> (chốt $j=8$: $3\\leftrightarrow 9$)."
    ],
    cppTitle: "C++ Reference Solution — Bank #12c (Next Permutation)",
    cppCode: `#include <iostream>
using namespace std;

const int MAX = 100;
int n, a[MAX];
bool ok = true;

void init() {
    cin >> n;
    for (int i = 1; i <= n; i++) a[i] = i; // First config: 1 2 ... n
}

void printConfig(int &cnt) {
    cout << ++cnt << ": ";
    for (int i = 1; i <= n; i++) cout << a[i] << (i < n ? " " : "\\n");
}

void nextPermutation() {
    int j = n - 1;
    while (j > 0 && a[j] > a[j + 1]) j--;  // Step 1: find pivot j
    if (j == 0) { ok = false; return; }    // Reached n ... 2 1

    int k = n;
    while (a[k] < a[j]) k--;               // Step 2: smallest a[k] > a[j]
    swap(a[j], a[k]);                      // Step 3: swap

    int l = j + 1, r = n;                  // Step 4: reverse suffix
    while (l < r) { swap(a[l], a[r]); l++; r--; }
}

int main() {
    init();
    int cnt = 0;
    while (ok) {
        printConfig(cnt);
        nextPermutation();
    }
    return 0;
}`
  },
  {
    id: "b13", num: "#13", ch: 3, teacher: true, teacherRef: "Video 2:47–3:45 (Ex 3)",
    tagEn: "Permutation Gen • Prose + C++", tagVi: "Sinh hoán vị • Có code C++",
    promptEn: "(a) Present the next-permutation algorithm.<br>(b) Find the next 4 permutations immediately after <code>458796321</code> ($n=9$).<br>(c) Write a C++ program listing all permutations of $1..n$.",
    promptVi: "(a) Thuật toán sinh hoán vị kế tiếp.<br>(b) Tìm 4 hoán vị liền kề sau <code>458796321</code>.<br>(c) Viết chương trình C++ (xem mục mã tham khảo).",
    solEn: [
      "<strong>(a)</strong> Same 4-step lexicographic algorithm as Bank #12(a): find rightmost $j$ with $a_j&lt;a_{j+1}$, find rightmost $k&gt;j$ with $a_k&gt;a_j$, swap, reverse suffix $a_{j+1}\\dots a_n$.",
      "<strong>(b) Step 1 — from <code>458796321</code>:</strong> Descending suffix is <code>96321</code>, so pivot is $j=4$ ($a_4=7 &lt; a_5=9$). Smallest $&gt;7$ in <code>96321</code> is $a_5=9$. Swap $a_4\\leftrightarrow a_5 \\to$ <code>458976321</code>. Reverse <code>76321</code> $\\to$ <strong><code>458912367</code></strong>.",
      "<strong>Step 2 — from <code>458912367</code>:</strong> Pivot $j=8$ ($6&lt;7$). Swap $6\\leftrightarrow 7 \\to$ <strong><code>458912376</code></strong>.",
      "<strong>Step 3 — from <code>458912376</code>:</strong> Pivot $j=7$ ($3&lt;7$). Smallest $&gt;3$ in <code>76</code> is $a_9=6$. Swap $3\\leftrightarrow 6 \\to$ <code>458912673</code>. Reverse <code>73</code> $\\to$ <strong><code>458912637</code></strong>.",
      "<strong>Step 4 — from <code>458912637</code>:</strong> Pivot $j=8$ ($3&lt;7$). Swap $3\\leftrightarrow 7 \\to$ <strong><code>458912673</code></strong>."
    ],
    solVi: [
      "<strong>4 hoán vị sau <code>458796321</code>:</strong> (1) <strong><code>458912367</code></strong> (chốt $j=4$: $7\\leftrightarrow 9$, lật <code>76321</code>); (2) <strong><code>458912376</code></strong> ($6\\leftrightarrow 7$); (3) <strong><code>458912637</code></strong> (chốt $j=7$: $3\\leftrightarrow 6$, lật <code>73</code>); (4) <strong><code>458912673</code></strong> ($3\\leftrightarrow 7$). Code C++ giống hệt Bài #12c ở dưới."
    ],
    cppTitle: "C++ Reference Solution — Bank #13c (Next Permutation)",
    cppCode: `// Identical to Bank #12c — uses std::swap and reverses a[j+1..n].
// To verify Bank #13b, initialize a[1..9] = {0,4,5,8,7,9,6,3,2,1} and call nextPermutation() 4 times.`
  },
  {
    id: "b14", num: "#14", ch: 3, tagEn: "Perm Backtrack + Tree + C++", tagVi: "Quay lui hoán vị + Cây",
    promptEn: "(a) Present the backtracking algorithm for listing all permutations of $1..n$.<br>(b) Trace it completely for $n = 3$ (with availability array &amp; tree).<br>(c) Write a C++ program.",
    promptVi: "(a) Thuật toán quay lui liệt kê hoán vị $1..n$.<br>(b) Kiểm nghiệm với $n=3$ (đầy đủ cây quay lui).<br>(c) Viết chương trình C++.",
    backtrackTree: { type: "perm", n: 3, k: 3, rule: "" },
    solEn: [
      "<strong>(a) Algorithm (prose):</strong> Maintain partial permutation $x_1,\\dots,x_n$ and boolean array <code>unused[1..n]</code> initialized to <code>true</code>. At level $i$ (starting $i=1$), iterate $j$ from $1$ to $n$: if <code>unused[j]</code> is <code>true</code>, assign $x_i = j$, mark <code>unused[j] = false</code>; if $i=n$ output $(x_1,\\dots,x_n)$, else recurse to level $i+1$; upon returning, <strong>restore</strong> <code>unused[j] = true</code>.",
      "<strong>(b) Complete DFS trace ($n=3$, $3!=6$ leaves):</strong><br>1. $x_1=1$ (unused <code>{2,3}</code>) → $x_2=2$ (<code>{3}</code>) → $x_3=3$ ⇒ <strong>(1,2,3)</strong>; backtrack to $x_2$ (restore 3,2).<br>2. $x_2=3$ (<code>{2}</code>) → $x_3=2$ ⇒ <strong>(1,3,2)</strong>; backtrack to $x_1$ (restore 2,3,1).<br>3. $x_1=2$ (<code>{1,3}</code>) → $x_2=1$ → $x_3=3$ ⇒ <strong>(2,1,3)</strong>; then $x_2=3$ → $x_3=1$ ⇒ <strong>(2,3,1)</strong>.<br>4. $x_1=3$ (<code>{1,2}</code>) → $x_2=1$ → $x_3=2$ ⇒ <strong>(3,1,2)</strong>; then $x_2=2$ → $x_3=1$ ⇒ <strong>(3,2,1)</strong>."
    ],
    solVi: [
      "Duyệt DFS theo thứ tự $1 \\to 2 \\to 3$ kèm mảng <code>chuaxet[j]</code>. Nhớ thao tác bắt buộc khi quay lui: <strong>trả lại <code>chuaxet[j] = true</code></strong>! Xem cây tìm kiếm đầy đủ 6 lá ở ngay bên dưới."
    ],
    cppTitle: "C++ Reference Solution — Bank #14c (Backtracking Permutations)",
    cppCode: `#include <iostream>
using namespace std;

int n, x[100], cnt = 0;
bool unused[100];

void Try(int i) {
    for (int j = 1; j <= n; j++) {
        if (unused[j]) {
            x[i] = j;
            unused[j] = false;          // Mark j as used
            if (i == n) {
                cout << ++cnt << ": ";
                for (int t = 1; t <= n; t++) cout << x[t] << (t < n ? " " : "\\n");
            } else {
                Try(i + 1);
            }
            unused[j] = true;           // Restore state (backtrack!)
        }
    }
}

int main() {
    cin >> n;
    for (int j = 1; j <= n; j++) unused[j] = true;
    Try(1);
    return 0;
}`
  },
  {
    id: "b15", num: "#15", ch: 3, teacher: true, teacherRef: "Video 2:47–3:45 (Ex 2)",
    tagEn: "Combination Gen • Prose + C++", tagVi: "Sinh tổ hợp • Có code C++",
    promptEn: "(a) Present the lexicographic next $k$-combination algorithm for $\\{1,\\dots,n\\}$.<br>(b) Given $A=\\{1..9\\}$, generate the next 4 4-combinations immediately after $(2,6,8,9)$.<br>(c) Write a C++ program.",
    promptVi: "(a) Thuật toán sinh tổ hợp chập $k$ của $1..n$.<br>(b) Tạo 4 tổ hợp chập 4 kế tiếp ngay sau $(2,6,8,9)$ trong $\\{1..9\\}$.<br>(c) Viết chương trình C++.",
    solEn: [
      "<strong>(a) Next-Combination Algorithm (prose):</strong> First: $(1,2,\\dots,k)$; Last: $(n-k+1,\\dots,n)$. (1) Scan right-to-left ($i=k\\dots 1$) for the largest $i$ with $a_i \\neq n-k+i$. If $i=0$, stop. (2) Increment $a_i \\leftarrow a_i+1$. (3) Reset trailing elements $a_j = a_i + (j - i)$ for $j = i+1, \\dots, k$.",
      "<strong>(b) Upper bounds ($n=9, k=4$):</strong> $(n-k+i) = (6, 7, 8, 9)$.",
      "• <strong>Step 1:</strong> From $(2,6,8,9)$: $a_4=9$ (max), $a_3=8$ (max), $a_2=6&lt;7 \\implies$ pivot $i=2$. Set $a_2=7, a_3=8, a_4=9 \\Rightarrow$ <strong>$(2,7,8,9)$</strong>.",
      "• <strong>Step 2:</strong> From $(2,7,8,9)$: $a_4=9, a_3=8, a_2=7$ (all max), $a_1=2&lt;6 \\implies$ pivot $i=1$. Set $a_1=3, a_2=4, a_3=5, a_4=6 \\Rightarrow$ <strong>$(3,4,5,6)$</strong>.",
      "• <strong>Step 3:</strong> From $(3,4,5,6)$: $a_4=6&lt;9 \\implies$ pivot $i=4$. Increment $a_4=7 \\Rightarrow$ <strong>$(3,4,5,7)$</strong>.",
      "• <strong>Step 4:</strong> From $(3,4,5,7)$: $a_4=7&lt;9 \\implies$ pivot $i=4$. Increment $a_4=8 \\Rightarrow$ <strong>$(3,4,5,8)$</strong>."
    ],
    solVi: [
      "<strong>Thiết lập ($n=9, k=4$):</strong> Cận trên là <code>(6, 7, 8, 9)</code>.<br>1) Chốt $i=2 \\Rightarrow$ <strong>(2,7,8,9)</strong>; 2) Chốt $i=1 \\Rightarrow$ <strong>(3,4,5,6)</strong>; 3) Chốt $i=4 \\Rightarrow$ <strong>(3,4,5,7)</strong>; 4) Chốt $i=4 \\Rightarrow$ <strong>(3,4,5,8)</strong>."
    ],
    cppTitle: "C++ Reference Solution — Bank #15c (Next k-Combination)",
    cppCode: `#include <iostream>
using namespace std;

int n, k, a[100];
bool ok = true;

void nextComb() {
    int i = k;
    while (i > 0 && a[i] == n - k + i) i--;  // Step 1: find pivot i
    if (i == 0) { ok = false; return; }      // Reached (n-k+1 .. n)
    a[i]++;                                  // Step 2: increment pivot
    for (int j = i + 1; j <= k; j++)         // Step 3: reset tail
        a[j] = a[i] + j - i;
}

int main() {
    cin >> n >> k;
    for (int i = 1; i <= k; i++) a[i] = i;
    int cnt = 0;
    while (ok) {
        cout << ++cnt << ": ";
        for (int i = 1; i <= k; i++) cout << a[i] << (i < k ? " " : "\\n");
        nextComb();
    }
    return 0;
}`
  },
  {
    id: "b16", num: "#16", ch: 3, tagEn: "Comb Backtrack + Tree + C++", tagVi: "Quay lui tổ hợp + Cây",
    promptEn: "(a) Present the backtracking algorithm for $k$-combinations of $\\{1..n\\}$.<br>(b) Trace it for $n=5, k=3$ (10 combinations, full tree).<br>(c) Write a C++ program.",
    promptVi: "(a) Quay lui liệt kê tổ hợp chập $k$ của $1..n$.<br>(b) Kiểm nghiệm với $n=5, k=3$ (đủ 10 tổ hợp &amp; cây).<br>(c) Chương trình C++.",
    backtrackTree: { type: "comb", n: 5, k: 3, rule: "" },
    solEn: [
      "<strong>(a) Algorithm (prose):</strong> Set sentinel $c_0 = 0$. At level $i$ ($1 \\le i \\le k$), try candidate values $j$ strictly increasing from $c_{i-1}+1$ up to $n-k+i$ (ensuring enough elements remain for positions $i+1\\dots k$). Assign $c_i = j$; if $i=k$, output $(c_1,\\dots,c_k)$, else recurse to level $i+1$.",
      "<strong>(b) Complete trace ($n=5, k=3$, $\\binom{5}{3}=10$ leaves):</strong><br>$c_1=1$: $c_2=2 \\to$ <code>(1,2,3),(1,2,4),(1,2,5)</code>; $c_2=3 \\to$ <code>(1,3,4),(1,3,5)</code>; $c_2=4 \\to$ <code>(1,4,5)</code>.<br>$c_1=2$: $c_2=3 \\to$ <code>(2,3,4),(2,3,5)</code>; $c_2=4 \\to$ <code>(2,4,5)</code>.<br>$c_1=3$: $c_2=4 \\to$ <code>(3,4,5)</code>."
    ],
    solVi: [
      "Cận dưới $c_{i-1}+1$, cận trên $n-k+i$ (với $c_0=0$). Xem cây 10 lá đầy đủ bên dưới (lưu ý sửa lỗi in PTIT tr.65 in trùng <code>124</code> hai lần thay vì <code>125</code>!)."
    ],
    cppTitle: "C++ Reference Solution — Bank #16c (Backtracking Combinations)",
    cppCode: `#include <iostream>
using namespace std;

int n, k, c[100], cnt = 0;

void Try(int i) {
    for (int j = c[i - 1] + 1; j <= n - k + i; j++) {
        c[i] = j;
        if (i == k) {
            cout << ++cnt << ": ";
            for (int t = 1; t <= k; t++) cout << c[t] << (t < k ? " " : "\\n");
        } else {
            Try(i + 1);
        }
    }
}

int main() {
    cin >> n >> k;
    c[0] = 0;
    Try(1);
    return 0;
}`
  },
  {
    id: "b17", num: "#17", ch: 3, teacher: true, teacherRef: "Video 2:47–3:45 (Ex 1)",
    tagEn: "Binary String Gen • Prose + C++", tagVi: "Sinh xâu nhị phân • Có code C++",
    promptEn: "(a) Present the lexicographic binary string generation algorithm of length $n$.<br>(b) Find the next 4 binary strings immediately after <code>101111111</code>.<br>(c) Write a C++ program.",
    promptVi: "(a) Thuật toán sinh xâu nhị phân độ dài $n$.<br>(b) Tìm 4 xâu nhị phân kế tiếp sau <code>101111111</code>.<br>(c) Viết chương trình C++.",
    solEn: [
      "<strong>(a) Algorithm (prose):</strong> First string: $00\\dots 0$; last: $11\\dots 1$. Scan right-to-left ($i=n\\dots 1$) for the first $i$ with $b_i=0$. If none ($i=0$), stop. Otherwise set $b_i=1$ and set all $b_j=0$ for $j &gt; i$. (Equivalent to binary addition by $+1$.)",
      "<strong>(b) Step-by-step from <code>101111111</code> (decimal 383):</strong><br>• <strong>1)</strong> Rightmost <code>0</code> at $i=2$: flip $b_2\\to 1$, reset $b_3\\dots b_9\\to 0 \\Rightarrow$ <strong><code>110000000</code></strong> (384).<br>• <strong>2)</strong> $i=9$: flip $b_9\\to 1 \\Rightarrow$ <strong><code>110000001</code></strong> (385).<br>• <strong>3)</strong> $i=8$: flip $b_8\\to 1$, reset $b_9\\to 0 \\Rightarrow$ <strong><code>110000010</code></strong> (386).<br>• <strong>4)</strong> $i=9$: flip $b_9\\to 1 \\Rightarrow$ <strong><code>110000011</code></strong> (387)."
    ],
    solVi: [
      "Mẹo kiểm tra: đổi sang hệ thập phân cộng thêm 1! <code>101111111</code> = 383 → <strong>384, 385, 386, 387</strong> = <code>110000000, 110000001, 110000010, 110000011</code>. Khi trình bày thi vẫn phải nêu rõ vị trí $i$ và thao tác gán bit."
    ],
    cppTitle: "C++ Reference Solution — Bank #17c (Next Binary String)",
    cppCode: `#include <iostream>
using namespace std;

int n, b[100];
bool ok = true;

void nextBitString() {
    int i = n;
    while (i > 0 && b[i] == 1) {
        b[i] = 0;   // Reset trailing 1s to 0
        i--;
    }
    if (i > 0) b[i] = 1;  // Flip rightmost 0 to 1
    else ok = false;      // All 1s reached
}

int main() {
    cin >> n;
    for (int i = 1; i <= n; i++) b[i] = 0;
    while (ok) {
        for (int i = 1; i <= n; i++) cout << b[i];
        cout << "\\n";
        nextBitString();
    }
    return 0;
}`
  },
  {
    id: "b18", num: "#18", ch: 3, teacher: true, teacherRef: "Video 2:47–3:45 (Ex 1)",
    tagEn: "Binary String Gen • Prose + C++", tagVi: "Sinh xâu nhị phân • Có code C++",
    promptEn: "(a) Present the binary string generation algorithm of length $n$.<br>(b) Find the next 4 binary strings immediately after <code>101100111</code>.<br>(c) Write a C++ program.",
    promptVi: "(a) Thuật toán sinh xâu nhị phân độ dài $n$.<br>(b) Tìm 4 xâu nhị phân kế tiếp sau <code>101100111</code>.<br>(c) Viết chương trình C++.",
    solEn: [
      "<strong>(a)</strong> Identical to Bank #17(a): find rightmost $0$ at index $i$, flip to $1$, reset $b_{i+1}\\dots b_n$ to $0$.",
      "<strong>(b) From <code>101100111</code> (decimal 359):</strong><br>• <strong>1)</strong> Rightmost <code>0</code> at $i=6$: flip $b_6\\to 1$, reset $b_7..b_9\\to 0 \\Rightarrow$ <strong><code>101101000</code></strong> (360).<br>• <strong>2)</strong> $i=9 \\Rightarrow$ <strong><code>101101001</code></strong> (361).<br>• <strong>3)</strong> $i=8$, reset $b_9\\to 0 \\Rightarrow$ <strong><code>101101010</code></strong> (362).<br>• <strong>4)</strong> $i=9 \\Rightarrow$ <strong><code>101101011</code></strong> (363)."
    ],
    solVi: [
      "Thập phân kiểm chứng: 359 → <strong>360, 361, 362, 363</strong> = <code>101101000, 101101001, 101101010, 101101011</code>."
    ],
    cppTitle: "C++ Reference Solution — Bank #18c (Next Binary String)",
    cppCode: `// Same implementation as Bank #17c.`
  },
  {
    id: "b19", num: "#19", ch: 3, tagEn: "Binary Backtrack + Tree + C++", tagVi: "Quay lui nhị phân + Cây",
    promptEn: "(a) Present the backtracking algorithm for all binary strings of length $n$.<br>(b) Trace it completely for $n=3$ ($2^3=8$ strings, tree).<br>(c) Write a C++ program.",
    promptVi: "(a) Quay lui liệt kê xâu nhị phân độ dài $n$.<br>(b) Kiểm nghiệm với $n=3$ (đủ 8 xâu &amp; cây).<br>(c) Viết chương trình C++.",
    backtrackTree: { type: "bin", n: 3, k: 3, rule: "" },
    solEn: [
      "<strong>(a) Algorithm (prose):</strong> At position $i$ ($1..n$), try $j=0$ then $j=1$. Assign $b_i = j$. If $i=n$, output $b_1\\dots b_n$; else recursively call level $i+1$. No availability array is needed since 0 and 1 can repeat.",
      "<strong>(b) Complete DFS trace ($n=3$, 8 leaves):</strong> <code>000, 001, 010, 011, 100, 101, 110, 111</code>. See the complete recursion tree below."
    ],
    solVi: [
      "Tại mỗi vị trí $i$ thử 0 rồi 1; khi $i=n$ in kết quả. Cây đầy đủ 8 lá (độ sâu 3) ở ngay bên dưới."
    ],
    cppTitle: "C++ Reference Solution — Bank #19c (Backtracking Binary Strings)",
    cppCode: `#include <iostream>
using namespace std;

int n, b[100], cnt = 0;

void Try(int i) {
    for (int j = 0; j <= 1; j++) {
        b[i] = j;
        if (i == n) {
            cout << ++cnt << ": ";
            for (int t = 1; t <= n; t++) cout << b[t];
            cout << "\\n";
        } else {
            Try(i + 1);
        }
    }
}

int main() {
    cin >> n;
    Try(1);
    return 0;
}`
  },

  // ===================== BANK #20–#33: CH 2 COUNTING =====================
  {
    id: "b20", num: "#20", ch: 2, tagEn: "Sum & Product Rules", tagVi: "Nguyên lý cộng & nhân",
    promptEn: "How many license plates begin with 2 or 3 uppercase English letters (26 letters) and end with 3 or 4 digits (0–9)? (e.g., <code>RS 0912</code>)",
    promptVi: "Có bao nhiêu biển số xe bắt đầu bằng 2 hoặc 3 chữ cái in hoa (26 chữ) và kết thúc là 3 hoặc 4 chữ số?",
    solEn: [
      "<strong>Prefix (letters, Sum Rule):</strong> 2 letters: $26^2 = 676$; 3 letters: $26^3 = 17{,}576$. Total prefixes $= 676 + 17{,}576 = 18{,}252$.",
      "<strong>Suffix (digits, Sum Rule):</strong> 3 digits: $10^3 = 1{,}000$; 4 digits: $10^4 = 10{,}000$. Total suffixes $= 11{,}000$.",
      "<strong>Product Rule:</strong> $18{,}252 \\times 11{,}000 = \\mathbf{200{,}772{,}000}$ plates."
    ],
    solVi: [
      "Phần chữ (cộng): $26^2 + 26^3 = 676 + 17576 = 18252$. Phần số (cộng): $10^3 + 10^4 = 11000$. Nguyên lý nhân: $18252 \\times 11000 = \\mathbf{200{,}772{,}000}$."
    ]
  },
  {
    id: "b21", num: "#21", ch: 2, tagEn: "Sum & Product Rules", tagVi: "Nguyên lý cộng & nhân",
    promptEn: "How many license plates begin with 3 or 4 uppercase English letters and end with 2 or 3 digits? (e.g., <code>ABZ 09</code>)",
    promptVi: "Có bao nhiêu biển số xe bắt đầu bằng 3 hoặc 4 chữ cái in hoa và kết thúc là 2 hoặc 3 chữ số?",
    solEn: [
      "<strong>Prefix:</strong> $26^3 + 26^4 = 17{,}576 + 456{,}976 = 474{,}552$.",
      "<strong>Suffix:</strong> $10^2 + 10^3 = 100 + 1{,}000 = 1{,}100$.",
      "<strong>Product Rule:</strong> $474{,}552 \\times 1{,}100 = \\mathbf{522{,}007{,}200}$ plates."
    ],
    solVi: [
      "$(26^3 + 26^4)(10^2 + 10^3) = 474552 \\times 1100 = \\mathbf{522{,}007{,}200}$."
    ]
  },
  {
    id: "b22", num: "#22", ch: 2, tagEn: "PIE • Divisibility", tagVi: "Nguyên lý bù trừ",
    promptEn: "How many integers from 1000 to 5000 (inclusive) are divisible by 6 or 9?",
    promptVi: "Có bao nhiêu số nguyên trong khoảng từ 1000 đến 5000 chia hết cho 6 hoặc 9?",
    solEn: [
      "Use interval count formula $N_d = \\lfloor 5000/d \\rfloor - \\lfloor 999/d \\rfloor$. Watch <strong>$\\mathrm{lcm}(6,9) = 18$</strong> (NOT 54!).",
      "$|A| = \\lfloor 5000/6\\rfloor - \\lfloor 999/6\\rfloor = 833 - 166 = 667$.",
      "$|B| = \\lfloor 5000/9\\rfloor - \\lfloor 999/9\\rfloor = 555 - 111 = 444$.",
      "$|A\\cap B| = \\lfloor 5000/18\\rfloor - \\lfloor 999/18\\rfloor = 277 - 55 = 222$.",
      "<strong>PIE:</strong> $|A\\cup B| = 667 + 444 - 222 = \\mathbf{889}$."
    ],
    solVi: [
      "<strong>Cẩn thận bẫy BCNN(6,9) = 18</strong> (không phải 54!). Lấy $\\lfloor 5000/d\\rfloor - \\lfloor 999/d\\rfloor$: $|A|=667, |B|=444, |A\\cap B|=222 \\Rightarrow 667+444-222 = \\mathbf{889}$."
    ]
  },
  {
    id: "b23", num: "#23", ch: 2, tagEn: "PIE • Divisibility", tagVi: "Nguyên lý bù trừ",
    promptEn: "How many integers from 5000 to 9999 (inclusive) are divisible by 8 or 12?",
    promptVi: "Có bao nhiêu số nguyên trong khoảng từ 5000 đến 9999 chia hết cho 8 hoặc 12?",
    solEn: [
      "Watch <strong>$\\mathrm{lcm}(8,12) = 24$</strong> (NOT 96!). Use $\\lfloor 9999/d\\rfloor - \\lfloor 4999/d\\rfloor$.",
      "$|A| = 1249 - 624 = 625$; &nbsp; $|B| = 833 - 416 = 417$; &nbsp; $|A\\cap B| = 416 - 208 = 208$.",
      "<strong>PIE:</strong> $|A\\cup B| = 625 + 417 - 208 = \\mathbf{834}$."
    ],
    solVi: [
      "<strong>BCNN(8,12) = 24!</strong> $|A|=625, |B|=417, |A\\cap B|=208 \\Rightarrow 625+417-208 = \\mathbf{834}$."
    ]
  },
  {
    id: "b24", num: "#24", ch: 2, tagEn: "Sum & Product Rules", tagVi: "Số điện thoại",
    promptEn: "A phone number starts with a 1-, 2-, or 3-digit country code (<code>X</code>, <code>XX</code>, or <code>XXX</code>), followed by 10 digits <code>NXX-NXX-XXXX</code> with $N\\in\\{1..6\\}$ and $X\\in\\{0..9\\}$. Maximum possible numbers?",
    promptVi: "Số điện thoại gồm mã quốc gia 1–3 chữ số (X, XX, XXX) theo sau là <code>NXX-NXX-XXXX</code> ($N\\in[1..6], X\\in[0..9]$). Tối đa bao nhiêu số?",
    solEn: [
      "Country codes (Sum Rule): $10^1 + 10^2 + 10^3 = 10 + 100 + 1{,}000 = 1{,}110$.",
      "10-digit body (Product Rule): $6 \\cdot 10^2 \\cdot 6 \\cdot 10^2 \\cdot 10^4 = 6^2 \\cdot 10^8 = 36 \\times 10^8$.",
      "Total: $1{,}110 \\times 36 \\times 10^8 = \\mathbf{3{,}996{,}000{,}000{,}000}$ ($3.996 \\times 10^{12}$)."
    ],
    solVi: [
      "Mã quốc gia: $10+100+1000=1110$. Thân 10 số: $6^2\\cdot 10^8$. Tổng: $1110 \\times 36\\times 10^8 = \\mathbf{3.996\\times 10^{12}}$."
    ]
  },
  {
    id: "b25", num: "#25", ch: 2, tagEn: "Sum & Product Rules", tagVi: "Số điện thoại",
    promptEn: "Same as #24, except the 10-digit body is <code>NNX-NXX-XXXX</code> with $N\\in\\{5..9\\}$ (5 choices) and $X\\in\\{0..9\\}$. Maximum possible numbers?",
    promptVi: "Như bài #24 nhưng 10 chữ số sau dạng <code>NNX-NXX-XXXX</code> với $N\\in[5..9]$.",
    solEn: [
      "Country codes: $10 + 100 + 1{,}000 = 1{,}110$.",
      "10-digit body: $5^3 \\cdot 10^7 = 125 \\times 10^7$.",
      "Total: $1{,}110 \\times 125 \\times 10^7 = \\mathbf{1{,}387{,}500{,}000{,}000}$ ($1.3875 \\times 10^{12}$)."
    ],
    solVi: [
      "$1110 \\times 5^3 \\times 10^7 = 1110 \\times 125 \\times 10^7 = \\mathbf{1.3875 \\times 10^{12}}$."
    ]
  },
  {
    id: "b26", num: "#26", ch: 2, tagEn: "Combinations + Sum Rule", tagVi: "Tổ hợp + Chia trường hợp",
    promptEn: "A class has 55 men and 35 women. How many arts teams have an equal number of men and women, with total size between 6 and 10 (inclusive)?",
    promptVi: "Lớp có 55 nam, 35 nữ. Chọn đội văn nghệ có số nam = số nữ, tổng số thành viên từ 6 đến 10.",
    solEn: [
      "Let $m$ = men = women, so total $2m \\in [6,10] \\implies m \\in \\{3, 4, 5\\}$.",
      "• $m=3$: $\\binom{55}{3}\\binom{35}{3} = 26{,}235 \\times 6{,}545 = 171{,}708{,}075$.",
      "• $m=4$: $\\binom{55}{4}\\binom{35}{4} = 341{,}055 \\times 52{,}360 = 17{,}857{,}639{,}800$.",
      "• $m=5$: $\\binom{55}{5}\\binom{35}{5} = 3{,}478{,}761 \\times 324{,}632 = 1{,}129{,}317{,}140{,}952$.",
      "<strong>Sum Rule:</strong> $\\mathbf{1{,}147{,}346{,}488{,}827}$ teams."
    ],
    solVi: [
      "Chia 3 TH rời nhau: $m=3, 4, 5$ (nam = nữ). Cộng lại được $\\binom{55}{3}\\binom{35}{3}+\\binom{55}{4}\\binom{35}{4}+\\binom{55}{5}\\binom{35}{5} = \\mathbf{1{,}147{,}346{,}488{,}827}$."
    ]
  },
  {
    id: "b27", num: "#27", ch: 2, tagEn: "Combinations + Sum Rule", tagVi: "Tổ hợp + Chia trường hợp",
    promptEn: "60 men and 42 women. Choose a team with men = women and total size between 4 and 8 (inclusive).",
    promptVi: "60 nam, 42 nữ. Chọn đội có số nam = số nữ, tổng số thành viên từ 4 đến 8.",
    solEn: [
      "$2m \\in [4,8] \\implies m \\in \\{2, 3, 4\\}$:",
      "• $m=2$: $\\binom{60}{2}\\binom{42}{2} = 1{,}770 \\times 861 = 1{,}523{,}970$.",
      "• $m=3$: $\\binom{60}{3}\\binom{42}{3} = 34{,}220 \\times 11{,}480 = 392{,}845{,}600$.",
      "• $m=4$: $\\binom{60}{4}\\binom{42}{4} = 487{,}635 \\times 111{,}930 = 54{,}580{,}985{,}550$.",
      "<strong>Total:</strong> $\\mathbf{54{,}975{,}355{,}120}$ teams."
    ],
    solVi: [
      "Chia 3 TH $m=2,3,4$: $1{,}523{,}970 + 392{,}845{,}600 + 54{,}580{,}985{,}550 = \\mathbf{54{,}975{,}355{,}120}$."
    ]
  },
  {
    id: "b28", num: "#28", ch: 2, tagEn: "Combinations + Sum Rule", tagVi: "Tổ hợp + Chia trường hợp",
    promptEn: "50 men and 20 women. Choose a team with <strong>men = 2 × women</strong> and total size between 6 and 12 (inclusive).",
    promptVi: "50 nam, 20 nữ. Chọn đội có số nam đúng bằng 2 lần số nữ, tổng số từ 6 đến 12.",
    solEn: [
      "Let $w$ = women, men $= 2w$, total $3w \\in [6,12] \\implies w \\in \\{2, 3, 4\\}$.",
      "• $w=2$: $\\binom{50}{4}\\binom{20}{2} = 230{,}300 \\times 190 = 43{,}757{,}000$.",
      "• $w=3$: $\\binom{50}{6}\\binom{20}{3} = 15{,}890{,}700 \\times 1{,}140 = 18{,}115{,}398{,}000$.",
      "• $w=4$: $\\binom{50}{8}\\binom{20}{4} = 536{,}878{,}650 \\times 4{,}845 = 2{,}601{,}177{,}059{,}250$.",
      "<strong>Total:</strong> $\\mathbf{2{,}619{,}336{,}214{,}250}$ teams."
    ],
    solVi: [
      "Tổng $3w \\in [6,12] \\Rightarrow w\\in\\{2,3,4\\}$. Cộng 3 TH được $\\mathbf{2{,}619{,}336{,}214{,}250}$."
    ]
  },
  {
    id: "b29", num: "#29", ch: 2, tagEn: "Combinations + Sum Rule", tagVi: "Tổ hợp + Chia trường hợp",
    promptEn: "60 men and 25 women. Choose a team with men = 2 × women and total size between 3 and 9 (inclusive).",
    promptVi: "60 nam, 25 nữ. Số nam = 2 lần số nữ, tổng từ 3 đến 9.",
    solEn: [
      "$3w \\in [3,9] \\implies w \\in \\{1, 2, 3\\}$.",
      "• $w=1$: $\\binom{60}{2}\\binom{25}{1} = 1{,}770 \\times 25 = 44{,}250$.",
      "• $w=2$: $\\binom{60}{4}\\binom{25}{2} = 487{,}635 \\times 300 = 146{,}290{,}500$.",
      "• $w=3$: $\\binom{60}{6}\\binom{25}{3} = 50{,}063{,}860 \\times 2{,}300 = 115{,}146{,}878{,}000$.",
      "<strong>Total:</strong> $\\mathbf{115{,}293{,}212{,}750}$ teams."
    ],
    solVi: [
      "$w\\in\\{1,2,3\\} \\Rightarrow 44{,}250 + 146{,}290{,}500 + 115{,}146{,}878{,}000 = \\mathbf{115{,}293{,}212{,}750}$."
    ]
  },
  {
    id: "b30", num: "#30", ch: 2, tagEn: "Product Rule (b = Ch.5 Excluded)", tagVi: "Quy tắc nhân (câu b Ch.5)",
    promptEn: "Physics &amp; Chemistry MCQ exams, 50 questions each, 4 choices per question (select at most 1). +0.2 per correct, 0 otherwise.<br>(a) How many ways to fill the Physics answer sheet?<br>(b) <em>[Ch.5 Dirichlet — excluded from Ch.1–4 exam]</em> Minimum students for ≥10 sharing the same total score?",
    promptVi: "Đề Lý &amp; Hóa 50 câu, 4 đáp án (chọn tối đa 1). Đúng +0.2, sai/bỏ 0.<br>(a) Số cách điền phiếu môn Lý?<br>(b) <em>[Ch.5 Dirichlet — ngoài phạm vi thi Ch.1–4]</em>",
    solEn: [
      "<strong>(a)</strong> Each question has $4 + 1 = 5$ choices (A, B, C, D, or blank). By Product Rule: <strong>$5^{50}$</strong> ways.",
      "<strong>(b) Reference pointer (Ch. 5 Pigeonhole — NOT on exam):</strong> Total score ranges $0, 0.2, 0.4, \\dots, 20.0$ → $101$ possible scores (\"boxes\"). Minimum $= 9\\times 101 + 1 = \\mathbf{910}$ students."
    ],
    solVi: [
      "<strong>(a)</strong> Mỗi câu có 4 đáp án + 1 cách bỏ trống = 5 lựa chọn $\\implies \\mathbf{5^{50}}$ cách.",
      "<strong>(b)</strong> <em>Thuộc Chương 5 (Dirichlet) — thầy xác nhận không thi.</em> (101 mức điểm từ 0 đến 20 bước 0.2 $\\implies 9\\times 101 + 1 = 910$ thí sinh.)"
    ]
  },
  {
    id: "b31", num: "#31", ch: 2, tagEn: "Product Rule (b = Ch.5 Excluded)", tagVi: "Quy tắc nhân (câu b Ch.5)",
    promptEn: "40 questions each, 5 choices per question (select at most 1). +0.25 per correct, 0 otherwise.<br>(a) Ways to fill the Chemistry sheet? &nbsp; (b) <em>[Ch.5 Dirichlet — excluded]</em> Minimum students for ≥10 with equal total score?",
    promptVi: "40 câu, 5 đáp án (chọn tối đa 1), đúng +0.25. (a) Số cách điền phiếu Hóa? (b) <em>[Ch.5 — không thi]</em>",
    solEn: [
      "<strong>(a)</strong> Each question has $5 + 1 = 6$ options (A–E or blank) $\\implies$ <strong>$6^{40}$</strong> ways.",
      "<strong>(b) Ch. 5 pointer (excluded):</strong> Total score $0, 0.25, \\dots, 20.0$ → $81$ scores $\\implies 9\\times 81 + 1 = \\mathbf{730}$ students."
    ],
    solVi: [
      "<strong>(a)</strong> $\\mathbf{6^{40}}$ cách. <strong>(b)</strong> <em>Ch.5 không thi</em> (81 mức điểm $\\implies 730$ thí sinh)."
    ]
  },
  {
    id: "b32", num: "#32", ch: 2, tagEn: "Product Rule (b = Ch.5 Excluded)", tagVi: "Quy tắc nhân (câu b Ch.5)",
    promptEn: "30 MCQ questions, 5 options (at most 1 chosen). +3 correct, −1 wrong, 0 blank; min total score clamped at 0.<br>(a) Ways to fill the answer sheet? &nbsp; (b) <em>[Ch.5 Dirichlet — excluded]</em> Min students so ≥2 share the same result (score)?",
    promptVi: "30 câu, 5 đáp án, đúng +3, sai −1, bỏ 0 (điểm thấp nhất là 0). (a) Số cách điền phiếu? (b) <em>[Ch.5 — không thi]</em>",
    solEn: [
      "<strong>(a)</strong> $5 + 1 = 6$ choices per question $\\implies$ <strong>$6^{30}$</strong> ways.",
      "<strong>(b) Ch. 5 pointer (excluded):</strong> Integer scores lie in $[0..90]$, but $85, 88, 89$ are unreachable ($3c-w$ with $c+w\\le 30$: $c=30\\Rightarrow 90$; $c=29\\Rightarrow 87,86$; $c=28\\Rightarrow 84,83,82$; all $0..84$ reachable), leaving <strong>88</strong> achievable scores → <strong>89</strong> students (naive $[0..90]$ gives $91+1=92$)."
    ],
    solVi: [
      "<strong>(a)</strong> $\\mathbf{6^{30}}$ cách. <strong>(b)</strong> <em>Ch.5 không thi</em> (các điểm 85, 88, 89 không thể đạt được với 30 câu nên còn 88 mức điểm → 89 SV; tính thô 0..90 thì 92 SV)."
    ]
  },
  {
    id: "b33", num: "#33", ch: 2, tagEn: "Product Rule (b = Ch.5 Excluded)", tagVi: "Quy tắc nhân (câu b Ch.5)",
    promptEn: "35 MCQ questions, 4 options (at most 1 chosen). +3 correct, −1 wrong, 0 blank; min score clamped at 0.<br>(a) Ways to fill the sheet? &nbsp; (b) <em>[Ch.5 Dirichlet — excluded]</em> Min students so ≥2 share the same result?",
    promptVi: "35 câu, 4 đáp án, đúng +3, sai −1, bỏ 0 (tối thiểu 0). (a) Số cách điền phiếu? (b) <em>[Ch.5 — không thi]</em>",
    solEn: [
      "<strong>(a)</strong> $4 + 1 = 5$ choices per question $\\implies$ <strong>$5^{35}$</strong> ways.",
      "<strong>(b) Ch. 5 pointer (excluded):</strong> Integer scores lie in $[0..105]$, but $100, 103, 104$ are unreachable ($c=35\\Rightarrow 105$; $c=34\\Rightarrow 102,101$; $c=33\\Rightarrow 99,98,97$; all $0..99$ reachable), leaving <strong>103</strong> achievable scores → <strong>104</strong> students (naive $[0..105]$ gives $106+1=107$)."
    ],
    solVi: [
      "<strong>(a)</strong> $\\mathbf{5^{35}}$ cách. <strong>(b)</strong> <em>Ch.5 không thi</em> (điểm 100, 103, 104 không đạt được nên còn 103 mức điểm → 104 SV; tính thô 0..105 thì 107 SV)."
    ]
  }
];

// Note: append Part 2 (#34–#68) into window.DM1_BANK
window.DM1_BANK.push(
  // ===================== BANK #34–#37: STARS & BARS (TEACHER PRIORITY!) =====================
  {
    id: "b34", num: "#34", ch: 2, teacher: true, teacherRef: "Video 1:08–2:47",
    tagEn: "Stars & Bars + PIE", tagVi: "Tổ hợp lặp • Trọng tâm thầy dặn",
    promptEn: "How many non-negative integer solutions does $x_1 + x_2 + x_3 = 13$ have satisfying:<br>(a) $x_1 \\ge 1,\\ x_2 \\ge 3,\\ x_3 \\ge 0$ &nbsp;&nbsp; (b) $x_1 \\ge 0,\\ x_2 \\ge 3,\\ x_3 \\le 5$?",
    promptVi: "Phương trình $x_1 + x_2 + x_3 = 13$ có bao nhiêu nghiệm nguyên không âm thỏa:<br>(a) $x_1 \\ge 1,\\ x_2 \\ge 3,\\ x_3 \\ge 0$ &nbsp;&nbsp; (b) $x_1 \\ge 0,\\ x_2 \\ge 3,\\ x_3 \\le 5$?",
    solEn: [
      "<strong>(a) Lower bounds only:</strong> Substitute $y_1 = x_1 - 1 \\ge 0$, $y_2 = x_2 - 3 \\ge 0$, $y_3 = x_3 \\ge 0$. Equation becomes $y_1 + y_2 + y_3 = 13 - (1+3) = 9$ with $n = 3, k' = 9$.",
      "By Stars &amp; Bars: $\\binom{n + k' - 1}{k'} = \\binom{3 + 9 - 1}{9} = \\binom{11}{9} = \\binom{11}{2} = \\dfrac{11\\times 10}{2} = \\mathbf{55}$.",
      "<strong>(b) Lower + upper bound:</strong> Shift $y_2 = x_2 - 3 \\ge 0$ (keeping $x_1, x_3 \\ge 0$): $x_1 + y_2 + x_3 = 10$ with $x_3 \\le 5$.",
      "Unconstrained universe ($x_3$ unbounded): $|U| = \\binom{3+10-1}{10} = \\binom{12}{10} = \\binom{12}{2} = 66$.",
      "Forbidden event $B_3: x_3 \\ge 6$. Shift $z_3 = x_3 - 6 \\ge 0 \\implies x_1 + y_2 + z_3 = 4$. $|B_3| = \\binom{3+4-1}{4} = \\binom{6}{4} = \\binom{6}{2} = 15$.",
      "Answer $= |U| - |B_3| = 66 - 15 = \\mathbf{51}$. <em>(Check in Lab 03!)</em>"
    ],
    solVi: [
      "<strong>(a)</strong> Đặt $y_1=x_1-1, y_2=x_2-3, y_3=x_3 \\ge 0 \\Rightarrow y_1+y_2+y_3=9 \\Rightarrow C(3+9-1,9)=C(11,2)=\\mathbf{55}$.",
      "<strong>(b)</strong> Đặt $y_2=x_2-3 \\ge 0 \\Rightarrow x_1+y_2+x_3=10$ ($x_3\\le 5$). Tổng không chặn trên: $|U|=C(12,2)=66$. Trừ nghiệm xấu $x_3\\ge 6$ (tổng còn 4): $|B_3|=C(6,2)=15$. Đáp án: $66 - 15 = \\mathbf{51}$."
    ]
  },
  {
    id: "b35", num: "#35", ch: 2, teacher: true, teacherRef: "Video 1:08–2:47",
    tagEn: "Stars & Bars + PIE", tagVi: "Tổ hợp lặp • Trọng tâm thầy dặn",
    promptEn: "How many non-negative integer solutions does $x_1 + x_2 + x_3 = 15$ have satisfying:<br>(a) $x_1 \\ge 2,\\ x_2 \\ge 0,\\ x_3 \\ge 4$ &nbsp;&nbsp; (b) $x_1 \\ge 1,\\ x_2 \\ge 0,\\ x_3 \\le 7$?",
    promptVi: "Phương trình $x_1 + x_2 + x_3 = 15$:<br>(a) $x_1 \\ge 2,\\ x_2 \\ge 0,\\ x_3 \\ge 4$ &nbsp;&nbsp; (b) $x_1 \\ge 1,\\ x_2 \\ge 0,\\ x_3 \\le 7$.",
    solEn: [
      "<strong>(a)</strong> Let $y_1=x_1-2, y_2=x_2, y_3=x_3-4 \\ge 0 \\implies y_1+y_2+y_3 = 15 - 6 = 9$. Answer $= \\binom{3+9-1}{9} = \\binom{11}{2} = \\mathbf{55}$.",
      "<strong>(b)</strong> Let $y_1=x_1-1 \\ge 0 \\implies y_1+x_2+x_3 = 14$ with $x_3 \\le 7$. $|U| = \\binom{16}{14} = \\binom{16}{2} = 120$.",
      "Forbidden event $B_3: x_3 \\ge 8 \\implies$ remaining sum $14 - 8 = 6 \\implies |B_3| = \\binom{8}{6} = \\binom{8}{2} = 28$.",
      "Answer $= 120 - 28 = \\mathbf{92}$."
    ],
    solVi: [
      "<strong>(a)</strong> Tổng mới $k'=15-6=9 \\Rightarrow C(11,2)=\\mathbf{55}$.",
      "<strong>(b)</strong> Khử $x_1\\ge 1$ còn tổng 14: $|U|=C(16,2)=120$. Trừ $x_3\\ge 8$ (tổng còn 6): $|B_3|=C(8,2)=28 \\Rightarrow 120-28=\\mathbf{92}$."
    ]
  },
  {
    id: "b36", num: "#36", ch: 2, teacher: true, teacherRef: "Video 1:08–2:47",
    tagEn: "Stars & Bars + PIE", tagVi: "Tổ hợp lặp • Trọng tâm thầy dặn",
    promptEn: "How many non-negative integer solutions does $x_1 + x_2 + x_3 = 14$ have satisfying:<br>(a) $x_1 \\ge 0,\\ x_2 \\ge 3,\\ x_3 \\ge 1$ &nbsp;&nbsp; (b) $x_1 \\ge 0,\\ x_2 \\le 6,\\ x_3 \\ge 3$?",
    promptVi: "Phương trình $x_1 + x_2 + x_3 = 14$:<br>(a) $x_1 \\ge 0,\\ x_2 \\ge 3,\\ x_3 \\ge 1$ &nbsp;&nbsp; (b) $x_1 \\ge 0,\\ x_2 \\le 6,\\ x_3 \\ge 3$.",
    solEn: [
      "<strong>(a)</strong> Shift $y_2=x_2-3, y_3=x_3-1 \\ge 0 \\implies x_1+y_2+y_3 = 10$. Answer $= \\binom{3+10-1}{10} = \\binom{12}{2} = \\mathbf{66}$.",
      "<strong>(b)</strong> Shift $y_3=x_3-3 \\ge 0 \\implies x_1+x_2+y_3 = 11$ with $x_2 \\le 6$. $|U| = \\binom{13}{2} = 78$.",
      "Forbidden event $B_2: x_2 \\ge 7 \\implies$ remaining sum $11 - 7 = 4 \\implies |B_2| = \\binom{6}{2} = 15$.",
      "Answer $= 78 - 15 = \\mathbf{63}$."
    ],
    solVi: [
      "<strong>(a)</strong> $k'=14-4=10 \\Rightarrow C(12,2)=\\mathbf{66}$.",
      "<strong>(b)</strong> $k'=11$: $|U|=C(13,2)=78$, trừ $x_2\\ge 7$ ($k''=4$): $C(6,2)=15 \\Rightarrow 78-15=\\mathbf{63}$."
    ]
  },
  {
    id: "b37", num: "#37", ch: 2, teacher: true, teacherRef: "Video 1:08–2:47",
    tagEn: "Stars & Bars + PIE", tagVi: "Tổ hợp lặp • Trọng tâm thầy dặn",
    promptEn: "How many non-negative integer solutions does $x_1 + x_2 + x_3 = 16$ have satisfying:<br>(a) $x_1 \\ge 2,\\ x_2 \\ge 0,\\ x_3 \\ge 2$ &nbsp;&nbsp; (b) $x_1 \\le 6,\\ x_2 \\ge 3,\\ x_3 \\ge 0$?",
    promptVi: "Phương trình $x_1 + x_2 + x_3 = 16$:<br>(a) $x_1 \\ge 2,\\ x_2 \\ge 0,\\ x_3 \\ge 2$ &nbsp;&nbsp; (b) $x_1 \\le 6,\\ x_2 \\ge 3,\\ x_3 \\ge 0$.",
    solEn: [
      "<strong>(a)</strong> Shift $y_1=x_1-2, y_3=x_3-2 \\ge 0 \\implies y_1+x_2+y_3 = 12$. Answer $= \\binom{3+12-1}{12} = \\binom{14}{2} = \\mathbf{91}$.",
      "<strong>(b)</strong> Shift $y_2=x_2-3 \\ge 0 \\implies x_1+y_2+x_3 = 13$ with $x_1 \\le 6$. $|U| = \\binom{15}{2} = 105$.",
      "Forbidden event $B_1: x_1 \\ge 7 \\implies$ remaining sum $13 - 7 = 6 \\implies |B_1| = \\binom{8}{2} = 28$.",
      "Answer $= 105 - 28 = \\mathbf{77}$."
    ],
    solVi: [
      "<strong>(a)</strong> $k'=16-4=12 \\Rightarrow C(14,2)=\\mathbf{91}$.",
      "<strong>(b)</strong> $k'=13$: $|U|=C(15,2)=105$, trừ $x_1\\ge 7$ ($k''=6$): $C(8,2)=28 \\Rightarrow 105-28=\\mathbf{77}$."
    ]
  },

  // ===================== BANK #38–#47: RECURRENCE + BINARY STRINGS (TEACHER PRIORITY!) =====================
  {
    id: "b38", num: "#38", ch: 2, teacher: true, teacherRef: "Video 1:08–2:47",
    tagEn: "Recurrence + Bit Strings (000)", tagVi: "Truy hồi + Xâu 000 • Trọng tâm",
    promptEn: "(a) Solve $a_0=2,\\ a_1=6,\\ a_n=3a_{n-1}-2a_{n-2}$ ($n\\ge 2$).<br>(b) Find a recurrence for the number of binary strings of length $n$ <strong>containing three consecutive 0s</strong> (<code>000</code>).<br>(c) Compute that count for $n = 7$.",
    promptVi: "(a) Giải $a_0=2, a_1=6, a_n=3a_{n-1}-2a_{n-2}$.<br>(b) Tìm hệ thức truy hồi đếm xâu nhị phân độ dài $n$ chứa <strong>3 số 0 liên tiếp</strong>.<br>(c) Tính với $n=7$.",
    solEn: [
      "<strong>(a)</strong> Characteristic eq: $r^2 - 3r + 2 = (r-1)(r-2) = 0 \\implies r_1=1, r_2=2$. General: $a_n = \\alpha_1 + \\alpha_2 2^n$. From $a_0=2$ ($\\alpha_1+\\alpha_2=2$) and $a_1=6$ ($\\alpha_1+2\\alpha_2=6$) $\\implies \\alpha_2=4, \\alpha_1=-2$. Answer: <strong>$a_n = 4\\cdot 2^n - 2 = 2^{n+2} - 2$</strong>. Check $n=2$: $3(6)-2(2)=14 = 16-2$ ✓.",
      "<strong>(b) Partition by prefix (disjoint cases):</strong> Let $s_n$ = # length-$n$ binary strings containing <code>000</code>.<br>• Starts with <code>1</code> → remaining $n-1$ bits must contain <code>000</code>: $s_{n-1}$ strings.<br>• Starts with <code>01</code> → remaining $n-2$ bits must contain <code>000</code>: $s_{n-2}$ strings.<br>• Starts with <code>001</code> → remaining $n-3$ bits must contain <code>000</code>: $s_{n-3}$ strings.<br>• Starts with <code>000</code> → already satisfies condition! Remaining $n-3$ bits are free: $2^{n-3}$ strings.<br>Recurrence ($n\\ge 3$): <strong>$s_n = s_{n-1} + s_{n-2} + s_{n-3} + 2^{n-3}$</strong>, initial values $s_0=0, s_1=0, s_2=0$.",
      "<strong>(c) Compute step-by-step to $n=7$:</strong><br>$s_3 = 0+0+0+2^0 = 1$<br>$s_4 = 1+0+0+2^1 = 3$<br>$s_5 = 3+1+0+2^2 = 8$<br>$s_6 = 8+3+1+2^3 = 20$<br>$s_7 = 20+8+3+2^4 = \\mathbf{47}$. <em>(Check via complement: Tribonacci $t_7 = 81 \\implies 2^7 - t_7 = 128 - 81 = 47$ ✓!)</em>"
    ],
    solVi: [
      "<strong>(a)</strong> PTĐT $r^2-3r+2=0 \\Rightarrow r=1,2 \\Rightarrow \\alpha_1=-2, \\alpha_2=4 \\Rightarrow \\mathbf{a_n = 2^{n+2}-2}$.",
      "<strong>(b)</strong> Chia 4 trường hợp tiền tố rời nhau: <code>1...</code> ($s_{n-1}$), <code>01...</code> ($s_{n-2}$), <code>001...</code> ($s_{n-3}$), <code>000...</code> ($2^{n-3}$). Suy ra <strong>$s_n = s_{n-1}+s_{n-2}+s_{n-3}+2^{n-3}$</strong> ($n\\ge 3$, $s_0=s_1=s_2=0$).",
      "<strong>(c)</strong> $s_3=1, s_4=3, s_5=8, s_6=20, \\mathbf{s_7=47}$. (Kiểm tra phần bù: $128 - 81 = 47$ ✓!)"
    ]
  },
  {
    id: "b39", num: "#39", ch: 2, teacher: true, teacherRef: "Video 1:08–2:47",
    tagEn: "Recurrence + Bit Strings (111)", tagVi: "Truy hồi + Xâu 111 • Trọng tâm",
    promptEn: "(a) Solve $a_0=4,\\ a_1=8,\\ a_n=a_{n-1}+2a_{n-2}$ ($n\\ge 2$).<br>(b) Recurrence for binary strings of length $n$ containing <code>111</code>.<br>(c) Compute for $n=6$.",
    promptVi: "(a) Giải $a_0=4, a_1=8, a_n=a_{n-1}+2a_{n-2}$.<br>(b) Truy hồi xâu nhị phân chứa <code>111</code>.<br>(c) Tính với $n=6$.",
    solEn: [
      "<strong>(a)</strong> $r^2 - r - 2 = (r-2)(r+1) = 0 \\implies r_1=2, r_2=-1$. System: $\\alpha_1+\\alpha_2=4$ and $2\\alpha_1-\\alpha_2=8 \\implies 3\\alpha_1=12 \\implies \\alpha_1=4, \\alpha_2=0$. Answer: <strong>$a_n = 4\\cdot 2^n = 2^{n+2}$</strong>. Check $n=2$: $8+8=16 = 2^4$ ✓.",
      "<strong>(b)</strong> By symmetry ($0 \\leftrightarrow 1$) with #38, partition prefix into <code>0...</code>, <code>10...</code>, <code>110...</code>, <code>111...</code>: <strong>$s_n = s_{n-1} + s_{n-2} + s_{n-3} + 2^{n-3}$</strong> ($n\\ge 3$), $s_0=s_1=s_2=0$.",
      "<strong>(c)</strong> $s_3=1,\\ s_4=3,\\ s_5=8,\\ s_6 = 8+3+1+2^3 = \\mathbf{20}$. (Complement: $2^6 - t_6 = 64 - 44 = 20$ ✓!)"
    ],
    solVi: [
      "<strong>(a)</strong> $r=2,-1 \\Rightarrow \\alpha_1=4, \\alpha_2=0 \\Rightarrow \\mathbf{a_n = 2^{n+2}}$.",
      "<strong>(b)</strong> Đối xứng $0\\leftrightarrow 1$ với #38: $s_n = s_{n-1}+s_{n-2}+s_{n-3}+2^{n-3}$ ($s_0=s_1=s_2=0$).",
      "<strong>(c)</strong> $\\mathbf{s_6 = 20}$ ($64-44=20$ ✓)."
    ]
  },
  {
    id: "b40", num: "#40", ch: 2, teacher: true, teacherRef: "Video 1:08–2:47",
    tagEn: "Recurrence + Starts 1 w/ 11", tagVi: "Truy hồi • Bắt đầu 1, chứa 11",
    promptEn: "(a) Solve $a_0=1,\\ a_1=5,\\ a_n=-a_{n-1}+6a_{n-2}$ ($n\\ge 2$).<br>(b) Recurrence for binary strings of length $n$ that <strong>start with <code>1</code></strong> and <strong>contain <code>11</code></strong>.<br>(c) Compute for $n=7$.",
    promptVi: "(a) Giải $a_0=1, a_1=5, a_n=-a_{n-1}+6a_{n-2}$.<br>(b) Truy hồi xâu độ dài $n$ <strong>bắt đầu bằng <code>1</code></strong> và có chứa <strong><code>11</code></strong>.<br>(c) Tính với $n=7$.",
    solEn: [
      "<strong>(a)</strong> $r^2 + r - 6 = (r+3)(r-2) = 0 \\implies r_1=2, r_2=-3$. System: $\\alpha_1+\\alpha_2=1,\\ 2\\alpha_1-3\\alpha_2=5$. From $\\alpha_1=1-\\alpha_2$: $2-5\\alpha_2=5 \\implies \\alpha_2=-\\frac{3}{5},\\ \\alpha_1=\\frac{8}{5}$. Answer: <strong>$a_n = \\frac{8}{5}\\cdot 2^n - \\frac{3}{5}(-3)^n$</strong>. Check $n=2$: $-5+6(1)=1$; formula $(32-27)/5=1$ ✓.",
      "<strong>(b) Partition by suffix (keeps leading bit <code>1</code> intact!):</strong> Let $s_n$ = valid strings of length $n$.<br>• Ends with <code>0</code> → prefix of length $n-1$ starts with <code>1</code> and contains <code>11</code>: $s_{n-1}$.<br>• Ends with <code>01</code> → prefix of length $n-2$ starts with <code>1</code> and contains <code>11</code>: $s_{n-2}$.<br>• Ends with <code>11</code> → already contains <code>11</code>! First bit fixed as <code>1</code>, last two fixed as <code>11</code>, middle $n-3$ bits free: $2^{n-3}$.<br>Recurrence ($n\\ge 3$): <strong>$s_n = s_{n-1} + s_{n-2} + 2^{n-3}$</strong>, with $s_1 = 0$ (only <code>1</code>), $s_2 = 1$ (<code>11</code>).",
      "<strong>(c) Compute to $n=7$:</strong> $s_3=1+0+1=2$; $s_4=2+1+2=5$; $s_5=5+2+4=11$; $s_6=11+5+8=24$; $s_7=24+11+16=\\mathbf{51}$. <em>(Check via complement: $2^{n-1} - c_{n-2} = 64 - F_7 = 64 - 13 = 51$ ✓!)</em>"
    ],
    solVi: [
      "<strong>(a)</strong> $r=2,-3 \\Rightarrow \\mathbf{a_n = \\frac{8}{5}\\cdot 2^n - \\frac{3}{5}(-3)^n}$.",
      "<strong>(b)</strong> <strong>Mẹo quan trọng:</strong> Vì cố định bit ĐẦU là <code>1</code> nên chia trường hợp theo <strong>ĐUÔI</strong>: <code>...0</code> ($s_{n-1}$), <code>...01</code> ($s_{n-2}$), <code>1...11</code> ($2^{n-3}$). Suy ra <strong>$s_n = s_{n-1}+s_{n-2}+2^{n-3}$</strong> ($n\\ge 3$), điều kiện đầu <strong>$s_1=0, s_2=1$</strong>.",
      "<strong>(c)</strong> $s_3=2, s_4=5, s_5=11, s_6=24, \\mathbf{s_7=51}$ (kiểm chứng phần bù: $2^6 - c_5 = 64-13=51$ ✓!)."
    ]
  },
  {
    id: "b41", num: "#41", ch: 2, teacher: true, teacherRef: "Video 1:08–2:47",
    tagEn: "Recurrence + Ends 1 w/ 11", tagVi: "Truy hồi • Kết thúc 1, chứa 11",
    promptEn: "(a) Solve $a_0=6,\\ a_1=7,\\ a_n=a_{n-1}+6a_{n-2}$.<br>(b) Recurrence for binary strings of length $n$ <strong>ending with <code>1</code></strong> and containing <code>11</code>.<br>(c) Compute for $n=6$.",
    promptVi: "(a) Giải $a_0=6, a_1=7, a_n=a_{n-1}+6a_{n-2}$.<br>(b) Truy hồi xâu <strong>kết thúc bằng <code>1</code></strong> và chứa <code>11</code>.<br>(c) Tính với $n=6$.",
    solEn: [
      "<strong>(a)</strong> $r^2 - r - 6 = (r-3)(r+2) = 0 \\implies r_1=3, r_2=-2$. System: $\\alpha_1+\\alpha_2=6,\\ 3\\alpha_1-2\\alpha_2=7 \\implies 5\\alpha_1=19 \\implies \\alpha_1=\\frac{19}{5}, \\alpha_2=\\frac{11}{5}$. Answer: <strong>$a_n = \\frac{19}{5}\\cdot 3^n + \\frac{11}{5}(-2)^n$</strong>. Check $n=2$: $7+36=43$; $(171+44)/5=43$ ✓.",
      "<strong>(b) Partition by prefix (keeps trailing <code>1</code> intact!):</strong> <code>0...</code> ($s_{n-1}$), <code>10...</code> ($s_{n-2}$), <code>11...1</code> ($2^{n-3}$). Recurrence ($n\\ge 3$): <strong>$s_n = s_{n-1}+s_{n-2}+2^{n-3}$</strong>, $s_1=0, s_2=1$. (Reversal symmetry with #40!)",
      "<strong>(c)</strong> $s_3=2,\\ s_4=5,\\ s_5=11,\\ \\mathbf{s_6=24}$. (Check: $32 - c_4 = 32 - 8 = 24$ ✓!)"
    ],
    solVi: [
      "<strong>(a)</strong> $\\mathbf{a_n = \\frac{19}{5}\\cdot 3^n + \\frac{11}{5}(-2)^n}$.",
      "<strong>(b)</strong> Cố định đuôi là <code>1</code> → chia theo tiền tố <code>0...</code>, <code>10...</code>, <code>11...1</code>: $s_n=s_{n-1}+s_{n-2}+2^{n-3}$, $s_1=0, s_2=1$.",
      "<strong>(c)</strong> $\\mathbf{s_6 = 24}$."
    ]
  },
  {
    id: "b42", num: "#42", ch: 2, teacher: true, teacherRef: "Video 1:08–2:47",
    tagEn: "Recurrence + Starts 0 w/ 11", tagVi: "Truy hồi • Bắt đầu 0, chứa 11",
    promptEn: "(a) Solve $a_0=5,\\ a_1=4,\\ a_n=a_{n-1}+2a_{n-2}$.<br>(b) Recurrence for binary strings of length $n$ <strong>starting with <code>0</code></strong> and containing <code>11</code>.<br>(c) Compute for $n=7$.",
    promptVi: "(a) Giải $a_0=5, a_1=4, a_n=a_{n-1}+2a_{n-2}$.<br>(b) Truy hồi xâu <strong>bắt đầu bằng <code>0</code></strong> và chứa <code>11</code>.<br>(c) Tính với $n=7$.",
    solEn: [
      "<strong>(a)</strong> $r^2 - r - 2 = (r-2)(r+1) = 0 \\implies r_1=2, r_2=-1$. System: $\\alpha_1+\\alpha_2=5,\\ 2\\alpha_1-\\alpha_2=4 \\implies 3\\alpha_1=9 \\implies \\alpha_1=3, \\alpha_2=2$. Answer: <strong>$a_n = 3\\cdot 2^n + 2(-1)^n$</strong>. Check $n=2$: $4+10=14 = 12+2$ ✓.",
      "<strong>(b) Watch initial value $s_2$!</strong> Partition by suffix: ends <code>0</code> ($s_{n-1}$), ends <code>01</code> ($s_{n-2}$), ends <code>11</code> (first bit is <code>0</code>, middle $n-3$ free: $2^{n-3}$). Recurrence ($n\\ge 3$): <strong>$s_n = s_{n-1}+s_{n-2}+2^{n-3}$</strong>, with <strong>$s_1=0,\\ s_2=0$</strong> (neither <code>00</code> nor <code>01</code> contains <code>11</code>!).",
      "<strong>(c)</strong> $s_3=0+0+1=1$ (<code>011</code>); $s_4=1+0+2=3$; $s_5=3+1+4=8$; $s_6=8+3+8=19$; $s_7=19+8+16=\\mathbf{43}$. (Complement: $2^6 - c_6 = 64 - 21 = 43$ ✓!)"
    ],
    solVi: [
      "<strong>(a)</strong> $\\mathbf{a_n = 3\\cdot 2^n + 2(-1)^n}$.",
      "<strong>(b)</strong> <strong>Bẫy điều kiện đầu:</strong> khác #40 ở chỗ <strong>$s_2 = 0$</strong> (vì <code>00, 01</code> không có <code>11</code>)! Công thức $s_n=s_{n-1}+s_{n-2}+2^{n-3}$ ($n\\ge 3, s_1=s_2=0$).",
      "<strong>(c)</strong> $s_3=1, s_4=3, s_5=8, s_6=19, \\mathbf{s_7=43}$."
    ]
  },
  {
    id: "b43", num: "#43", ch: 2, teacher: true, teacherRef: "Video 1:08–2:47",
    tagEn: "Recurrence + Ends 0 w/ 11", tagVi: "Truy hồi • Kết thúc 0, chứa 11",
    promptEn: "(a) Solve $a_0=8,\\ a_1=3,\\ a_n=-a_{n-1}+2a_{n-2}$.<br>(b) Recurrence for binary strings of length $n$ <strong>ending with <code>0</code></strong> and containing <code>11</code>.<br>(c) Compute for $n=6$.",
    promptVi: "(a) Giải $a_0=8, a_1=3, a_n=-a_{n-1}+2a_{n-2}$.<br>(b) Truy hồi xâu <strong>kết thúc bằng <code>0</code></strong> và chứa <code>11</code>.<br>(c) Tính với $n=6$.",
    solEn: [
      "<strong>(a)</strong> $r^2 + r - 2 = (r+2)(r-1) = 0 \\implies r_1=1, r_2=-2$. System: $\\alpha_1+\\alpha_2=8,\\ \\alpha_1-2\\alpha_2=3 \\implies 3\\alpha_2=5 \\implies \\alpha_2=\\frac{5}{3}, \\alpha_1=\\frac{19}{3}$. Answer: <strong>$a_n = \\frac{19}{3} + \\frac{5}{3}(-2)^n$</strong>. Check $n=2$: $-3+16=13$; $(19+20)/3=13$ ✓.",
      "<strong>(b) Reversal symmetry with #42:</strong> Prefix split <code>0...</code> ($s_{n-1}$), <code>10...</code> ($s_{n-2}$), <code>11...0</code> ($2^{n-3}$). <strong>$s_n = s_{n-1}+s_{n-2}+2^{n-3}$</strong> ($n\\ge 3$), $s_1=s_2=0$.",
      "<strong>(c)</strong> $s_3=1,\\ s_4=3,\\ s_5=8,\\ \\mathbf{s_6=19}$. (Complement: $32 - c_5 = 32 - 13 = 19$ ✓!)"
    ],
    solVi: [
      "<strong>(a)</strong> $\\mathbf{a_n = \\frac{19}{3} + \\frac{5}{3}(-2)^n}$. <strong>(b)</strong> Đối xứng #42: $s_n=s_{n-1}+s_{n-2}+2^{n-3}, s_1=s_2=0$. <strong>(c)</strong> $\\mathbf{s_6=19}$."
    ]
  },
  {
    id: "b44", num: "#44", ch: 2, teacher: true, teacherRef: "Video 1:08–2:47",
    tagEn: "Recurrence + Starts 1 w/ 00", tagVi: "Truy hồi • Bắt đầu 1, chứa 00",
    promptEn: "(a) Solve $a_0=5,\\ a_1=2,\\ a_n=-3a_{n-1}+4a_{n-2}$.<br>(b) Recurrence for binary strings of length $n$ <strong>starting with <code>1</code></strong> and containing <code>00</code>.<br>(c) Compute for $n=7$.",
    promptVi: "(a) Giải $a_0=5, a_1=2, a_n=-3a_{n-1}+4a_{n-2}$.<br>(b) Truy hồi xâu <strong>bắt đầu <code>1</code></strong> và chứa <code>00</code>.<br>(c) Tính với $n=7$.",
    solEn: [
      "<strong>(a)</strong> $r^2 + 3r - 4 = (r+4)(r-1) = 0 \\implies r_1=1, r_2=-4$. System: $\\alpha_1+\\alpha_2=5,\\ \\alpha_1-4\\alpha_2=2 \\implies 5\\alpha_2=3 \\implies \\alpha_2=\\frac{3}{5}, \\alpha_1=\\frac{22}{5}$. Answer: <strong>$a_n = \\frac{22}{5} + \\frac{3}{5}(-4)^n$</strong>. Check $n=2$: $-6+20=14$; $(22+48)/5=14$ ✓.",
      "<strong>(b) Swap $0\\leftrightarrow 1$ from #42:</strong> Ends <code>1</code> ($s_{n-1}$), ends <code>10</code> ($s_{n-2}$), ends <code>00</code> ($2^{n-3}$). <strong>$s_n=s_{n-1}+s_{n-2}+2^{n-3}$</strong> ($n\\ge 3$), $s_1=s_2=0$.",
      "<strong>(c)</strong> $s_3=1,\\ s_4=3,\\ s_5=8,\\ s_6=19,\\ \\mathbf{s_7=43}$."
    ],
    solVi: [
      "<strong>(a)</strong> $\\mathbf{a_n = \\frac{22}{5} + \\frac{3}{5}(-4)^n}$. <strong>(b)</strong> Đổi $0\\leftrightarrow 1$ từ #42 ($s_1=s_2=0$). <strong>(c)</strong> $\\mathbf{s_7=43}$."
    ]
  },
  {
    id: "b45", num: "#45", ch: 2, teacher: true, teacherRef: "Video 1:08–2:47",
    tagEn: "Recurrence + Ends 1 w/ 00", tagVi: "Truy hồi • Kết thúc 1, chứa 00",
    promptEn: "(a) Solve $a_0=6,\\ a_1=9,\\ a_n=3a_{n-1}+4a_{n-2}$.<br>(b) Recurrence for binary strings of length $n$ <strong>ending with <code>1</code></strong> and containing <code>00</code>.<br>(c) Compute for $n=6$.",
    promptVi: "(a) Giải $a_0=6, a_1=9, a_n=3a_{n-1}+4a_{n-2}$.<br>(b) Truy hồi xâu <strong>kết thúc <code>1</code></strong> và chứa <code>00</code>.<br>(c) Tính với $n=6$.",
    solEn: [
      "<strong>(a)</strong> $r^2 - 3r - 4 = (r-4)(r+1) = 0 \\implies r_1=4, r_2=-1$. System: $\\alpha_1+\\alpha_2=6,\\ 4\\alpha_1-\\alpha_2=9 \\implies 5\\alpha_1=15 \\implies \\alpha_1=3, \\alpha_2=3$. Answer: <strong>$a_n = 3\\cdot 4^n + 3(-1)^n$</strong>. Check $n=2$: $27+24=51 = 48+3$ ✓.",
      "<strong>(b) Prefix split:</strong> <code>1...</code> ($s_{n-1}$), <code>01...</code> ($s_{n-2}$), <code>00...1</code> ($2^{n-3}$). <strong>$s_n=s_{n-1}+s_{n-2}+2^{n-3}$</strong> ($n\\ge 3$), $s_1=s_2=0$.",
      "<strong>(c)</strong> $s_3=1,\\ s_4=3,\\ s_5=8,\\ \\mathbf{s_6=19}$."
    ],
    solVi: [
      "<strong>(a)</strong> $\\mathbf{a_n = 3\\cdot 4^n + 3(-1)^n}$. <strong>(b)</strong> $s_n=s_{n-1}+s_{n-2}+2^{n-3}, s_1=s_2=0$. <strong>(c)</strong> $\\mathbf{s_6=19}$."
    ]
  },
  {
    id: "b46", num: "#46", ch: 2, teacher: true, teacherRef: "Video 1:08–2:47",
    tagEn: "Recurrence + Starts 0 w/ 00", tagVi: "Truy hồi • Bắt đầu 0, chứa 00",
    promptEn: "(a) Solve $a_0=6,\\ a_1=9,\\ a_n=7a_{n-1}-12a_{n-2}$.<br>(b) Recurrence for binary strings of length $n$ <strong>starting with <code>0</code></strong> and containing <code>00</code>.<br>(c) Compute for $n=7$.",
    promptVi: "(a) Giải $a_0=6, a_1=9, a_n=7a_{n-1}-12a_{n-2}$.<br>(b) Truy hồi xâu <strong>bắt đầu <code>0</code></strong> và chứa <code>00</code>.<br>(c) Tính với $n=7$.",
    solEn: [
      "<strong>(a)</strong> $r^2 - 7r + 12 = (r-3)(r-4) = 0 \\implies r_1=3, r_2=4$. System: $\\alpha_1+\\alpha_2=6,\\ 3\\alpha_1+4\\alpha_2=9 \\implies \\alpha_2=-9, \\alpha_1=15$. Answer: <strong>$a_n = 15\\cdot 3^n - 9\\cdot 4^n$</strong>. Check $n=2$: $63-72=-9 = 135-144$ ✓.",
      "<strong>(b) Swap $0\\leftrightarrow 1$ from #40:</strong> Ends <code>1</code> ($s_{n-1}$), ends <code>10</code> ($s_{n-2}$), ends <code>00</code> ($2^{n-3}$). <strong>$s_n=s_{n-1}+s_{n-2}+2^{n-3}$</strong> ($n\\ge 3$), with <strong>$s_1=0, s_2=1$</strong> (<code>00</code> is valid!).",
      "<strong>(c)</strong> $s_3=2,\\ s_4=5,\\ s_5=11,\\ s_6=24,\\ \\mathbf{s_7=51}$."
    ],
    solVi: [
      "<strong>(a)</strong> $\\mathbf{a_n = 15\\cdot 3^n - 9\\cdot 4^n}$. <strong>(b)</strong> Đổi $0\\leftrightarrow 1$ từ #40 (<strong>$s_2=1$</strong>!). <strong>(c)</strong> $\\mathbf{s_7=51}$."
    ]
  },
  {
    id: "b47", num: "#47", ch: 2, teacher: true, teacherRef: "Video 1:08–2:47",
    tagEn: "Recurrence + Ends 0 w/ 00", tagVi: "Truy hồi • Kết thúc 0, chứa 00",
    promptEn: "(a) Solve $a_0=8,\\ a_1=7,\\ a_n=-a_{n-1}+12a_{n-2}$.<br>(b) Recurrence for binary strings of length $n$ <strong>ending with <code>0</code></strong> and containing <code>00</code>.<br>(c) Compute for $n=6$.",
    promptVi: "(a) Giải $a_0=8, a_1=7, a_n=-a_{n-1}+12a_{n-2}$.<br>(b) Truy hồi xâu <strong>kết thúc <code>0</code></strong> và chứa <code>00</code>.<br>(c) Tính với $n=6$.",
    solEn: [
      "<strong>(a)</strong> $r^2 + r - 12 = (r+4)(r-3) = 0 \\implies r_1=3, r_2=-4$. System: $\\alpha_1+\\alpha_2=8,\\ 3\\alpha_1-4\\alpha_2=7 \\implies 7\\alpha_1=39 \\implies \\alpha_1=\\frac{39}{7}, \\alpha_2=\\frac{17}{7}$. Answer: <strong>$a_n = \\frac{39}{7}\\cdot 3^n + \\frac{17}{7}(-4)^n$</strong>. Check $n=2$: $-7+96=89$; $(351+272)/7=89$ ✓.",
      "<strong>(b) Swap $0\\leftrightarrow 1$ from #41:</strong> <strong>$s_n=s_{n-1}+s_{n-2}+2^{n-3}$</strong> ($n\\ge 3$), $s_1=0, s_2=1$.",
      "<strong>(c)</strong> $s_3=2,\\ s_4=5,\\ s_5=11,\\ \\mathbf{s_6=24}$."
    ],
    solVi: [
      "<strong>(a)</strong> $\\mathbf{a_n = \\frac{39}{7}\\cdot 3^n + \\frac{17}{7}(-4)^n}$. <strong>(b)</strong> $s_n=s_{n-1}+s_{n-2}+2^{n-3}, s_1=0, s_2=1$. <strong>(c)</strong> $\\mathbf{s_6=24}$."
    ]
  },

  // ===================== BANK #48–#53: ORDER 1, 2, 3 & NON-HOMOGENEOUS (TEACHER PRIORITY!) =====================
  {
    id: "b48", num: "#48", ch: 2, teacher: true, teacherRef: "Video 1:08–2:47",
    tagEn: "Order 1 & Repeated Roots", tagVi: "Bậc 1 & Nghiệm kép • Trọng tâm",
    promptEn: "Solve:<br>(a) $a_n = 3a_{n-1},\\ a_0=2$ &nbsp; (b) $a_n = -4a_{n-1}-4a_{n-2},\\ a_0=0,a_1=1$ &nbsp; (c) $a_n = 14a_{n-1}-49a_{n-2},\\ a_0=3,a_1=35$.",
    promptVi: "Giải 3 hệ thức truy hồi (a), (b), (c).",
    solEn: [
      "<strong>(a) Order 1:</strong> $r=3 \\implies a_n = \\alpha\\cdot 3^n$. $a_0=2 \\implies$ <strong>$a_n = 2\\cdot 3^n$</strong>.",
      "<strong>(b) Repeated root:</strong> $r^2 + 4r + 4 = (r+2)^2 = 0 \\implies r_0=-2$. $a_n = (\\alpha_1 + \\alpha_2 n)(-2)^n$. From $a_0=0 \\Rightarrow \\alpha_1=0$; $a_1=1 \\Rightarrow -2\\alpha_2=1 \\Rightarrow \\alpha_2=-\\frac{1}{2}$. Answer: <strong>$a_n = -\\frac{n}{2}(-2)^n = n(-2)^{n-1}$</strong>. Check $n=2$: $-4(1)-4(0)=-4 = 2(-2)$ ✓.",
      "<strong>(c) Repeated root:</strong> $r^2 - 14r + 49 = (r-7)^2 = 0 \\implies r_0=7$. $a_n = (\\alpha_1 + \\alpha_2 n)7^n$. $a_0=3 \\Rightarrow \\alpha_1=3$; $a_1=35 \\Rightarrow 7(3+\\alpha_2)=35 \\Rightarrow \\alpha_2=2$. Answer: <strong>$a_n = (3+2n)\\cdot 7^n$</strong>. Check $n=2$: $490-147=343 = 7\\cdot 49$ ✓."
    ],
    solVi: [
      "<strong>(a)</strong> $2\\cdot 3^n$. <strong>(b)</strong> Nghiệm kép $r_0=-2$: $a_n = n(-2)^{n-1}$. <strong>(c)</strong> Nghiệm kép $r_0=7$: $a_n = (3+2n)\\cdot 7^n$."
    ]
  },
  {
    id: "b49", num: "#49", ch: 2, teacher: true, teacherRef: "Video 1:08–2:47",
    tagEn: "Non-Homog & Order 2", tagVi: "Không thuần nhất & Bậc 2",
    promptEn: "Solve:<br>(a) $a_n = a_{n-1} + 2,\\ a_0=3$ &nbsp; (b) $a_n = -4a_{n-1}-4a_{n-2},\\ a_0=0,a_1=1$ &nbsp; (c) $a_n = 13a_{n-1}-22a_{n-2},\\ a_0=3,a_1=15$.",
    promptVi: "Giải 3 hệ thức truy hồi (a), (b), (c).",
    solEn: [
      "<strong>(a) Arithmetic progression (unroll/telescope):</strong> $a_n = a_0 + 2n =$ <strong>$3 + 2n$</strong>. Check $n=1:5, n=2:7$ ✓.",
      "<strong>(b)</strong> Identical to #48(b): <strong>$a_n = n(-2)^{n-1}$</strong>.",
      "<strong>(c)</strong> $r^2 - 13r + 22 = (r-2)(r-11) = 0 \\implies r_1=2, r_2=11$. System: $\\alpha_1+\\alpha_2=3,\\ 2\\alpha_1+11\\alpha_2=15 \\implies 9\\alpha_2=9 \\implies \\alpha_2=1, \\alpha_1=2$. Answer: <strong>$a_n = 2^{n+1} + 11^n$</strong>. Check $n=2$: $195-66=129 = 8+121$ ✓."
    ],
    solVi: [
      "<strong>(a)</strong> Cấp số cộng: $a_n = 3+2n$. <strong>(b)</strong> Như #48b: $n(-2)^{n-1}$. <strong>(c)</strong> $r=2,11 \\Rightarrow a_n = 2^{n+1}+11^n$."
    ]
  },
  {
    id: "b50", num: "#50", ch: 2, teacher: true, teacherRef: "Video 1:08–2:47",
    tagEn: "Non-Homog & Order 3!", tagVi: "Không thuần nhất & Bậc 3!",
    promptEn: "Solve:<br>(a) $a_n = a_{n-1} + 2n + 3,\\ a_0=4$ &nbsp; (b) $a_n = -6a_{n-1}-9a_{n-2},\\ a_0=3,a_1=-3$<br>(c) $a_n = 2a_{n-1} + 5a_{n-2} - 6a_{n-3}$ ($n\\ge 3$), $a_0=7,a_1=-4,a_2=8$.",
    promptVi: "Giải 3 hệ thức truy hồi (a), (b) và <strong>bậc 3 (c)</strong>.",
    solEn: [
      "<strong>(a) Telescoping sum:</strong> $a_n - a_0 = \\sum_{k=1}^n (2k+3) = 2\\cdot\\frac{n(n+1)}{2} + 3n = n^2 + 4n \\implies$ <strong>$a_n = n^2 + 4n + 4 = (n+2)^2$</strong>. Check $n=0:4, n=1:9, n=2:16, n=3:25$ ✓.",
      "<strong>(b) Repeated root:</strong> $r^2 + 6r + 9 = (r+3)^2 = 0 \\implies r_0=-3$. $a_n = (\\alpha_1 + \\alpha_2 n)(-3)^n$. $a_0=3 \\Rightarrow \\alpha_1=3$; $a_1=-3 \\Rightarrow -3(3+\\alpha_2)=-3 \\Rightarrow \\alpha_2=-2$. Answer: <strong>$a_n = (3-2n)(-3)^n$</strong>. Check $n=2$: $18-27=-9 = (-1)(9)$ ✓.",
      "<strong>(c) Order 3 (try in Lab 02 3rd-Order tab!):</strong> Char eq: $r^3 - 2r^2 - 5r + 6 = 0$. Test $r=1$: $1-2-5+6=0 \\implies (r-1)(r^2-r-6)=(r-1)(r-3)(r+2)=0 \\implies r=1, 3, -2$.<br>System from $a_0=7, a_1=-4, a_2=8$:<br>(1) $\\alpha_1 + \\alpha_2 + \\alpha_3 = 7$<br>(2) $\\alpha_1 + 3\\alpha_2 - 2\\alpha_3 = -4$<br>(3) $\\alpha_1 + 9\\alpha_2 + 4\\alpha_3 = 8$<br>(2)−(1): $2\\alpha_2 - 3\\alpha_3 = -11$; &nbsp; (3)−(1): $8\\alpha_2 + 3\\alpha_3 = 1$. Adding: $10\\alpha_2=-10 \\implies \\alpha_2=-1$, then $\\alpha_3=3$, then $\\alpha_1=5$.<br>Answer: <strong>$a_n = 5 - 3^n + 3(-2)^n$</strong>. Check $n=3$: $2(8)+5(-4)-6(7)=-46$; formula $5-27-24=-46$ ✓!"
    ],
    solVi: [
      "<strong>(a)</strong> Sai phân/cộng dồn: $\\mathbf{a_n = (n+2)^2}$. <strong>(b)</strong> Nghiệm kép $r_0=-3$: $\\mathbf{a_n = (3-2n)(-3)^n}$.",
      "<strong>(c) Bậc 3:</strong> Nhẩm nghiệm $r=1$, chia Horner còn $r^2-r-6=(r-3)(r+2)$. Giải hệ $3\\times 3$ được $\\alpha_1=5, \\alpha_2=-1, \\alpha_3=3 \\Rightarrow \\mathbf{a_n = 5 - 3^n + 3(-2)^n}$. Kiểm tra $n=3$: khớp $-46$ ✓! (Thử trực tiếp trên <strong>Lab 02 tab Bậc 3</strong>!)"
    ]
  },
  {
    id: "b51", num: "#51", ch: 2, teacher: true, teacherRef: "Video 1:08–2:47",
    tagEn: "Geometric Sum & Order 3!", tagVi: "Tổng cấp số nhân & Bậc 3!",
    promptEn: "Solve:<br>(a) $a_n = a_{n-1} + 2^n,\\ a_0=1$ &nbsp; (b) $a_n = 14a_{n-1}-49a_{n-2},\\ a_0=3,a_1=35$<br>(c) $a_n = 2a_{n-1} + a_{n-2} - 2a_{n-3}$ ($n\\ge 3$), $a_0=3,a_1=6,a_2=0$.",
    promptVi: "Giải 3 hệ thức truy hồi (a), (b) và <strong>bậc 3 (c)</strong>.",
    solEn: [
      "<strong>(a)</strong> Unroll: $a_n = 1 + 2^1 + 2^2 + \\dots + 2^n =$ <strong>$2^{n+1} - 1$</strong>. Check $n=0:1, n=1:3, n=2:7$ ✓.",
      "<strong>(b)</strong> Identical to #48(c): <strong>$a_n = (3+2n)\\cdot 7^n$</strong>.",
      "<strong>(c) Order 3:</strong> $r^3 - 2r^2 - r + 2 = r^2(r-2) - (r-2) = (r-2)(r-1)(r+1) = 0 \\implies r=1, -1, 2$.<br>System: (1) $\\alpha_1+\\alpha_2+\\alpha_3=3$; (2) $\\alpha_1-\\alpha_2+2\\alpha_3=6$; (3) $\\alpha_1+\\alpha_2+4\\alpha_3=0$.<br>(3)−(1): $3\\alpha_3=-3 \\implies \\alpha_3=-1$. Then $\\alpha_1+\\alpha_2=4$ and $\\alpha_1-\\alpha_2=8 \\implies \\alpha_1=6, \\alpha_2=-2$.<br>Answer: <strong>$a_n = 6 - 2(-1)^n - 2^n$</strong>. Check $n=3$: $2(0)+6-2(3)=0$; formula $6+2-8=0$ ✓!"
    ],
    solVi: [
      "<strong>(a)</strong> $\\mathbf{a_n = 2^{n+1}-1}$. <strong>(b)</strong> $\\mathbf{(3+2n)7^n}$. <strong>(c)</strong> Phân tích nhóm $r^2(r-2)-(r-2)=0 \\Rightarrow r=1,-1,2 \\Rightarrow \\mathbf{a_n = 6 - 2(-1)^n - 2^n}$."
    ]
  },
  {
    id: "b52", num: "#52", ch: 2, teacher: true, teacherRef: "Video 1:08–2:47",
    tagEn: "Order 1, 2 & Order 3", tagVi: "Bậc 1, 2 & Bậc 3 • Trọng tâm",
    promptEn: "Solve:<br>(a) $a_n = a_{n-1} + 2^n,\\ a_0=1$ &nbsp; (b) $a_n = -13a_{n-1}-22a_{n-2},\\ a_0=3,a_1=15$<br>(c) $a_n = 2a_{n-1} + 5a_{n-2} - 6a_{n-3},\\ a_0=7,a_1=-4,a_2=8$.",
    promptVi: "Giải 3 hệ thức truy hồi (a), (b), (c).",
    solEn: [
      "<strong>(a)</strong> Identical to #51(a): <strong>$a_n = 2^{n+1} - 1$</strong>.",
      "<strong>(b) Watch signs!</strong> $r^2 + 13r + 22 = (r+2)(r+11) = 0 \\implies r_1=-2, r_2=-11$. System: $\\alpha_1+\\alpha_2=3,\\ -2\\alpha_1-11\\alpha_2=15 \\implies -9\\alpha_2=21 \\implies \\alpha_2=-\\frac{7}{3},\\ \\alpha_1=\\frac{16}{3}$. Answer: <strong>$a_n = \\frac{16}{3}(-2)^n - \\frac{7}{3}(-11)^n$</strong>. Check $n=2$: $-13(15)-22(3)=-261$; $(64-847)/3=-261$ ✓.",
      "<strong>(c)</strong> Identical to #50(c): <strong>$a_n = 5 - 3^n + 3(-2)^n$</strong>."
    ],
    solVi: [
      "<strong>(a)</strong> $2^{n+1}-1$. <strong>(b)</strong> Cẩn thận dấu cộng: $r=-2,-11 \\Rightarrow \\mathbf{a_n = \\frac{16}{3}(-2)^n - \\frac{7}{3}(-11)^n}$. <strong>(c)</strong> Như #50c: $\\mathbf{5 - 3^n + 3(-2)^n}$."
    ]
  },
  {
    id: "b53", num: "#53", ch: 2, teacher: true, teacherRef: "Video 1:08–2:47",
    tagEn: "Order 2 & Order 3", tagVi: "Bậc 2 & Bậc 3 • Trọng tâm",
    promptEn: "Solve:<br>(a) $a_n = -4a_{n-1}-4a_{n-2},\\ a_0=0,a_1=1$<br>(b) $a_n = 2a_{n-1}+a_{n-2}-2a_{n-3},\\ a_0=3,a_1=6,a_2=0$<br>(c) $a_n = 7a_{n-2} + 6a_{n-3}$ ($n\\ge 3$), $a_0=9,a_1=10,a_2=32$.",
    promptVi: "Giải 3 hệ thức truy hồi (a), (b), (c).",
    solEn: [
      "<strong>(a)</strong> Identical to #48(b): <strong>$a_n = n(-2)^{n-1}$</strong>.",
      "<strong>(b)</strong> Identical to #51(c): <strong>$a_n = 6 - 2(-1)^n - 2^n$</strong>.",
      "<strong>(c) Order 3 (missing $a_{n-1}$ term!):</strong> $r^3 - 7r - 6 = 0$. Test $r=-1$: $-1+7-6=0 \\implies (r+1)(r^2-r-6)=(r+1)(r+2)(r-3)=0 \\implies r=-1, -2, 3$.<br>System: (1) $\\alpha_1+\\alpha_2+\\alpha_3=9$; (2) $-\\alpha_1-2\\alpha_2+3\\alpha_3=10$; (3) $\\alpha_1+4\\alpha_2+9\\alpha_3=32$.<br>(1)+(2): $-\\alpha_2+4\\alpha_3=19$; &nbsp; (3)−(1): $3\\alpha_2+8\\alpha_3=23$. Multiply first by 3 and add: $20\\alpha_3=80 \\implies \\alpha_3=4 \\implies \\alpha_2=-3 \\implies \\alpha_1=8$.<br>Answer: <strong>$a_n = 8(-1)^n - 3(-2)^n + 4\\cdot 3^n$</strong>. Check $n=3$: $7(10)+6(9)=124$; formula $-8+24+108=124$ ✓!"
    ],
    solVi: [
      "<strong>(a)</strong> $n(-2)^{n-1}$. <strong>(b)</strong> $6-2(-1)^n-2^n$. <strong>(c)</strong> Chú ý khuyết hạng tử $a_{n-1}$ nên PTĐT là $r^3 - 7r - 6 = 0 \\Rightarrow r=-1,-2,3 \\Rightarrow \\mathbf{a_n = 8(-1)^n - 3(-2)^n + 4\\cdot 3^n}$."
    ]
  },

  // ===================== BANK #54: 6-VAR STARS & BARS (TEACHER PRIORITY!) =====================
  {
    id: "b54", num: "#54", ch: 2, teacher: true, teacherRef: "Video 1:08–2:47",
    tagEn: "6-Var Stars & Bars + PIE", tagVi: "Tổ hợp lặp 6 ẩn • Trọng tâm!",
    promptEn: "How many non-negative integer solutions does $x_1+x_2+x_3+x_4+x_5+x_6 = 24$ have satisfying:<br>(a) $x_i \\ge 2$ for all $i=1..6$ &nbsp; (b) $1\\le x_1\\le 5$ and $x_3\\ge 8$<br>(c) $1\\le x_1\\le 5$ and $3\\le x_2\\le 7$ &nbsp; (d) $1\\le x_1\\le 5$, $3\\le x_2\\le 7$, and $x_3\\ge 8$?",
    promptVi: "Đếm nghiệm nguyên không âm của $x_1+\\dots+x_6 = 24$ thỏa mãn cả 4 ý (a), (b), (c), (d).",
    solEn: [
      "<strong>(a)</strong> Shift $y_i = x_i - 2 \\ge 0$ for all 6 vars: $\\sum y_i = 24 - 12 = 12$. Count $= \\binom{6+12-1}{12} = \\binom{17}{5} = \\frac{17\\cdot 16\\cdot 15\\cdot 14\\cdot 13}{120} = \\mathbf{6{,}188}$.",
      "<strong>(b)</strong> Shift $y_1=x_1-1\\ (y_1\\le 4),\\ y_3=x_3-8\\ (\\ge 0)$: sum $k'=24-9=15$.<br>• $|U| = \\binom{20}{5} = 15{,}504$.<br>• Forbidden $B_1: y_1\\ge 5$ (sum $10$): $|B_1| = \\binom{15}{5} = 3{,}003$.<br>• Answer $= 15{,}504 - 3{,}003 = \\mathbf{12{,}501}$.",
      "<strong>(c)</strong> Shift $y_1=x_1-1\\ (y_1\\le 4),\\ y_2=x_2-3\\ (y_2\\le 4)$: sum $k'=24-4=20$.<br>• $|U| = \\binom{25}{5} = 53{,}130$.<br>• $|B_1| = |B_2| = \\binom{20}{5} = 15{,}504$ ($y_i \\ge 5 \\implies$ sum $15$).<br>• $|B_1\\cap B_2| = \\binom{15}{5} = 3{,}003$ (both $\\ge 5 \\implies$ sum $10$).<br>• Answer $= 53{,}130 - 2(15{,}504) + 3{,}003 = \\mathbf{25{,}125}$.",
      "<strong>(d)</strong> Shift $y_1=x_1-1\\ (\\le 4),\\ y_2=x_2-3\\ (\\le 4),\\ y_3=x_3-8\\ (\\ge 0)$: sum $k'=24-12=12$.<br>• $|U| = \\binom{17}{5} = 6{,}188$.<br>• $|B_1| = |B_2| = \\binom{12}{5} = 792$ (sum $7$).<br>• $|B_1\\cap B_2| = \\binom{7}{5} = 21$ (sum $2$).<br>• Answer $= 6{,}188 - 2(792) + 21 = \\mathbf{4{,}625}$."
    ],
    solVi: [
      "<strong>(a)</strong> $k'=12 \\Rightarrow C(17,5) = \\mathbf{6{,}188}$.<br><strong>(b)</strong> $k'=15$: $C(20,5)-C(15,5) = 15504-3003 = \\mathbf{12{,}501}$.<br><strong>(c)</strong> $k'=20$: $C(25,5)-2C(20,5)+C(15,5) = 53130-31008+3003 = \\mathbf{25{,}125}$.<br><strong>(d)</strong> $k'=12$: $C(17,5)-2C(12,5)+C(7,5) = 6188-1584+21 = \\mathbf{4{,}625}$."
    ]
  },

  // ===================== BANK #55–#63: PALINDROMES, GENERAL STRINGS, CODEWORDS, STARS & BARS =====================
  {
    id: "b55", num: "#55", ch: 2, tagEn: "Palindromes & Digit Sum", tagVi: "Số thuận nghịch & Tổng chữ số",
    promptEn: "Count all 7-digit natural numbers that:<br>(a) are palindromes; &nbsp; (b) are palindromes with all nonzero digits; &nbsp; (c) have digit sum equal to 18.",
    promptVi: "Đếm số tự nhiên có 7 chữ số: (a) thuận nghịch; (b) thuận nghịch không có chữ số 0; (c) tổng các chữ số bằng 18.",
    solEn: [
      "<strong>(a)</strong> Form $\\overline{abcd\\,cba}$ with $a\\in\\{1..9\\}$ (9 choices) and $b,c,d\\in\\{0..9\\}$ (10 each): $9\\times 10^3 = \\mathbf{9{,}000}$.",
      "<strong>(b)</strong> $a,b,c,d\\in\\{1..9\\}$: $9^4 = \\mathbf{6{,}561}$.",
      "<strong>(c)</strong> Solve $d_1+d_2+\\dots+d_7=18$ with $1\\le d_1\\le 9,\\ 0\\le d_i\\le 9$ ($i\\ge 2$). Shift $y_1=d_1-1\\ (0\\le y_1\\le 8) \\implies y_1+d_2+\\dots+d_7=17$.<br>• $|U| = \\binom{7+17-1}{17} = \\binom{23}{6} = 100{,}947$.<br>• $|B_1|$ ($y_1\\ge 9$, sum 8) $= \\binom{14}{6} = 3{,}003$.<br>• $|B_i|$ ($d_i\\ge 10$, 6 vars, sum 7) $= \\binom{13}{6} = 1{,}716$ each ($6\\times 1{,}716 = 10{,}296$).<br>• Any intersection of 2 bad events needs sum $\\ge 19 &gt; 17 \\implies 0$.<br>• Answer $= 100{,}947 - 3{,}003 - 10{,}296 = \\mathbf{87{,}648}$."
    ],
    solVi: [
      "<strong>(a)</strong> $9\\cdot 10^3=\\mathbf{9{,}000}$. <strong>(b)</strong> $9^4=\\mathbf{6{,}561}$. <strong>(c)</strong> Khử $d_1\\ge 1$ rồi bù trừ $y_1\\ge 9$ và $d_i\\ge 10$ ($i=2..7$): $100947 - 3003 - 6(1716) = \\mathbf{87{,}648}$."
    ]
  },
  {
    id: "b56", num: "#56", ch: 2, hasErrata: true, tagEn: "Palindromes & Digit Sum (Typo!)", tagVi: "Số thuận nghịch (câu c lỗi in)",
    promptEn: "Count all 9-digit natural numbers that:<br>(a) are palindromes; &nbsp; (b) are palindromes with all nonzero digits;<br>(c) <em>PDF prints \"7-digit with sum 19\" (likely typo for 9-digit) — both solved below!</em>",
    promptVi: "Số tự nhiên 9 chữ số: (a) thuận nghịch; (b) thuận nghịch khác 0; (c) <em>đề in \"7 chữ số tổng 19\" (giải cả 7 lẫn 9 chữ số!).</em>",
    solEn: [
      "<strong>(a)</strong> Form $\\overline{abcde\\,dcba}$: $9\\times 10^4 = \\mathbf{90{,}000}$.",
      "<strong>(b)</strong> $9^5 = \\mathbf{59{,}049}$.",
      "<strong>(c) As printed (7-digit, sum 19):</strong> $y_1+d_2+\\dots+d_7=18$ ($y_1\\le 8, d_i\\le 9$). $|U|=\\binom{24}{6}=134{,}596$; $|B_1|=\\binom{15}{6}=5{,}005$; $6|B_i|=6\\binom{14}{6}=18{,}018$; pairs need $\\ge 19&gt;18$ (0). Answer $= 134{,}596 - 5{,}005 - 18{,}018 = \\mathbf{111{,}573}$.",
      "<strong>(c) If intended 9-digit, sum 19:</strong> $y_1+d_2+\\dots+d_9=18$. $|U|=\\binom{26}{8}=1{,}562{,}275$; $|B_1|=\\binom{17}{8}=24{,}310$; $8|B_i|=8\\binom{16}{8}=102{,}960$; pairs $=0$. Answer $= \\mathbf{1{,}435{,}005}$."
    ],
    solVi: [
      "<strong>(a)</strong> $90{,}000$. <strong>(b)</strong> $59{,}049$. <strong>(c)</strong> Đúng chữ in (7 chữ số, tổng 19): $\\mathbf{111{,}573}$. Nếu đề định ghi 9 chữ số tổng 19: $\\mathbf{1{,}435{,}005}$."
    ]
  },
  {
    id: "b57", num: "#57", ch: 2, tagEn: "Palindromes & Digit Sum", tagVi: "10 chữ số & Tổng bằng 18",
    promptEn: "Count all 10-digit natural numbers that:<br>(a) are palindromes; &nbsp; (b) are palindromes with all nonzero digits; &nbsp; (c) have digit sum equal to 18.",
    promptVi: "Số tự nhiên 10 chữ số: (a) thuận nghịch; (b) thuận nghịch khác 0; (c) tổng các chữ số bằng 18.",
    solEn: [
      "<strong>(a)</strong> Form $\\overline{abcde\\,edcba}$ (5 independent digits, $a\\neq 0$): $9\\times 10^4 = \\mathbf{90{,}000}$.",
      "<strong>(b)</strong> $9^5 = \\mathbf{59{,}049}$.",
      "<strong>(c)</strong> $y_1+d_2+\\dots+d_{10}=17$ ($y_1\\le 8, d_i\\le 9$). $|U|=\\binom{26}{9}=3{,}124{,}550$; $|B_1|=\\binom{17}{9}=24{,}310$; $9|B_i|=9\\binom{16}{9}=9\\times 11{,}440=102{,}960$; pairs need $\\ge 19&gt;17$ (0). Answer $= 3{,}124{,}550 - 24{,}310 - 102{,}960 = \\mathbf{2{,}997{,}280}$."
    ],
    solVi: [
      "<strong>(a)</strong> $90{,}000$. <strong>(b)</strong> $59{,}049$. <strong>(c)</strong> $C(26,9) - C(17,9) - 9C(16,9) = \\mathbf{2{,}997{,}280}$."
    ]
  },
  {
    id: "b58", num: "#58", ch: 2, tagEn: "General k Consecutive 1s", tagVi: "Tổng quát k số 1 liên tiếp",
    promptEn: "Find recurrence &amp; initial conditions for binary strings of length $n$:<br>(a) with <strong>NO</strong> $k$ consecutive <code>1</code>s; &nbsp; (b) with <strong>at least one</strong> run of $k$ consecutive <code>1</code>s.",
    promptVi: "Lập hệ thức truy hồi &amp; điều kiện đầu cho xâu nhị phân độ dài $n$: (a) <strong>KHÔNG</strong> có $k$ số 1 liên tiếp; (b) có ít nhất $k$ số 1 liên tiếp.",
    solEn: [
      "<strong>(a) Avoiding $k$ consecutive 1s:</strong> Partition by leading block before the first <code>0</code>: <code>0...</code> ($a_{n-1}$), <code>10...</code> ($a_{n-2}$), ..., <code>1^{k-1}0...</code> ($a_{n-k}$).<br><strong>$a_n = a_{n-1} + a_{n-2} + \\dots + a_{n-k}$</strong> ($n \\ge k$), with initial values $a_0=1,\\ a_1=2,\\ a_2=4,\\dots,\\ a_{k-1}=2^{k-1}$.",
      "<strong>(b) Containing $k$ consecutive 1s:</strong> Add case <code>1^k...</code> ($2^{n-k}$ free suffixes):<br><strong>$b_n = b_{n-1} + b_{n-2} + \\dots + b_{n-k} + 2^{n-k}$</strong> ($n \\ge k$), with $b_0=b_1=\\dots=b_{k-1}=0$. (Equivalently $b_n = 2^n - a_n$.)"
    ],
    solVi: [
      "<strong>(a)</strong> $a_n = a_{n-1}+\\dots+a_{n-k}$ ($a_i = 2^i$ với $0\\le i&lt;k$). <strong>(b)</strong> $b_n = b_{n-1}+\\dots+b_{n-k}+2^{n-k}$ ($b_0=\\dots=b_{k-1}=0$), hoặc $b_n = 2^n - a_n$."
    ]
  },
  {
    id: "b59", num: "#59", ch: 2, tagEn: "General k Consecutive 0s", tagVi: "Tổng quát k số 0 liên tiếp",
    promptEn: "Find recurrence &amp; initial conditions for binary strings of length $n$:<br>(a) with <strong>NO</strong> $k$ consecutive <code>0</code>s; &nbsp; (b) with <strong>at least one</strong> run of $k$ consecutive <code>0</code>s.",
    promptVi: "Tương tự #58 nhưng thay số 1 bằng số 0.",
    solEn: [
      "By exact $0 \\leftrightarrow 1$ symmetry with #58: (a) $a_n = \\sum_{j=1}^k a_{n-j}$ with $a_i = 2^i\\ (0\\le i&lt;k)$; (b) $b_n = \\sum_{j=1}^k b_{n-j} + 2^{n-k}$ with $b_i = 0\\ (0\\le i&lt;k)$, or $b_n = 2^n - a_n$."
    ],
    solVi: [
      "Đối xứng hoàn toàn $0\\leftrightarrow 1$ với #58!"
    ]
  },
  {
    id: "b60", num: "#60", ch: 2, tagEn: "Codewords (Even 1s) + Order 3", tagVi: "Từ mã chẵn số 1 & Bậc 3",
    promptEn: "(a) A decimal string is a valid codeword if it contains an <strong>even</strong> number of digit <code>1</code>. Find the recurrence &amp; initial conditions for $a_n$.<br>(b) Solve $a_n = 2a_{n-1}+a_{n-2}-2a_{n-3}$, $a_0=3,a_1=6,a_2=0$.",
    promptVi: "(a) Xâu thập phân hợp lệ nếu có số <strong>chẵn</strong> chữ số <code>1</code>. Tìm truy hồi cho $a_n$.<br>(b) Giải truy hồi bậc 3 (giống #51c).",
    solEn: [
      "<strong>(a)</strong> Append 1 digit to a length-$(n-1)$ string:<br>• If prefix is valid (even <code>1</code>s, $a_{n-1}$ strings): append any digit $\\neq 1$ (9 choices) → $9a_{n-1}$.<br>• If prefix is invalid (odd <code>1</code>s, $10^{n-1}-a_{n-1}$ strings): append digit <code>1</code> (1 choice) → $10^{n-1}-a_{n-1}$.<br>Recurrence: <strong>$a_n = 8a_{n-1} + 10^{n-1}$</strong> ($n\\ge 1$), initial value $a_0=1$ (or $a_1=9$). <em>Closed form: $a_n = \\frac{10^n + 8^n}{2}$.</em>",
      "<strong>(b)</strong> Identical to #51(c): <strong>$a_n = 6 - 2(-1)^n - 2^n$</strong>."
    ],
    solVi: [
      "<strong>(a)</strong> $a_n = 9a_{n-1} + (10^{n-1}-a_{n-1}) = \\mathbf{8a_{n-1}+10^{n-1}}$ ($a_1=9$, hoặc $a_0=1$). Công thức đóng: $(10^n+8^n)/2$. <strong>(b)</strong> $\\mathbf{6-2(-1)^n-2^n}$."
    ]
  },
  {
    id: "b61", num: "#61", ch: 2, tagEn: "6-Var Stars & Bars + PIE", tagVi: "Tổ hợp lặp 6 ẩn + Bù trừ",
    promptEn: "How many non-negative integer solutions does $x_1+x_2+x_3+x_4+x_5+x_6 = 25$ have:<br>(a) $x_i \\ge i$ ($i=1..6$); &nbsp; (b) $2\\le x_1\\le 7,\\ 4\\le x_2\\le 8,\\ x_3\\ge 5$?",
    promptVi: "Phương trình $x_1+\\dots+x_6=25$: (a) $x_i\\ge i$; (b) $2\\le x_1\\le 7, 4\\le x_2\\le 8, x_3\\ge 5$.",
    solEn: [
      "<strong>(a)</strong> Lower-bound sum $= 1+2+3+4+5+6 = 21 \\implies k'=25-21=4$. Answer $= \\binom{6+4-1}{4} = \\binom{9}{4} = \\mathbf{126}$.",
      "<strong>(b)</strong> Shift $y_1=x_1-2\\ (\\le 5),\\ y_2=x_2-4\\ (\\le 4),\\ y_3=x_3-5\\ (\\ge 0)$: sum $k'=25-11=14$.<br>• $|U| = \\binom{19}{5} = 11{,}628$.<br>• $|B_1|$ ($y_1\\ge 6$, sum 8) $= \\binom{13}{5} = 1{,}287$.<br>• $|B_2|$ ($y_2\\ge 5$, sum 9) $= \\binom{14}{5} = 2{,}002$.<br>• $|B_1\\cap B_2|$ (both violated, sum 3) $= \\binom{8}{5} = 56$.<br>• Answer $= 11{,}628 - 1{,}287 - 2{,}002 + 56 = \\mathbf{8{,}395}$."
    ],
    solVi: [
      "<strong>(a)</strong> $k'=4 \\Rightarrow C(9,4)=\\mathbf{126}$. <strong>(b)</strong> $k'=14$: $C(19,5)-C(13,5)-C(14,5)+C(8,5) = 11628-1287-2002+56 = \\mathbf{8{,}395}$."
    ]
  },
  {
    id: "b62", num: "#62", ch: 2, tagEn: "Codewords (Odd 0s) + Order 3", tagVi: "Từ mã lẻ số 0 & Bậc 3",
    promptEn: "(a) Decimal string is valid if it contains an <strong>odd</strong> number of digit <code>0</code>. Find the recurrence &amp; initial conditions.<br>(b) Solve $a_n = 7a_{n-2}+6a_{n-3}$, $a_0=9,a_1=10,a_2=32$.",
    promptVi: "(a) Xâu thập phân có số <strong>lẻ</strong> chữ số <code>0</code>. (b) Giải truy hồi bậc 3 (giống #53c).",
    solEn: [
      "<strong>(a)</strong> Append 1 digit: valid prefix (odd <code>0</code>s) + non-zero ($9a_{n-1}$); invalid prefix (even <code>0</code>s) + zero ($10^{n-1}-a_{n-1}$). Recurrence: <strong>$a_n = 8a_{n-1} + 10^{n-1}$</strong> ($n\\ge 1$), initial value $a_0=0,\\ a_1=1$. <em>Closed form: $\\frac{10^n-8^n}{2}$.</em>",
      "<strong>(b)</strong> Identical to #53(c): <strong>$a_n = 8(-1)^n - 3(-2)^n + 4\\cdot 3^n$</strong>."
    ],
    solVi: [
      "<strong>(a)</strong> $\\mathbf{a_n = 8a_{n-1}+10^{n-1}}$ với $a_0=0, a_1=1$ (khác #60 ở giá trị đầu!). <strong>(b)</strong> $\\mathbf{8(-1)^n-3(-2)^n+4\\cdot 3^n}$."
    ]
  },
  {
    id: "b63", num: "#63", ch: 2, hasErrata: true, tagEn: "6-Var Stars & Bars (Label Typo)", tagVi: "Tổ hợp lặp 6 ẩn + Bù trừ",
    promptEn: "How many non-negative integer solutions does $x_1+x_2+x_3+x_4+x_5+x_6 = 28$ have:<br>(a) <em>[printed \"c)\" in PTIT p.118]</em> $x_i \\ge i$ ($i=1..6$); &nbsp; (b) $1\\le x_1\\le 6,\\ 4\\le x_2\\le 9,\\ x_3\\ge 4$?",
    promptVi: "Phương trình $x_1+\\dots+x_6=28$: (a) <em>[sách in nhầm nhãn c)]</em> $x_i\\ge i$; (b) $1\\le x_1\\le 6, 4\\le x_2\\le 9, x_3\\ge 4$.",
    solEn: [
      "<strong>(a)</strong> $k'=28-21=7 \\implies \\binom{6+7-1}{7} = \\binom{12}{5} = \\mathbf{792}$.",
      "<strong>(b)</strong> Shift $y_1=x_1-1\\ (\\le 5),\\ y_2=x_2-4\\ (\\le 5),\\ y_3=x_3-4\\ (\\ge 0)$: sum $k'=28-9=19$.<br>• $|U| = \\binom{24}{5} = 42{,}504$.<br>• $|B_1| = |B_2| = \\binom{18}{5} = 8{,}568$ ($y_i\\ge 6 \\implies$ sum $13$).<br>• $|B_1\\cap B_2| = \\binom{12}{5} = 792$ (sum $7$).<br>• Answer $= 42{,}504 - 2(8{,}568) + 792 = \\mathbf{26{,}160}$."
    ],
    solVi: [
      "<strong>(a)</strong> $k'=7 \\Rightarrow C(12,5)=\\mathbf{792}$. <strong>(b)</strong> $k'=19$: $C(24,5)-2C(18,5)+C(12,5) = 42504-17136+792 = \\mathbf{26{,}160}$."
    ]
  },

  // ===================== BANK #64–#66: 0-1 KNAPSACK B&B (MANDATORY METHOD!) =====================
  {
    id: "b64", num: "#64", ch: 4, teacher: true, teacherRef: "Video 4:17–5:07 (MUST use B&B!)",
    tagEn: "0-1 Knapsack B&B • Ch4 1a", tagVi: "Cái túi 0-1 Nhánh cận • Bắt buộc!",
    promptEn: "(a) Present the Branch &amp; Bound algorithm for the 0-1 Knapsack problem.<br>(b) Apply B&amp;B step-by-step to: $\\max 5x_1 + x_2 + 9x_3 + 3x_4$ s.t. $4x_1 + 2x_2 + 7x_3 + 3x_4 \\le 10$, $x_j \\in \\{0,1\\}$.",
    promptVi: "(a) Trình bày thuật toán Nhánh cận giải Cái túi 0-1.<br>(b) Giải chi tiết từng bước: $\\max 5x_1 + x_2 + 9x_3 + 3x_4$, đk $4x_1 + 2x_2 + 7x_3 + 3x_4 \\le 10$.",
    knapsack: { capacity: 10, items: [{name:"x1",c:5,a:4},{name:"x2",c:1,a:2},{name:"x3",c:9,a:7},{name:"x4",c:3,a:3}] },
    solEn: [
      "<strong>(a) Method summary:</strong> Sort items by ratio $c_j/a_j$ descending; use LP bound $g = \\sigma + w\\cdot c_{k+1}/a_{k+1}$; DFS branching $x_{k+1}=1$ before $0$; prune whenever $w&lt;0$ (infeasible) or $g \\le f_{\\text{best}}$.",
      "<strong>(b) Step 1 — Sort ratios:</strong> $x_3: 9/7\\approx 1.29 &gt; x_1: 5/4=1.25 &gt; x_4: 3/3=1.00 &gt; x_2: 1/2=0.50$. Branch order: <strong>$(x_3, x_1, x_4, x_2)$</strong>!",
      "<strong>Step 2 — Explore full live tree below:</strong> Root has $g = 10\\cdot(9/7) \\approx 12.86$. Branch $x_3=1$ gives $(0,0,1,1)$ with <strong>$f^* = 12$</strong> (weight $7+3=10$), then branch $x_3=0$ has $g = 10\\cdot(5/4) = 12.5$ — check full DFS log &amp; click any node on the zoomable tree below!",
      "<strong>Conclusion (original variable order $x_1,x_2,x_3,x_4$):</strong> <strong>$x^* = (0, 0, 1, 1),\\ f^* = 12$</strong> (weight $= 7+3 = 10 \\le 10$)."
    ],
    solVi: [
      "<strong>Sắp xếp lại bắt buộc:</strong> $x_3 (1.29) &gt; x_1 (1.25) &gt; x_4 (1.00) &gt; x_2 (0.50)$. Xem <strong>bảng tỷ lệ, nhật ký DFS và cây tìm kiếm phóng to/thu nhỏ</strong> ngay bên dưới (tính chính xác 100%). Đáp án gốc $(x_1,x_2,x_3,x_4)$: <strong>$(0,0,1,1),\\ f^*=12$</strong>."
    ]
  },
  {
    id: "b65", num: "#65", ch: 4, teacher: true, teacherRef: "Video 4:17–5:07 (MUST use B&B!)",
    tagEn: "0-1 Knapsack B&B • Ch4 1b", tagVi: "Cái túi 0-1 Nhánh cận • Bắt buộc!",
    promptEn: "Apply Branch &amp; Bound step-by-step to:<br>$\\max 7x_1 + 3x_2 + 2x_3 + x_4$ s.t. $5x_1 + 3x_2 + 6x_3 + 4x_4 \\le 12$, $x_j \\in \\{0,1\\}$.",
    promptVi: "Áp dụng Nhánh cận giải chi tiết: $\\max 7x_1 + 3x_2 + 2x_3 + x_4$, đk $5x_1 + 3x_2 + 6x_3 + 4x_4 \\le 12$.",
    knapsack: { capacity: 12, items: [{name:"x1",c:7,a:5},{name:"x2",c:3,a:3},{name:"x3",c:2,a:6},{name:"x4",c:1,a:4}] },
    solEn: [
      "<strong>Step 1 — Ratios (already sorted!):</strong> $x_1(7/5=1.40) &gt; x_2(3/3=1.00) &gt; x_3(2/6\\approx 0.33) &gt; x_4(1/4=0.25)$.",
      "<strong>Step 2 — Live DFS tree &amp; trace:</strong> First feasible leaf $(1,1,0,1)$ sets $f^* = 7+3+1 = \\mathbf{11}$ (weight $5+3+4=12$). Every remaining branch is pruned immediately by $g \\le 11$ or $w &lt; 0$!",
      "<strong>Conclusion:</strong> <strong>$x^* = (1, 1, 0, 1),\\ f^* = 11$</strong> (weight $12 \\le 12$)."
    ],
    solVi: [
      "Tỷ lệ đã xếp sẵn giảm dần: $1.4 &gt; 1.0 &gt; 0.33 &gt; 0.25$. Đáp án tối ưu: <strong>$x^*=(1,1,0,1),\\ f^*=11$</strong>. Xem cây và từng nút DFS bên dưới."
    ]
  },
  {
    id: "b66", num: "#66", ch: 4, teacher: true, teacherRef: "Video 4:17–5:07 (MUST use B&B!)",
    tagEn: "10-Item Knapsack B&B • Ch4 2", tagVi: "Cái túi 10 đồ vật Nhánh cận!",
    promptEn: "Apply Branch &amp; Bound step-by-step to the 10-item 0-1 Knapsack (PTIT Ch.4 Bài 2 / Bank #66):<br>$\\max 30x_1+19x_2+13x_3+38x_4+20x_5+6x_6+8x_7+19x_8+10x_9+11x_{10}$<br>s.t. $15x_1+12x_2+9x_3+27x_4+15x_5+5x_6+8x_7+20x_8+12x_9+15x_{10} \\le 62$, $x_j\\in\\{0,1\\}$.",
    promptVi: "Giải bài toán Cái túi 0-1 gồm <strong>10 đồ vật</strong> ($b=62$) bằng Nhánh cận — có bảng sắp xếp tỷ lệ, nhật ký DFS đầy đủ &amp; cây phóng to/thu nhỏ click xem từng nút!",
    knapsack: {
      capacity: 62,
      items: [
        {name:"x1",c:30,a:15},{name:"x2",c:19,a:12},{name:"x3",c:13,a:9},{name:"x4",c:38,a:27},{name:"x5",c:20,a:15},
        {name:"x6",c:6,a:5},{name:"x7",c:8,a:8},{name:"x8",c:19,a:20},{name:"x9",c:10,a:12},{name:"x10",c:11,a:15}
      ]
    },
    solEn: [
      "<strong>Step 1 — Verify $c_j/a_j$ descending order (already sorted!):</strong> $2.00 &gt; 1.58 &gt; 1.44 &gt; 1.41 &gt; 1.33 &gt; 1.20 &gt; 1.00 &gt; 0.95 &gt; 0.83 &gt; 0.73$.",
      "<strong>Step 2 — Exact live solver below:</strong> Displays the complete sorted ratio table, every single DFS node trace (value $\\sigma$, remaining weight $w$, upper bound $g$, prune/update reason), zoomable interactive search tree, and the verified exact optimal vector $x^*$ in original order $(x_1,\\dots,x_{10})$!"
    ],
    solVi: [
      "10 đồ vật đã xếp giảm dần theo tỷ lệ $c_j/a_j$ (từ 2.00 xuống 0.73). Bộ giải B&amp;B tự động ở bên dưới xuất đầy đủ: bảng tỷ lệ, <strong>nhật ký DFS từng bước</strong>, <strong>cây tìm kiếm có nút phóng to/thu nhỏ</strong> (bấm từng nút để soi $\\sigma, w, g$), và nghiệm tối ưu chính xác 100%!"
    ]
  },

  // ===================== BANK #67–#68: 6×6 TSP MATRIX REDUCTION (MANDATORY METHOD!) =====================
  {
    id: "b67", num: "#67", ch: 4, teacher: true, teacherRef: "Video 4:17–5:24 (MUST use Reduction!)",
    tagEn: "6×6 TSP Matrix Reduction • Ch4 3", tagVi: "TSP 6×6 Rút gọn ma trận!",
    promptEn: "Solve the 6-city Traveling Salesperson Problem (PTIT Ch.4 Bài 3 / Bank #67) using <strong>Branch &amp; Bound with Matrix Reduction (Little's Algorithm)</strong>.",
    promptVi: "Giải bài toán Người du lịch 6×6 (PTIT Ch.4 Bài 3 / Ngân hàng #67) bằng <strong>kỹ thuật rút gọn ma trận</strong> (click vào từng nút trên cây để xem ma trận rút gọn &amp; hệ số phạt $\\theta(i,j)$!).",
    tspMatrix: [
      [null,31,15,23,10,17],
      [16,null,24,7,12,12],
      [34,3,null,25,54,25],
      [15,20,33,null,50,40],
      [16,10,32,3,null,23],
      [18,20,13,28,21,null]
    ],
    solEn: [
      "<strong>Exact initial reduction:</strong> Row mins $r=(10, 7, 3, 15, 3, 13) \\implies \\sum r = 51$. Subtract rows, then compute column mins $s$ on the reduced matrix.",
      "<strong>Full interactive reduction &amp; search tree below:</strong> Click <em>any</em> node on the zoomable tree (or open in Lab 07) to inspect its exact pre-reduction matrix, row/col mins, post-reduction matrix, all zero penalties $\\theta(i,j)$, and the chain-closing subtour ban! The solver reports the exact optimal tour(s) and cost."
    ],
    solVi: [
      "Trừ dòng ban đầu: $r=(10,7,3,15,3,13), \\sum r=51$. Xem toàn bộ bảng trừ dòng/cột, ma trận phạt $\\theta(i,j)$ và cây phân nhánh phóng to/thu nhỏ ngay bên dưới (hoặc mở <strong>Lab 07</strong> để click soi từng nút!)."
    ]
  },
  {
    id: "b68", num: "#68", ch: 4, teacher: true, teacherRef: "Video 4:17–5:24 (MUST use Reduction!)",
    tagEn: "6×6 TSP Matrix Reduction • Ch4 4", tagVi: "TSP 6×6 Rút gọn ma trận (PTIT tr.92)",
    promptEn: "Solve the 6-city TSP (PTIT Ch.4 pp.92–99 worked example &amp; Bài 4 / Bank #68) using <strong>Branch &amp; Bound with Matrix Reduction</strong>. Find ALL tied optimal tours!",
    promptVi: "Giải bài toán Người du lịch 6×6 (ví dụ mẫu PTIT tr.92–99 &amp; Bài 4 / #68) bằng <strong>kỹ thuật rút gọn ma trận</strong> — có <strong>2 hành trình tối ưu cùng chi phí 104</strong>!",
    tspMatrix: [
      [null,3,93,13,33,9],
      [4,null,77,42,21,16],
      [45,17,null,36,16,28],
      [39,90,80,null,56,7],
      [28,46,88,33,null,25],
      [3,88,18,46,92,null]
    ],
    solEn: [
      "<strong>Exact initial reduction:</strong> Row mins $r = (3, 4, 16, 7, 25, 3) \\implies \\sum r = 58$. Col mins after row reduction: $s = (0, 0, 15, 8, 0, 0) \\implies \\sum s = 23$. Thus <strong>$LB_0 = 58 + 23 = 81$</strong>.",
      "<strong>Two tied optimal tours of cost 104:</strong> <code>1→4→6→3→5→2→1</code> ($13+7+18+16+46+4=104$) AND <code>1→4→6→3→2→5→1</code> ($13+7+18+17+21+28=104$). Click nodes on the zoomable tree below or open <strong>Lab 07</strong> to inspect every reduced matrix &amp; penalty!"
    ],
    solVi: [
      "Rút gọn ban đầu: $\\sum r = 58, \\sum s = 23 \\Rightarrow \\mathbf{LB_0 = 81}$. Lưu ý bài này có <strong>2 hành trình tối ưu đều bằng 104</strong>: <code>1→4→6→3→5→2→1</code> và <code>1→4→6→3→2→5→1</code>! (Sách PTIT tr.99 kết luận 13 nút; nhớ khi thi muốn tìm đủ nghiệm hòa thì cắt khi $LB &gt; \\text{MinCost}$)."
    ]
  }
);
