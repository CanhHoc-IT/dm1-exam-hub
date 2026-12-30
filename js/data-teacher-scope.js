/* ============================================================================
   DM1 Exam Hub — Lecturer-Confirmed Exam Scope Manifest ("Đúng Trọng Tâm Thầy Dặn")
   Grounded in Google Drive Meet auto-transcript (0:00–8:38) of:
   "Meet - jno-ohfs-kzk - Google Chrome 2026-11-18 13-18-53.mp4"
   Transparency note: Extracted from Drive auto-transcript, not visual video frames.
   ============================================================================ */
window.DM1_TEACHER_SCOPE = {
  sourceNoteEn: "Source: Google Drive Meet review recording auto-transcript (<code>0:00–8:38</code>, no visual frames inspected). All items below are explicitly named by the lecturer for the Chapters 1–4 final exam. <strong>Chapter 5 (Existence / Pigeonhole) is explicitly NOT on the exam (5:24).</strong>",
  sourceNoteVi: "Nguồn: Bản chép lời tự động (auto-transcript <code>0:00–8:38</code>) của video Google Meet thầy dặn ôn thi trên Google Drive (chưa xem trực tiếp khung hình). Toàn bộ bài dưới đây là đúng danh sách thầy nêu. <strong>Chương 5 (Tồn tại / Dirichlet) thầy xác nhận KHÔNG thi (5:24).</strong>",
  groups: [
    {
      id: "ts-ch1",
      ch: 1,
      ts: "0:00–1:00",
      titleEn: "Chapter 1: Logical Operators & Truth Tables (Bài 1)",
      titleVi: "Chương 1: Phép toán logic & Bảng chân lý (Bài 1)",
      noteEn: "Focus only on basic operators and truth-table style Bài 1 — build every intermediate column and state the classification (Tautology / Contradiction / Contingency).",
      noteVi: "Chỉ tập trung các phép toán logic cơ bản và dạng bảng chân lý như Bài 1 — kẻ đủ cột trung gian và kết luận Hằng đúng / Mâu thuẫn / Khả thỏa.",
      methodRuleEn: "",
      methodRuleVi: "",
      items: [
        { masteryId: "ex:ch1-ex1", label: "PTIT Ch.1 Bài 1 (1a–1j)", descEn: "All 10 truth tables (4-row & 8-row, overbars verified from PDF image!)", descVi: "Đủ 10 bảng chân lý 1a–1j (đã soát lại thanh phủ định từ ảnh gốc)", href: "#chapter/1/ex/ch1-ex1", labHref: "#labs/lab-truth" },
        { masteryId: "bank:b1", label: "Bank #1 (a, b)", descEn: "Truth tables for Commutative Laws", descVi: "Bảng chân lý luật giao hoán", href: "#bank/b1", labHref: "#labs/lab-truth" }
      ]
    },
    {
      id: "ts-ch2-stars",
      ch: 2,
      ts: "1:08–2:47",
      titleEn: "Chapter 2A: Combinations with Repetition (Stars & Bars)",
      titleVi: "Chương 2A: Tổ hợp lặp & Phương trình nghiệm nguyên",
      noteEn: "Lower bounds (substitution) + upper bounds (Inclusion-Exclusion). Show every shifted equation and binomial value!",
      noteVi: "Thành thạo đặt ẩn phụ khử cận dưới + bù trừ khử cận trên. Ghi rõ phương trình sau khi đổi biến!",
      items: [
        { masteryId: "bank:b34", label: "Bank #34 (a, b)", descEn: "x₁+x₂+x₃ = 13 (55 & 51)", descVi: "x₁+x₂+x₃ = 13 (55 & 51)", href: "#bank/b34", labHref: "#labs/lab-stars" },
        { masteryId: "bank:b35", label: "Bank #35 (a, b)", descEn: "x₁+x₂+x₃ = 15 (55 & 92)", descVi: "x₁+x₂+x₃ = 15 (55 & 92)", href: "#bank/b35", labHref: "#labs/lab-stars" },
        { masteryId: "bank:b36", label: "Bank #36 (a, b)", descEn: "x₁+x₂+x₃ = 14 (66 & 63)", descVi: "x₁+x₂+x₃ = 14 (66 & 63)", href: "#bank/b36", labHref: "#labs/lab-stars" },
        { masteryId: "bank:b37", label: "Bank #37 (a, b)", descEn: "x₁+x₂+x₃ = 16 (91 & 77)", descVi: "x₁+x₂+x₃ = 16 (91 & 77)", href: "#bank/b37", labHref: "#labs/lab-stars" },
        { masteryId: "bank:b54", label: "Bank #54 (a–d)", descEn: "6 variables sum 24 (6188, 12501, 25125, 4625)", descVi: "6 ẩn tổng 24 (đủ 4 ý a–d!)", href: "#bank/b54", labHref: "#labs/lab-stars" }
      ]
    },
    {
      id: "ts-ch2-rec",
      ch: 2,
      ts: "1:08–2:47",
      titleEn: "Chapter 2B: Recurrence Relations (#38–#53)",
      titleVi: "Chương 2B: Toàn bộ Hệ thức truy hồi (#38–#53)",
      noteEn: "Lecturer verbatim: solve ALL exercises #38–#53 and you will handle the exam recurrence question easily (includes 2nd-order, binary-string modeling, non-homogeneous, and 3rd-order!).",
      noteVi: "Thầy dặn thẳng: <em>\"làm hết các bài tập đó đi thi làm được thôi\"</em> — bao gồm bậc 2, lập truy hồi xâu nhị phân, không thuần nhất và bậc 3!",
      items: [
        { masteryId: "bank:b38", label: "Bank #38 (a, b, c)", descEn: "r=1,2 + binary strings containing 000 (n=7 → 47)", descVi: "r=1,2 + xâu chứa 000 (47)", href: "#bank/b38", labHref: "#labs/lab-recurrence" },
        { masteryId: "bank:b39", label: "Bank #39 (a, b, c)", descEn: "r=2,-1 + binary strings containing 111 (n=6 → 20)", descVi: "r=2,-1 + xâu chứa 111 (20)", href: "#bank/b39", labHref: "#labs/lab-recurrence" },
        { masteryId: "bank:b40", label: "Bank #40 (a, b, c)", descEn: "Starts 1, contains 11 (a₂=1, n=7 → 51)", descVi: "Bắt đầu 1 chứa 11 (51)", href: "#bank/b40", labHref: "#labs/lab-recurrence" },
        { masteryId: "bank:b41", label: "Bank #41 (a, b, c)", descEn: "Ends 1, contains 11 (a₂=1, n=6 → 24)", descVi: "Kết thúc 1 chứa 11 (24)", href: "#bank/b41", labHref: "#labs/lab-recurrence" },
        { masteryId: "bank:b42", label: "Bank #42 (a, b, c)", descEn: "Starts 0, contains 11 (a₂=0, n=7 → 43)", descVi: "Bắt đầu 0 chứa 11 (43)", href: "#bank/b42", labHref: "#labs/lab-recurrence" },
        { masteryId: "bank:b43", label: "Bank #43 (a, b, c)", descEn: "Ends 0, contains 11 (a₂=0, n=6 → 19)", descVi: "Kết thúc 0 chứa 11 (19)", href: "#bank/b43", labHref: "#labs/lab-recurrence" },
        { masteryId: "bank:b44", label: "Bank #44 (a, b, c)", descEn: "Starts 1, contains 00 (a₂=0, n=7 → 43)", descVi: "Bắt đầu 1 chứa 00 (43)", href: "#bank/b44", labHref: "#labs/lab-recurrence" },
        { masteryId: "bank:b45", label: "Bank #45 (a, b, c)", descEn: "Ends 1, contains 00 (a₂=0, n=6 → 19)", descVi: "Kết thúc 1 chứa 00 (19)", href: "#bank/b45", labHref: "#labs/lab-recurrence" },
        { masteryId: "bank:b46", label: "Bank #46 (a, b, c)", descEn: "Starts 0, contains 00 (a₂=1, n=7 → 51)", descVi: "Bắt đầu 0 chứa 00 (51)", href: "#bank/b46", labHref: "#labs/lab-recurrence" },
        { masteryId: "bank:b47", label: "Bank #47 (a, b, c)", descEn: "Ends 0, contains 00 (a₂=1, n=6 → 24)", descVi: "Kết thúc 0 chứa 00 (24)", href: "#bank/b47", labHref: "#labs/lab-recurrence" },
        { masteryId: "bank:b48", label: "Bank #48 (a, b, c)", descEn: "Order 1 & repeated roots (-2, 7)", descVi: "Bậc 1 & nghiệm kép (-2, 7)", href: "#bank/b48", labHref: "#labs/lab-recurrence" },
        { masteryId: "bank:b49", label: "Bank #49 (a, b, c)", descEn: "aₙ=aₙ₋₁+2, repeated -2, distinct 2,11", descVi: "Không thuần nhất & bậc 2", href: "#bank/b49", labHref: "#labs/lab-recurrence" },
        { masteryId: "bank:b50", label: "Bank #50 (a, b, c)", descEn: "Non-homog (n+2)², repeated -3, Order 3!", descVi: "Telescoping, kép & Bậc 3!", href: "#bank/b50", labHref: "#labs/lab-recurrence" },
        { masteryId: "bank:b51", label: "Bank #51 (a, b, c)", descEn: "2ⁿ⁺¹-1, repeated 7, Order 3!", descVi: "Tổng 2ⁿ & Bậc 3!", href: "#bank/b51", labHref: "#labs/lab-recurrence" },
        { masteryId: "bank:b52", label: "Bank #52 (a, b, c)", descEn: "2ⁿ⁺¹-1, r=-2,-11, Order 3!", descVi: "Bậc 1, 2 & Bậc 3!", href: "#bank/b52", labHref: "#labs/lab-recurrence" },
        { masteryId: "bank:b53", label: "Bank #53 (a, b, c)", descEn: "Repeated -2, Order 3 (x2, missing aₙ₋₁)", descVi: "Kép & Bậc 3 khuyết aₙ₋₁!", href: "#bank/b53", labHref: "#labs/lab-recurrence" }
      ]
    },
    {
      id: "ts-ch3",
      ch: 3,
      ts: "2:47–3:45",
      titleEn: "Chapter 3: Complexity (Big-O) & Generation Method (Ex 1–3)",
      titleVi: "Chương 3: Độ phức tạp (Big-O) & Phương pháp sinh (VD 1–3)",
      noteEn: "Algorithm complexity may appear; for enumeration, focus on the 3 textbook Generation examples (binary strings, k-combinations, permutations). Write prose steps on the exam — NO code/pseudocode!",
      noteVi: "Độ phức tạp thuật toán có thể ra; liệt kê tập trung đúng <strong>Ví dụ 1, 2, 3 Phương pháp sinh</strong>. Khi thi trình bày bằng lời văn, <em>KHÔNG viết mã giả/code</em> (C++ để trong hộp thu gọn tham khảo).",
      items: [
        { masteryId: "pri:complexity", label: "Big-O Complexity Guide", descEn: "Definition, Sum/Product rules, Bubble Sort proof", descVi: "Định nghĩa, quy tắc cộng/nhân & ví dụ Bubble Sort", href: "#priority/complexity", labHref: "#labs/lab-bigo" },
        { masteryId: "bank:b12p", label: "Bank #12 (Perm)", descEn: "Next 4 permutations after 568397421", descVi: "4 hoán vị sau 568397421", href: "#bank/b12p", labHref: "#labs/lab-gen" },
        { masteryId: "bank:b13", label: "Bank #13", descEn: "Next 4 permutations after 458796321", descVi: "4 hoán vị sau 458796321", href: "#bank/b13", labHref: "#labs/lab-gen" },
        { masteryId: "bank:b15", label: "Bank #15", descEn: "Next 4 4-combinations after (2,6,8,9)", descVi: "4 tổ hợp sau (2,6,8,9)", href: "#bank/b15", labHref: "#labs/lab-gen" },
        { masteryId: "bank:b17", label: "Bank #17", descEn: "Next 4 binary strings after 101111111", descVi: "4 xâu nhị phân sau 101111111", href: "#bank/b17", labHref: "#labs/lab-gen" },
        { masteryId: "bank:b18", label: "Bank #18", descEn: "Next 4 binary strings after 101100111", descVi: "4 xâu nhị phân sau 101100111", href: "#bank/b18", labHref: "#labs/lab-gen" }
      ]
    },
    {
      id: "ts-ch4",
      ch: 4,
      ts: "4:17–5:24",
      titleEn: "Chapter 4: Optimization — Method Enforcement (#64–#68)",
      titleVi: "Chương 4: Tối ưu tổ hợp — Bắt buộc ĐÚNG phương pháp (#64–#68)",
      noteEn: "ASR confirmed: \"64, 65, 66\" and \"67, 68\" (5:24: \"dạng 67 68 hôm trước có làm chưa Cảnh?\").",
      noteVi: "Đã đối chiếu chéo đoạn 5:24 trong transcript xác nhận đúng các bài 64–66 và 67–68.",
      methodRuleEn: "<strong>MANDATORY METHOD RULE:</strong> Bank <strong>#64–#66</strong> MUST be solved with <strong>Branch &amp; Bound (0-1 Knapsack)</strong>. Bank <strong>#67–#68</strong> MUST be solved with <strong>Matrix Reduction (Little's TSP Algorithm)</strong>. Using a different method loses full credit!",
      methodRuleVi: "<strong>QUY TẮC CHẤM ĐIỂM BẮT BUỘC:</strong> Bài <strong>#64–#66</strong> bắt buộc giải bằng <strong>Nhánh cận (Cái túi 0-1)</strong>; Bài <strong>#67–#68</strong> bắt buộc giải bằng <strong>Rút gọn ma trận (TSP Little)</strong>. Làm sai phương pháp yêu cầu sẽ không được tính điểm!",
      items: [
        { masteryId: "bank:b64", label: "Bank #64 (Ch.4 1a)", descEn: "4-item Knapsack B&B (b=10 → x*=(0,0,1,1), f*=12)", descVi: "Cái túi 4 món b=10 → (0,0,1,1), f*=12", href: "#bank/b64", labHref: "#labs/lab-knapsack" },
        { masteryId: "bank:b65", label: "Bank #65 (Ch.4 1b)", descEn: "4-item Knapsack B&B (b=12 → x*=(1,1,0,1), f*=11)", descVi: "Cái túi 4 món b=12 → (1,1,0,1), f*=11", href: "#bank/b65", labHref: "#labs/lab-knapsack" },
        { masteryId: "bank:b66", label: "Bank #66 (Ch.4 2)", descEn: "10-item Knapsack B&B (b=62, zoomable tree + full DFS log)", descVi: "Cái túi 10 món b=62 (cây phóng to + nhật ký DFS)", href: "#bank/b66", labHref: "#labs/lab-knapsack" },
        { masteryId: "bank:b67", label: "Bank #67 (Ch.4 3)", descEn: "6×6 TSP Matrix Reduction (interactive matrices + tree)", descVi: "TSP 6×6 Rút gọn ma trận", href: "#bank/b67", labHref: "#labs/lab-tsp" },
        { masteryId: "bank:b68", label: "Bank #68 (Ch.4 4)", descEn: "6×6 TSP Matrix Reduction (LB₀=81, 2 tours cost 104!)", descVi: "TSP 6×6 LB₀=81, 2 hành trình = 104!", href: "#bank/b68", labHref: "#labs/lab-tsp" }
      ]
    }
  ]
};
