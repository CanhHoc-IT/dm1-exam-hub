/* ============================================================================
   DM1 Exam Hub — Application Shell, Router, State, Timer, Search & Widgets (v2)
   Added: #teacher-scope view, #bank (#1–#68) view, exhaustive DM1_THEORY +
          slide extensions, live truthExprs, backtracking SVG trees, zoomable
          clickable Knapsack B&B & TSP nodes, collapsible C++ reference boxes.
   ============================================================================ */
(function () {
  "use strict";

  const LS_KEY = "dm1_exam_hub_state_v1";
  const DEFAULT_STATE = {
    lang: "bi",         // "en" | "bi" | "vi"
    theme: "light",     // "light" | "dark"
    mastery: {},        // { [itemId]: "review" | "mastered" }
    knownCards: {},     // { [fcId]: true }
    examModeHide: true
  };

  let state = loadState();
  function loadState() {
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (!raw) return Object.assign({}, DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      return {
        lang: ["en", "bi", "vi"].includes(parsed.lang) ? parsed.lang : "bi",
        theme: parsed.theme === "dark" ? "dark" : "light",
        mastery: parsed.mastery && typeof parsed.mastery === "object" ? parsed.mastery : {},
        knownCards: parsed.knownCards && typeof parsed.knownCards === "object" ? parsed.knownCards : {},
        examModeHide: parsed.examModeHide !== false
      };
    } catch (_) {
      return Object.assign({}, DEFAULT_STATE);
    }
  }
  function saveState() {
    try { localStorage.setItem(LS_KEY, JSON.stringify(state)); } catch (_) {}
  }

  function escHtml(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  const mainEl = document.getElementById("app-main");
  const sidebarEl = document.getElementById("sidebar");
  const backdropEl = document.getElementById("sidebarBackdrop");
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  // Per-view solver cache for interactive node clicking inside solutions
  const SOLVER_CACHE = new Map();
  let solverSeq = 0;

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastEl.hidden = true; }, 2600);
  }

  /* ==================== KATEX MATH AUTO-RENDER ==================== */
  function typesetMath(target) {
    if (window.renderMathInElement) {
      try {
        window.renderMathInElement(target || mainEl, {
          delimiters: [
            { left: "$$", right: "$$", display: true },
            { left: "$", right: "$", display: false }
          ],
          throwOnError: false,
          ignoredTags: ["script", "noscript", "style", "textarea", "pre", "code"]
        });
      } catch (_) {}
    }
  }

  /* ==================== LANGUAGE & THEME ==================== */
  function applyLang(lang) {
    state.lang = lang;
    document.documentElement.setAttribute("data-lang", lang);
    document.querySelectorAll("[data-lang-btn]").forEach((b) => {
      const act = b.dataset.langBtn === lang;
      b.classList.toggle("active", act);
      b.setAttribute("aria-pressed", act ? "true" : "false");
    });
    saveState();
  }

  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    document.getElementById("themeIconSun").style.display = theme === "dark" ? "none" : "block";
    document.getElementById("themeIconMoon").style.display = theme === "dark" ? "block" : "none";
    saveState();
  }

  /* ==================== MASTERY PROGRESS TRACKING ==================== */
  function getAllTrackableIds() {
    const ids = [];
    (window.DM1_PRIORITY || []).forEach((p) => ids.push("pri:" + p.id));
    (window.DM1_CHAPTERS || []).forEach((ch) => ch.exercises.forEach((e) => ids.push("ex:" + e.id)));
    (window.DM1_BANK || []).forEach((b) => ids.push("bank:" + b.id));
    (window.DM1_EXAMS || []).forEach((ex) => ids.push("exam:" + ex.id));
    return ids;
  }

  function getTeacherScopeStats() {
    const ts = window.DM1_TEACHER_SCOPE;
    const ids = [];
    if (ts && ts.groups) {
      ts.groups.forEach((g) => g.items.forEach((it) => ids.push(it.masteryId)));
    }
    const uniq = Array.from(new Set(ids));
    let mastered = 0, review = 0;
    uniq.forEach((id) => {
      if (state.mastery[id] === "mastered") mastered++;
      else if (state.mastery[id] === "review") review++;
    });
    const pct = uniq.length ? Math.round((mastered / uniq.length) * 100) : 0;
    return { total: uniq.length, mastered, review, pct };
  }

  function getProgressStats() {
    const ids = getAllTrackableIds();
    let mastered = 0, review = 0;
    ids.forEach((id) => {
      if (state.mastery[id] === "mastered") mastered++;
      else if (state.mastery[id] === "review") review++;
    });
    const pct = ids.length ? Math.round((mastered / ids.length) * 100) : 0;
    return { total: ids.length, mastered, review, pct };
  }

  function updateProgressUI() {
    const st = getProgressStats();
    document.getElementById("sidebarProgressPct").textContent = st.pct + "%";
    document.getElementById("sidebarProgressFill").style.width = st.pct + "%";
    document.getElementById("sidebarProgressBar").setAttribute("aria-valuenow", String(st.pct));
  }

  function statusLabel(s) {
    if (s === "mastered") return { en: "Mastered", vi: "Đã thuộc" };
    if (s === "review") return { en: "Review", vi: "Cần ôn" };
    return { en: "Not started", vi: "Chưa học" };
  }

  function statusBtnHTML(id) {
    const cur = state.mastery[id] || "none";
    const lbl = statusLabel(cur);
    return `<button type="button" class="status-btn" data-mastery-id="${escHtml(id)}" data-status="${cur}" title="Click to cycle: Not started → Review → Mastered">
      <span class="i-en">${lbl.en}${cur === "mastered" ? " ✓" : cur === "review" ? " •" : ""}</span>
      <span class="i-vi paren">${lbl.vi}</span>
    </button>`;
  }

  function cycleMastery(id) {
    const cur = state.mastery[id] || "none";
    const next = cur === "none" ? "review" : cur === "review" ? "mastered" : "none";
    if (next === "none") delete state.mastery[id];
    else state.mastery[id] = next;
    saveState();
    updateProgressUI();
    return next;
  }

  /* ==================== 90-MINUTE EXAM TIMER ==================== */
  let timerSeconds = 90 * 60;
  let timerRunning = false;
  let timerInterval = null;

  function renderTimer() {
    const m = Math.floor(timerSeconds / 60);
    const s = timerSeconds % 60;
    document.getElementById("timerDisplay").textContent = String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
    const pill = document.getElementById("timerPill");
    pill.classList.toggle("running", timerRunning && timerSeconds > 1800);
    pill.classList.toggle("warning", timerSeconds <= 1800 && timerSeconds > 600);
    pill.classList.toggle("urgent", timerSeconds <= 600);
    document.getElementById("timerIcon").innerHTML = timerRunning
      ? `<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>`
      : `<polygon points="6 4 20 12 6 20 6 4"/>`;
  }

  function toggleTimer() {
    if (timerRunning) {
      timerRunning = false;
      clearInterval(timerInterval);
      renderTimer();
      return;
    }
    if (timerSeconds <= 0) timerSeconds = 90 * 60;
    timerRunning = true;
    timerInterval = setInterval(() => {
      if (timerSeconds > 0) {
        timerSeconds--;
        if (timerSeconds === 1800) showToast("30 minutes remaining!");
        if (timerSeconds === 600) showToast("10 minutes remaining — double-check calculations!");
        if (timerSeconds === 0) {
          timerRunning = false;
          clearInterval(timerInterval);
          showToast("Time's up! 90-minute exam finished.");
        }
        renderTimer();
      }
    }, 1000);
    renderTimer();
  }

  function resetTimer() {
    timerRunning = false;
    clearInterval(timerInterval);
    timerSeconds = 90 * 60;
    renderTimer();
    showToast("Timer reset to 90:00");
  }

  /* ==================== REUSABLE VISUAL & SOLVER BLOCKS ==================== */
  function biCard(enHtml, viHtml) {
    return `<div class="bi-grid">
      <div class="bi-block lang-en"><span class="bi-tag">EN • Exam English</span><div>${enHtml}</div></div>
      <div class="bi-block lang-vi"><span class="bi-tag">VI • Giải thích</span><div>${viHtml}</div></div>
    </div>`;
  }

  function renderEmbeddedSolver(item) {
    const S = window.DM1_SOLVERS;
    const parts = [];

    // 1. Auto-generated inline Truth Tables
    if (item.truthExprs && item.truthExprs.length) {
      parts.push(`<div class="truth-stack">${item.truthExprs.map((t) => {
        try {
          return `<div class="truth-mini-card"><div class="truth-mini-title"><span>${escHtml(t.label)}</span><a class="text-xs" href="#labs/lab-truth">Lab 01 →</a></div>${S.renderTruthTableHTML(t.expr, {})}</div>`;
        } catch (err) {
          return `<div class="callout callout-danger"><div class="text-xs">${escHtml(err.message)}</div></div>`;
        }
      }).join("")}</div>`);
    }

    // 2. Backtracking Recursion / Pruning SVG Tree (Zoomable)
    if (item.backtrackTree) {
      const bt = item.backtrackTree;
      const res = S.renderBacktrackTreeSVG(bt.type, bt.n, bt.k, bt.rule);
      const initZ = res.nodeCount > 24 ? 0.65 : res.nodeCount > 14 ? 0.85 : 1;
      parts.push(`<div class="mt-3">
        <div class="flex justify-between items-center flex-wrap gap-2 mb-2">
          <div class="text-xs fw-700 text-muted">BACKTRACKING SEARCH TREE (${res.count} valid configs, ${res.nodeCount} nodes):</div>
          <a class="btn btn-sm" href="#labs/lab-gen">Open in Lab 05 →</a>
        </div>
        ${S.wrapZoomTree(res.svg, { initialZoom: initZ, caption: "Green = valid leaf • Red = pruned branch" })}
        <div class="text-xs text-muted mt-2"><strong>Valid configurations:</strong> <code>${escHtml(res.configs.join(", "))}</code></div>
      </div>`);
    }

    // 3. 0-1 Knapsack Branch & Bound (Sorted table + Zoomable Tree + Clickable Node + DFS Log)
    if (item.knapsack) {
      const sid = "kp-" + (++solverSeq);
      const res = S.solveKnapsackBB(item.knapsack.items, item.knapsack.capacity, 450);
      SOLVER_CACHE.set(sid, { kind: "knapsack", res });
      const initZ = res.nodes.length > 28 ? 0.55 : res.nodes.length > 14 ? 0.78 : 1;
      const ratioRows = res.sorted.map((it, idx) => `<tr><td class="mono">${idx + 1}</td><td class="mono fw-700">${escHtml(it.name)}</td><td class="mono">${it.c}</td><td class="mono">${it.a}</td><td class="mono">${S.fmtNum(it.ratio, 3)}</td><td class="mono fw-700">${res.xBestOrig ? res.xBestOrig[it.origIdx] : 0}</td></tr>`).join("");
      const origVec = res.xBestOrig ? res.xBestOrig.join(", ") : "";
      const logLines = (res.trace || []).map((line) => `<div class="log-line">${escHtml(line)}</div>`).join("");
      const autoOpenLog = (res.trace || []).length <= 28 ? " open" : "";

      parts.push(`<div class="mt-3" data-solver-box="${sid}">
        <div class="flex justify-between items-center flex-wrap gap-2 mb-2">
          <div class="text-xs fw-700 text-muted">EXACT 0-1 KNAPSACK BRANCH &amp; BOUND (b = ${item.knapsack.capacity}, ${res.nodes.length} nodes${res.truncated ? " — node cap reached" : ""}):</div>
          <a class="btn btn-sm" href="#labs/lab-knapsack">Open in Lab 06 →</a>
        </div>
        <div class="callout callout-success" style="padding:10px 14px;margin-bottom:10px;">
          <div class="text-sm fw-700 mono">Optimal (original order ${res.sorted.map((_, i) => "x" + (i + 1)).join(",")}): x* = (${origVec}) &nbsp;|&nbsp; f* = ${S.fmtNum(res.fBest)} &nbsp;|&nbsp; weight = ${S.fmtNum(res.totalWeight)} / ${item.knapsack.capacity}</div>
        </div>
        <div class="table-wrap mb-2"><table class="data-table center">
          <thead><tr><th>Order</th><th>Item</th><th>Value cⱼ</th><th>Weight aⱼ</th><th>Ratio cⱼ/aⱼ ↓</th><th>xⱼ*</th></tr></thead>
          <tbody>${ratioRows}</tbody>
        </table></div>
        ${S.wrapZoomTree(S.renderKnapsackTreeSVG(res, true), { initialZoom: initZ, caption: "Click any node to inspect σ, w, g & partial vector" })}
        <div class="solver-node-detail" id="detail-${sid}"></div>
        ${logLines ? `<details class="mt-2"${autoOpenLog}><summary class="text-xs fw-700" style="cursor:pointer;">Show Complete DFS Trace Log (${res.trace.length} steps)</summary><div class="dfs-log-box">${logLines}</div></details>` : ""}
      </div>`);
    }

    // 4. TSP Matrix Reduction (Initial Matrix + Penalties + Zoomable Tree + Clickable Node Matrix)
    if (item.tspMatrix) {
      const sid = "tsp-" + (++solverSeq);
      const res = S.solveTSPReduction(item.tspMatrix, 140);
      SOLVER_CACHE.set(sid, { kind: "tsp", res });
      const r0 = res.nodes[0];
      const initZ = res.nodes.length > 20 ? 0.62 : res.nodes.length > 10 ? 0.8 : 1;
      const toursStr = res.optimalTours && res.optimalTours.length ? res.optimalTours.join("  OR  ") : (res.bestTour ? res.bestTour.join("→") : "None");

      parts.push(`<div class="mt-3" data-solver-box="${sid}">
        <div class="flex justify-between items-center flex-wrap gap-2 mb-2">
          <div class="text-xs fw-700 text-muted">EXACT TSP MATRIX REDUCTION (${res.nodes.length} nodes${res.truncated ? " — cap hit" : ""}):</div>
          <a class="btn btn-sm" href="#labs/lab-tsp">Open in Lab 07 →</a>
        </div>
        <div class="callout callout-success" style="padding:10px 14px;margin-bottom:10px;">
          <div class="text-sm fw-700 mono">LB₀ = ${S.fmtNum(r0.lb)} &nbsp;|&nbsp; Optimal Cost = ${S.fmtNum(res.bestCost)} &nbsp;|&nbsp; Tour(s): ${escHtml(toursStr)}</div>
        </div>
        ${S.wrapZoomTree(S.renderTSPTreeSVG(res, true), { initialZoom: initZ, caption: "Click any node below to inspect its exact reduced matrix & θ(i,j) penalties" })}
        <div class="solver-node-detail" id="detail-${sid}"></div>
      </div>`);
    }

    // 5. Collapsible C++ Reference Code (Textbook programming exercises only)
    if (item.cppCode) {
      parts.push(`<details class="cpp-box">
        <summary><span>${escHtml(item.cppTitle || "Collapsible C++ Reference Implementation")}</span></summary>
        <pre class="code-block"><code>${escHtml(item.cppCode)}</code></pre>
      </details>`);
    }

    return parts.join("");
  }

  function renderTSPNodeDetailHTML(res, nodeId) {
    const S = window.DM1_SOLVERS;
    const nd = res.nodes.find((x) => x.id === nodeId) || res.nodes[0];
    const r = nd.red;
    return `<div class="card mt-2" style="padding:14px 16px;">
      <div class="flex justify-between items-center flex-wrap gap-2 mb-2">
        <div class="fw-700 text-sm">Node #${nd.id}: <span class="mono">${escHtml(nd.status === "root" ? "ROOT" : nd.edgeLabel)}</span> ${nd.edges.length ? `• Selected: <code>${nd.edges.map((e) => "(" + e[0] + "," + e[1] + ")").join(", ")}</code>` : ""}</div>
        <span class="badge ${nd.status === "optimal" ? "badge-success" : nd.status === "pruned" ? "badge-danger" : "badge-primary"}">${escHtml(nd.note)}</span>
      </div>
      <div class="text-xs text-muted mb-2">rᵢ mins = (${r.rowMins.join(", ")}) ⇒ Σr = <strong>${S.fmtNum(r.rowSum)}</strong> &nbsp;|&nbsp; sⱼ mins = (${r.colMins.join(", ")}) ⇒ Σs = <strong>${S.fmtNum(r.colSum)}</strong> &nbsp;|&nbsp; LB = <strong>${S.fmtNum(nd.lb)}</strong></div>
      <div class="flex flex-wrap gap-3 items-center">
        <div><div class="text-xs fw-700 text-muted mb-2">Before reduction:</div>${S.renderTSPMatrixHTML(nd.rawMat, nd.rowIds, nd.colIds, { rowMins: r.rowMins, colMins: r.colMins, rowSum: r.rowSum, colSum: r.colSum })}</div>
        <div><div class="text-xs fw-700 text-muted mb-2">Reduced + θ(i,j) (red = max):</div>${S.renderTSPMatrixHTML(r.reduced, nd.rowIds, nd.colIds, { penalties: nd.pen.penalties, best: nd.pen.best })}</div>
      </div>
    </div>`;
  }

  function bindEmbeddedWidgets(scopeEl) {
    const S = window.DM1_SOLVERS;
    S.bindZoomTrees(scopeEl);
    scopeEl.querySelectorAll("[data-solver-box]").forEach((box) => {
      if (box.dataset.solverBound) return;
      box.dataset.solverBound = "1";
      const sid = box.dataset.solverBox;
      const entry = SOLVER_CACHE.get(sid);
      if (!entry) return;
      const detail = box.querySelector("#detail-" + sid);
      if (entry.kind === "tsp") {
        detail.innerHTML = renderTSPNodeDetailHTML(entry.res, 0);
        box.querySelectorAll(".tree-node").forEach((g) => {
          g.addEventListener("click", () => {
            const nid = Number(g.dataset.nodeId);
            detail.innerHTML = renderTSPNodeDetailHTML(entry.res, nid);
            box.querySelectorAll(".tree-node").forEach((x) => x.classList.toggle("selected", x === g));
          });
        });
      } else if (entry.kind === "knapsack") {
        box.querySelectorAll(".tree-node").forEach((g) => {
          g.addEventListener("click", () => {
            const nd = entry.res.nodes.find((x) => x.id === Number(g.dataset.nodeId));
            if (!nd) return;
            box.querySelectorAll(".tree-node").forEach((x) => x.classList.toggle("selected", x === g));
            detail.innerHTML = `<div class="card mt-2" style="padding:12px 14px;font-size:0.86rem;"><strong>Node #${nd.id} (${escHtml(nd.status === "root" ? "ROOT" : nd.edgeLabel)})</strong> — σ = ${S.fmtNum(nd.sigma)}, w = ${S.fmtNum(nd.w)}, g = ${nd.g === null ? "N/A" : S.fmtNum(nd.g)}<br><span class="text-xs text-muted">${escHtml(nd.note)} • Assignment: <code>(${nd.assignment.join(", ")})</code></span></div>`;
          });
        });
      }
    });
  }

  /* ==================== VIEW 1: DASHBOARD (#home) ==================== */
  function viewHome() {
    const st = getProgressStats();
    const tsSt = getTeacherScopeStats();
    const knownCount = Object.keys(state.knownCards).filter((k) => state.knownCards[k]).length;

    const chCards = window.DM1_CHAPTERS.map((ch) => {
      const exIds = ch.exercises.map((e) => "ex:" + e.id);
      const done = exIds.filter((id) => state.mastery[id] === "mastered").length;
      return `<a href="#chapter/${ch.num}" class="card card-interactive priority-card ${ch.accent}" style="text-decoration:none;color:inherit;">
        <div class="priority-card-top">
          <span class="badge badge-ch${ch.num}"><span class="i-en">${ch.badgeEn}</span><span class="i-vi paren">${ch.badgeVi}</span></span>
          <span class="mono text-xs text-muted">${done}/${exIds.length} ex</span>
        </div>
        <h3 class="card-title"><span class="i-en">${ch.titleEn}</span><span class="i-vi block-sep">${ch.titleVi}</span></h3>
        <p class="text-sm text-muted" style="margin:0;"><span class="lang-en">${ch.descEn}</span><span class="lang-vi block-sep">${ch.descVi}</span></p>
      </a>`;
    }).join("");

    const priCards = window.DM1_PRIORITY.map((p) => `
      <a href="#priority/${p.id}" class="card card-interactive priority-card c${p.chapter}" style="text-decoration:none;color:inherit;padding:16px;">
        <div class="priority-card-top">
          <span class="priority-num">HOT #${p.num}</span>
          <span class="badge badge-ch${p.chapter}"><span class="i-en">${p.badgeEn}</span><span class="i-vi paren">${p.badgeVi}</span></span>
        </div>
        <div class="fw-700" style="font-size:0.96rem;line-height:1.3;"><span class="i-en">${p.titleEn}</span><span class="i-vi block-sep">${p.titleVi}</span></div>
        <div class="text-xs text-muted">${state.mastery["pri:" + p.id] === "mastered" ? "✓ Mastered" : state.mastery["pri:" + p.id] === "review" ? "• Needs review" : "Click to study + lab →"}</div>
      </a>`).join("");

    mainEl.innerHTML = `
      <section class="bento-hero">
        <div>
          <span class="badge" style="background:rgba(255,255,255,0.16);color:#fff;border-color:rgba(255,255,255,0.28);">PTIT • DISCRETE MATHEMATICS 1 (CH 1–4 ONLY)</span>
          <h1><span class="i-en">Master Your English Final Exam</span><span class="i-vi block-sep" style="color:#c7d2fe;font-size:0.65em;font-family:var(--font-sans);margin-top:6px;">Ôn thi Toán Rời Rạc 1 bằng Tiếng Anh + Giải chi tiết 100%</span></h1>
          <p><span class="i-en">Exhaustive PTIT textbook theory (Ch 1–4), full step-by-step solutions for every textbook exercise, Final Exam Bank #1–#68, and all 10 Mock Exam Sets — plus 7 interactive labs.</span><span class="i-vi block-sep" style="font-size:0.9em;opacity:0.92;">Đầy đủ lý thuyết giáo trình PTIT (Ch 1–4), giải chi tiết toàn bộ bài tập cuối chương, ngân hàng #1–#68, 10 đề mẫu &amp; 7 phòng thí nghiệm tương tác.</span></p>
          <div class="flex flex-wrap gap-2">
            <a href="#teacher-scope" class="btn" style="background:#fef3c7;color:#78350f;border-color:#fcd34d;">★ <span class="i-en">Teacher's Focus</span><span class="i-vi paren">Trọng tâm thầy dặn</span></a>
            <a href="#bank" class="btn" style="background:#fff;color:#1e1b4b;border-color:#fff;"><span class="i-en">Exam Bank #1–68</span><span class="i-vi paren">Ngân hàng BT</span></a>
            <a href="#exams" class="btn" style="background:rgba(255,255,255,0.14);color:#fff;border-color:rgba(255,255,255,0.3);"><span class="i-en">10 Mock Exams</span><span class="i-vi paren">10 Đề mẫu</span></a>
          </div>
        </div>
        <div class="hero-stats">
          <div class="hero-stat"><div class="hero-stat-val">${st.pct}%</div><div class="hero-stat-lbl">Overall (${st.mastered}/${st.total})</div></div>
          <div class="hero-stat"><div class="hero-stat-val">${(window.DM1_BANK || []).length}</div><div class="hero-stat-lbl">Bank Problems Solved</div></div>
          <div class="hero-stat"><div class="hero-stat-val">10 Sets</div><div class="hero-stat-lbl">Full-Depth Mock Exams</div></div>
          <div class="hero-stat"><div class="hero-stat-val">${knownCount}/${window.DM1_FLASHCARDS.length}</div><div class="hero-stat-lbl">Flashcards Mastered</div></div>
        </div>
      </section>

      <section class="teacher-hero">
        <div>
          <span class="teacher-badge">★ VIDEO-VERIFIED • 0:00–5:24 (NO CH.5)</span>
          <h2><span class="i-en">Đúng Trọng Tâm Thầy Dặn — Dedicated Checklist</span><span class="i-vi block-sep" style="color:#fde68a;font-size:0.68em;font-family:var(--font-sans);">Danh sách bài đúng 100% theo video Meet thầy dặn ôn</span></h2>
          <p><span class="i-en">Ch.1 Bài 1 &amp; Bank #1 • Ch.2 Stars &amp; Bars (#34–37, #54) &amp; Recurrences (#38–53) • Ch.3 Big-O + Gen Ex 1–3 (#12,13,15,17,18) • Ch.4 Knapsack B&amp;B (#64–66) &amp; TSP Reduction (#67–68).</span><span class="i-vi block-sep" style="font-size:0.86em;">#64–66 <strong>bắt buộc Nhánh cận</strong>; #67–68 <strong>bắt buộc Rút gọn ma trận</strong>. Chương 5 KHÔNG thi!</span></p>
          <a href="#teacher-scope" class="btn" style="background:#fff;color:#312e81;border-color:#fff;"><span class="i-en">Open Teacher's Focus Checklist →</span><span class="i-vi paren">Mở danh sách ôn trọng tâm</span></a>
        </div>
        <div style="background:rgba(255,255,255,0.12);border:1px solid rgba(255,255,255,0.24);border-radius:14px;padding:16px;">
          <div class="flex justify-between items-center text-sm fw-700 mb-2">
            <span>Teacher Scope Progress</span>
            <span class="mono">${tsSt.pct}% (${tsSt.mastered}/${tsSt.total})</span>
          </div>
          <div class="progress-bar" style="height:10px;background:rgba(255,255,255,0.22);">
            <div class="progress-fill" style="width:${tsSt.pct}%;background:#fbbf24;"></div>
          </div>
          <div class="text-xs mt-2" style="color:#e0e7ff;">Review marked: ${tsSt.review} • Mastered: ${tsSt.mastered} • Remaining: ${tsSt.total - tsSt.mastered}</div>
        </div>
      </section>

      <div class="callout callout-warn">
        <div class="callout-title"><span class="i-en">Verified Errata Caught &amp; Fixed (Textbook + Bank + Mock PDF)</span><span class="i-vi paren">Toàn bộ lỗi in đã phát hiện &amp; đính chính</span></div>
        <div class="text-sm">
          <span class="lang-en"><strong>Mock SET 03 P4:</strong> PDF wrote <code>LB₀=104</code> (missed <code>s₄=10</code>) → true <strong>LB₀=114</strong>. &nbsp;|&nbsp; <strong>Bank #12e:</strong> <code>(A-B)-C=(A-B)-(B-C)</code> is FALSE! &nbsp;|&nbsp; <strong>PTIT Textbook:</strong> p.9/13/16–18 (Logic &amp; Sets), p.26–27 (<code>D₇=1854</code>), p.34–38 (Recurrence &amp; complex root), p.50 (Bubble Sort), p.78 &amp; p.84 (Knapsack <code>(1,1,0,0)</code>), p.118 (<code>#63a</code> label typo).</span>
          <span class="lang-vi block-sep">Đã đính chính đầy đủ: <strong>SET 03 Bài 4</strong> (LB₀=114), <strong>Bank #12e</strong> (sai, kèm phản ví dụ!), giáo trình tr.9, 13, 16–18, 26–27, 34–38, 50, 78, 84, và 118.</span>
        </div>
      </div>

      <h2 class="sec-title"><span class="i-en">Complete Course Chapters (1–4) + Slide Extensions</span><span class="i-vi paren">Lý thuyết &amp; Bài tập Chương 1–4</span></h2>
      <div class="grid-2">${chCards}</div>

      <h2 class="sec-title"><span class="i-en">7 High-Yield Exam Priority Topics</span><span class="i-vi paren">7 Chủ đề trọng tâm ôn thi</span></h2>
      <div class="grid-auto">${priCards}</div>
    `;
  }

  /* ==================== VIEW 1B: TEACHER'S FOCUS (#teacher-scope) ==================== */
  function viewTeacherScope() {
    const ts = window.DM1_TEACHER_SCOPE;
    const st = getTeacherScopeStats();
    mainEl.innerHTML = `
      <div class="page-hero">
        <div class="eyebrow"><span class="teacher-badge">★ Đúng Trọng Tâm Thầy Dặn</span></div>
        <h1 class="page-title"><span class="i-en">Lecturer's Confirmed Exam Scope Checklist</span><span class="i-vi block-sep" style="font-size:0.62em;font-family:var(--font-sans);color:var(--ink-muted);">Lộ trình đúng trọng tâm thầy dặn (Chương 1–4, KHÔNG thi Chương 5)</span></h1>
      </div>

      <div class="card mb-4">
        <div class="flex justify-between items-center flex-wrap gap-2 mb-2">
          <div class="fw-700">Teacher-Scope Mastery: <span class="mono" style="color:var(--primary);">${st.mastered} / ${st.total} (${st.pct}%)</span></div>
          <span class="badge badge-warn">Needs review: ${st.review}</span>
        </div>
        <div class="progress-bar" style="height:10px;"><div class="progress-fill" style="width:${st.pct}%;background:var(--ch4);"></div></div>
        <div class="mt-3">${biCard(ts.sourceNoteEn, ts.sourceNoteVi)}</div>
      </div>

      ${ts.groups.map((g) => `
        <div class="scope-group">
          <div class="scope-group-head">
            <div>
              <div class="flex flex-wrap gap-2 items-center mb-2">
                <span class="badge badge-ch${g.ch}">Chapter ${g.ch}</span>
                <span class="ts-pill">⏱ ${escHtml(g.ts)}</span>
              </div>
              <h3 class="card-title"><span class="i-en">${g.titleEn}</span><span class="i-vi block-sep" style="font-size:0.88em;color:var(--ink-muted);">${g.titleVi}</span></h3>
            </div>
          </div>
          <div class="text-sm text-muted mb-2"><span class="lang-en">${g.noteEn}</span><span class="lang-vi block-sep">${g.noteVi}</span></div>
          ${g.methodRuleEn ? `<div class="method-rule mb-3"><div class="lang-en">${g.methodRuleEn}</div><div class="lang-vi mt-2">${g.methodRuleVi}</div></div>` : ""}
          <div>
            ${g.items.map((it) => `
              <div class="scope-item-row">
                <div>
                  <div class="fw-700 text-sm">${escHtml(it.label)}</div>
                  <div class="text-xs text-muted"><span class="lang-en">${it.descEn}</span><span class="lang-vi block-sep">${it.descVi}</span></div>
                </div>
                <div class="flex flex-wrap gap-2 items-center">
                  ${statusBtnHTML(it.masteryId)}
                  <a href="${it.href}" class="btn btn-sm btn-primary">Solution →</a>
                  ${it.labHref ? `<a href="${it.labHref}" class="btn btn-sm">Lab</a>` : ""}
                </div>
              </div>`).join("")}
          </div>
        </div>`).join("")}
    `;
  }

  /* ==================== VIEW 2: PRIORITY 7 HUB (#priority[/id]) ==================== */
  function viewPriority(selectedId) {
    const list = window.DM1_PRIORITY;
    const active = list.find((p) => p.id === selectedId) || list[0];

    const tabs = list.map((p) => `<a href="#priority/${p.id}" class="tab-btn ${p.id === active.id ? "active" : ""}" style="text-decoration:none;"><span class="mono">${p.num}</span> <span class="i-en">${p.titleEn.split("&")[0].split("(")[0].trim()}</span><span class="i-vi paren">${p.badgeVi.split("•")[1].trim()}</span></a>`).join("");
    const opTbl = active.operatorTable ? `<div class="table-wrap mt-3"><table class="data-table center"><thead><tr>${active.operatorTable[0].map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${active.operatorTable.slice(1).map((r) => `<tr>${r.map((c) => `<td class="${c === "T" ? "val-t" : c === "F" ? "val-f" : ""}">${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>` : "";

    mainEl.innerHTML = `
      <div class="page-hero">
        <div class="eyebrow">Priority Exam Hub • 7 Focus Topics</div>
        <h1 class="page-title"><span class="i-en">7 High-Yield Topics for the Final Exam</span><span class="i-vi block-sep" style="font-size:0.62em;font-family:var(--font-sans);color:var(--ink-muted);">7 chủ đề trọng tâm bạn cần nắm vững nhất trước khi thi</span></h1>
      </div>
      <div class="tab-bar">${tabs}</div>

      <div class="card">
        <div class="exercise-head">
          <div>
            <div class="flex flex-wrap gap-2 items-center mb-2">
              <span class="badge badge-ch${active.chapter}">#${active.num} • <span class="i-en">${active.badgeEn}</span><span class="i-vi paren">${active.badgeVi}</span></span>
              <span class="badge badge-primary"><span class="i-en">${active.weightEn}</span><span class="i-vi paren">${active.weightVi}</span></span>
            </div>
            <h2 style="font-family:var(--font-serif);font-size:1.65rem;margin:0;"><span class="i-en">${active.titleEn}</span><span class="i-vi block-sep" style="font-size:0.68em;font-family:var(--font-sans);color:var(--ink-muted);">${active.titleVi}</span></h2>
          </div>
          <div class="flex flex-wrap gap-2 items-center">
            ${statusBtnHTML("pri:" + active.id)}
            <a href="#labs/${active.labId}" class="btn btn-primary btn-sm"><span class="i-en">Open Interactive Lab →</span><span class="i-vi paren">Mở Lab tương tác</span></a>
          </div>
        </div>
        <div class="mt-3">${biCard(active.summaryEn, active.summaryVi)}</div>
        <h3 class="mt-4 mb-2" style="font-size:1rem;"><span class="i-en">Key Formulas</span><span class="i-vi paren">Công thức cốt lõi</span></h3>
        <div class="grid-2">${active.formulas.map((f) => `<div class="formula-box" style="margin:0;"><div class="text-xs fw-700 text-muted mb-2"><span class="i-en">${f.labelEn}</span><span class="i-vi paren">${f.labelVi}</span></div>${f.tex}</div>`).join("")}</div>
        ${opTbl}
        <h3 class="mt-4 mb-2" style="font-size:1rem;"><span class="i-en">Exam Step-by-Step Procedure</span><span class="i-vi paren">Quy trình giải chuẩn ăn điểm</span></h3>
        <div class="bi-grid">
          <div class="bi-block lang-en"><span class="bi-tag">EN • Steps</span><ol class="step-list">${active.stepsEn.map((s) => `<li class="step-item"><div>${s}</div></li>`).join("")}</ol></div>
          <div class="bi-block lang-vi"><span class="bi-tag">VI • Các bước làm</span><ol class="step-list">${active.stepsVi.map((s) => `<li class="step-item"><div>${s}</div></li>`).join("")}</ol></div>
        </div>
        <div class="callout callout-danger mt-4">
          <div class="callout-title"><span class="i-en">Common Exam Traps &amp; Textbook Errata</span><span class="i-vi paren">Bẫy phòng thi &amp; Lỗi giáo trình</span></div>
          <div class="bi-grid mt-2">
            <ul class="lang-en" style="margin:0;padding-left:18px;font-size:0.88rem;">${active.trapsEn.map((t) => `<li style="margin-bottom:5px;">${t}</li>`).join("")}</ul>
            <ul class="lang-vi" style="margin:0;padding-left:18px;font-size:0.88rem;">${active.trapsVi.map((t) => `<li style="margin-bottom:5px;">${t}</li>`).join("")}</ul>
          </div>
        </div>
        <h3 class="mt-4 mb-2" style="font-size:1rem;"><span class="i-en">Canonical Worked Example</span><span class="i-vi paren">Ví dụ mẫu kinh điển</span></h3>
        ${biCard(active.workedEn, active.workedVi)}
      </div>

      <h3 class="mt-4 mb-2" style="font-size:1.05rem;"><span class="i-en">Try it live right here:</span><span class="i-vi paren">Thực hành ngay bên dưới:</span></h3>
      <div id="inlineLabMount"></div>
    `;
    window.DM1_SOLVERS.mountLabById(active.labId, document.getElementById("inlineLabMount"));
  }

  /* ==================== VIEW 3: INTERACTIVE LABS (#labs[/labId]) ==================== */
  function viewLabs(selectedLab) {
    const defs = window.DM1_SOLVERS.LAB_DEFS;
    const active = defs.find((d) => d.id === selectedLab) || defs[0];
    mainEl.innerHTML = `
      <div class="page-hero">
        <div class="eyebrow">Interactive Study Console • 7 Live Labs</div>
        <h1 class="page-title"><span class="i-en">Interactive Math &amp; Algorithm Labs</span><span class="i-vi block-sep" style="font-size:0.62em;font-family:var(--font-sans);color:var(--ink-muted);">7 công cụ tính toán &amp; mô phỏng trực quan chạy 100% trên trình duyệt</span></h1>
      </div>
      <div class="tab-bar">
        ${defs.map((d) => `<a href="#labs/${d.id}" class="tab-btn ${d.id === active.id ? "active" : ""}" style="text-decoration:none;"><span class="mono">${d.num}</span> <span class="i-en">${d.titleEn}</span><span class="i-vi paren">${d.titleVi}</span></a>`).join("")}
      </div>
      <div id="labMountPoint"></div>
    `;
    window.DM1_SOLVERS.mountLabById(active.id, document.getElementById("labMountPoint"));
  }

  /* ==================== VIEW 4: CHAPTER VIEW (#chapter/1..4[/ex/id]) ==================== */
  function viewChapter(chNum, focusExId) {
    const ch = window.DM1_CHAPTERS.find((c) => c.num === Number(chNum)) || window.DM1_CHAPTERS[0];
    const th = (window.DM1_THEORY && window.DM1_THEORY[ch.num]) || { sections: [], slideExt: [] };
    const priBtns = ch.priorityIds.map((pid) => {
      const p = window.DM1_PRIORITY.find((x) => x.id === pid);
      return p ? `<a href="#priority/${p.id}" class="btn btn-primary btn-sm">Hot #${p.num}: ${p.titleEn.split("(")[0].trim()} →</a>` : "";
    }).join("");

    const jumpPills = th.sections.map((s) => `<a class="jump-pill" href="javascript:void(0)" data-scroll-to="${s.id}">§${escHtml(s.num)} ${escHtml(s.titleEn.split(":")[0].split("—")[0].slice(0, 26))}</a>`).join("") +
      (th.slideExt && th.slideExt.length ? `<a class="jump-pill" href="javascript:void(0)" data-scroll-to="slide-ext-${ch.num}" style="border-color:var(--ch2-border);color:var(--ch2);">+ Slide Extension</a>` : "") +
      `<a class="jump-pill" href="javascript:void(0)" data-scroll-to="ch-exercises-${ch.num}" style="border-color:var(--primary-border);color:var(--primary);">↓ Exercises (${ch.exercises.length})</a>`;

    mainEl.innerHTML = `
      <div class="page-hero">
        <div class="eyebrow"><span class="badge badge-ch${ch.num}"><span class="i-en">${ch.badgeEn}</span><span class="i-vi paren">${ch.badgeVi}</span></span></div>
        <h1 class="page-title">Chapter ${ch.num}: <span class="i-en">${ch.titleEn}</span><span class="i-vi block-sep" style="font-size:0.62em;font-family:var(--font-sans);color:var(--ink-muted);">Chương ${ch.num}: ${ch.titleVi}</span></h1>
        <p class="page-desc"><span class="lang-en">${ch.descEn}</span><span class="lang-vi block-sep">${ch.descVi}</span></p>
        <div class="flex flex-wrap gap-2 mt-3">${priBtns}<a href="#bank" class="btn btn-sm">Bank #1–68 →</a></div>
      </div>

      <div class="jump-pills">${jumpPills}</div>

      <h2 class="sec-title"><span class="i-en">Exhaustive Textbook Theory (PTIT Ch.${ch.num})</span><span class="i-vi paren">Lý thuyết đầy đủ giáo trình PTIT</span></h2>
      ${th.sections.map((sec) => `
        <div class="card mb-3 theory-section" id="${sec.id}">
          <div class="flex items-center gap-2 mb-2"><span class="badge badge-ch${ch.num}">§${escHtml(sec.num)}</span><h3 class="card-title"><span class="i-en">${sec.titleEn}</span><span class="i-vi block-sep" style="font-size:0.88em;color:var(--ink-muted);">${sec.titleVi}</span></h3></div>
          ${biCard(sec.bodyEn, sec.bodyVi)}
          ${sec.calloutEn ? `<div class="callout callout-danger mt-3"><div class="callout-title">Textbook Errata / Lưu ý lỗi in</div><div class="lang-en text-sm">${sec.calloutEn}</div><div class="lang-vi text-sm mt-2">${sec.calloutVi}</div></div>` : ""}
        </div>`).join("")}

      ${th.slideExt && th.slideExt.length ? `
        <div id="slide-ext-${ch.num}" class="theory-section">
          <h2 class="sec-title"><span class="i-en">Optional Reference Extensions from Slides (Non-Exam)</span><span class="i-vi paren">Mở rộng tham khảo từ Slide cô Nguyễn Kiều Linh (Ngoài trọng tâm thi)</span></h2>
          ${th.slideExt.map((sx) => `
            <div class="slide-ext-card">
              <div class="flex flex-wrap gap-2 items-center mb-2"><span class="slide-ext-badge"><span class="i-en">${sx.badgeEn}</span><span class="i-vi paren">${sx.badgeVi}</span></span></div>
              <h3 class="card-title mb-3"><span class="i-en">${sx.titleEn}</span><span class="i-vi block-sep" style="font-size:0.88em;color:var(--ink-muted);">${sx.titleVi}</span></h3>
              ${biCard(sx.bodyEn, sx.bodyVi)}
            </div>`).join("")}
        </div>` : ""}

      <div class="flex justify-between items-center flex-wrap gap-2 mt-4 mb-2" id="ch-exercises-${ch.num}">
        <h2 class="sec-title" style="margin:0;"><span class="i-en">All End-of-Chapter Exercises (${ch.exercises.length})</span><span class="i-vi paren">Toàn bộ bài tập cuối chương ${ch.num}</span></h2>
        <div class="flex gap-2">
          <button type="button" class="btn btn-sm" id="expandAllSolBtn"><span class="i-en">Show All Solutions</span><span class="i-vi paren">Hiện hết</span></button>
          <button type="button" class="btn btn-sm" id="collapseAllSolBtn"><span class="i-en">Hide All</span><span class="i-vi paren">Ẩn hết</span></button>
        </div>
      </div>

      ${ch.exercises.map((ex) => renderExerciseCardHTML(ex, ch.num, "ex:" + ex.id, focusExId === ex.id)).join("")}
    `;

    mainEl.querySelectorAll("[data-scroll-to]").forEach((a) => {
      a.addEventListener("click", () => {
        const el = document.getElementById(a.dataset.scrollTo);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
    bindSolutionToggles();
    if (focusExId) {
      const target = document.getElementById("card-" + focusExId);
      if (target) {
        bindEmbeddedWidgets(target);
        setTimeout(() => target.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
      }
    }
  }

  function renderExerciseCardHTML(ex, chNum, masteryId, autoOpen) {
    const openAttr = autoOpen ? "" : " hidden";
    const expAttr = autoOpen ? "true" : "false";
    const btnLbl = autoOpen
      ? `<span class="i-en">Hide Solution</span><span class="i-vi paren">Ẩn lời giải</span>`
      : `<span class="i-en">Show Solution</span><span class="i-vi paren">Xem lời giải</span>`;
    return `
      <div class="exercise-card" id="card-${escHtml(ex.id)}"${autoOpen ? ` style="border-color:var(--primary);box-shadow:var(--shadow-sm);"` : ""}>
        <div class="exercise-head">
          <div class="exercise-meta">
            <span class="badge badge-ch${chNum}">${escHtml(ex.src || ex.num)}</span>
            ${ex.teacher ? `<span class="teacher-badge" title="${escHtml(ex.teacherRef || "")}">★ Teacher Focus</span>` : ""}
            ${ex.hasErrata ? `<span class="badge badge-danger">Errata!</span>` : ""}
            <span class="badge badge-muted"><span class="i-en">${ex.tagEn}</span><span class="i-vi paren">${ex.tagVi}</span></span>
          </div>
          <div class="flex flex-wrap gap-2 items-center">
            ${statusBtnHTML(masteryId)}
            <button type="button" class="btn btn-sm btn-primary" data-toggle-sol="sol-${escHtml(ex.id)}" aria-expanded="${expAttr}">${btnLbl}</button>
          </div>
        </div>
        ${biCard(ex.promptEn, ex.promptVi)}
        <div class="sol-panel" id="sol-${escHtml(ex.id)}"${openAttr}>
          <div class="bi-grid">
            <div class="bi-block lang-en"><span class="bi-tag">EN • Full Solution</span><ol class="step-list">${ex.solEn.map((s) => `<li class="step-item"><div>${s}</div></li>`).join("")}</ol></div>
            <div class="bi-block lang-vi"><span class="bi-tag">VI • Lời giải chi tiết</span><ol class="step-list">${ex.solVi.map((s) => `<li class="step-item"><div>${s}</div></li>`).join("")}</ol></div>
          </div>
          ${renderEmbeddedSolver(ex)}
        </div>
      </div>`;
  }

  /* ==================== VIEW 4B: FINAL EXAM BANK (#bank[/id]) ==================== */
  let bankFilter = "all";
  let bankQuery = "";

  function viewBank(focusId) {
    const all = window.DM1_BANK || [];
    if (focusId) { bankFilter = "all"; bankQuery = ""; }

    function renderList() {
      const wrap = document.getElementById("bankListWrap");
      const q = bankQuery.trim().toLowerCase();
      const filtered = all.filter((b) => {
        if (bankFilter === "teacher" && !b.teacher) return false;
        if (["1", "2", "3", "4"].includes(bankFilter) && String(b.ch) !== bankFilter) return false;
        if (!q) return true;
        return (b.num + " " + b.tagEn + " " + b.tagVi + " " + b.promptEn + " " + b.promptVi).toLowerCase().includes(q);
      });
      document.getElementById("bankCountLbl").textContent = `${filtered.length} / ${all.length} problems`;
      wrap.innerHTML = filtered.map((b) => renderExerciseCardHTML(b, b.ch, "bank:" + b.id, focusId === b.id)).join("") || `<div class="card text-muted">No matching problems in filter.</div>`;
      bindSolutionToggles();
      typesetMath(wrap);
      if (focusId) {
        const el = document.getElementById("card-" + focusId);
        if (el) {
          bindEmbeddedWidgets(el);
          setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
        }
      }
    }

    mainEl.innerHTML = `
      <div class="page-hero">
        <div class="eyebrow">PTIT Textbook Final Exam Bank • Pages 109–119</div>
        <h1 class="page-title"><span class="i-en">Complete Exam Bank Solutions (#1–#68)</span><span class="i-vi block-sep" style="font-size:0.62em;font-family:var(--font-sans);color:var(--ink-muted);">Giải chi tiết 100% Ngân hàng bài tập cuối sách PTIT (có bảng chân lý, code C++ thu gọn, cây B&amp;B &amp; TSP!)</span></h1>
      </div>

      <div class="card mb-3">
        <div class="flex justify-between items-center flex-wrap gap-2">
          <div class="filter-row" style="margin:0;">
            ${[["all", "All"], ["teacher", "★ Teacher Focus"], ["1", "Ch 1 (#1–12)"], ["2", "Ch 2 (#20–63)"], ["3", "Ch 3 (#12–19)"], ["4", "Ch 4 (#64–68)"]].map(([k, l]) => `<button type="button" class="chip ${bankFilter === k ? "active" : ""}" data-bank-f="${k}">${l}</button>`).join("")}
          </div>
          <div class="flex gap-2 items-center flex-wrap">
            <input type="text" id="bankSearchInp" value="${escHtml(bankQuery)}" placeholder="Search #34, 000, knapsack, 68..." style="padding:7px 11px;border-radius:10px;border:1px solid var(--border-strong);background:var(--surface);min-width:190px;font-size:0.84rem;" />
            <span class="mono text-xs text-muted" id="bankCountLbl"></span>
          </div>
        </div>
        <div class="flex gap-2 mt-3">
          <button type="button" class="btn btn-sm" id="expandAllSolBtn"><span class="i-en">Show Visible Solutions</span><span class="i-vi paren">Hiện hết đang lọc</span></button>
          <button type="button" class="btn btn-sm" id="collapseAllSolBtn"><span class="i-en">Hide All</span><span class="i-vi paren">Ẩn hết</span></button>
          <a href="#teacher-scope" class="btn btn-sm">← Teacher's Focus</a>
        </div>
      </div>

      <div id="bankListWrap"></div>
    `;

    mainEl.querySelectorAll("[data-bank-f]").forEach((btn) => {
      btn.addEventListener("click", () => {
        bankFilter = btn.dataset.bankF;
        mainEl.querySelectorAll("[data-bank-f]").forEach((b) => b.classList.toggle("active", b === btn));
        focusId = "";
        renderList();
      });
    });
    document.getElementById("bankSearchInp").addEventListener("input", (e) => {
      bankQuery = e.target.value;
      focusId = "";
      renderList();
    });
    renderList();
  }

  /* ==================== VIEW 5: 10 MOCK EXAMS (#exams[/set-XX]) ==================== */
  function viewExams(setId) {
    const exams = window.DM1_EXAMS;
    if (!setId) {
      mainEl.innerHTML = `
        <div class="page-hero">
          <div class="eyebrow">Final Examination Bank • 10 Full Mock Sets (90 min each)</div>
          <h1 class="page-title"><span class="i-en">10 Mock Exam Sets &amp; Full Solutions</span><span class="i-vi block-sep" style="font-size:0.62em;font-family:var(--font-sans);color:var(--ink-muted);">10 đề mẫu đầy đủ thang điểm, luật từng dòng, cây quay lui &amp; cây Nhánh cận trực quan</span></h1>
          <p class="page-desc"><span class="i-en">Click any exam set to practice with the 90-minute timer, full exam-rubric solutions, live backtracking SVGs, and clickable Knapsack/TSP trees.</span><span class="i-vi block-sep">Bấm vào từng đề để luyện với đồng hồ 90 phút, lời giải chi tiết đúng chuẩn thang điểm chấm thi tiếng Anh.</span></p>
        </div>
        <div class="grid-2">
          ${exams.map((ex) => `
            <div class="card card-interactive" data-go="#exams/${ex.id}">
              <div class="flex justify-between items-center gap-2 mb-2">
                <div class="flex items-center gap-2">
                  <span class="badge badge-primary">${ex.code}</span>
                  ${ex.hasErrata ? `<span class="badge badge-danger">PDF Fix!</span>` : ""}
                </div>
                ${statusBtnHTML("exam:" + ex.id)}
              </div>
              <h3 class="card-title"><span class="i-en">${ex.titleEn}</span><span class="i-vi paren">${ex.titleVi}</span></h3>
              <div class="flex flex-wrap gap-2 mt-3">${ex.tags.map((t) => `<span class="badge badge-muted">${escHtml(t)}</span>`).join("")}</div>
              <div class="text-xs text-muted mt-3 mono">${escHtml(ex.rubric)}</div>
              <div class="mt-3"><a href="#exams/${ex.id}" class="btn btn-sm btn-primary"><span class="i-en">Open Exam →</span><span class="i-vi paren">Mở đề</span></a></div>
            </div>`).join("")}
        </div>`;
      mainEl.querySelectorAll("[data-go]").forEach((card) => {
        card.addEventListener("click", (e) => {
          if (e.target.closest("button") || e.target.closest("a")) return;
          location.hash = card.dataset.go;
        });
      });
      return;
    }

    const ex = exams.find((x) => x.id === setId) || exams[0];
    mainEl.innerHTML = `
      <div class="flex justify-between items-center flex-wrap gap-2 mb-3">
        <a href="#exams" class="btn btn-sm">← <span class="i-en">All 10 Exam Sets</span><span class="i-vi paren">Tất cả 10 đề</span></a>
        <div class="flex flex-wrap gap-2 items-center">
          ${statusBtnHTML("exam:" + ex.id)}
          <button type="button" class="btn btn-sm" id="expandAllSolBtn"><span class="i-en">Reveal All Solutions</span><span class="i-vi paren">Hiện hết lời giải</span></button>
          <button type="button" class="btn btn-sm" id="collapseAllSolBtn"><span class="i-en">Hide All</span><span class="i-vi paren">Ẩn hết</span></button>
          <button type="button" class="btn btn-sm" onclick="window.print()"><span class="i-en">Print Exam</span><span class="i-vi paren">In đề</span></button>
        </div>
      </div>

      <div class="exam-header-box">
        <div class="exam-header-grid">
          <div class="exam-header-cell"><strong>PTIT — Faculty of Information Technology</strong><br><span class="text-xs text-muted">Discrete Mathematics 1 (Chapters 1 to 4)</span></div>
          <div class="exam-header-cell"><strong>FINAL EXAMINATION • ${ex.code}</strong><br><span class="text-xs text-muted">Time Allowed: 90 Minutes | Total: 10.0 Points</span></div>
          <div class="exam-header-cell"><strong>Materials:</strong> Closed Book (No Notes)</div>
          <div class="exam-header-cell"><strong>Instructions:</strong> Show all steps. <em>No pseudocode for Problem 3.</em></div>
        </div>
      </div>

      <div class="rubric-bar"><strong>Grading Rubric:</strong> <span class="mono">${escHtml(ex.rubric)}</span></div>

      ${ex.hasErrata ? `<div class="callout callout-danger mb-4"><div class="callout-title"><span class="i-en">Verified Correction to Mock Exam PDF</span><span class="i-vi paren">Hiệu đính sai sót trong đề mẫu PDF</span></div><div class="lang-en text-sm">${ex.errataEn}</div><div class="lang-vi text-sm mt-2">${ex.errataVi}</div></div>` : ""}

      ${ex.problems.map((p, idx) => `
        <div class="exercise-card">
          <div class="exercise-head">
            <div class="exercise-meta">
              <span class="badge badge-ch${p.ch}">${p.num} (${p.pts})</span>
              <span class="badge badge-muted"><span class="i-en">${p.labelEn}</span><span class="i-vi paren">${p.labelVi}</span></span>
            </div>
            <button type="button" class="btn btn-sm btn-primary" data-toggle-sol="exsol-${ex.id}-${idx}" aria-expanded="false"><span class="i-en">Show Solution</span><span class="i-vi paren">Xem lời giải</span></button>
          </div>
          ${biCard(p.promptEn, p.promptVi)}
          ${p.tspMatrix && !p.hidePromptMatrix ? `<div class="mt-3"><div class="text-xs fw-700 text-muted mb-2">Given Cost Matrix C:</div>${window.DM1_SOLVERS.renderTSPMatrixHTML(p.tspMatrix.map((r) => r.map((v) => v === null ? Infinity : v)), Array.from({ length: p.tspMatrix.length }, (_, k) => k + 1), Array.from({ length: p.tspMatrix.length }, (_, k) => k + 1))}</div>` : ""}
          <div class="sol-panel" id="exsol-${ex.id}-${idx}" hidden>
            <div class="bi-grid">
              <div class="bi-block lang-en"><span class="bi-tag">EN • Exam Solution</span><ol class="step-list">${p.solEn.map((s) => `<li class="step-item"><div>${s}</div></li>`).join("")}</ol></div>
              <div class="bi-block lang-vi"><span class="bi-tag">VI • Giải thích chi tiết</span><ol class="step-list">${p.solVi.map((s) => `<li class="step-item"><div>${s}</div></li>`).join("")}</ol></div>
            </div>
            ${renderEmbeddedSolver(p)}
          </div>
        </div>`).join("")}

      <div class="flex justify-between mt-4">
        ${exams.indexOf(ex) > 0 ? `<a class="btn" href="#exams/${exams[exams.indexOf(ex) - 1].id}">← ${exams[exams.indexOf(ex) - 1].code}</a>` : `<span></span>`}
        ${exams.indexOf(ex) < exams.length - 1 ? `<a class="btn btn-primary" href="#exams/${exams[exams.indexOf(ex) + 1].id}">${exams[exams.indexOf(ex) + 1].code} →</a>` : `<span></span>`}
      </div>
    `;
    bindSolutionToggles();
  }

  function bindSolutionToggles() {
    mainEl.querySelectorAll("[data-toggle-sol]").forEach((btn) => {
      if (btn.dataset.tBound) return;
      btn.dataset.tBound = "1";
      btn.addEventListener("click", () => {
        const panel = document.getElementById(btn.dataset.toggleSol);
        if (!panel) return;
        const willOpen = panel.hidden;
        panel.hidden = !willOpen;
        btn.setAttribute("aria-expanded", willOpen ? "true" : "false");
        btn.innerHTML = willOpen
          ? `<span class="i-en">Hide Solution</span><span class="i-vi paren">Ẩn lời giải</span>`
          : `<span class="i-en">Show Solution</span><span class="i-vi paren">Xem lời giải</span>`;
        if (willOpen) {
          bindEmbeddedWidgets(panel);
          typesetMath(panel);
        }
      });
    });
    const expBtn = document.getElementById("expandAllSolBtn");
    const colBtn = document.getElementById("collapseAllSolBtn");
    if (expBtn && !expBtn.dataset.tBound) {
      expBtn.dataset.tBound = "1";
      expBtn.addEventListener("click", () => {
        mainEl.querySelectorAll(".sol-panel").forEach((p) => { p.hidden = false; bindEmbeddedWidgets(p); typesetMath(p); });
        mainEl.querySelectorAll("[data-toggle-sol]").forEach((b) => { b.setAttribute("aria-expanded", "true"); b.innerHTML = `<span class="i-en">Hide Solution</span><span class="i-vi paren">Ẩn lời giải</span>`; });
      });
    }
    if (colBtn && !colBtn.dataset.tBound) {
      colBtn.dataset.tBound = "1";
      colBtn.addEventListener("click", () => {
        mainEl.querySelectorAll(".sol-panel").forEach((p) => { p.hidden = true; });
        mainEl.querySelectorAll("[data-toggle-sol]").forEach((b) => { b.setAttribute("aria-expanded", "false"); b.innerHTML = `<span class="i-en">Show Solution</span><span class="i-vi paren">Xem lời giải</span>`; });
      });
    }
  }

  /* ==================== VIEW 6: FLASHCARDS (#flashcards) ==================== */
  let fcFilter = "all";
  let fcDeck = window.DM1_FLASHCARDS.slice();
  let fcIndex = 0;

  function viewFlashcards() {
    const known = Object.keys(state.knownCards).filter((k) => state.knownCards[k]).length;
    mainEl.innerHTML = `
      <div class="page-hero">
        <div class="eyebrow">Active Recall • ${known} / ${window.DM1_FLASHCARDS.length} Mastered</div>
        <h1 class="page-title"><span class="i-en">EN–VI Formula &amp; Concept Flashcards</span><span class="i-vi block-sep" style="font-size:0.62em;font-family:var(--font-sans);color:var(--ink-muted);">Thẻ lật ôn nhanh công thức, quy tắc và thuật ngữ</span></h1>
      </div>
      <div class="filter-row">
        ${[["all", "All"], ["1", "Ch 1"], ["2", "Ch 2"], ["3", "Ch 3"], ["4", "Ch 4"]].map(([k, l]) => `<button type="button" class="chip ${fcFilter === k ? "active" : ""}" data-fc-f="${k}">${l}</button>`).join("")}
        <button type="button" class="btn btn-sm" id="fcShuffleBtn">Shuffle</button>
      </div>
      <div id="fcStageWrap"></div>
    `;

    function renderCard() {
      const wrap = document.getElementById("fcStageWrap");
      if (!fcDeck.length) { wrap.innerHTML = `<div class="card">No cards in this filter.</div>`; return; }
      if (fcIndex >= fcDeck.length) fcIndex = 0;
      const c = fcDeck[fcIndex];
      const isKnown = !!state.knownCards[c.id];
      wrap.innerHTML = `
        <div class="fc-stage">
          <div class="fc-card" id="fcCard" tabindex="0" role="button" aria-label="Flip flashcard">
            <div class="fc-face">
              <div class="flex justify-between items-center"><span class="badge badge-ch${c.ch}">Ch ${c.ch} • ${escHtml(c.tag)}</span><span class="mono text-xs text-muted">${fcIndex + 1} / ${fcDeck.length}</span></div>
              <div class="fc-front-main">${c.front}</div>
              <div class="text-xs text-muted" style="text-align:center;">Click card (or press Space) to flip • Bấm để lật thẻ</div>
            </div>
            <div class="fc-face fc-back">
              <div class="flex justify-between items-center"><span class="badge badge-primary">Answer / Đáp án</span><span class="badge ${isKnown ? "badge-success" : "badge-muted"}">${isKnown ? "Known ✓" : "Learning"}</span></div>
              <div class="fc-back-main">${c.back}</div>
              <div class="text-xs text-muted" style="text-align:center;">Click to flip back</div>
            </div>
          </div>
        </div>
        <div class="fc-controls">
          <button type="button" class="btn" id="fcPrevBtn">← Prev</button>
          <button type="button" class="btn ${isKnown ? "" : "btn-primary"}" id="fcKnowBtn">${isKnown ? "Unmark Known" : "Mark Known ✓"}</button>
          <button type="button" class="btn" id="fcNextBtn">Next →</button>
        </div>`;
      const card = document.getElementById("fcCard");
      const flip = () => card.classList.toggle("flipped");
      card.addEventListener("click", flip);
      card.addEventListener("keydown", (e) => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); flip(); } });
      document.getElementById("fcPrevBtn").addEventListener("click", () => { fcIndex = (fcIndex - 1 + fcDeck.length) % fcDeck.length; renderCard(); typesetMath(wrap); });
      document.getElementById("fcNextBtn").addEventListener("click", () => { fcIndex = (fcIndex + 1) % fcDeck.length; renderCard(); typesetMath(wrap); });
      document.getElementById("fcKnowBtn").addEventListener("click", () => {
        if (state.knownCards[c.id]) delete state.knownCards[c.id]; else state.knownCards[c.id] = true;
        saveState(); renderCard(); typesetMath(wrap);
      });
    }

    mainEl.querySelectorAll("[data-fc-f]").forEach((btn) => {
      btn.addEventListener("click", () => {
        fcFilter = btn.dataset.fcF;
        fcDeck = fcFilter === "all" ? window.DM1_FLASHCARDS.slice() : window.DM1_FLASHCARDS.filter((c) => String(c.ch) === fcFilter);
        fcIndex = 0; viewFlashcards(); typesetMath(mainEl);
      });
    });
    document.getElementById("fcShuffleBtn").addEventListener("click", () => {
      for (let i = fcDeck.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [fcDeck[i], fcDeck[j]] = [fcDeck[j], fcDeck[i]]; }
      fcIndex = 0; renderCard(); typesetMath(document.getElementById("fcStageWrap")); showToast("Flashcard deck shuffled!");
    });
    renderCard();
  }

  /* ==================== VIEW 7: GLOSSARY & TEMPLATES (#glossary) ==================== */
  function viewGlossary() {
    mainEl.innerHTML = `
      <div class="page-hero">
        <div class="eyebrow">English Exam Survival Kit</div>
        <h1 class="page-title"><span class="i-en">EN–VI Glossary &amp; Exam Answer Templates</span><span class="i-vi block-sep" style="font-size:0.62em;font-family:var(--font-sans);color:var(--ink-muted);">Từ điển thuật ngữ Anh–Việt &amp; Mẫu câu trình bày bài thi</span></h1>
      </div>

      <h2 class="sec-title"><span class="i-en">Exam-Ready English Writing Templates</span><span class="i-vi paren">Mẫu câu trình bày ăn điểm</span></h2>
      <div class="grid-2 mb-4">
        ${window.DM1_TEMPLATES.map((t, i) => `
          <div class="card">
            <div class="flex justify-between items-center gap-2 mb-2">
              <span class="badge badge-ch${t.ch}">Ch ${t.ch}</span>
              <button type="button" class="btn btn-sm" data-copy-tpl="${i}">Copy</button>
            </div>
            <h3 class="card-title mb-2"><span class="i-en">${t.titleEn}</span><span class="i-vi block-sep" style="font-size:0.85em;color:var(--ink-muted);">${t.titleVi}</span></h3>
            <pre class="code-block" style="white-space:pre-wrap;font-size:0.78rem;">${escHtml(t.template)}</pre>
          </div>`).join("")}
      </div>

      <h2 class="sec-title"><span class="i-en">Bilingual Terminology Dictionary (${window.DM1_GLOSSARY.length} terms)</span><span class="i-vi paren">Từ điển thuật ngữ Anh – Việt</span></h2>
      <div class="filter-row">
        <input type="text" id="glFilterInput" placeholder="Filter English or Vietnamese term..." style="padding:8px 12px;border-radius:10px;border:1px solid var(--border-strong);background:var(--surface);min-width:240px;" />
        ${[["all", "All"], ["1", "Ch 1"], ["2", "Ch 2"], ["3", "Ch 3"], ["4", "Ch 4"]].map(([k, l]) => `<button type="button" class="chip ${k === "all" ? "active" : ""}" data-gl-ch="${k}">${l}</button>`).join("")}
      </div>
      <div class="table-wrap"><table class="data-table"><thead><tr><th>Ch</th><th>English Term</th><th>Thuật ngữ Tiếng Việt</th><th>Exam Definition / Ghi chú</th></tr></thead><tbody id="glTbody"></tbody></table></div>
    `;

    let chFilt = "all";
    const tbody = document.getElementById("glTbody");
    const inp = document.getElementById("glFilterInput");
    function renderRows() {
      const q = inp.value.trim().toLowerCase();
      const rows = window.DM1_GLOSSARY.filter((g) => {
        if (chFilt !== "all" && String(g.ch) !== chFilt) return false;
        if (!q) return true;
        return g.en.toLowerCase().includes(q) || g.vi.toLowerCase().includes(q) || g.note.toLowerCase().includes(q);
      });
      tbody.innerHTML = rows.map((g) => `<tr><td><span class="badge badge-ch${g.ch}">Ch ${g.ch}</span></td><td class="fw-700">${escHtml(g.en)}</td><td style="color:var(--primary);font-weight:600;">${escHtml(g.vi)}</td><td class="text-sm text-muted">${escHtml(g.note)}</td></tr>`).join("") || `<tr><td colspan="4" class="text-muted">No matching terms.</td></tr>`;
    }
    inp.addEventListener("input", renderRows);
    mainEl.querySelectorAll("[data-gl-ch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        mainEl.querySelectorAll("[data-gl-ch]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active"); chFilt = btn.dataset.glCh; renderRows();
      });
    });
    mainEl.querySelectorAll("[data-copy-tpl]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const text = window.DM1_TEMPLATES[Number(btn.dataset.copyTpl)].template;
        if (navigator.clipboard) navigator.clipboard.writeText(text).then(() => showToast("Template copied!")).catch(() => showToast("Select & copy manually"));
        else showToast("Select & copy manually");
      });
    });
    renderRows();
  }

  /* ==================== GLOBAL SEARCH MODAL (Ctrl+K) ==================== */
  function buildSearchIndex() {
    const idx = [];
    if (window.DM1_TEACHER_SCOPE) {
      idx.push({ title: "★ Teacher's Focus — Đúng Trọng Tâm Thầy Dặn", sub: "Video 0:00–5:24 (Ch 1–4 only)", route: "#teacher-scope", badge: "★ Scope" });
    }
    window.DM1_PRIORITY.forEach((p) => idx.push({ title: `Hot #${p.num}: ${p.titleEn}`, sub: p.titleVi, route: `#priority/${p.id}`, badge: `Ch ${p.chapter}` }));
    window.DM1_SOLVERS.LAB_DEFS.forEach((l) => idx.push({ title: `Lab ${l.num}: ${l.titleEn}`, sub: l.titleVi, route: `#labs/${l.id}`, badge: "Lab" }));
    window.DM1_CHAPTERS.forEach((c) => {
      idx.push({ title: `Chapter ${c.num}: ${c.titleEn}`, sub: c.titleVi, route: `#chapter/${c.num}`, badge: `Ch ${c.num}` });
      c.exercises.forEach((e) => idx.push({ title: `${e.src} — ${e.tagEn}`, sub: e.tagVi, route: `#chapter/${c.num}/ex/${e.id}`, badge: `Ch${c.num} Ex` }));
    });
    (window.DM1_BANK || []).forEach((b) => idx.push({ title: `Bank ${b.num}: ${b.tagEn}`, sub: b.tagVi + (b.teacher ? " ★" : ""), route: `#bank/${b.id}`, badge: b.teacher ? "★ Bank" : `Bank` }));
    window.DM1_EXAMS.forEach((ex) => idx.push({ title: `${ex.code}: ${ex.titleEn}`, sub: ex.tags.join(" • "), route: `#exams/${ex.id}`, badge: "Exam" }));
    window.DM1_GLOSSARY.forEach((g) => idx.push({ title: `${g.en} — ${g.vi}`, sub: g.note, route: `#glossary`, badge: "Term" }));
    return idx;
  }
  const SEARCH_INDEX = buildSearchIndex();
  const searchModal = document.getElementById("searchModal");
  const searchInput = document.getElementById("searchInput");
  const searchResults = document.getElementById("searchResults");

  function openSearch() { searchModal.hidden = false; searchInput.value = ""; renderSearch(""); setTimeout(() => searchInput.focus(), 20); }
  function closeSearch() { searchModal.hidden = true; }
  function renderSearch(q) {
    const qq = q.trim().toLowerCase();
    const hits = (qq ? SEARCH_INDEX.filter((it) => it.title.toLowerCase().includes(qq) || it.sub.toLowerCase().includes(qq) || it.badge.toLowerCase().includes(qq)) : SEARCH_INDEX.slice(0, 14)).slice(0, 24);
    searchResults.innerHTML = hits.map((h) => `<button type="button" class="search-hit" data-sr-go="${h.route}"><div><div class="search-hit-title">${escHtml(h.title)}</div><div class="search-hit-sub">${escHtml(h.sub)}</div></div><span class="badge badge-muted">${escHtml(h.badge)}</span></button>`).join("") || `<div class="text-sm text-muted" style="padding:14px;">No results found.</div>`;
    searchResults.querySelectorAll("[data-sr-go]").forEach((btn) => btn.addEventListener("click", () => { location.hash = btn.dataset.srGo; closeSearch(); }));
  }

  /* ==================== ROUTER ==================== */
  function setActiveNav(routeKey) {
    document.querySelectorAll(".nav-item").forEach((a) => {
      const r = a.dataset.route;
      a.classList.toggle("active", r === routeKey || (routeKey.startsWith(r + "/") && r !== "home"));
    });
  }

  function closeDrawer() {
    sidebarEl.classList.remove("open");
    backdropEl.classList.remove("open");
    document.getElementById("menuBtn").setAttribute("aria-expanded", "false");
  }

  function handleRoute() {
    SOLVER_CACHE.clear();
    const raw = (location.hash || "#home").replace(/^#/, "");
    const parts = raw.split("/");
    const root = parts[0] || "home";
    const sub = parts[1] || "";

    closeDrawer();
    if (root === "teacher-scope") { viewTeacherScope(); setActiveNav("teacher-scope"); }
    else if (root === "priority") { viewPriority(sub); setActiveNav("priority"); }
    else if (root === "labs") { viewLabs(sub); setActiveNav("labs"); }
    else if (root === "chapter") { viewChapter(sub || "1", parts[2] === "ex" ? parts[3] : ""); setActiveNav("chapter/" + (sub || "1")); }
    else if (root === "bank") { viewBank(sub); setActiveNav("bank"); }
    else if (root === "exams") { viewExams(sub); setActiveNav("exams"); }
    else if (root === "flashcards") { viewFlashcards(); setActiveNav("flashcards"); }
    else if (root === "glossary") { viewGlossary(); setActiveNav("glossary"); }
    else { viewHome(); setActiveNav("home"); }

    typesetMath(mainEl);
    if (!(root === "bank" && sub) && !(root === "chapter" && parts[2] === "ex")) {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }

  /* ==================== GLOBAL DELEGATED EVENTS ==================== */
  document.addEventListener("click", (e) => {
    const mb = e.target.closest("[data-mastery-id]");
    if (mb) {
      e.stopPropagation();
      const id = mb.dataset.masteryId;
      const next = cycleMastery(id);
      const lbl = statusLabel(next);
      mb.setAttribute("data-status", next);
      mb.innerHTML = `<span class="i-en">${lbl.en}${next === "mastered" ? " ✓" : next === "review" ? " •" : ""}</span><span class="i-vi paren">${lbl.vi}</span>`;
      showToast(next === "mastered" ? "Marked as Mastered ✓" : next === "review" ? "Marked for Review" : "Status cleared");
    }
  });

  document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLang(btn.dataset.langBtn);
      showToast(btn.dataset.langBtn === "en" ? "Exam Mode: English only" : btn.dataset.langBtn === "vi" ? "Chế độ: Chỉ Tiếng Việt" : "Bilingual Mode: EN + VI");
    });
  });

  document.getElementById("themeToggleBtn").addEventListener("click", () => applyTheme(state.theme === "dark" ? "light" : "dark"));
  document.getElementById("timerToggleBtn").addEventListener("click", toggleTimer);
  document.getElementById("timerResetBtn").addEventListener("click", resetTimer);
  document.getElementById("searchOpenBtn").addEventListener("click", openSearch);
  document.getElementById("searchCloseBtn").addEventListener("click", closeSearch);
  searchModal.addEventListener("click", (e) => { if (e.target === searchModal) closeSearch(); });
  searchInput.addEventListener("input", () => renderSearch(searchInput.value));

  document.getElementById("menuBtn").addEventListener("click", () => {
    const open = !sidebarEl.classList.contains("open");
    sidebarEl.classList.toggle("open", open);
    backdropEl.classList.toggle("open", open);
    document.getElementById("menuBtn").setAttribute("aria-expanded", open ? "true" : "false");
  });
  backdropEl.addEventListener("click", closeDrawer);

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (searchModal.hidden) openSearch(); else closeSearch();
    } else if (e.key === "Escape") {
      if (!searchModal.hidden) closeSearch();
      else closeDrawer();
    }
  });

  window.addEventListener("hashchange", handleRoute);
  window.addEventListener("load", () => typesetMath(mainEl));

  // Initial boot
  applyLang(state.lang);
  applyTheme(state.theme);
  updateProgressUI();
  renderTimer();
  handleRoute();
})();
