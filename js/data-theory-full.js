/* ============================================================================
   DM1 Exam Hub — Exhaustive PTIT Textbook Theory (Chapters 1–4)
   + Clearly Labeled Non-Exam Slide Extensions (Ms. Nguyen Kieu Linh, pp.77–85)
   Structure: window.DM1_THEORY[chNum] = { sections: [...], slideExt: [...] }
   ============================================================================ */
window.DM1_THEORY = {
  // ========================= CHAPTER 1 FULL THEORY =========================
  1: {
    sections: [
      {
        id: "ch1-s1",
        num: "1.1",
        titleEn: "Overview of Combinatorics: Four Core Problems",
        titleVi: "Giới thiệu chung: 4 bài toán cơ bản của Tổ hợp",
        bodyEn: `
          <div class="def-box"><strong>Combinatorial Configuration (PTIT p.5):</strong> Distributing elements from finite sets under specified rules. Each valid distribution is a <em>configuration</em>.</div>
          <ul>
            <li><strong>Counting (Ch. 2):</strong> Answers <em>"How many valid configurations exist?"</em> — used in probability and algorithm complexity analysis.</li>
            <li><strong>Enumeration (Ch. 3):</strong> Lists <em>every</em> valid configuration with no duplicates and no omissions (generation &amp; backtracking).</li>
            <li><strong>Optimization (Ch. 4):</strong> Finds the <em>best</em> (min or max) configuration according to an objective function $f(x)$ over feasible set $D$.</li>
            <li><strong>Existence (Ch. 5 — <em>excluded from Ch.1–4 final exam</em>):</strong> Asks whether at least one valid configuration exists (contradiction / Pigeonhole Principle).</li>
          </ul>`,
        bodyVi: `
          <div class="def-box"><strong>Cấu hình tổ hợp (PTIT tr.5):</strong> Một cách phân bố các phần tử hữu hạn thỏa mãn điều kiện đặt ra của bài toán.</div>
          <ul>
            <li><strong>Bài toán đếm (Chương 2):</strong> Trả lời <em>"Có bao nhiêu cấu hình?"</em> — ứng dụng trong xác suất và đánh giá độ phức tạp thuật toán.</li>
            <li><strong>Bài toán liệt kê (Chương 3):</strong> Đưa ra <em>toàn bộ</em> các cấu hình (không trùng lặp, không bỏ sót) bằng phương pháp sinh hoặc quay lui.</li>
            <li><strong>Bài toán tối ưu (Chương 4):</strong> Chọn cấu hình <em>tốt nhất</em> (min/max) theo hàm mục tiêu $f(x)$ trên tập phương án $D$.</li>
            <li><strong>Bài toán tồn tại (Chương 5 — <em>không nằm trong phạm vi thi Ch.1–4</em>):</strong> Kiểm tra xem cấu hình có tồn tại hay không (phản chứng / Dirichlet).</li>
          </ul>`
      },
      {
        id: "ch1-s2",
        num: "1.2.1",
        titleEn: "Propositions & All Six Logical Operators",
        titleVi: "Mệnh đề & 6 phép toán logic cơ bản (Định nghĩa 1–6)",
        bodyEn: `
          <div class="def-box"><strong>Definition (Proposition):</strong> A declarative sentence that is either <strong>True (T)</strong> or <strong>False (F)</strong>, never both. Questions (<em>"What time is it?"</em>), commands (<em>"Think carefully"</em>), and open sentences (<em>"$x+1=2$"</em>) are <strong>not</strong> propositions.</div>
          <p><strong>Operator Precedence (highest → lowest):</strong> $\\neg$ &nbsp;→&nbsp; $\\land$ &nbsp;→&nbsp; $\\lor, \\oplus$ &nbsp;→&nbsp; $\\to$ &nbsp;→&nbsp; $\\leftrightarrow$. Parentheses override precedence.</p>
          <div class="table-wrap"><table class="data-table center">
            <thead><tr><th>$p$</th><th>$q$</th><th>$\\neg p$</th><th>$p \\land q$</th><th>$p \\lor q$</th><th>$p \\oplus q$</th><th>$p \\to q$</th><th>$p \\leftrightarrow q$</th></tr></thead>
            <tbody>
              <tr><td class="val-t">T</td><td class="val-t">T</td><td class="val-f">F</td><td class="val-t">T</td><td class="val-t">T</td><td class="val-f">F</td><td class="val-t">T</td><td class="val-t">T</td></tr>
              <tr><td class="val-t">T</td><td class="val-f">F</td><td class="val-f">F</td><td class="val-f">F</td><td class="val-t">T</td><td class="val-t">T</td><td class="val-f">F</td><td class="val-f">F</td></tr>
              <tr><td class="val-f">F</td><td class="val-t">T</td><td class="val-t">T</td><td class="val-f">F</td><td class="val-t">T</td><td class="val-t">T</td><td class="val-t">T</td><td class="val-f">F</td></tr>
              <tr><td class="val-f">F</td><td class="val-f">F</td><td class="val-t">T</td><td class="val-f">F</td><td class="val-f">F</td><td class="val-f">F</td><td class="val-t">T</td><td class="val-t">T</td></tr>
            </tbody>
          </table></div>
          <ul>
            <li><strong>Negation ($\\neg p$ / $\\overline{p}$):</strong> flips T ↔ F.</li>
            <li><strong>Conjunction ($p \\land q$):</strong> T iff both $p, q$ are T.</li>
            <li><strong>Disjunction ($p \\lor q$):</strong> F iff both $p, q$ are F.</li>
            <li><strong>Exclusive OR ($p \\oplus q$):</strong> T iff <em>exactly one</em> of $p, q$ is T (i.e., $p \\neq q$).</li>
            <li><strong>Implication ($p \\to q$):</strong> F <strong>only</strong> when $p = T$ and $q = F$. ("If $p$ then $q$"; $p$ is hypothesis/sufficient, $q$ is conclusion/necessary.)</li>
            <li><strong>Biconditional ($p \\leftrightarrow q$):</strong> T iff $p$ and $q$ share the same truth value.</li>
          </ul>`,
        bodyVi: `
          <div class="def-box"><strong>Định nghĩa (Mệnh đề):</strong> Câu khẳng định chỉ có thể <strong>Đúng (T)</strong> hoặc <strong>Sai (F)</strong>. Câu hỏi, mệnh lệnh và câu chứa biến tự do (<em>"$x+1=2$"</em>) <strong>không</strong> phải mệnh đề.</div>
          <p><strong>Thứ tự ưu tiên (cao → thấp):</strong> $\\neg$ &nbsp;→&nbsp; $\\land$ &nbsp;→&nbsp; $\\lor, \\oplus$ &nbsp;→&nbsp; $\\to$ &nbsp;→&nbsp; $\\leftrightarrow$. Phép tính trong ngoặc ưu tiên trước.</p>
          <p>Ghi nhớ nhanh 6 phép toán (Bảng 1.1 PTIT tr.7):</p>
          <ul>
            <li><strong>Phủ định ($\\neg p$):</strong> đảo T ↔ F.</li>
            <li><strong>Hội ($p \\land q$):</strong> chỉ T khi cả hai cùng T.</li>
            <li><strong>Tuyển ($p \\lor q$):</strong> chỉ F khi cả hai cùng F.</li>
            <li><strong>Tuyển loại ($p \\oplus q$):</strong> T khi $p, q$ <em>khác nhau</em>.</li>
            <li><strong>Kéo theo ($p \\to q$):</strong> duy nhất F khi <strong>$p=T, q=F$</strong>! (Lưu ý $F\\to T$ và $F\\to F$ đều T.)</li>
            <li><strong>Tương đương ($p \\leftrightarrow q$):</strong> T khi $p, q$ cùng giá trị chân lý.</li>
          </ul>`
      },
      {
        id: "ch1-s3",
        num: "1.2.2",
        titleEn: "Tautologies, Contradictions & All Logical Equivalence Laws",
        titleVi: "Hằng đúng, Mâu thuẫn & Bảng đầy đủ Luật tương đương logic (Bảng 1.4)",
        bodyEn: `
          <div class="def-box"><strong>Definitions 7–8 (PTIT p.7–8):</strong> A compound proposition is a <strong>Tautology</strong> (hằng đúng) if it is T on every row, a <strong>Contradiction</strong> (mâu thuẫn) if F on every row, and a <strong>Contingency</strong> otherwise. Two formulas $A, B$ are <strong>logically equivalent</strong> ($A \\equiv B$ or $A \\Leftrightarrow B$) iff $A \\leftrightarrow B$ is a tautology (identical truth columns).</div>
          <div class="table-wrap"><table class="data-table">
            <thead><tr><th>Law Name</th><th>Equivalence(s)</th></tr></thead>
            <tbody>
              <tr><td class="fw-700">Identity (Đồng nhất)</td><td>$p \\land T \\equiv p$, &nbsp; $p \\lor F \\equiv p$</td></tr>
              <tr><td class="fw-700">Domination (Nuốt)</td><td>$p \\lor T \\equiv T$, &nbsp; $p \\land F \\equiv F$</td></tr>
              <tr><td class="fw-700">Idempotent (Lũy đẳng)</td><td>$p \\lor p \\equiv p$, &nbsp; $p \\land p \\equiv p$</td></tr>
              <tr><td class="fw-700">Double Negation (Phủ định kép)</td><td>$\\neg(\\neg p) \\equiv p$</td></tr>
              <tr><td class="fw-700">Commutative (Giao hoán)</td><td>$p \\lor q \\equiv q \\lor p$, &nbsp; $p \\land q \\equiv q \\land p$</td></tr>
              <tr><td class="fw-700">Associative (Kết hợp)</td><td>$(p \\lor q) \\lor r \\equiv p \\lor (q \\lor r)$, &nbsp; $(p \\land q) \\land r \\equiv p \\land (q \\land r)$</td></tr>
              <tr><td class="fw-700">Distributive (Phân phối)</td><td>$p \\lor (q \\land r) \\equiv (p \\lor q) \\land (p \\lor r)$, &nbsp; $p \\land (q \\lor r) \\equiv (p \\land q) \\lor (p \\land r)$</td></tr>
              <tr><td class="fw-700">De Morgan</td><td>$\\neg(p \\land q) \\equiv \\neg p \\lor \\neg q$, &nbsp; $\\neg(p \\lor q) \\equiv \\neg p \\land \\neg q$</td></tr>
              <tr><td class="fw-700">Absorption (Hấp thụ)</td><td>$p \\lor (p \\land q) \\equiv p$, &nbsp; $p \\land (p \\lor q) \\equiv p$</td></tr>
              <tr><td class="fw-700">Negation / Complement (Bù)</td><td>$p \\lor \\neg p \\equiv T$, &nbsp; $p \\land \\neg p \\equiv F$</td></tr>
              <tr><td class="fw-700">Implication (Kéo theo)</td><td>$p \\to q \\equiv \\neg p \\lor q \\equiv \\neg q \\to \\neg p$ &nbsp;|&nbsp; $\\neg(p \\to q) \\equiv p \\land \\neg q$</td></tr>
              <tr><td class="fw-700">Biconditional &amp; XOR</td><td>$p \\leftrightarrow q \\equiv (p \\to q) \\land (q \\to p) \\equiv (p \\land q) \\lor (\\neg p \\land \\neg q) \\equiv \\neg(p \\oplus q)$</td></tr>
            </tbody>
          </table></div>
          <div class="eg-box"><strong>PTIT p.9 Worked Proof:</strong> Show $\\neg(p \\lor (\\neg p \\land q)) \\equiv \\neg p \\land \\neg q$.<br>
            $\\neg(p \\lor (\\neg p \\land q)) \\equiv \\neg p \\land \\neg(\\neg p \\land q)$ <span class="law-tag">De Morgan</span><br>
            $\\equiv \\neg p \\land (\\neg\\neg p \\lor \\neg q)$ <span class="law-tag">De Morgan</span><br>
            $\\equiv \\neg p \\land (p \\lor \\neg q)$ <span class="law-tag">Double Neg</span><br>
            $\\equiv (\\neg p \\land p) \\lor (\\neg p \\land \\neg q)$ <span class="law-tag">Distributive</span><br>
            $\\equiv F \\lor (\\neg p \\land \\neg q)$ <span class="law-tag">Negation</span> $\\equiv \\neg p \\land \\neg q$ <span class="law-tag">Identity</span>.</div>`,
        bodyVi: `
          <div class="def-box"><strong>Định nghĩa 7–8 (PTIT tr.7–8):</strong> Mệnh đề luôn đúng = <strong>Hằng đúng (Tautology)</strong>; luôn sai = <strong>Mâu thuẫn (Contradiction)</strong>; vừa có T vừa có F = <strong>Khả thỏa/Tiếp liên</strong>. Hai công thức $A, B$ tương đương ($A \\equiv B$) khi và chỉ khi $A \\leftrightarrow B$ là hằng đúng.</div>
          <p><strong>Quy tắc vàng khi chứng minh "không dùng bảng chân lý":</strong> Mọi dòng biến đổi đều nên ghi tên luật áp dụng bên phải (Identity, Domination, De Morgan, Distributive, Absorption, Negation...) để không bị trừ điểm trình bày.</p>
          <p><strong>Chứng minh mẫu tr.9 PTIT:</strong> $\\neg(p \\lor (\\neg p \\land q)) \\equiv \\neg p \\land (p \\lor \\neg q) \\equiv (\\neg p \\land p) \\lor (\\neg p \\land \\neg q) \\equiv F \\lor (\\neg p \\land \\neg q) \\equiv \\neg p \\land \\neg q$.</p>`,
        calloutEn: "<strong>PTIT p.9 Table 1.4 Errata:</strong> The printed Identity row mistakenly says $p \\land F \\equiv p$! The true Identity laws are $p \\land T \\equiv p$ and $p \\lor F \\equiv p$ (whereas $p \\land F \\equiv F$ is Domination).",
        calloutVi: "<strong>Lỗi in giáo trình PTIT tr.9 (Bảng 1.4):</strong> Dòng Luật đồng nhất in nhầm $p \\land F \\Leftrightarrow p$. Đúng phải là $p \\lor F \\equiv p$ (còn $p \\land F \\equiv F$ thuộc Luật nuốt)."
      },
      {
        id: "ch1-s4",
        num: "1.2.3",
        titleEn: "Conjunctive Normal Form (CNF) — 3-Step Conversion",
        titleVi: "Dạng chuẩn tắc hội (CNF) — Quy trình 3 bước",
        bodyEn: `
          <div class="def-box"><strong>CNF:</strong> A conjunction ($\\land$) of clauses, where each clause is a disjunction ($\\lor$) of literals ($p$ or $\\neg p$). Example: $(\\neg p \\lor q \\lor r) \\land (\\neg p \\lor q \\lor s)$.</div>
          <ol>
            <li>Eliminate $\\to$ via $p \\to q \\equiv \\neg p \\lor q$ (and $\\leftrightarrow$ via $(\\neg p \\lor q) \\land (\\neg q \\lor p)$).</li>
            <li>Push all $\\neg$ inward onto single variables using De Morgan and $\\neg\\neg p \\equiv p$.</li>
            <li>Apply Distributive law $A \\lor (B \\land C) \\equiv (A \\lor B) \\land (A \\lor C)$ repeatedly until the outer connective is $\\land$.</li>
          </ol>
          <div class="eg-box"><strong>PTIT p.10 Example (also Mock Exam SET 03 P1a!):</strong> Convert $(p \\to q) \\lor \\neg(r \\lor \\neg s)$ to CNF:<br>
          Step 1: $(\\neg p \\lor q) \\lor \\neg(r \\lor \\neg s)$ <span class="law-tag">Implication</span><br>
          Step 2: $(\\neg p \\lor q) \\lor (\\neg r \\land \\neg\\neg s) \\equiv (\\neg p \\lor q) \\lor (\\neg r \\land s)$ <span class="law-tag">De Morgan + Double Neg</span><br>
          Step 3: <strong>$(\\neg p \\lor q \\lor \\neg r) \\land (\\neg p \\lor q \\lor s)$</strong> <span class="law-tag">Distributive</span>.</div>`,
        bodyVi: `
          <div class="def-box"><strong>Dạng chuẩn hội (CNF):</strong> Phép <strong>HỘI ($\\land$)</strong> của các mệnh đề tuyển ($\\lor$) các biến đơn hoặc phủ định của biến đơn.</div>
          <ol>
            <li>Khử hết $\\to$ (thay $p\\to q \\equiv \\neg p\\lor q$) và $\\leftrightarrow$.</li>
            <li>Đẩy $\\neg$ vào sát biến đơn bằng De Morgan và phủ định kép.</li>
            <li>Phân phối $\\lor$ qua $\\land$: $A \\lor (B \\land C) \\equiv (A \\lor B) \\land (A \\lor C)$ cho đến khi lớp ngoài cùng là $\\land$.</li>
          </ol>`
      },
      {
        id: "ch1-s5",
        num: "1.3",
        titleEn: "Predicates, Quantifiers & Translating Natural Language",
        titleVi: "Vị từ, Lượng từ & Dịch câu tự nhiên",
        bodyEn: `
          <div class="def-box"><strong>Predicate $P(x)$:</strong> A statement containing variable(s) on a domain $M$. It becomes a proposition when assigned a value (e.g. $Q(5,4,3): 5^2=4^2+3^2$ is T; $Q(3,2,1)$ is F) or bound by quantifiers.</div>
          <div class="table-wrap"><table class="data-table">
            <thead><tr><th>Statement</th><th>True when...</th><th>False when...</th><th>Negation</th></tr></thead>
            <tbody>
              <tr><td>$\\forall x\\, P(x)$</td><td>$P(x)$ is T for <strong>every</strong> $x \\in M$</td><td>Exists 1 counterexample $x$ with $P(x)=F$</td><td>$\\exists x\\, \\neg P(x)$</td></tr>
              <tr><td>$\\exists x\\, P(x)$</td><td>Exists at least 1 $x \\in M$ with $P(x)=T$</td><td>$P(x)$ is F for <strong>every</strong> $x \\in M$</td><td>$\\forall x\\, \\neg P(x)$</td></tr>
            </tbody>
          </table></div>
          <ul>
            <li><strong>Prime polynomial example (PTIT p.11):</strong> $P(x) = \\text{\"x² + x + 41 is prime\"}$ is True for all $x \\in [0..39]$, but <strong>False</strong> over $\\mathbb{N}$ (counterexample $x = 40 \\implies 41^2$).</li>
            <li><strong>Nested quantifier order matters!</strong> $\\forall x \\in \\mathbb{R},\\, \\exists y \\in \\mathbb{R},\\, (x+y=0)$ is <strong>True</strong> (pick $y=-x$), while $\\exists y \\in \\mathbb{R},\\, \\forall x \\in \\mathbb{R},\\, (x+y=0)$ is <strong>False</strong>.</li>
            <li><strong>PTIT p.12 Translation:</strong> <em>"There is a student $x$ in this class who has visited all rooms $z$ of at least one building $y$ in the dorm"</em> $\\implies \\exists x\\, \\exists y\\, \\forall z\\, (P(z,y) \\to Q(x,z))$.</li>
          </ul>`,
        bodyVi: `
          <p><strong>Vị từ $P(x)$</strong> trở thành mệnh đề khi thay giá trị cụ thể hoặc gắn lượng từ $\\forall$ (với mọi), $\\exists$ (tồn tại).</p>
          <ul>
            <li><strong>Phủ định lượng từ:</strong> $\\neg(\\forall x\\,P(x)) \\equiv \\exists x\\,\\neg P(x)$ và $\\neg(\\exists x\\,P(x)) \\equiv \\forall x\\,\\neg P(x)$.</li>
            <li><strong>Ví dụ phản ví dụ kinh điển (PTIT tr.11):</strong> $P(x): x^2+x+41$ nguyên tố — Đúng trên $[0..39]$, nhưng Sai trên $\\mathbb{N}$ vì $x=40$ cho $41^2=1681$.</li>
            <li><strong>Thứ tự $\\forall, \\exists$ không giao hoán:</strong> $\\forall x\\,\\exists y\\,(x+y=0)$ Đúng, nhưng $\\exists y\\,\\forall x\\,(x+y=0)$ Sai!</li>
          </ul>`
      },
      {
        id: "ch1-s6",
        num: "1.4",
        titleEn: "Bitwise Operations & Binary Arithmetic Algorithms",
        titleVi: "Phép toán bit & Thuật toán cộng/nhân nhị phân",
        bodyEn: `
          <p>Assign <code>T = 1</code>, <code>F = 0</code>. On two equal-length bit strings $A, B$, perform bitwise AND, OR, XOR independently at every column. Example (PTIT p.13): <code>01101 10110</code> and <code>11000 11101</code> → AND = <code>01000 10100</code>, OR = <code>11101 11111</code>, XOR = <code>10101 01011</code>.</p>
          <div class="eg-box"><strong>Binary Addition (PTIT p.13–14):</strong> $a = (1110)_2 = 14,\\ b = (1011)_2 = 11$.<br>
            $j=0$: $0+1+0 = 0\\cdot 2 + 1 \\implies c_0=0, s_0=1$ &nbsp;|&nbsp; $j=1$: $1+1+0 = 1\\cdot 2 + 0 \\implies c_1=1, s_1=0$<br>
            $j=2$: $1+0+1 = 1\\cdot 2 + 0 \\implies c_2=1, s_2=0$ &nbsp;|&nbsp; $j=3$: $1+1+1 = 1\\cdot 2 + 1 \\implies c_3=1, s_3=1$<br>
            $s_4 = c_3 = 1 \\implies a+b = (11001)_2 = 25$. Time complexity: $O(n)$ bit additions.</div>
          <div class="eg-box"><strong>Binary Multiplication (PTIT p.14–15):</strong> $a = (110)_2 = 6,\\ b = (101)_2 = 5$.<br>
            Partial products: $c_0 = 110 \\cdot 2^0 = 110$; $c_1 = 0$; $c_2 = 110 \\cdot 2^2 = 11000$. Sum: $110 + 11000 = (11110)_2 = 30$. Time complexity: $O(n^2)$ bit operations (improved to $O(n^{\\log_2 3})$ by Karatsuba in Ch.2.5!).</div>`,
        bodyVi: `
          <p>Ánh xạ <code>T = 1, F = 0</code>. Các phép AND, OR, XOR xử lý độc lập từng cột bit.</p>
          <p><strong>Cộng nhị phân:</strong> từ phải sang trái kèm bit nhớ $c$: $a_j+b_j+c = 2d+s_j$. Độ phức tạp $O(n)$.</p>
          <p><strong>Nhân nhị phân:</strong> tạo tích riêng dịch trái $j$ bit khi $b_j=1$ rồi cộng dồn. Độ phức tạp $O(n^2)$ (có thể giảm xuống $O(n^{\\log_2 3})$ bằng chia để trị Karatsuba ở mục 2.5).</p>`,
        calloutEn: "<strong>PTIT p.13 Table 1.5 Errata:</strong> The printed textbook writes <code>A = 13 = 1100</code>. In binary, <code>13 = (1101)₂</code> and <code>12 = (1100)₂</code>!",
        calloutVi: "<strong>Lỗi in PTIT tr.13 (Bảng 1.5):</strong> Sách in nhầm <code>A = 13 = 1100</code>. Đúng phải là <code>13 = (1101)₂</code> (còn <code>1100</code> là 12)."
      },
      {
        id: "ch1-s7",
        num: "1.5–1.6",
        titleEn: "Set Theory, Identities (Table 1.6) & Bit-String Sets",
        titleVi: "Lý thuyết tập hợp, Hằng đẳng thức & Biểu diễn xâu bit",
        bodyEn: `
          <div class="def-box"><strong>Core Definitions (PTIT p.15–17):</strong> $A \\subseteq B \\iff \\forall x(x \\in A \\to x \\in B)$; $A = B \\iff (A \\subseteq B \\land B \\subseteq A)$; Power set $\\mathcal{P}(S)$ has $|\\mathcal{P}(S)| = 2^{|S|}$; Cartesian product $A \\times B = \\{(a,b) \\mid a \\in A, b \\in B\\}$ has $|A \\times B| = |A|\\cdot |B|$.</div>
          <ul>
            <li><strong>Operations:</strong> $A \\cup B = \\{x \\mid x\\in A \\lor x\\in B\\}$; $A \\cap B = \\{x \\mid x\\in A \\land x\\in B\\}$; $A - B = A \\cap \\overline{B} = \\{x \\mid x\\in A \\land x\\notin B\\}$; $A \\oplus B = (A-B)\\cup(B-A)$.</li>
            <li><strong>Set Identities (Isomorphic to Propositional Logic!):</strong> Identity ($A\\cup\\emptyset=A,\\ A\\cap U=A$); Domination ($A\\cup U=U,\\ A\\cap\\emptyset=\\emptyset$); Idempotent; Double Complement ($\\overline{\\overline{A}}=A$); Commutative; Associative; Distributive ($A\\cup(B\\cap C)=(A\\cup B)\\cap(A\\cup C)$, $A\\cap(B\\cup C)=(A\\cap B)\\cup(A\\cap C)$); De Morgan ($\\overline{A\\cap B}=\\overline{A}\\cup\\overline{B}$, $\\overline{A\\cup B}=\\overline{A}\\cap\\overline{B}$).</li>
            <li><strong>Bit-String Representation (PTIT p.18–19):</strong> Fix ordered universe $U = \\{1,2,\\dots,10\\}$. Odds $A = \\{1,3,5,7,9\\} \\to$ <code>1010101010</code>; Evens $B = \\{2,4,6,8,10\\} \\to$ <code>0101010101</code>; $C = \\{1,2,3,4\\} \\to$ <code>1111000000</code>. Then $A\\cup B =$ OR = <code>1111111111</code> $= U$, $A\\cap C =$ AND = <code>1010000000</code> $= \\{1,3\\}$.</li>
          </ul>`,
        bodyVi: `
          <p><strong>Đại số tập hợp đẳng cấu với đại số logic:</strong> $\\cup \\leftrightarrow \\lor$, $\\cap \\leftrightarrow \\land$, $\\overline{A} \\leftrightarrow \\neg p$, $\\emptyset \\leftrightarrow F$, $U \\leftrightarrow T$. Nhớ $A - B = A \\cap \\overline{B}$.</p>
          <p><strong>Biểu diễn xâu bit:</strong> Cố định thứ tự $U = \\{a_1,\\dots,a_n\\}$; bit $i = 1 \\iff a_i \\in A$. Phép hợp = OR, giao = AND, bù = NOT, hiệu đối xứng = XOR.</p>`,
        calloutEn: "<strong>PTIT p.16–18 Errata:</strong> (1) p.16 Def. 2 prints $A\\cup B$ instead of $A\\cap B$; (2) p.17 Table 1.6 prints $A\\cap\\emptyset = A$ (should be $\\emptyset$); (3) p.18 prints $A\\cup(B\\cap C)=(A\\cup B)\\cup(A\\cap C)$ (should be $(A\\cup B)\\cap(A\\cup C)$) and $A\\cap(B\\cup C)=(A\\cup B)\\cap(A\\cup C)$ (should be $(A\\cap B)\\cup(A\\cap C)$).",
        calloutVi: "<strong>Lỗi in PTIT tr.16–18:</strong> Tr.16 ĐN2 in nhầm $A\\cup B$ thay vì $A\\cap B$; tr.17 Bảng 1.6 in nhầm $A\\cap\\emptyset=A$ (đúng là $\\emptyset$); tr.18 sai dấu cả 2 dòng luật phân phối."
      }
    ],
    slideExt: []
  },

  // ========================= CHAPTER 2 FULL THEORY =========================
  2: {
    sections: [
      {
        id: "ch2-s1",
        num: "2.1",
        titleEn: "Sum Rule & Product Rule (with Set & Loop Forms)",
        titleVi: "Nguyên lý cộng & Nguyên lý nhân (PTIT tr.21–24)",
        bodyEn: `
          <div class="thm-box"><strong>Sum Rule:</strong> If tasks $T_1, \\dots, T_m$ can be performed in $n_1, \\dots, n_m$ ways and no two can occur simultaneously (pairwise disjoint sets $A_i \\cap A_j = \\emptyset$), there are $n_1 + n_2 + \\dots + n_m$ ways to do <em>one</em> task. Sequential non-nested loops add up: $k = n_1 + \\dots + n_m$.</div>
          <div class="thm-box"><strong>Product Rule:</strong> If a task splits into $m$ sequential stages with $n_1, \\dots, n_m$ choices at each stage ($|A_1 \\times \\dots \\times A_m| = \\prod |A_i|$), total ways $= n_1 \\cdot n_2 \\cdots n_m$. Nested loops multiply: $k = n_1 \\cdot n_2 \\cdots n_m$.</div>
          <ul>
            <li><strong>Bit strings of length $n$:</strong> $2^n$ (each bit has 2 choices).</li>
            <li><strong>Injective (one-to-one) functions $A \\to B$ ($|A|=m, |B|=n$):</strong> $0$ if $m>n$; otherwise $n(n-1)\\cdots(n-m+1) = P(n,m)$.</li>
            <li><strong>North American phone numbers (PTIT p.23–24):</strong> <code>NYX-NNX-XXXX</code> ($N\\in[2..9], Y\\in\\{0,1\\}, X\\in[0..9]$) gives $8\\cdot 2\\cdot 10\\cdot 8^2\\cdot 10^5 = 1{,}024\\times 10^6$; <code>NXX-NXX-XXXX</code> gives $8^2\\cdot 10^8 = 64\\times 10^8$.</li>
            <li><strong>Number of subsets of $S$:</strong> Bijection with length-$|S|$ bit strings gives $|\\mathcal{P}(S)| = 2^{|S|}$.</li>
          </ul>`,
        bodyVi: `
          <p><strong>Nguyên lý cộng (OR rời nhau):</strong> $N(A_1 \\cup \\dots \\cup A_m) = \\sum N(A_i)$. Vòng <code>for</code> nối tiếp nhau thì <em>cộng</em>.</p>
          <p><strong>Nguyên lý nhân (AND nối tiếp):</strong> $N(A_1 \\times \\dots \\times A_m) = \\prod N(A_i)$. Vòng <code>for</code> lồng nhau thì <em>nhân</em> (lưu ý sách PTIT tr.23 gõ nhầm dấu cộng ở dòng giải thích vòng lặp lồng nhau!).</p>`
      },
      {
        id: "ch2-s2",
        num: "2.2",
        titleEn: "Principle of Inclusion-Exclusion (PIE) & Derangements Dₙ",
        titleVi: "Nguyên lý bù trừ & Bài toán bỏ thư / Mất thứ tự Dₙ (PTIT tr.24–26)",
        bodyEn: `
          <div class="thm-box"><strong>General PIE Theorem:</strong> For finite sets $A_1, \\dots, A_m$:<br>
            $$N(A_1 \\cup \\dots \\cup A_m) = N_1 - N_2 + N_3 - \\dots + (-1)^{m-1} N_m$$
            where $N_k = \\sum_{1\\le i_1 < \\dots < i_k \\le m} N(A_{i_1} \\cap \\dots \\cap A_{i_k})$.</div>
          <p><strong>2-set &amp; 3-set forms:</strong> $|A\\cup B| = |A|+|B|-|A\\cap B|$; &nbsp; $|A\\cup B\\cup C| = |A|+|B|+|C| - |A\\cap B| - |A\\cap C| - |B\\cap C| + |A\\cap B\\cap C|$.</p>
          <p><strong>Exclusive-OR (\"A or B, NOT both\"):</strong> $|A| + |B| - 2|A\\cap B|$ (subtract intersection <strong>twice</strong>!).</p>
          <div class="eg-box"><strong>PTIT p.25 Example 4 (integers in $[1..10000]$ not divisible by 3, 4, or 7):</strong> $N_1 = 3333+2500+1428 = 7261$; $N_2 = \\lfloor 10000/12\\rfloor + \\lfloor 10000/21\\rfloor + \\lfloor 10000/28\\rfloor = 833+476+357 = 1666$; $N_3 = \\lfloor 10000/84\\rfloor = 119$. Union $= 7261-1666+119 = 5714$. Complement $= 10000 - 5714 = \\mathbf{4286}$.</div>
          <div class="thm-box"><strong>Derangements $D_n$ (Hat-check / Letters &amp; Envelopes, p.26 &amp; p.32–33):</strong> Permutations with $a_i \\neq i$ for all $i$:<br>
            $$D_n = n!\\left(1 - \\frac{1}{1!} + \\frac{1}{2!} - \\frac{1}{3!} + \\dots + \\frac{(-1)^n}{n!}\\right) \\approx \\frac{n!}{e}, \\qquad D_n = (n-1)(D_{n-1} + D_{n-2}),\\ D_0=1, D_1=0, D_2=1.$$</div>
          <div class="table-wrap"><table class="data-table center">
            <thead><tr><th>$n$</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th></tr></thead>
            <tbody><tr><th>$D_n$</th><td>1</td><td>0</td><td>1</td><td>2</td><td>9</td><td>44</td><td>265</td><td><strong>1854</strong></td><td>14833</td><td>133496</td><td>1334961</td></tr></tbody>
          </table></div>`,
        bodyVi: `
          <p><strong>Nguyên lý bù trừ:</strong> cộng tổng từng tập ($N_1$), trừ giao đôi ($N_2$), cộng giao ba ($N_3$), đan dấu tới $N_m$. Nếu hỏi <em>"không chia hết cho số nào"</em> thì lấy $|U| - |\\cup A_i|$. Nếu hỏi <em>"chia hết cho A hoặc B nhưng không cả hai"</em> thì trừ giao <strong>2 lần</strong>.</p>
          <p><strong>Số mất thứ tự $D_n$:</strong> hoán vị không có điểm cố định nào ($a_i \\neq i$). Thuộc cả 2 công thức (khai triển bù trừ và truy hồi $D_n = (n-1)(D_{n-1}+D_{n-2})$) vì rất hay hỏi trong thi!</p>`,
        calloutEn: "<strong>PTIT p.26–27 Errata:</strong> (1) p.26 prints <code>1000 - N(A∪B∪C) = 7261 - 1666 + 119 = 4286</code> (typo: should be <code>10000 - 5714 = 4286</code>); (2) p.27 Table prints <code>D₇ = 1845</code> (true: <strong>1854</strong>, correct on p.33) and <code>D₁₁ = 4890741</code> (true: <strong>14,684,570</strong>).",
        calloutVi: "<strong>Lỗi in PTIT tr.26–27:</strong> Tr.26 thiếu số 0 và viết tắt phép trừ; bảng tr.27 in nhầm $D_7 = 1845$ (đúng là <strong>1854</strong>) và $D_{11} = 4890741$ (đúng là <strong>14684570</strong>)."
      },
      {
        id: "ch2-s3",
        num: "2.3",
        titleEn: "Permutations, Combinations & Stars and Bars (with/without repetition)",
        titleVi: "Chỉnh hợp, Hoán vị, Tổ hợp & Tổ hợp lặp (PTIT tr.27–31)",
        bodyEn: `
          <div class="table-wrap"><table class="data-table">
            <thead><tr><th>Structure</th><th>Ordered?</th><th>Repeat?</th><th>Formula</th><th>Classic Example</th></tr></thead>
            <tbody>
              <tr><td>$k$-Perm w/ repetition</td><td>Yes</td><td>Yes</td><td>$n^k$</td><td>Length-$k$ words from $n$ letters</td></tr>
              <tr><td>$k$-Perm $P(n,k)$</td><td>Yes</td><td>No</td><td>$\\frac{n!}{(n-k)!}$</td><td>Gold/Silver/Bronze from $n$ runners</td></tr>
              <tr><td>Permutation $P(n,n)$</td><td>Yes</td><td>No</td><td>$n!$</td><td>$n$ people in a line; TSP $(n-1)!$</td></tr>
              <tr><td>Multiset Perm (anagram)</td><td>Yes</td><td>Fixed counts</td><td>$\\frac{n!}{n_1!n_2!\\cdots n_r!}$</td><td>Rearranging <code>LEVEL</code>: $5!/(2!2!1!)=30$</td></tr>
              <tr><td>Combination $C(n,k)$</td><td>No</td><td>No</td><td>$\\binom{n}{k}=\\frac{n!}{k!(n-k)!}$</td><td>Committees, subsets, round-robin $C(n,2)$</td></tr>
              <tr><td><strong>Comb w/ repetition</strong></td><td>No</td><td>Yes</td><td>$K(n,k)=C(n+k-1,k)$</td><td>$x_1+\\dots+x_n=k,\\ x_i\\in\\mathbb{Z}_{\\ge 0}$</td></tr>
            </tbody>
          </table></div>
          <p><strong>Binomial Theorem &amp; Pascal's Identity (PTIT p.29–30):</strong> $C(n,k)=C(n,n-k)$, $C(n,k)=C(n-1,k-1)+C(n-1,k)$, $(x+y)^n = \\sum_{k=0}^n C(n,k)x^{n-k}y^k$, $\\sum_{k=0}^n C(n,k) = 2^n$.</p>
          <div class="thm-box"><strong>Core Exam Skill — Stars &amp; Bars with Bounds (PTIT p.30–31, Bank #34–37, #54, #61, #63):</strong><br>
            1. <strong>Lower bounds $x_i \\ge l_i$:</strong> Substitute $y_i = x_i - l_i \\ge 0 \\implies \\sum_{i=1}^n y_i = k - \\sum l_i = k'$. Count is $\\binom{n+k'-1}{k'}$ (or 0 if $k'&lt;0$).<br>
            2. <strong>Upper bounds $x_i \\le u_i$:</strong> After shifting lower bounds so $0 \\le y_i \\le u'_i$ ($u'_i = u_i - l_i$), let $B_i$ be the forbidden event $y_i \\ge u'_i + 1$. By PIE:<br>
            $$\\text{Ans} = |U| - \\sum |B_i| + \\sum |B_i \\cap B_j| - \\dots$$
            where $|B_i| = \\binom{n + (k' - (u'_i+1)) - 1}{k' - (u'_i+1)}$ (equals 0 whenever the remaining sum is negative!).</div>`,
        bodyVi: `
          <p><strong>Mẹo phân biệt nhanh:</strong> Có quan trọng thứ tự → Chỉnh hợp/Hoán vị. Không quan trọng thứ tự → Tổ hợp. Chọn có lặp hoặc giải phương trình nghiệm nguyên không âm $x_1+\\dots+x_n=k$ → <strong>Tổ hợp lặp $C(n+k-1, k)$</strong> (nhớ $n$ = số ẩn/số loại, $k$ = tổng/số phần tử chọn!).</p>
          <p><strong>Quy trình giải nhanh bài có cả cận dưới &amp; cận trên (Bank #34–37, #54, #61, #63):</strong><br>
            (1) Đặt $y_i = x_i - l_i \\ge 0$ để khử hết cận dưới → tính tổng mới $k' = k - \\sum l_i$, cận trên mới $u'_i = u_i - l_i$.<br>
            (2) Tính $|U| = C(n+k'-1, k')$.<br>
            (3) Với mỗi biến có cận trên $y_i \\le u'_i$, xét biến cố xấu $B_i: y_i \\ge u'_i + 1$, áp dụng bù trừ $|U| - \\sum |B_i| + \\sum |B_i \\cap B_j| - \\dots$ (lưu ý giao nào có tổng còn lại âm thì bằng 0).</p>`
      },
      {
        id: "ch2-s4",
        num: "2.4",
        titleEn: "Linear Homogeneous Recurrence Relations (Order 1, 2, 3, k + Complex Roots)",
        titleVi: "Giải hệ thức truy hồi tuyến tính thuần nhất hệ số hằng (PTIT tr.31–38)",
        bodyEn: `
          <div class="def-box"><strong>Order-$k$ Linear Homogeneous Recurrence (constant coeffs):</strong> $a_n = c_1 a_{n-1} + c_2 a_{n-2} + \\dots + c_k a_{n-k}$ ($c_k \\neq 0$). Substituting $a_n = r^n$ yields the <strong>characteristic equation</strong>:<br>
            $$r^k - c_1 r^{k-1} - c_2 r^{k-2} - \\dots - c_{k-1}r - c_k = 0.$$</div>
          <ul>
            <li><strong>Theorem 1 (Distinct real roots $r_1 \\neq r_2$):</strong> $a_n = \\alpha_1 r_1^n + \\alpha_2 r_2^n$. <em>(Proof p.34–35: both directions ⇒ and ⇐ via substituting $r_i^2 = c_1r_i+c_2$ and unique $2\\times 2$ determinant $r_2-r_1 \\neq 0$.)</em></li>
            <li><strong>Theorem 2 (Repeated root $r_0$ of mult. 2):</strong> $a_n = (\\alpha_1 + \\alpha_2 n)r_0^n$. (For multiplicity $m$: $(\\alpha_1 + \\alpha_2 n + \\dots + \\alpha_m n^{m-1})r_0^n$.)</li>
            <li><strong>Theorem 3 (Complex conjugate roots $r_{1,2} = \\rho(\\cos\\theta \\pm i\\sin\\theta)$):</strong> $a_n = \\rho^n(\\alpha_1 \\cos n\\theta + \\alpha_2 \\sin n\\theta)$.</li>
            <li><strong>Theorem 4 (General order $k$, distinct roots):</strong> $a_n = \\alpha_1 r_1^n + \\alpha_2 r_2^n + \\dots + \\alpha_k r_k^n$. Solve the $k \\times k$ linear system from $a_0, \\dots, a_{k-1}$.</li>
            <li><strong>Binet's Fibonacci Formula (p.35–36):</strong> $f_n = f_{n-1}+f_{n-2},\\ f_0=0,f_1=1 \\implies f_n = \\frac{1}{\\sqrt{5}}\\left[\\left(\\frac{1+\\sqrt{5}}{2}\\right)^n - \\left(\\frac{1-\\sqrt{5}}{2}\\right)^n\\right]$.</li>
            <li><strong>Non-homogeneous extension ($a_n = c_1 a_{n-1} + f(n)$ — Bank #49a–52a):</strong> General solution $= a_n^{(h)} + a_n^{(p)}$ (or telescope/unroll directly for $c_1=1$!). Try constant $A$ if $f(n)$ is const; $An+B$ if linear; $A\\cdot d^n$ if $d^n$ (multiply by $n$ if $d$ is already a characteristic root).</li>
          </ul>`,
        bodyVi: `
          <p><strong>4 trường hợp nghiệm PTĐT $r^k - c_1r^{k-1} - \\dots - c_k = 0$:</strong></p>
          <ol>
            <li>Nghiệm thực phân biệt: $\\sum \\alpha_i r_i^n$.</li>
            <li>Nghiệm kép $r_0$ (bội $m$): $(\\alpha_1 + \\alpha_2 n + \\dots + \\alpha_m n^{m-1})r_0^n$.</li>
            <li>Nghiệm phức liên hợp $\\rho(\\cos\\theta \\pm i\\sin\\theta)$: $\\rho^n(\\alpha_1\\cos n\\theta + \\alpha_2\\sin n\\theta)$.</li>
            <li>Bậc $k$ nghiệm phân biệt: $\\alpha_1r_1^n + \\dots + \\alpha_kr_k^n$ (dùng $k$ điều kiện đầu giải hệ $k\\times k$).</li>
          </ol>
          <p><strong>Mẹo sống còn:</strong> Luôn thử lại $a_2$ (bậc 2) hoặc $a_3$ (bậc 3) bằng cả công thức truy hồi gốc lẫn công thức tường minh!</p>`,
        calloutEn: "<strong>PTIT p.34–38 Errata (4 typos!):</strong> (1) p.34 Thm.1 prints $+c_2$ (should be $-c_2$); (2) p.36 Ex.3 prints $r^2-6r-9=0$ (should be $+9$); (3) p.37 Complex Ex. ($a_n=2a_{n-1}-4a_{n-2}, a_0=4, a_1=4$) prints $r^2+2r+4=0$ and wrong constants $c_1=1,c_2=\\sqrt{3}$ — true solution: $r^2-2r+4=0 \\implies \\rho=2, \\theta=\\pi/3 \\implies a_n = 4\\cdot 2^n\\cos(n\\pi/3)$ (check: $a_0=4, a_1=4, a_2=-8$ ✓); (4) p.38 Ex.4 drops exponent $n$ on $2^n$ (true: $1 - 2^n + 2\\cdot 3^n$).",
        calloutVi: "<strong>4 lỗi in kinh điển PTIT tr.34–38:</strong> (1) Tr.34 in $+c_2$ thay vì $-c_2$; (2) Tr.36 in $r^2-6r-9=0$ thay vì $+9$; (3) Tr.37 giải sai ví dụ nghiệm phức (đúng phải là <strong>$a_n = 4\\cdot 2^n\\cos(n\\pi/3)$</strong>, kiểm tra $a_2=2(4)-4(4)=-8=4\\cdot 4\\cdot(-1/2)$!); (4) Tr.38 mất số mũ $n$ ở $2^n$."
      },
      {
        id: "ch2-s5",
        num: "2.5–2.6",
        titleEn: "Divide & Conquer, Karatsuba, Lucas Ménage & Latin Squares",
        titleVi: "Quy về bài toán con (Karatsuba, Lucas) & Hình vuông Latin (PTIT tr.38–42)",
        bodyEn: `
          <ul>
            <li><strong>Divide &amp; Conquer:</strong> $f(n) = a\\,f(n/b) + g(n)$. <strong>Karatsuba fast multiplication (p.38–39):</strong> Splits $2n$-bit integers into $A_1, A_0$ and $B_1, B_0$, using <strong>3</strong> $n$-bit multiplications instead of 4: $f(2n) = 3f(n) + Cn \\implies O(n^{\\log_2 3}) \\approx O(n^{1.585})$.</li>
            <li><strong>Lucas's Ménage Problem (p.39–40):</strong> Seat $n$ married couples around a round table of $2n$ seats alternating men/women with no couple adjacent: $M_n = 2\\cdot n!\\cdot U_n$, where $U_n = \\sum_{k=0}^n (-1)^k \\frac{2n}{2n-k}\\binom{2n-k}{k}(n-k)!$ (uses linear non-adjacent selection $C(n-k+1,k)$ and circular selection $\\frac{n}{n-k}C(n-k,k)$). Values: $U_3=1, U_4=2, U_5=13, U_6=80$.</li>
            <li><strong>Latin Rectangles &amp; Squares (p.41–42):</strong> A $p\\times n$ Latin rectangle has each row a permutation of $\\{1..n\\}$ with no column duplicates. $L(p,n) = n!\\,K(p,n)$; $L(n,n) = n!(n-1)!\\,l_n$ where reduced Latin square counts are $l_1=l_2=l_3=1, l_4=4, l_5=56, l_6=9408$.</li>
          </ul>`,
        bodyVi: `
          <ul>
            <li><strong>Chia để trị — Nhân nhanh Karatsuba (tr.38–39):</strong> Thay 4 phép nhân $n$-bit bằng 3 phép nhân: $f(2n)=3f(n)+Cn \\implies O(n^{\\log_2 3})$.</li>
            <li><strong>Bài toán xếp khách của Lucas (tr.39–40):</strong> Dựa trên 2 bổ đề chọn $k$ phần tử không kề nhau trên đường thẳng $C(n-k+1,k)$ và trên vòng tròn $\\frac{n}{n-k}C(n-k,k)$.</li>
            <li><strong>Hình chữ nhật / Hình vuông Latin (tr.41–42):</strong> Minh họa phương pháp đếm bằng liệt kê khi chưa có công thức tường minh tổng quát.</li>
          </ul>`
      }
    ],
    slideExt: [
      {
        id: "ch2-slide-gf",
        badgeEn: "Slide Extension • NON-EXAM Reference",
        badgeVi: "Mở rộng tham khảo từ Slide • KHÔNG bắt buộc thi",
        titleEn: "Generating Functions (Ms. Nguyen Kieu Linh, Slides pp. 80–85)",
        titleVi: "Phương pháp hàm sinh (Slide cô Nguyễn Kiều Linh, tr.80–85)",
        bodyEn: `
          <div class="def-box"><strong>Definition:</strong> The ordinary generating function of $\\{h_n\\}_{n\\ge 0}$ is $g(x) = h_0 + h_1 x + h_2 x^2 + \\dots = \\sum_{i=0}^\\infty h_i x^i$. For finite sequences, pad trailing terms with zeros.</div>
          <p><strong>Standard Expansions (Slide p.83):</strong></p>
          <ul>
            <li>$\\frac{1}{1-x} = 1 + x + x^2 + \\dots$ &nbsp;|&nbsp; $\\frac{x^k}{1-x} = x^k + x^{k+1} + \\dots$ (at least $k$)</li>
            <li>$\\frac{1-x^{k+1}}{1-x} = 1 + x + \\dots + x^k$ (at most $k$)</li>
            <li>$\\frac{1}{1-x^2} = 1 + x^2 + x^4 + \\dots$ (even) &nbsp;|&nbsp; $\\frac{x}{1-x^2} = x + x^3 + x^5 + \\dots$ (odd)</li>
            <li>Binomial (Ex.35): $(1+x)^n = \\sum_{k=0}^n C(n,k)x^k$.</li>
          </ul>
          <div class="eg-box"><strong>Slide Ex. 36 (p.84) — Solved:</strong> Choose $n$ fruits: <em>even</em> apples, <em>odd</em> bananas, <em>≤4</em> oranges, <em>≥2</em> peaches.<br>
            $g(x) = \\underbrace{\\frac{1}{1-x^2}}_{\\text{apples}} \\cdot \\underbrace{\\frac{x}{1-x^2}}_{\\text{bananas}} \\cdot \\underbrace{\\frac{1-x^5}{1-x}}_{\\text{oranges}} \\cdot \\underbrace{\\frac{x^2}{1-x}}_{\\text{peaches}} = \\frac{x^3(1-x^5)}{(1-x^2)^2(1-x)^2}$. Answer = coefficient $[x^n]g(x)$.</div>
          <div class="eg-box"><strong>Slide Exercise 10 (p.85) — Solved:</strong> Ways to make change for $n$ thousand VND using 1k, 5k, 10k, 50k bills (unlimited supply):<br>
            $g(x) = \\frac{1}{(1-x)(1-x^5)(1-x^{10})(1-x^{50})}$.</div>`,
        bodyVi: `
          <p><em>Lưu ý: Phần Hàm sinh có trong slide cô Nguyễn Kiều Linh (tr.80–85) nhưng <strong>không có trong giáo trình PTIT và không nằm trong trọng tâm thầy dặn ở video ôn thi</strong> — để đây để bạn tham khảo thêm cho đầy đủ 100%!</em></p>
          <p><strong>Ý tưởng cốt lõi:</strong> Mỗi ràng buộc của một loại đồ vật tương ứng một nhân tử đa thức/chuỗi lũy thừa (số chẵn → $\\frac{1}{1-x^2}$, lẻ → $\\frac{x}{1-x^2}$, tối đa $k$ → $\\frac{1-x^{k+1}}{1-x}$, ít nhất $k$ → $\\frac{x^k}{1-x}$). Đáp án là hệ số của $x^n$ trong tích $g(x)$.</p>`
      },
      {
        id: "ch2-slide-notes",
        badgeEn: "Slide Note • Cross-check",
        badgeVi: "Lưu ý đối chiếu Slide cô Linh (tr.77 & tr.79)",
        titleEn: "Subtle Initial-Condition Difference in Slide Ex. 33 & Cubic Ex. 10(1)",
        titleVi: "Điểm khác biệt điều kiện đầu Ví dụ 33 (tr.77) & Bài tập 10.1 (tr.79)",
        bodyEn: `
          <div class="eg-box"><strong>Slide p.77 Ex. 33:</strong> $a_n = 2a_{n-1}-4a_{n-2}$ with <strong>$a_1=4, a_2=4$</strong> (shifted by 1 index vs. PTIT textbook p.37's $a_0=4, a_1=4$!).<br>
            Characteristic roots: $r = 2(\\cos\\frac{\\pi}{3} \\pm i\\sin\\frac{\\pi}{3}) \\implies a_n = 2^n(\\alpha_1\\cos\\frac{n\\pi}{3} + \\alpha_2\\sin\\frac{n\\pi}{3})$.<br>
            Plug $n=1$: $2(\\frac{1}{2}\\alpha_1 + \\frac{\\sqrt{3}}{2}\\alpha_2) = 4 \\implies \\alpha_1 + \\sqrt{3}\\alpha_2 = 4$.<br>
            Plug $n=2$: $4(-\\frac{1}{2}\\alpha_1 + \\frac{\\sqrt{3}}{2}\\alpha_2) = 4 \\implies -\\alpha_1 + \\sqrt{3}\\alpha_2 = 2$.<br>
            Adding: $2\\sqrt{3}\\alpha_2 = 6 \\implies \\alpha_2 = \\sqrt{3}$; subtracting: $\\alpha_1 = 1$. So for $a_1=4,a_2=4$: <strong>$a_n = 2^n(\\cos\\frac{n\\pi}{3} + \\sqrt{3}\\sin\\frac{n\\pi}{3})$</strong>! (Check $n=1$: $2(\\frac{1}{2}+\\frac{3}{2})=4$; $n=2$: $4(-\\frac{1}{2}+\\frac{3}{2})=4$; $n=3$: $2(4)-4(4)=-8$, formula $8(-1+0)=-8$ ✓!)</div>
          <div class="eg-box"><strong>Slide p.79 Ex. 10(1):</strong> $a_n = 6a_{n-1}-11a_{n-2}+6a_{n-3}$, $a_0=2, a_1=5, a_2=15$.<br>
            Char eq: $r^3-6r^2+11r-6=(r-1)(r-2)(r-3)=0 \\implies a_n = \\alpha_1 + \\alpha_2 2^n + \\alpha_3 3^n$.<br>
            System: $\\alpha_1+\\alpha_2+\\alpha_3=2$, $\\alpha_1+2\\alpha_2+3\\alpha_3=5$, $\\alpha_1+4\\alpha_2+9\\alpha_3=15 \\implies \\alpha_1=1, \\alpha_2=-1, \\alpha_3=2$.<br>
            Answer: <strong>$a_n = 1 - 2^n + 2\\cdot 3^n$</strong> (fixes textbook p.38 typo missing exponent $n$!).</div>`,
        bodyVi: `
          <p><strong>Phát hiện cực thú vị:</strong> Slide tr.77 cô Linh cho $a_1=4, a_2=4$ nên ra đúng bộ hằng số $\\alpha_1=1, \\alpha_2=\\sqrt{3}$! Trong giáo trình PTIT tr.37, người biên soạn gõ nhầm điều kiện đầu thành $a_0=4, a_1=4$ nhưng lại chép nguyên đáp số của $a_1=4, a_2=4$! Khi thi nhớ kiểm tra kỹ đề cho $a_0, a_1$ hay $a_1, a_2$ rồi thử lại $a_2$ (hoặc $a_3$).</p>`
      }
    ]
  },

  // ========================= CHAPTER 3 FULL THEORY =========================
  3: {
    sections: [
      {
        id: "ch3-s1",
        num: "3.1–3.2",
        titleEn: "Enumeration Rules, Algorithms & Complexity (Big-O)",
        titleVi: "Thuật toán, 5 tính chất & Độ phức tạp tính toán Big-O (PTIT tr.45–52)",
        bodyEn: `
          <div class="def-box"><strong>Two Golden Rules of Enumeration (p.45):</strong> (1) <strong>No duplicates</strong> (không lặp lại); (2) <strong>No omissions</strong> (không bỏ sót).</div>
          <p><strong>Five Properties of an Algorithm (p.46):</strong> Definiteness (đơn định), Finiteness/Termination (dừng), Correctness (đúng), Generality (phổ dụng), Feasibility (khả thi). Three representation levels: natural language, formal/pseudocode, programming language (e.g., Euclid's GCD, p.47–48).</p>
          <div class="thm-box"><strong>Big-O Definition (p.48):</strong> $f(x) = O(g(x))$ iff $\\exists C > 0, n_0$ such that $|f(x)| \\le C\\,|g(x)|$ for all $x \\ge n_0$.<br>
            • <strong>Sum Rule:</strong> $O(g_1) + O(g_2) = O(\\max(g_1, g_2))$. &nbsp;|&nbsp; <strong>Product Rule:</strong> $O(g_1)\\cdot O(g_2) = O(g_1\\cdot g_2)$.<br>
            • <strong>Polynomial Rule:</strong> Degree-$k$ polynomial $P(n) = O(n^k)$. &nbsp;|&nbsp; <strong>Log base invariance:</strong> $\\log_a n = \\log_a b \\cdot \\log_b n \\implies O(\\log n)$.<br>
            • <strong>Growth Hierarchy:</strong> $O(1) \\prec O(\\log\\log n) \\prec O(\\log n) \\prec O(n) \\prec O(n\\log n) \\prec O(n^2) \\prec O(n^3) \\prec O(n^m) \\prec O(2^n) \\prec O(n!) \\prec O(n^n)$.</div>
          <div class="eg-box"><strong>Dominant Operation &amp; Bubble/Exchange Sort (PTIT p.50):</strong> Two nested loops <code>for i=1..n-1</code>, <code>for j=i+1..n</code> perform $(n-1)+(n-2)+\\dots+1 = \\frac{n(n-1)}{2} \\le n^2 = O(n^2)$ comparisons.</div>`,
        bodyVi: `
          <p><strong>2 nguyên tắc bắt buộc khi liệt kê:</strong> không lặp lại cấu hình và không bỏ sót cấu hình nào.</p>
          <p><strong>Độ phức tạp Big-O:</strong> Đếm số lần thực hiện <em>phép toán tích cực</em> (phép toán chạy nhiều nhất). Nhớ quy tắc cộng (lấy max), quy tắc nhân (lồng vòng lặp thì nhân), đa thức bậc $k$ là $O(n^k)$, logarit không phụ thuộc cơ số.</p>`,
        calloutEn: "<strong>PTIT p.50 Errata:</strong> For iteration <code>i = 2</code>, the text prints <code>n - 1</code> comparisons — the true count is <strong><code>n - 2</code></strong> comparisons!",
        calloutVi: "<strong>Lỗi in PTIT tr.50:</strong> Dòng <code>i = 2</code> sách gõ nhầm <code>n - 1</code> phép so sánh; đúng phải là <strong><code>n - 2</code></strong>."
      },
      {
        id: "ch3-s2",
        num: "3.3",
        titleEn: "Generation Method (Examples 1–3: Binary, Combinations, Permutations)",
        titleVi: "Phương pháp sinh kế tiếp — Đúng 3 ví dụ thầy nhấn mạnh (PTIT tr.52–60)",
        bodyEn: `
          <p><strong>Two Requirements:</strong> (i) Define a total order with identifiable <em>first</em> and <em>last</em> configurations; (ii) Construct a <code>Next()</code> rule that transforms any non-last configuration to its immediate successor.</p>
          <div class="table-wrap"><table class="data-table">
            <thead><tr><th>Configuration</th><th>First → Last</th><th>Next-Configuration Algorithm (Exam Prose!)</th></tr></thead>
            <tbody>
              <tr>
                <td class="fw-700">1. Binary String ($n$ bits)<br><span class="text-xs text-muted">Bank #17, #18</span></td>
                <td class="mono">00…0 → 11…1</td>
                <td>Scan right-to-left ($i=n\\dots 1$) to find the rightmost <code>0</code>. If none ($i=0$), stop. Set $b_i = 1$ and set all $b_j = 0$ for $j > i$.</td>
              </tr>
              <tr>
                <td class="fw-700">2. $k$-Combination of $\\{1..n\\}$<br><span class="text-xs text-muted">Bank #15</span></td>
                <td class="mono">(1..k) → (n−k+1..n)</td>
                <td>Scan right-to-left ($i=k\\dots 1$) for rightmost $i$ with $a_i \\neq n-k+i$. If none, stop. Increment $a_i \\leftarrow a_i+1$, then reset $a_j = a_i + (j - i)$ for $j = i+1\\dots k$.</td>
              </tr>
              <tr>
                <td class="fw-700">3. Permutation of $\\{1..n\\}$<br><span class="text-xs text-muted">Bank #12, #13</span></td>
                <td class="mono">(1..n) → (n..1)</td>
                <td>(1) Scan right-to-left ($j=n-1\\dots 1$) for largest $j$ with $a_j &lt; a_{j+1}$. (2) Scan right-to-left for smallest $a_k &gt; a_j$ ($k &gt; j$). (3) Swap $a_j \\leftrightarrow a_k$. (4) <strong>Reverse suffix</strong> $a_{j+1}\\dots a_n$.</td>
              </tr>
            </tbody>
          </table></div>`,
        bodyVi: `
          <p><strong>Đúng trọng tâm thầy dặn (video 2:47–3:45):</strong> Chỉ ôn 3 thuật toán sinh cơ bản (xâu nhị phân, tổ hợp chập $k$, hoán vị) — và khi làm bài thi <strong>viết từng bước bằng lời văn, KHÔNG viết code/mã giả!</strong></p>
          <ul>
            <li><strong>Mẹo kiểm tra sinh tổ hợp:</strong> luôn ghi sẵn dãy cận trên <code>(n-k+1, ..., n)</code> ra nháp.</li>
            <li><strong>Mẹo kiểm tra sinh hoán vị:</strong> sau khi đổi chỗ $a_j \\leftrightarrow a_k$, <em>rất nhiều bạn quên bước 4 lật ngược hậu tố</em> $a_{j+1}\\dots a_n$!</li>
          </ul>`
      },
      {
        id: "ch3-s3",
        num: "3.4",
        titleEn: "Backtracking Method (Binary, Comb, Perm & N-Queens)",
        titleVi: "Phương pháp quay lui (PTIT tr.61–69)",
        bodyEn: `
          <p>Builds a solution component-by-component $x_1, x_2, \\dots, x_n$ via recursive DFS <code>Try(i)</code>. At level $i$, iterate over feasible candidates $j \\in S_i$: assign $x_i = j$, mark state used if needed, recurse <code>Try(i+1)</code> (or record solution when $i = n$), then <strong>undo/restore</strong> state before trying the next candidate.</p>
          <ul>
            <li><strong>Binary strings ($n$):</strong> $x_i \\in \\{0,1\\}$. Complexity $O(2^n)$. With constraint (e.g., no <code>00</code>), prune $x_i=0$ immediately if $x_{i-1}=0$.</li>
            <li><strong>$k$-Combinations of $\\{1..n\\}$:</strong> $c_0 = 0$; candidates for $c_i$ are $[c_{i-1}+1 \\dots n-k+i]$. No extra boolean array needed! Complexity $O(\\binom{n}{k})$.</li>
            <li><strong>Permutations of $\\{1..n\\}$:</strong> Track availability array <code>unused[j]</code> (init <code>true</code>). Mark <code>false</code> before recursing, restore <code>true</code> upon returning! Complexity $O(n!)$.</li>
            <li><strong>N-Queens (PTIT p.68–69):</strong> Place 1 queen per row ($x_i = j$ = column of queen in row $i$). Track 3 boolean arrays: column <code>col[j]</code>, main diagonal <code>diag1[i-j+n]</code> ($i-j=\\text{const}$), anti-diagonal <code>diag2[i+j-1]</code> ($i+j=\\text{const}$). Counts: $H_4=2, H_7=40, H_8=92, H_9=352, H_{10}=724$. First $n=8$ solution: <code>(1,5,8,6,3,7,2,4)</code>.</li>
          </ul>`,
        bodyVi: `
          <p><strong>Bản chất quay lui:</strong> Thử dần từng thành phần $x_1 \\to x_n$ bằng DFS. Khi chạm điều kiện vi phạm → <strong>cắt tỉa ngay</strong>; khi quay về từ nhánh con → <strong>khôi phục trạng thái cũ</strong> (ví dụ trả <code>chuaxet[j] = TRUE</code> ở bài hoán vị/Xếp hậu).</p>
          <p><strong>Bài toán Xếp $n$ hậu (tr.68–69):</strong> Chú ý công thức chỉ số 2 đường chéo không bị âm: chéo xuôi <code>XUOI[i - j + n]</code>, chéo ngược <code>NGUOC[i + j - 1]</code> (sách tr.68 ghi tắt sai <code>XUOI[i+j]</code> trong lời văn nhưng code tr.69 đúng!).</p>`
      }
    ],
    slideExt: []
  },

  // ========================= CHAPTER 4 FULL THEORY =========================
  4: {
    sections: [
      {
        id: "ch4-s1",
        num: "4.1–4.2",
        titleEn: "Combinatorial Optimization Models & Brute-Force Search",
        titleVi: "Mô hình bài toán tối ưu tổ hợp & Duyệt toàn bộ (PTIT tr.73–79)",
        bodyEn: `
          <div class="def-box"><strong>General Model:</strong> Find $x^* \\in D$ attaining $f^* = \\min\\{f(x): x \\in D\\}$ (or $\\max$), where $D$ is finite. Five classic textbook models (p.73–76): <strong>0-1 Knapsack</strong>, <strong>TSP</strong> ($(n-1)!$ tours), <strong>Machine Rental</strong> (max disjoint day intervals), <strong>Job Assignment</strong> (min cost bijection), and <strong>Flow-Shop Scheduling</strong>.</div>
          <p><strong>Brute-Force Enumeration (p.76–79):</strong> Evaluates every $x \\in D$, keeping incumbent <code>XOPT, FOPT</code> (init <code>FOPT = -∞</code> for max, <code>+∞</code> for min). Fails due to combinatorial explosion: $15! \\approx 1.3 \\times 10^{12}$ tours takes &gt;36 hours at $10^9$ ops/s! Textbook p.77–79 solves 5-item Knapsack ($b=21$) across all $2^5=32$ vectors → <strong>$X^*=(0,1,1,1,1), F^*=16$</strong> (weight 18).</p>`,
        bodyVi: `
          <p><strong>Duyệt toàn bộ:</strong> Xét hết mọi $x \\in D$, cập nhật kỷ lục <code>FOPT</code> (khởi tạo $-\\infty$ cho bài max, $+\\infty$ cho bài min). Nhược điểm chí mạng: bùng nổ tổ hợp ($15!$ mất hơn 36 giờ).</p>`,
        calloutEn: "<strong>PTIT p.78 Table 4.1 Errata:</strong> Row <code>(1,0,0,1,1)</code> value is <code>4+5+2 = 11</code> (not 9); row <code>(1,0,1,1,1)</code> has weight <code>9+5+3+2 = 19 ≤ 21</code> (feasible, not <code>19&gt;21</code>!). Final answer <code>(0,1,1,1,1), F*=16</code> is correct.",
        calloutVi: "<strong>Lỗi in PTIT tr.78 Bảng 4.1:</strong> Dòng <code>(1,0,0,1,1)</code> giá trị đúng là 11 (sách in 9); dòng <code>(1,0,1,1,1)</code> trọng lượng 19 ≤ 21 hợp lệ (sách in sai <code>19&gt;21</code>). Đáp án tối ưu <code>(0,1,1,1,1), F*=16</code> vẫn đúng."
      },
      {
        id: "ch4-s2",
        num: "4.3",
        titleEn: "Branch & Bound + 0-1 Knapsack (Textbook Integer vs. Exam 0-1!)",
        titleVi: "Thuật toán Nhánh cận & Bài toán Cái túi (PTIT tr.79–86)",
        bodyEn: `
          <div class="thm-box"><strong>General B&amp;B Framework (p.79–81):</strong> Augment backtracking with a cheap optimistic bound function $g(a_1,\\dots,a_k)$.<br>
            • <strong>Minimization:</strong> $g \\le \\min f(x)$ on subtree. Prune immediately when $g \\ge f_{\\text{best}}$.<br>
            • <strong>Maximization:</strong> $g \\ge \\max f(x)$ on subtree. Prune immediately when $g \\le f_{\\text{best}}$.</div>
          <p><strong>0-1 Knapsack B&amp;B Steps (Bank #64, #65, #66 — MANDATORY method!):</strong></p>
          <ol>
            <li>Compute value-to-weight ratios $c_j / a_j$ and <strong>sort items descending</strong>: $c_1/a_1 \\ge c_2/a_2 \\ge \\dots \\ge c_n/a_n$. (Remember original variable names so final vector $x^*$ uses original indices!)</li>
            <li>Track current value $\\sigma$, remaining capacity $w = b - \\sum a_i x_i$, and incumbent $f_{\\text{best}} = -\\infty$.</li>
            <li>At partial assignment $(u_1,\\dots,u_k)$, compute LP-relaxation upper bound:<br>
              $$g = \\sigma + w \\cdot \\frac{c_{k+1}}{a_{k+1}} \\qquad (\\text{or } g = \\sigma \\text{ at a leaf } k=n).$$</li>
            <li>Branch <strong>DFS: $x_{k+1} = 1$ FIRST, then $x_{k+1} = 0$</strong> (greedy-first finds strong incumbent quickly!). Prune if $w &lt; 0$ (<em>Infeasible</em>) or $g \\le f_{\\text{best}}$ (<em>Pruned by bound</em>).</li>
          </ol>
          <p><em>Note on textbook p.81–86:</em> The book derives $g = \\sigma + w\\cdot c_{k+1}/a_{k+1}$ for the <strong>integer (unbounded)</strong> knapsack ($x_j \\in \\mathbb{Z}_+$), taking $x_i$ from $\\lfloor w/a_i \\rfloor$ down to $0$; for Bank <strong>#64–#66</strong>, $x_j \\in \\{0,1\\}$ so each item only branches on $1$ and $0$!</p>`,
        bodyVi: `
          <p><strong>Lưu ý cực quan trọng từ thầy (video 4:17–5:07):</strong> Đề bài yêu cầu phương pháp nào thì BẮT BUỘC làm đúng phương pháp đó! Bài <strong>#64, #65, #66</strong> bắt buộc dùng <strong>Nhánh cận (0-1 Knapsack)</strong>.</p>
          <p><strong>Điểm khác biệt:</strong> Lý thuyết tr.81 sách viết mô hình <em>số nguyên không giới hạn</em> ($x_j \\in \\mathbb{Z}_+$), còn đề thi / Bài #64–66 là <strong>Cái túi 0-1</strong> ($x_j \\in \\{0,1\\}$) nên tại mỗi mức chỉ rẽ 2 nhánh $x_{k+1}=1$ trước rồi $x_{k+1}=0$ sau! Luôn nhớ <strong>sắp xếp tỷ lệ $c_j/a_j$ giảm dần</strong> trước khi vẽ cây.</p>`,
        calloutEn: "<strong>PTIT p.84 Errata:</strong> For $\\max 10x_1+5x_2+3x_3+6x_4$ s.t. $5x_1+3x_2+2x_3+4x_4\\le 8$, the text claims $x^*=(1,1,0,1)$ (weight $12 > 8$, infeasible!). The tree on p.85 is right: <strong>$x^*=(1,1,0,0),\\ f^*=15$</strong>.",
        calloutVi: "<strong>Lỗi in PTIT tr.84:</strong> Dòng kết luận in nhầm $x^*=(1,1,0,1)$ (tổng trọng lượng $12>8$, vi phạm!). Cây tr.85 và đáp án đúng là <strong>$x^*=(1,1,0,0),\\ f^*=15$</strong>."
      },
      {
        id: "ch4-s3",
        num: "4.4",
        titleEn: "TSP via Matrix Reduction (Little's Algorithm, Bank #67–#68)",
        titleVi: "Người du lịch (TSP) bằng kỹ thuật Rút gọn ma trận (PTIT tr.87–100)",
        bodyEn: `
          <div class="thm-box"><strong>Fundamental Reduction Theorem:</strong> Subtracting a constant $r_i$ from row $i$ (or $s_j$ from column $j$) reduces the cost of <em>every</em> Hamiltonian tour by exactly $r_i$ (or $s_j$). Therefore, the optimal tour is unchanged and $LB = \\sum r_i + \\sum s_j$ is a valid lower bound!</div>
          <ol>
            <li><strong>Reduce Rows then Columns:</strong> $r_i = \\min_j A[i,j]$; subtract $r_i$ from finite entries in row $i$. Then $s_j = \\min_i A[i,j]$; subtract $s_j$ from finite entries in column $j$. Update $LB \\leftarrow LB + \\sum r_i + \\sum s_j$. Every row and column now has at least one <code>0</code>!</li>
            <li><strong>Compute Penalties $\\theta(i,j)$ for EVERY zero cell $(i,j)$:</strong><br>
              $$\\theta(i,j) = \\min_{k \\neq j} A[i,k] + \\min_{l \\neq i} A[l,j]$$
              Choose branching edge $(i^*, j^*)$ with <strong>maximum $\\theta$</strong> (maximizing the lower bound of the Exclude branch!).</li>
            <li><strong>Split into Two Branches:</strong>
              <ul>
                <li><strong>INCLUDE $(i^*, j^*)$:</strong> Delete row $i^*$ and column $j^*$; block the <em>chain-closing</em> edge (not just $(j^*, i^*)$!) with $\\infty$ to forbid premature subtours; re-reduce the $(m-1)\\times(m-1)$ matrix and add reduction cost to parent $LB$.</li>
                <li><strong>EXCLUDE $(i^*, j^*)$:</strong> Keep matrix size, set $A[i^*, j^*] = \\infty$, and lower bound becomes $LB_{\\text{excl}} = LB_{\\text{parent}} + \\theta(i^*, j^*)$.</li>
              </ul>
            </li>
            <li><strong>Base Case ($2\\times 2$ matrix):</strong> Evaluate the remaining valid tour closure(s) and update incumbent <code>MinCost</code>. Prune any open node with $LB \\ge \\text{MinCost}$ (use strict $&gt;$ if you need <em>all</em> tied optimal tours like Bank #68!).</li>
          </ol>
          <p><strong>Textbook Worked Result (p.92–99 = Bank #68):</strong> 6×6 matrix yields $LB_0 = 81$, explores <strong>13 nodes</strong> (vs. $5! = 120$ brute-force tours!), and finds <strong>two optimal tours of cost 104</strong>: <code>1→4→6→3→5→2→1</code> and <code>1→4→6→3→2→5→1</code>.</p>`,
        bodyVi: `
          <p><strong>Đúng trọng tâm thầy dặn (Bank #67, #68):</strong> Giải TSP bắt buộc dùng <strong>Kỹ thuật rút gọn ma trận (Little)</strong> — kiểm tra cực kỹ 3 chỗ dễ mất điểm:</p>
          <ol>
            <li>Khi trừ cột, nhớ lấy min của <strong>ma trận SAU khi đã trừ dòng</strong> (đừng lấy ma trận gốc!).</li>
            <li>Khi tính phạt $\\theta(i,j)$ của ô 0 tại $(i,j)$, <strong>bắt buộc bỏ qua chính ô $(i,j)$ đó</strong> (không lấy số 0 của chính nó!).</li>
            <li>Khi chọn cạnh $(i^*, j^*)$, phải gán $\\infty$ vào <strong>cạnh nối đuôi về đầu chuỗi hiện tại</strong> để chặn chu trình con (VD: đã có $(1,4)$ và $(4,6)$ thì cấm $(6,1)=\\infty$, không chỉ cấm $(6,4)$!).</li>
          </ol>`
      }
    ],
    slideExt: []
  }
};
