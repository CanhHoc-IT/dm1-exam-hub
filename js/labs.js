/* ============================================================================
   DM1 Exam Hub — 7 Interactive Labs & Exact Mathematical Solvers (v2)
   Added: renderTruthTableHTML, renderBacktrackTreeSVG, wrapZoomTree,
          3rd-order recurrence solver, 10-item Knapsack #66 & 6×6 TSP #67/#68
   Pure JS (zero dependencies, works 100% offline via file://)
   ============================================================================ */
(function () {
  "use strict";

  function escHtml(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function fmtNum(v, dp) {
    if (v === null || v === undefined || !Number.isFinite(v)) return "∞";
    const d = dp === undefined ? 2 : dp;
    if (Math.abs(v - Math.round(v)) < 1e-9) return String(Math.round(v));
    return Number(v.toFixed(d)).toString();
  }

  function nCrBig(n, r) {
    if (r < 0 || r > n || n < 0) return 0n;
    r = Math.min(r, n - r);
    let res = 1n;
    for (let i = 1; i <= r; i++) res = (res * BigInt(n - r + i)) / BigInt(i);
    return res;
  }

  /* ==================== ZOOMABLE SVG TREE WRAPPER ==================== */
  let zoomSeq = 0;
  function wrapZoomTree(svgHtml, opts) {
    const id = "zt-" + (++zoomSeq);
    const caption = (opts && opts.caption) || "Use − / + to zoom, scroll horizontally/vertically for large trees";
    const initialZoom = (opts && opts.initialZoom) || 1;
    return `<div class="zoom-tree-shell" data-zt-id="${id}" data-zt-scale="${initialZoom}">
      <div class="zoom-toolbar">
        <span class="text-xs text-muted">${escHtml(caption)}</span>
        <div class="flex items-center gap-2">
          <button type="button" class="btn btn-sm" data-zt-act="out" aria-label="Zoom out">−</button>
          <span class="mono text-xs fw-700" data-zt-lbl>${Math.round(initialZoom * 100)}%</span>
          <button type="button" class="btn btn-sm" data-zt-act="in" aria-label="Zoom in">+</button>
          <button type="button" class="btn btn-sm" data-zt-act="reset">Reset</button>
        </div>
      </div>
      <div class="zoom-canvas"><div class="zoom-inner" style="transform:scale(${initialZoom});transform-origin:top left;">${svgHtml}</div></div>
    </div>`;
  }

  function bindZoomTrees(rootEl) {
    (rootEl || document).querySelectorAll(".zoom-tree-shell").forEach((shell) => {
      if (shell.dataset.ztBound) return;
      shell.dataset.ztBound = "1";
      const inner = shell.querySelector(".zoom-inner");
      const lbl = shell.querySelector("[data-zt-lbl]");
      const apply = (s) => {
        s = Math.max(0.3, Math.min(2.2, Math.round(s * 20) / 20));
        shell.dataset.ztScale = String(s);
        inner.style.transform = `scale(${s})`;
        lbl.textContent = Math.round(s * 100) + "%";
      };
      shell.querySelectorAll("[data-zt-act]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const cur = Number(shell.dataset.ztScale) || 1;
          if (btn.dataset.ztAct === "in") apply(cur + 0.15);
          else if (btn.dataset.ztAct === "out") apply(cur - 0.15);
          else apply(1);
        });
      });
    });
  }

  /* ==================== SOLVER A: 0-1 KNAPSACK B&B ==================== */
  function solveKnapsackBB(rawItems, capacity, maxNodesOpt) {
    const MAX_NODES = maxNodesOpt || 450;
    const items = rawItems.map((it, idx) => ({
      origIdx: idx,
      name: it.name || "x" + (idx + 1),
      c: Number(it.c),
      a: Number(it.a),
      ratio: Number(it.c) / Number(it.a)
    }));
    const sorted = items.slice().sort((x, y) => {
      if (Math.abs(y.ratio - x.ratio) > 1e-12) return y.ratio - x.ratio;
      return x.origIdx - y.origIdx;
    });
    const n = sorted.length;
    const nodes = [];
    let nextId = 0;
    let fBest = -Infinity;
    let xBestSorted = new Array(n).fill(0);
    const trace = [];
    let truncated = false;

    const rootNode = {
      id: nextId++,
      parentId: null,
      edgeLabel: "",
      level: 0,
      sigma: 0,
      w: capacity,
      g: n > 0 ? capacity * sorted[0].ratio : 0,
      status: "root",
      note: "Start DFS (f_best = −∞)",
      assignment: []
    };
    nodes.push(rootNode);

    function dfs(parentId, level, sigma, w, assign) {
      if (level === n) return;
      const it = sorted[level];
      for (const take of [1, 0]) {
        if (nodes.length >= MAX_NODES) { truncated = true; return; }
        const nextAssign = assign.concat([take]);
        const newW = w - take * it.a;
        const newSigma = sigma + take * it.c;
        const edgeLabel = it.name + "=" + take;

        if (newW < 0) {
          nodes.push({
            id: nextId++, parentId, edgeLabel, level: level + 1,
            sigma: newSigma, w: newW, g: null, status: "infeasible",
            note: `w=${fmtNum(newW)}<0 (Infeasible → PRUNED)`, assignment: nextAssign
          });
          trace.push(`Try ${edgeLabel} [lvl ${level + 1}]: w = ${fmtNum(newW)} < 0 ⇒ Infeasible, PRUNED.`);
          continue;
        }

        if (level + 1 === n) {
          const isBetter = newSigma > fBest;
          if (isBetter) { fBest = newSigma; xBestSorted = nextAssign.slice(); }
          nodes.push({
            id: nextId++, parentId, edgeLabel, level: level + 1,
            sigma: newSigma, w: newW, g: newSigma,
            status: isBetter ? "leaf-best" : "leaf",
            note: isBetter ? `Leaf! New f_best=${fmtNum(fBest)}` : `Leaf (${fmtNum(newSigma)}≤${fmtNum(fBest)})`,
            assignment: nextAssign
          });
          trace.push(`Leaf ${edgeLabel} [lvl ${level + 1}]: σ=${fmtNum(newSigma)}, w=${fmtNum(newW)} ⇒ ${isBetter ? "UPDATE f_best = " + fmtNum(fBest) : "no improvement (≤ " + fmtNum(fBest) + ")"}.`);
          continue;
        }

        const nextIt = sorted[level + 1];
        const g = newSigma + newW * nextIt.ratio;
        const pruned = g <= fBest + 1e-9;
        const nd = {
          id: nextId++, parentId, edgeLabel, level: level + 1,
          sigma: newSigma, w: newW, g,
          status: pruned ? "pruned" : "open",
          note: pruned
            ? `PRUNED (${fmtNum(g)} ≤ ${fmtNum(fBest)})`
            : `g = ${fmtNum(newSigma)}+${fmtNum(newW)}·(${nextIt.c}/${nextIt.a}) = ${fmtNum(g)}`,
          assignment: nextAssign
        };
        nodes.push(nd);

        if (pruned) {
          trace.push(`Node ${edgeLabel} [lvl ${level + 1}]: σ=${fmtNum(newSigma)}, w=${fmtNum(newW)}, g=${fmtNum(g)} ≤ f_best=${fmtNum(fBest)} ⇒ PRUNED.`);
        } else {
          trace.push(`Node ${edgeLabel} [lvl ${level + 1}]: σ=${fmtNum(newSigma)}, w=${fmtNum(newW)}, g=${fmtNum(g)} > ${fBest === -Infinity ? "−∞" : fmtNum(fBest)} ⇒ expand.`);
          dfs(nd.id, level + 1, newSigma, newW, nextAssign);
        }
      }
    }

    dfs(rootNode.id, 0, 0, capacity, []);

    let optimalLeafId = null;
    for (const nd of nodes) {
      if ((nd.status === "leaf-best" || nd.status === "leaf") && Math.abs(nd.sigma - fBest) < 1e-9 && nd.assignment.every((v, i) => v === xBestSorted[i])) {
        optimalLeafId = nd.id;
      }
    }
    if (optimalLeafId !== null) {
      const target = nodes.find((x) => x.id === optimalLeafId);
      if (target) target.status = "optimal";
    }

    const xBestOrig = new Array(n).fill(0);
    sorted.forEach((it, idx) => { xBestOrig[it.origIdx] = xBestSorted[idx]; });
    const totalWeight = sorted.reduce((acc, it, idx) => acc + it.a * xBestSorted[idx], 0);
    const reordered = sorted.some((it, idx) => it.origIdx !== idx);
    return { items, sorted, reordered, capacity, nodes, fBest, totalWeight, xBestSorted, xBestOrig, trace, truncated };
  }

  /* ==================== GENERIC SVG TREE LAYOUT ==================== */
  function layoutTreeSVG(nodes, renderNodeBody, opts) {
    const o = Object.assign({ nodeW: 158, nodeH: 68, hGap: 16, vGap: 48 }, opts || {});
    const children = new Map();
    nodes.forEach((nd) => children.set(nd.id, []));
    nodes.forEach((nd) => { if (nd.parentId !== null && children.has(nd.parentId)) children.get(nd.parentId).push(nd); });

    const leafCount = new Map();
    function measure(id) {
      const ch = children.get(id) || [];
      if (!ch.length) { leafCount.set(id, 1); return 1; }
      let sum = 0; ch.forEach((c) => { sum += measure(c.id); });
      leafCount.set(id, sum); return sum;
    }
    const root = nodes[0];
    if (!root) return "";
    const totalLeaves = measure(root.id);

    const pos = new Map();
    function assign(nd, leftX, depth) {
      const span = leafCount.get(nd.id) * (o.nodeW + o.hGap);
      const cx = leftX + span / 2;
      const cy = 22 + depth * (o.nodeH + o.vGap) + o.nodeH / 2;
      pos.set(nd.id, { cx, cy, x: cx - o.nodeW / 2, y: cy - o.nodeH / 2 });
      let curX = leftX;
      (children.get(nd.id) || []).forEach((c) => {
        const cSpan = leafCount.get(c.id) * (o.nodeW + o.hGap);
        assign(c, curX, depth + 1);
        curX += cSpan;
      });
    }
    assign(root, 12, 0);

    let maxY = 0;
    pos.forEach((p) => { if (p.y + o.nodeH > maxY) maxY = p.y + o.nodeH; });
    const width = Math.max(420, totalLeaves * (o.nodeW + o.hGap) + 24);
    const height = maxY + 24;

    const palette = {
      root: { fill: "var(--primary-soft)", stroke: "var(--primary)" },
      open: { fill: "var(--surface)", stroke: "var(--border-strong)" },
      leaf: { fill: "var(--surface-muted)", stroke: "var(--border-strong)" },
      "leaf-best": { fill: "var(--info-soft)", stroke: "var(--info)" },
      optimal: { fill: "var(--success-soft)", stroke: "var(--success)" },
      pruned: { fill: "var(--danger-soft)", stroke: "var(--danger)" },
      infeasible: { fill: "var(--warn-soft)", stroke: "var(--warn)" }
    };

    let edgesSvg = "";
    nodes.forEach((nd) => {
      if (nd.parentId === null) return;
      const p1 = pos.get(nd.parentId), p2 = pos.get(nd.id);
      if (!p1 || !p2) return;
      const x1 = p1.cx, y1 = p1.y + o.nodeH, x2 = p2.cx, y2 = p2.y, midY = (y1 + y2) / 2;
      edgesSvg += `<path d="M ${x1} ${y1} C ${x1} ${midY}, ${x2} ${midY}, ${x2} ${y2}" fill="none" stroke="var(--border-strong)" stroke-width="1.5" />`;
      if (nd.edgeLabel) {
        const lx = (x1 + x2) / 2, ly = midY - 3;
        const lw = Math.max(38, nd.edgeLabel.length * 6.4 + 10);
        edgesSvg += `<rect x="${lx - lw / 2}" y="${ly - 9}" width="${lw}" height="15" rx="7" fill="var(--surface)" stroke="var(--border)" stroke-width="1" />`;
        edgesSvg += `<text x="${lx}" y="${ly + 2}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" font-weight="700" fill="var(--ink-secondary)">${escHtml(nd.edgeLabel)}</text>`;
      }
    });

    let nodesSvg = "";
    nodes.forEach((nd) => {
      const p = pos.get(nd.id), pal = palette[nd.status] || palette.open;
      nodesSvg += `<g class="tree-node ${o.clickable ? "clickable" : ""}" data-node-id="${nd.id}">`;
      nodesSvg += `<rect x="${p.x}" y="${p.y}" width="${o.nodeW}" height="${o.nodeH}" rx="9" fill="${pal.fill}" stroke="${pal.stroke}" stroke-width="${nd.status === "optimal" ? 2.4 : 1.5}" />`;
      nodesSvg += renderNodeBody(nd, p.cx, p.y, o.nodeW, o.nodeH);
      nodesSvg += `</g>`;
    });

    return `<svg viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="Search tree">${edgesSvg}${nodesSvg}</svg>`;
  }

  function renderKnapsackTreeSVG(res, clickable) {
    const compact = res.nodes.length > 22;
    return layoutTreeSVG(res.nodes, (nd, cx, y) => {
      if (nd.status === "root") {
        return `<text x="${cx}" y="${y + 21}" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--primary)">Root (${escHtml(res.sorted.slice(0, 4).map((s) => s.name).join(",") + (res.sorted.length > 4 ? "…" : ""))})</text>` +
          `<text x="${cx}" y="${y + 38}" text-anchor="middle" font-family="var(--font-mono)" font-size="10" fill="var(--ink-secondary)">σ=0, w=${fmtNum(res.capacity)}</text>` +
          `<text x="${cx}" y="${y + 54}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--ink-muted)">g=${fmtNum(nd.g)} | f_best=−∞</text>`;
      }
      if (nd.status === "infeasible") {
        return `<text x="${cx}" y="${y + 23}" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" font-weight="700" fill="var(--warn)">${escHtml(nd.edgeLabel)}</text>` +
          `<text x="${cx}" y="${y + 39}" text-anchor="middle" font-family="var(--font-mono)" font-size="10" fill="var(--ink-secondary)">w=${fmtNum(nd.w)}&lt;0</text>` +
          `<text x="${cx}" y="${y + 55}" text-anchor="middle" font-size="9" font-weight="800" fill="var(--warn)">INFEASIBLE</text>`;
      }
      const isOpt = nd.status === "optimal";
      const statusTxt = isOpt ? "OPTIMAL ★" : nd.status === "leaf-best" ? "NEW BEST" : nd.status === "leaf" ? "LEAF" : nd.status === "pruned" ? "PRUNED" : "EXPAND";
      const statusCol = isOpt ? "var(--success)" : nd.status === "pruned" ? "var(--danger)" : nd.status === "leaf-best" ? "var(--info)" : "var(--ink-muted)";
      return `<text x="${cx}" y="${y + 20}" text-anchor="middle" font-family="var(--font-mono)" font-size="10" font-weight="700" fill="var(--ink)">σ=${fmtNum(nd.sigma)}, w=${fmtNum(nd.w)}</text>` +
        `<text x="${cx}" y="${y + 37}" text-anchor="middle" font-family="var(--font-mono)" font-size="10" fill="var(--ink-secondary)">${isOpt || nd.status === "leaf" || nd.status === "leaf-best" ? "f=" + fmtNum(nd.sigma) : "g=" + fmtNum(nd.g)}</text>` +
        `<text x="${cx}" y="${y + 54}" text-anchor="middle" font-size="9.2" font-weight="800" fill="${statusCol}">${escHtml(statusTxt)}</text>`;
    }, { nodeW: compact ? 128 : 156, nodeH: 66, hGap: compact ? 10 : 16, vGap: 44, clickable: !!clickable });
  }

  /* ==================== BACKTRACKING TREE SVG ==================== */
  function buildBacktrackTree(type, n, k, rule) {
    const nodes = [];
    let idSeq = 0;
    const configs = [];
    nodes.push({ id: idSeq++, parentId: null, edgeLabel: "", label: "Root", sub: `${type}(n=${n})`, status: "root" });

    if (type === "bin") {
      function rec(pid, pos, arr, ones) {
        for (const bit of [0, 1]) {
          const next = arr.concat([bit]);
          if (rule === "no00" && pos > 0 && arr[pos - 1] === 0 && bit === 0) {
            nodes.push({ id: idSeq++, parentId: pid, edgeLabel: `x${pos + 1}=0`, label: "PRUNED", sub: "00 forbidden", status: "pruned" });
            continue;
          }
          if (rule === "max2ones" && ones + bit > 2) {
            nodes.push({ id: idSeq++, parentId: pid, edgeLabel: `x${pos + 1}=1`, label: "PRUNED", sub: ">2 ones", status: "pruned" });
            continue;
          }
          const isLeaf = pos + 1 === n;
          if (isLeaf) configs.push(next.join(""));
          const nd = { id: idSeq++, parentId: pid, edgeLabel: `x${pos + 1}=${bit}`, label: next.join(""), sub: isLeaf ? "VALID ✓" : `pos ${pos + 1}`, status: isLeaf ? "optimal" : "open" };
          nodes.push(nd);
          if (!isLeaf) rec(nd.id, pos + 1, next, ones + bit);
        }
      }
      rec(0, 0, [], 0);
    } else if (type === "comb") {
      function rec(pid, idx, arr) {
        const start = arr.length ? arr[arr.length - 1] + 1 : 1;
        const end = n - k + idx + 1;
        for (let v = start; v <= end; v++) {
          const next = arr.concat([v]);
          const isLeaf = idx + 1 === k;
          if (isLeaf) configs.push(`(${next.join(",")})`);
          const nd = { id: idSeq++, parentId: pid, edgeLabel: `c${idx + 1}=${v}`, label: `(${next.join(",")})`, sub: isLeaf ? "VALID ✓" : `[${v + 1}..${n - k + idx + 2}]`, status: isLeaf ? "optimal" : "open" };
          nodes.push(nd);
          if (!isLeaf) rec(nd.id, idx + 1, next);
        }
      }
      rec(0, 0, []);
    } else if (type === "perm") {
      const used = new Array(n + 1).fill(false);
      function rec(pid, idx, arr) {
        for (let v = 1; v <= n; v++) {
          if (used[v]) continue;
          used[v] = true;
          const next = arr.concat([v]);
          const isLeaf = idx + 1 === n;
          if (isLeaf) configs.push(`(${next.join(",")})`);
          const nd = { id: idSeq++, parentId: pid, edgeLabel: `p${idx + 1}=${v}`, label: `(${next.join(",")})`, sub: isLeaf ? "VALID ✓" : `rem ${n - idx - 1}`, status: isLeaf ? "optimal" : "open" };
          nodes.push(nd);
          if (!isLeaf) rec(nd.id, idx + 1, next);
          used[v] = false;
        }
      }
      rec(0, 0, []);
    }
    return { nodes, configs };
  }

  function renderBacktrackTreeSVG(type, n, k, rule) {
    const res = buildBacktrackTree(type, n, k, rule);
    const svg = layoutTreeSVG(res.nodes, (nd, cx, y) => {
      const col = nd.status === "optimal" ? "var(--success)" : nd.status === "pruned" ? "var(--danger)" : nd.status === "root" ? "var(--primary)" : "var(--ink)";
      return `<text x="${cx}" y="${y + 20}" text-anchor="middle" font-family="var(--font-mono)" font-size="10" font-weight="700" fill="${col}">${escHtml(nd.label)}</text>` +
        `<text x="${cx}" y="${y + 36}" text-anchor="middle" font-family="var(--font-mono)" font-size="8.8" fill="var(--ink-muted)">${escHtml(nd.sub)}</text>`;
    }, { nodeW: 78, nodeH: 48, hGap: 10, vGap: 36 });
    return { svg, configs: res.configs, count: res.configs.length, nodeCount: res.nodes.length };
  }

  /* ==================== SOLVER B: TSP MATRIX REDUCTION ==================== */
  function cloneMat(m) {
    return m.map((r) => r.map((v) => (v === null || v === undefined ? Infinity : Number(v))));
  }

  function reduceMatrix(mat) {
    const m = mat.length;
    const A = mat.map((r) => r.slice());
    const rowMins = new Array(m).fill(0);
    for (let i = 0; i < m; i++) {
      let mn = Infinity;
      for (let j = 0; j < m; j++) if (A[i][j] < mn) mn = A[i][j];
      rowMins[i] = mn === Infinity ? 0 : mn;
      if (rowMins[i] > 0) for (let j = 0; j < m; j++) if (Number.isFinite(A[i][j])) A[i][j] -= rowMins[i];
    }
    const rowSum = rowMins.reduce((a, b) => a + b, 0);
    const afterRow = A.map((r) => r.slice());
    const colMins = new Array(m).fill(0);
    for (let j = 0; j < m; j++) {
      let mn = Infinity;
      for (let i = 0; i < m; i++) if (A[i][j] < mn) mn = A[i][j];
      colMins[j] = mn === Infinity ? 0 : mn;
      if (colMins[j] > 0) for (let i = 0; i < m; i++) if (Number.isFinite(A[i][j])) A[i][j] -= colMins[j];
    }
    const colSum = colMins.reduce((a, b) => a + b, 0);
    return { rowMins, rowSum, afterRow, colMins, colSum, reduced: A, total: rowSum + colSum };
  }

  function computePenalties(A, rowIds, colIds) {
    const m = A.length;
    const penalties = [];
    let best = null;
    for (let i = 0; i < m; i++) {
      for (let j = 0; j < m; j++) {
        if (A[i][j] === 0) {
          let mr = Infinity, mc = Infinity;
          for (let k = 0; k < m; k++) if (k !== j && A[i][k] < mr) mr = A[i][k];
          for (let l = 0; l < m; l++) if (l !== i && A[l][j] < mc) mc = A[l][j];
          const val = (Number.isFinite(mr) ? mr : Infinity) + (Number.isFinite(mc) ? mc : Infinity);
          const item = { i, j, rCity: rowIds[i], cCity: colIds[j], minR: mr, minC: mc, theta: val };
          penalties.push(item);
          if (!best || item.theta > best.theta) best = item;
        }
      }
    }
    return { penalties, best };
  }

  function findChainBlock(edges, rCity, cCity) {
    const allEdges = edges.concat([[rCity, cCity]]);
    const outMap = new Map(), inMap = new Map();
    allEdges.forEach(([u, v]) => { outMap.set(u, v); inMap.set(v, u); });
    let start = rCity;
    const seen1 = new Set([start]);
    while (inMap.has(start) && !seen1.has(inMap.get(start))) { start = inMap.get(start); seen1.add(start); }
    let end = cCity;
    const seen2 = new Set([end]);
    while (outMap.has(end) && !seen2.has(outMap.get(end))) { end = outMap.get(end); seen2.add(end); }
    return [end, start];
  }

  function assembleTour(edges, n) {
    const outMap = new Map();
    edges.forEach(([u, v]) => outMap.set(u, v));
    const tour = [0];
    let cur = 0;
    for (let s = 0; s < n; s++) {
      if (!outMap.has(cur)) return null;
      cur = outMap.get(cur);
      tour.push(cur);
    }
    return tour.length === n + 1 && tour[n] === 0 && new Set(tour.slice(0, n)).size === n ? tour : null;
  }

  function solveTSPReduction(rawInput, maxNodesOpt) {
    const raw = cloneMat(rawInput);
    const n = raw.length;
    const allIds = Array.from({ length: n }, (_, i) => i + 1);
    const nodes = [];
    let nextId = 0;
    let bestCost = Infinity;
    let bestTour = null;
    const optimalTours = [];
    const MAX_NODES = maxNodesOpt || 140;
    let truncated = false;

    const rootRed = reduceMatrix(raw);
    const rootPen = computePenalties(rootRed.reduced, allIds, allIds);
    const rootNode = {
      id: nextId++, parentId: null, edgeLabel: "", status: "open", lb: rootRed.total,
      rawMat: raw, rowIds: allIds.slice(), colIds: allIds.slice(), red: rootRed, pen: rootPen,
      edges: [], blocked: null, tour: null, note: `LB₀ = ${rootRed.rowSum} + ${rootRed.colSum} = ${rootRed.total}`
    };
    nodes.push(rootNode);

    function expand(nd) {
      if (nodes.length >= MAX_NODES) { truncated = true; return; }
      if (nd.lb >= bestCost) {
        nd.status = "pruned";
        nd.note = `PRUNED (LB=${fmtNum(nd.lb)} ≥ ${fmtNum(bestCost)})`;
        return;
      }
      const A = nd.red.reduced;
      const m = A.length;
      if (m === 2) {
        const options = [
          [[nd.rowIds[0], nd.colIds[0]], [nd.rowIds[1], nd.colIds[1]]],
          [[nd.rowIds[0], nd.colIds[1]], [nd.rowIds[1], nd.colIds[0]]]
        ];
        let found = null;
        for (const pair of options) {
          const allE = nd.edges.concat(pair);
          const tour = assembleTour(allE.map(([u, v]) => [u - 1, v - 1]), n);
          if (!tour) continue;
          let cost = 0;
          for (let k = 0; k < n; k++) cost += raw[tour[k]][tour[k + 1]];
          if (Number.isFinite(cost) && (!found || cost < found.cost)) {
            found = { tour: tour.map((x) => x + 1), cost, pair };
          }
        }
        if (found) {
          nd.tour = found.tour;
          nd.tourCost = found.cost;
          if (found.cost < bestCost) {
            bestCost = found.cost;
            bestTour = found.tour;
            optimalTours.length = 0;
            optimalTours.push(found.tour.join("→"));
            nd.status = "optimal";
            nd.note = `Tour: ${found.tour.join("→")} | Cost=${found.cost}`;
          } else if (found.cost === bestCost) {
            const key = found.tour.join("→");
            if (!optimalTours.includes(key)) optimalTours.push(key);
            nd.status = "optimal";
            nd.note = `Alt Optimal: ${key} | Cost=${found.cost}`;
          } else {
            nd.status = "leaf";
            nd.note = `Tour cost=${found.cost} (≥${bestCost})`;
          }
        } else {
          nd.status = "infeasible";
          nd.note = "No valid tour";
        }
        return;
      }

      if (!nd.pen.best) { nd.status = "infeasible"; nd.note = "No finite zero edge"; return; }
      const { i: rIdx, j: cIdx, rCity, cCity, theta } = nd.pen.best;
      nd.branchEdge = [rCity, cCity];
      nd.branchTheta = theta;

      const [blockFrom, blockTo] = findChainBlock(nd.edges, rCity, cCity);
      const subRowIds = nd.rowIds.filter((_, idx) => idx !== rIdx);
      const subColIds = nd.colIds.filter((_, idx) => idx !== cIdx);
      const subMat = [];
      for (let i = 0; i < m; i++) {
        if (i === rIdx) continue;
        const row = [];
        for (let j = 0; j < m; j++) {
          if (j === cIdx) continue;
          const val = (subRowIds[subMat.length] === blockFrom && subColIds[row.length] === blockTo) ? Infinity : A[i][j];
          row.push(val);
        }
        subMat.push(row);
      }
      const incRed = reduceMatrix(subMat);
      const incLb = nd.lb + incRed.total;
      const incPen = computePenalties(incRed.reduced, subRowIds, subColIds);
      const incNode = {
        id: nextId++, parentId: nd.id, edgeLabel: `In(${rCity},${cCity})`, status: "open", lb: incLb,
        rawMat: subMat, rowIds: subRowIds, colIds: subColIds, red: incRed, pen: incPen,
        edges: nd.edges.concat([[rCity, cCity]]), blocked: [blockFrom, blockTo],
        note: `LB=${fmtNum(nd.lb)}+${fmtNum(incRed.total)}=${fmtNum(incLb)} | block (${blockFrom},${blockTo})=∞`
      };
      nodes.push(incNode);

      const excMat = A.map((r) => r.slice());
      excMat[rIdx][cIdx] = Infinity;
      const excRed = reduceMatrix(excMat);
      const excLb = Number.isFinite(theta) ? nd.lb + theta : Infinity;
      const excPen = computePenalties(excRed.reduced, nd.rowIds, nd.colIds);
      const excNode = {
        id: nextId++, parentId: nd.id, edgeLabel: `Ex(${rCity},${cCity})`, status: "open", lb: excLb,
        rawMat: excMat, rowIds: nd.rowIds.slice(), colIds: nd.colIds.slice(), red: excRed, pen: excPen,
        edges: nd.edges.slice(), blocked: [rCity, cCity],
        note: `LB=${fmtNum(nd.lb)}+θ(${fmtNum(theta)})=${fmtNum(excLb)}`
      };
      nodes.push(excNode);

      // Little's heuristic: explore the side with strictly smaller LB first! (Left-first on tie)
      const first = incNode.lb <= excNode.lb ? incNode : excNode;
      const second = first === incNode ? excNode : incNode;
      expand(first);
      if (second.lb < bestCost) {
        expand(second);
      } else {
        second.status = "pruned";
        second.note = `PRUNED (${fmtNum(second.lb)} ≥ ${fmtNum(bestCost)})`;
      }
    }

    expand(rootNode);
    nodes.forEach((nd) => { if (nd.status === "optimal" && nd.tourCost !== bestCost) nd.status = "leaf"; });
    rootNode.status = "root";
    return { n, raw, nodes, bestCost, bestTour, optimalTours, truncated };
  }

  function renderTSPMatrixHTML(A, rowIds, colIds, opts) {
    const o = opts || {};
    const penMap = new Map();
    if (o.penalties) o.penalties.forEach((p) => penMap.set(p.i + "," + p.j, p.theta));
    let html = `<div class="matrix-box"><table class="tsp-matrix"><thead><tr><th></th>`;
    colIds.forEach((c) => { html += `<th>C${c}</th>`; });
    if (o.rowMins) html += `<th class="min-hdr">rᵢ min</th>`;
    html += `</tr></thead><tbody>`;
    for (let i = 0; i < A.length; i++) {
      html += `<tr><th>R${rowIds[i]}</th>`;
      for (let j = 0; j < A[i].length; j++) {
        const v = A[i][j], key = i + "," + j;
        if (!Number.isFinite(v)) html += `<td class="cell-inf">∞</td>`;
        else if (penMap.has(key)) {
          const isMax = o.best && o.best.i === i && o.best.j === j;
          html += `<td class="${isMax ? "cell-max-pen" : "cell-zero"}">0<span class="pen-sub">θ=${fmtNum(penMap.get(key))}</span></td>`;
        } else if (v === 0) html += `<td class="cell-zero">0</td>`;
        else html += `<td>${fmtNum(v)}</td>`;
      }
      if (o.rowMins) html += `<td class="cell-min">${fmtNum(o.rowMins[i])}</td>`;
      html += `</tr>`;
    }
    if (o.colMins) {
      html += `<tr><th class="min-hdr">sⱼ min</th>`;
      o.colMins.forEach((s) => { html += `<td class="cell-min">${fmtNum(s)}</td>`; });
      if (o.rowMins) html += `<th class="min-hdr">Σ=${fmtNum((o.rowSum || 0) + (o.colSum || 0))}</th>`;
      html += `</tr>`;
    }
    html += `</tbody></table></div>`;
    return html;
  }

  function renderTSPTreeSVG(res, clickable) {
    return layoutTreeSVG(res.nodes, (nd, cx, y) => {
      const top = nd.status === "root" ? `Root • LB₀=${fmtNum(nd.lb)}` :
        nd.status === "optimal" ? `OPTIMAL ★ (${nd.tourCost})` :
        nd.status === "pruned" ? `PRUNED • LB=${fmtNum(nd.lb)}` :
        nd.status === "leaf" ? `Tour • Cost=${nd.tourCost}` :
        `${nd.rowIds.length}×${nd.colIds.length} • LB=${fmtNum(nd.lb)}`;
      const line2 = nd.tour ? nd.tour.join("→") : (nd.branchEdge ? `split (${nd.branchEdge[0]},${nd.branchEdge[1]}) θ=${fmtNum(nd.branchTheta)}` : nd.blocked ? `forbid (${nd.blocked[0]},${nd.blocked[1]})=∞` : "");
      const col = nd.status === "optimal" ? "var(--success)" : nd.status === "pruned" ? "var(--danger)" : nd.status === "root" ? "var(--primary)" : "var(--ink)";
      return `<text x="${cx}" y="${y + 23}" text-anchor="middle" font-family="var(--font-mono)" font-size="10" font-weight="700" fill="${col}">${escHtml(top)}</text>` +
        `<text x="${cx}" y="${y + 42}" text-anchor="middle" font-family="var(--font-mono)" font-size="9" fill="var(--ink-secondary)">${escHtml(line2)}</text>`;
    }, { nodeW: 162, nodeH: 58, hGap: 14, vGap: 44, clickable: !!clickable });
  }

  /* ==================== TRUTH TABLE PARSER + INLINE HTML ==================== */
  function tokenizeLogic(input) {
    const tokens = [];
    let i = 0; const s = input.trim();
    while (i < s.length) {
      const ch = s[i];
      if (/\s/.test(ch)) { i++; continue; }
      if (s.startsWith("<->", i) || s.startsWith("<=>", i)) { tokens.push({ t: "IFF", v: "↔" }); i += 3; continue; }
      if (s.startsWith("->", i) || s.startsWith("=>", i)) { tokens.push({ t: "IMP", v: "→" }); i += 2; continue; }
      if (s.startsWith("&&", i)) { tokens.push({ t: "AND", v: "∧" }); i += 2; continue; }
      if (s.startsWith("||", i)) { tokens.push({ t: "OR", v: "∨" }); i += 2; continue; }
      if (ch === "↔" || ch === "⇔") { tokens.push({ t: "IFF", v: "↔" }); i++; continue; }
      if (ch === "→") { tokens.push({ t: "IMP", v: "→" }); i++; continue; }
      if (ch === "∧" || ch === "&") { tokens.push({ t: "AND", v: "∧" }); i++; continue; }
      if (ch === "∨" || ch === "|") { tokens.push({ t: "OR", v: "∨" }); i++; continue; }
      if (ch === "⊕" || ch === "^") { tokens.push({ t: "XOR", v: "⊕" }); i++; continue; }
      if (ch === "¬" || ch === "!" || ch === "~") { tokens.push({ t: "NOT", v: "¬" }); i++; continue; }
      if (ch === "(" || ch === "[") { tokens.push({ t: "LP", v: "(" }); i++; continue; }
      if (ch === ")" || ch === "]") { tokens.push({ t: "RP", v: ")" }); i++; continue; }
      if (/[a-zA-Z]/.test(ch)) {
        let w = ""; while (i < s.length && /[a-zA-Z0-9]/.test(s[i])) w += s[i++];
        const up = w.toUpperCase();
        if (up === "NOT") tokens.push({ t: "NOT", v: "¬" });
        else if (up === "AND") tokens.push({ t: "AND", v: "∧" });
        else if (up === "OR") tokens.push({ t: "OR", v: "∨" });
        else if (up === "XOR") tokens.push({ t: "XOR", v: "⊕" });
        else if (up === "T" || up === "TRUE") tokens.push({ t: "CONST", v: true });
        else if (up === "F" || up === "FALSE") tokens.push({ t: "CONST", v: false });
        else tokens.push({ t: "VAR", v: w });
        continue;
      }
      if (ch === "1" || ch === "0") { tokens.push({ t: "CONST", v: ch === "1" }); i++; continue; }
      throw new Error(`Unexpected symbol "${ch}" at position ${i + 1}`);
    }
    return tokens;
  }

  function parseLogic(input) {
    const tokens = tokenizeLogic(input);
    if (!tokens.length) throw new Error("Empty formula");
    let pos = 0; const peek = () => tokens[pos]; const consume = () => tokens[pos++];
    function pIff() { let l = pImp(); while (peek() && peek().t === "IFF") { consume(); l = { op: "↔", l, r: pImp() }; } return l; }
    function pImp() { const l = pOr(); if (peek() && peek().t === "IMP") { consume(); return { op: "→", l, r: pImp() }; } return l; }
    function pOr() { let l = pXor(); while (peek() && peek().t === "OR") { consume(); l = { op: "∨", l, r: pXor() }; } return l; }
    function pXor() { let l = pAnd(); while (peek() && peek().t === "XOR") { consume(); l = { op: "⊕", l, r: pAnd() }; } return l; }
    function pAnd() { let l = pNot(); while (peek() && peek().t === "AND") { consume(); l = { op: "∧", l, r: pNot() }; } return l; }
    function pNot() { if (peek() && peek().t === "NOT") { consume(); return { op: "¬", a: pNot() }; } return pAtom(); }
    function pAtom() {
      const tk = peek(); if (!tk) throw new Error("Unexpected end of formula");
      if (tk.t === "LP") { consume(); const nd = pIff(); if (!peek() || peek().t !== "RP") throw new Error("Missing ')'"); consume(); return nd; }
      if (tk.t === "VAR") { consume(); return { op: "VAR", name: tk.v }; }
      if (tk.t === "CONST") { consume(); return { op: "CONST", val: tk.v }; }
      throw new Error(`Unexpected token "${tk.v}"`);
    }
    const ast = pIff();
    if (pos < tokens.length) throw new Error(`Extra token "${tokens[pos].v}"`);
    return ast;
  }

  function astStr(nd, parens) {
    if (nd.op === "VAR") return nd.name;
    if (nd.op === "CONST") return nd.val ? "T" : "F";
    if (nd.op === "¬") {
      const inner = nd.a.op === "VAR" || nd.a.op === "CONST" || nd.a.op === "¬" ? astStr(nd.a, false) : "(" + astStr(nd.a, false) + ")";
      return "¬" + inner;
    }
    const core = `${astStr(nd.l, true)} ${nd.op} ${astStr(nd.r, true)}`;
    return parens ? `(${core})` : core;
  }
  function collectVars(nd, set) { if (nd.op === "VAR") set.add(nd.name); else if (nd.op === "¬") collectVars(nd.a, set); else if (nd.op !== "CONST") { collectVars(nd.l, set); collectVars(nd.r, set); } }
  function collectSubExprs(nd, arr, seen) { if (nd.op === "VAR" || nd.op === "CONST") return; if (nd.op === "¬") collectSubExprs(nd.a, arr, seen); else { collectSubExprs(nd.l, arr, seen); collectSubExprs(nd.r, arr, seen); } const label = astStr(nd, false); if (!seen.has(label)) { seen.add(label); arr.push({ label, ast: nd }); } }
  function evalAst(nd, env) {
    switch (nd.op) {
      case "VAR": return !!env[nd.name];
      case "CONST": return nd.val;
      case "¬": return !evalAst(nd.a, env);
      case "∧": return evalAst(nd.l, env) && evalAst(nd.r, env);
      case "∨": return evalAst(nd.l, env) || evalAst(nd.r, env);
      case "⊕": return evalAst(nd.l, env) !== evalAst(nd.r, env);
      case "→": return !evalAst(nd.l, env) || evalAst(nd.r, env);
      case "↔": return evalAst(nd.l, env) === evalAst(nd.r, env);
    }
  }

  function renderTruthTableHTML(expr, opts) {
    const o = opts || {};
    const ast = parseLogic(expr);
    const vSet = new Set(); collectVars(ast, vSet);
    const vars = Array.from(vSet).sort();
    if (vars.length > 4) throw new Error("Max 4 variables supported.");
    const subs = []; collectSubExprs(ast, subs, new Set());
    const rows = 1 << vars.length;
    let tCount = 0, fCount = 0;

    let html = `<div class="table-wrap"><table class="data-table center"><thead><tr>`;
    vars.forEach((v) => { html += `<th>${escHtml(v)}</th>`; });
    subs.forEach((s, idx) => { html += `<th class="${idx === subs.length - 1 ? "final-col" : ""}">${escHtml(s.label)}</th>`; });
    html += `</tr></thead><tbody>`;
    for (let r = rows - 1; r >= 0; r--) {
      const env = {};
      html += `<tr>`;
      vars.forEach((v, idx) => { const val = !!((r >> (vars.length - 1 - idx)) & 1); env[v] = val; html += `<td class="${val ? "val-t" : "val-f"}">${val ? "T" : "F"}</td>`; });
      subs.forEach((s, idx) => {
        const val = evalAst(s.ast, env);
        if (idx === subs.length - 1) val ? tCount++ : fCount++;
        html += `<td class="${val ? "val-t" : "val-f"} ${idx === subs.length - 1 ? "final-col" : ""}">${val ? "T" : "F"}</td>`;
      });
      html += `</tr>`;
    }
    html += `</tbody></table></div>`;
    const cls = tCount === rows ? "success" : fCount === rows ? "danger" : "info";
    const en = tCount === rows ? "TAUTOLOGY (All T — Always True!)" : fCount === rows ? "CONTRADICTION (All F)" : `CONTINGENCY (${tCount} T, ${fCount} F)`;
    const vi = tCount === rows ? "HẰNG ĐÚNG (Toàn T!)" : fCount === rows ? "MÂU THUẪN (Toàn F)" : `TIẾP LIÊN / KHẢ THỎA (${tCount} T, ${fCount} F)`;
    const badge = `<div class="callout callout-${cls}" style="padding:8px 12px;margin:6px 0;"><div class="callout-title" style="margin:0;font-size:0.8rem;">${o.label ? escHtml(o.label) + " — " : ""}<span class="i-en">${en}</span><span class="i-vi paren">${vi}</span> <span class="mono text-muted" style="font-weight:500;">(2^${vars.length}=${rows} rows)</span></div></div>`;
    return badge + html;
  }

  /* ==================== 3×3 LINEAR SYSTEM & CUBIC ROOTS ==================== */
  function solveLinear3(M, rhs) {
    const A = M.map((r, i) => r.concat([rhs[i]]));
    for (let col = 0; col < 3; col++) {
      let piv = col;
      for (let r = col + 1; r < 3; r++) if (Math.abs(A[r][col]) > Math.abs(A[piv][col])) piv = r;
      if (Math.abs(A[piv][col]) < 1e-10) return null;
      [A[col], A[piv]] = [A[piv], A[col]];
      const div = A[col][col];
      for (let j = col; j <= 3; j++) A[col][j] /= div;
      for (let r = 0; r < 3; r++) {
        if (r === col) continue;
        const f = A[r][col];
        for (let j = col; j <= 3; j++) A[r][j] -= f * A[col][j];
      }
    }
    return [A[0][3], A[1][3], A[2][3]];
  }

  function findRationalCubicRoots(c1, c2, c3) {
    // r^3 - c1 r^2 - c2 r - c3 = 0
    const f = (r) => r * r * r - c1 * r * r - c2 * r - c3;
    const roots = [];
    const last = Math.abs(Math.round(c3));
    const cands = new Set([0]);
    const lim = Math.min(200, Math.max(12, last));
    for (let d = 1; d <= lim; d++) {
      if (last === 0 || last % d === 0) { cands.add(d); cands.add(-d); }
    }
    for (const r of cands) {
      if (Math.abs(f(r)) < 1e-8) {
        roots.push(r);
        // Deflate quadratic: r^2 + (r - c1)r + (r^2 - c1*r - c2)
        const b = r - c1;
        const c = r * r - c1 * r - c2;
        const disc = b * b - 4 * c;
        if (disc >= -1e-8) {
          const sd = Math.sqrt(Math.max(0, disc));
          roots.push((-b + sd) / 2, (-b - sd) / 2);
          return roots.sort((x, y) => x - y);
        }
        return null;
      }
    }
    return null;
  }

  /* ==================== 7 INTERACTIVE LAB MOUNTS ==================== */
  const LAB_DEFS = [
    { id: "lab-truth", num: "01", titleEn: "Truth Table Generator", titleVi: "Bảng chân lý", ch: 1 },
    { id: "lab-recurrence", num: "02", titleEn: "Recurrence Solver (2nd & 3rd)", titleVi: "Giải truy hồi", ch: 2 },
    { id: "lab-stars", num: "03", titleEn: "Stars & Bars (Tổ hợp lặp)", titleVi: "Tổ hợp lặp", ch: 2 },
    { id: "lab-bigo", num: "04", titleEn: "Big-O Complexity", titleVi: "Độ phức tạp", ch: 3 },
    { id: "lab-gen", num: "05", titleEn: "Generation Tracer", titleVi: "PP Sinh từng bước", ch: 3 },
    { id: "lab-knapsack", num: "06", titleEn: "Knapsack 0-1 B&B", titleVi: "Nhánh cận Balo", ch: 4 },
    { id: "lab-tsp", num: "07", titleEn: "TSP Matrix Reduction", titleVi: "Rút gọn ma trận TSP", ch: 4 }
  ];

  // --- LAB 1: TRUTH TABLE ---
  function mountTruthLab(el) {
    const presets = [
      { label: "Bank #1(a) Commutative", expr: "(p | q) <-> (q | p)" },
      { label: "Ch.1 Ex 1(c) (p↔q)∨(p⊕¬q)", expr: "(p <-> q) | (p ^ !q)" },
      { label: "Ch.1 Ex 1(j) 3-var", expr: "(!p <-> !q) <-> (q <-> r)" },
      { label: "Bank #7(b) Hyp Syllogism", expr: "((p -> q) & (q -> r)) -> (p -> r)" },
      { label: "Bank #7(d) Proof by Cases", expr: "((p | q) & (p -> r) & (q -> r)) -> r" },
      { label: "SET 01 P1(a)", expr: "!(p | (!p & q)) <-> (!p & !q)" }
    ];
    el.innerHTML = `
      <div class="lab-panel">
        <div class="flex justify-between items-center flex-wrap gap-2 mb-3">
          <div><span class="badge badge-ch1">Lab 01 • Ch 1</span><h3 class="card-title mt-2"><span class="i-en">Interactive Truth Table Generator</span><span class="i-vi paren">Bộ tạo bảng giá trị chân lý</span></h3></div>
          <div class="flex flex-wrap gap-2">${presets.map((p, idx) => `<button type="button" class="chip" data-tt-preset="${idx}">${escHtml(p.label)}</button>`).join("")}</div>
        </div>
        <div class="symbol-bar">${[["¬", "!"], ["∧", "&"], ["∨", "|"], ["⊕", "^"], ["→", " -> "], ["↔", " <-> "], ["(", "("], [")", ")"]].map(([lbl, ins]) => `<button type="button" class="sym-btn" data-tt-ins="${ins}">${lbl}</button>`).join("")}</div>
        <div class="lab-controls">
          <div class="field grow"><label for="ttExpr">Formula (max 4 variables; precedence: ¬ &gt; ∧ &gt; ⊕ &gt; ∨ &gt; → &gt; ↔)</label><input id="ttExpr" class="mono-in" type="text" value="(p <-> q) | (p ^ !q)" /></div>
          <button type="button" class="btn btn-primary" id="ttRunBtn">Generate Table</button>
        </div>
        <div id="ttOut"></div>
      </div>`;
    const input = el.querySelector("#ttExpr"), out = el.querySelector("#ttOut");
    const run = () => {
      try { out.innerHTML = renderTruthTableHTML(input.value); }
      catch (e) { out.innerHTML = `<div class="callout callout-danger"><div class="callout-title">Syntax Error</div><div>${escHtml(e.message)}</div></div>`; }
    };
    el.querySelector("#ttRunBtn").addEventListener("click", run);
    input.addEventListener("keydown", (e) => { if (e.key === "Enter") run(); });
    el.querySelectorAll("[data-tt-preset]").forEach((btn) => btn.addEventListener("click", () => { input.value = presets[Number(btn.dataset.ttPreset)].expr; run(); }));
    el.querySelectorAll("[data-tt-ins]").forEach((btn) => btn.addEventListener("click", () => {
      const s = input.selectionStart || input.value.length;
      input.value = input.value.slice(0, s) + btn.dataset.ttIns + input.value.slice(input.selectionEnd || s);
      input.focus();
    }));
    run();
  }

  // --- LAB 2: 2ND & 3RD ORDER RECURRENCE SOLVER ---
  function mountRecurrenceLab(el) {
    const presets2 = [
      { label: "SET 01 (5,-6 | 2,5)", c1: 5, c2: -6, a0: 2, a1: 5 },
      { label: "SET 04 Rep (6,-9 | 1,6)", c1: 6, c2: -9, a0: 1, a1: 6 },
      { label: "Bank #48b (-4,-4 | 0,1)", c1: -4, c2: -4, a0: 0, a1: 1 },
      { label: "Bank #48c (14,-49 | 3,35)", c1: 14, c2: -49, a0: 3, a1: 35 },
      { label: "PTIT Complex (2,-4 | 4,4)", c1: 2, c2: -4, a0: 4, a1: 4 },
      { label: "Fibonacci (1,1 | 0,1)", c1: 1, c2: 1, a0: 0, a1: 1 }
    ];
    const presets3 = [
      { label: "Bank #50c (2,5,-6 | 7,-4,8)", c1: 2, c2: 5, c3: -6, a0: 7, a1: -4, a2: 8 },
      { label: "Bank #51c (2,1,-2 | 3,6,0)", c1: 2, c2: 1, c3: -2, a0: 3, a1: 6, a2: 0 },
      { label: "Bank #53c (0,7,6 | 9,10,32)", c1: 0, c2: 7, c3: 6, a0: 9, a1: 10, a2: 32 },
      { label: "PTIT p.37 (6,-11,6 | 2,5,15)", c1: 6, c2: -11, c3: 6, a0: 2, a1: 5, a2: 15 }
    ];
    el.innerHTML = `
      <div class="lab-panel">
        <div class="flex justify-between items-center flex-wrap gap-2 mb-3">
          <div><span class="badge badge-ch2">Lab 02 • Ch 2</span><h3 class="card-title mt-2"><span class="i-en">Linear Recurrence Solver (2nd &amp; 3rd Order)</span><span class="i-vi paren">Giải hệ thức truy hồi bậc 2 &amp; bậc 3</span></h3></div>
          <div class="seg-toggle">
            <button type="button" class="seg-btn active" id="recTab2">2nd-Order</button>
            <button type="button" class="seg-btn" id="recTab3">3rd-Order</button>
          </div>
        </div>
        <div id="recPane2">
          <div class="flex flex-wrap gap-2 mb-3">${presets2.map((p, i) => `<button type="button" class="chip" data-r2-p="${i}">${escHtml(p.label)}</button>`).join("")}</div>
          <div class="lab-controls">
            <div class="field"><label for="recC1">c₁</label><input id="recC1" type="number" step="any" value="5" style="width:82px" /></div>
            <div class="field"><label for="recC2">c₂</label><input id="recC2" type="number" step="any" value="-6" style="width:82px" /></div>
            <div class="field"><label for="recA0">a₀</label><input id="recA0" type="number" step="any" value="2" style="width:82px" /></div>
            <div class="field"><label for="recA1">a₁</label><input id="recA1" type="number" step="any" value="5" style="width:82px" /></div>
            <button type="button" class="btn btn-primary" id="recRun2">Solve 2nd-Order</button>
          </div>
        </div>
        <div id="recPane3" hidden>
          <div class="flex flex-wrap gap-2 mb-3">${presets3.map((p, i) => `<button type="button" class="chip" data-r3-p="${i}">${escHtml(p.label)}</button>`).join("")}</div>
          <div class="lab-controls">
            <div class="field"><label for="r3C1">c₁</label><input id="r3C1" type="number" step="any" value="2" style="width:70px" /></div>
            <div class="field"><label for="r3C2">c₂</label><input id="r3C2" type="number" step="any" value="5" style="width:70px" /></div>
            <div class="field"><label for="r3C3">c₃</label><input id="r3C3" type="number" step="any" value="-6" style="width:70px" /></div>
            <div class="field"><label for="r3A0">a₀</label><input id="r3A0" type="number" step="any" value="7" style="width:70px" /></div>
            <div class="field"><label for="r3A1">a₁</label><input id="r3A1" type="number" step="any" value="-4" style="width:70px" /></div>
            <div class="field"><label for="r3A2">a₂</label><input id="r3A2" type="number" step="any" value="8" style="width:70px" /></div>
            <button type="button" class="btn btn-primary" id="recRun3">Solve 3rd-Order</button>
          </div>
        </div>
        <div id="recOut"></div>
      </div>`;

    const out = el.querySelector("#recOut");
    const signTerm = (v, sym) => v === 0 ? "" : (v > 0 ? " + " : " − ") + (Math.abs(v) === 1 && sym ? "" : fmtNum(Math.abs(v))) + sym;

    function solve2() {
      const c1 = Number(el.querySelector("#recC1").value), c2 = Number(el.querySelector("#recC2").value);
      const a0 = Number(el.querySelector("#recA0").value), a1 = Number(el.querySelector("#recA1").value);
      const disc = c1 * c1 + 4 * c2;
      const charStr = `r²${signTerm(-c1, "r")}${signTerm(-c2, "")} = 0`;
      const seqRec = [a0, a1]; for (let i = 2; i < 7; i++) seqRec.push(c1 * seqRec[i - 1] + c2 * seqRec[i - 2]);
      let stepsHtml = "", fn = null, closed = "", badge = "";
      if (Math.abs(disc) < 1e-9) {
        badge = "Case 2: Repeated Root / Nghiệm kép";
        const r0 = c1 / 2, al1 = a0, al2 = r0 !== 0 ? (a1 / r0 - al1) : 0;
        fn = (n) => (al1 + al2 * n) * Math.pow(r0, n);
        closed = `aₙ = (${fmtNum(al1)}${al2 >= 0 ? " + " : " − "}${Math.abs(al2) === 1 ? "" : fmtNum(Math.abs(al2))}n)·(${fmtNum(r0)})ⁿ`;
        stepsHtml = `<li class="step-item"><div><strong>PTĐT:</strong> <code>${charStr}</code>, Δ=0 ⇒ <strong>r₀=${fmtNum(r0)}</strong>.</div></li><li class="step-item"><div><strong>Form:</strong> <code>aₙ = (α₁ + α₂n)·(${fmtNum(r0)})ⁿ</code></div></li><li class="step-item"><div><strong>Initial values:</strong> α₁=${fmtNum(al1)}, α₂=${fmtNum(al2)} ⇒ <code>${closed}</code>.</div></li>`;
      } else if (disc > 0) {
        badge = "Case 1: Distinct Real Roots / 2 Nghiệm thực phân biệt";
        const sd = Math.sqrt(disc), r1 = (c1 + sd) / 2, r2 = (c1 - sd) / 2;
        const al1 = (a1 - a0 * r2) / (r1 - r2), al2 = a0 - al1;
        fn = (n) => al1 * Math.pow(r1, n) + al2 * Math.pow(r2, n);
        closed = `aₙ = ${fmtNum(al1, 4)}·(${fmtNum(r1, 4)})ⁿ + ${fmtNum(al2, 4)}·(${fmtNum(r2, 4)})ⁿ`;
        stepsHtml = `<li class="step-item"><div><strong>PTĐT:</strong> <code>${charStr}</code>, Δ=${fmtNum(disc)}&gt;0 ⇒ <strong>r₁=${fmtNum(r1, 4)}, r₂=${fmtNum(r2, 4)}</strong>.</div></li><li class="step-item"><div><strong>System:</strong> α₁+α₂=${fmtNum(a0)}; ${fmtNum(r1, 4)}α₁+${fmtNum(r2, 4)}α₂=${fmtNum(a1)} ⇒ <strong>α₁=${fmtNum(al1, 4)}, α₂=${fmtNum(al2, 4)}</strong>.</div></li><li class="step-item"><div><strong>Closed form:</strong> <code>${closed}</code></div></li>`;
      } else {
        badge = "Case 3: Complex Conjugate Roots / Nghiệm phức liên hợp";
        const re = c1 / 2, im = Math.sqrt(-disc) / 2, rho = Math.hypot(re, im), th = Math.atan2(im, re);
        const al1 = a0, al2 = (a1 - al1 * re) / im;
        fn = (n) => Math.pow(rho, n) * (al1 * Math.cos(n * th) + al2 * Math.sin(n * th));
        closed = `aₙ = (${fmtNum(rho, 4)})ⁿ · [${fmtNum(al1, 4)}·cos(n·${fmtNum(th, 4)}) + ${fmtNum(al2, 4)}·sin(n·${fmtNum(th, 4)})]`;
        stepsHtml = `<li class="step-item"><div><strong>PTĐT:</strong> <code>${charStr}</code> ⇒ r = ${fmtNum(re, 4)} ± ${fmtNum(im, 4)}i (ρ=${fmtNum(rho, 4)}, θ=${fmtNum(th * 180 / Math.PI, 1)}°).</div></li><li class="step-item"><div><strong>Constants:</strong> α₁=${fmtNum(al1, 4)}, α₂=${fmtNum(al2, 4)}.</div></li>`;
      }
      const tbl = `<div class="table-wrap mt-3"><table class="data-table center"><thead><tr><th>n</th><th>Recurrence</th><th>Closed-form</th><th>Match?</th></tr></thead><tbody>${seqRec.map((v, i) => { const cf = fn(i), ok = Math.abs(cf - v) < 1e-4; return `<tr><td>${i}</td><td>${fmtNum(v, 3)}</td><td>${fmtNum(cf, 3)}</td><td class="${ok ? "val-t" : "val-f"}">${ok ? "✓" : "✗"}</td></tr>`; }).join("")}</tbody></table></div>`;
      out.innerHTML = `<div class="callout callout-success"><div class="callout-title">${badge}</div><div class="mono fw-700">${escHtml(closed)}</div></div><ol class="step-list">${stepsHtml}</ol>${tbl}`;
    }

    function solve3() {
      const c1 = Number(el.querySelector("#r3C1").value), c2 = Number(el.querySelector("#r3C2").value), c3 = Number(el.querySelector("#r3C3").value);
      const a0 = Number(el.querySelector("#r3A0").value), a1 = Number(el.querySelector("#r3A1").value), a2 = Number(el.querySelector("#r3A2").value);
      const charStr = `r³${signTerm(-c1, "r²")}${signTerm(-c2, "r")}${signTerm(-c3, "")} = 0`;
      const roots = findRationalCubicRoots(c1, c2, c3);
      if (!roots) { out.innerHTML = `<div class="callout callout-warn">No simple rational real roots found for <code>${charStr}</code>.</div>`; return; }
      const [r1, r2, r3] = roots;
      const distinct = Math.abs(r1 - r2) > 1e-6 && Math.abs(r2 - r3) > 1e-6 && Math.abs(r1 - r3) > 1e-6;
      if (!distinct) { out.innerHTML = `<div class="callout callout-warn">Roots (${roots.map((x) => fmtNum(x)).join(", ")}) include repeated roots; handle with (α₁ + α₂n)rⁿ.</div>`; return; }
      const M = [[1, 1, 1], [r1, r2, r3], [r1 * r1, r2 * r2, r3 * r3]];
      const sol = solveLinear3(M, [a0, a1, a2]);
      if (!sol) { out.innerHTML = `<div class="callout callout-danger">Singular system.</div>`; return; }
      const [al1, al2, al3] = sol;
      const fn = (n) => al1 * Math.pow(r1, n) + al2 * Math.pow(r2, n) + al3 * Math.pow(r3, n);
      const seqRec = [a0, a1, a2];
      for (let i = 3; i < 8; i++) seqRec.push(c1 * seqRec[i - 1] + c2 * seqRec[i - 2] + c3 * seqRec[i - 3]);
      const closed = `aₙ = ${fmtNum(al1, 3)}·(${fmtNum(r1, 3)})ⁿ + ${fmtNum(al2, 3)}·(${fmtNum(r2, 3)})ⁿ + ${fmtNum(al3, 3)}·(${fmtNum(r3, 3)})ⁿ`;
      const tbl = `<div class="table-wrap mt-3"><table class="data-table center"><thead><tr><th>n</th><th>Recurrence</th><th>Closed-form</th><th>Match?</th></tr></thead><tbody>${seqRec.map((v, i) => { const cf = fn(i), ok = Math.abs(cf - v) < 1e-4; return `<tr><td>${i}</td><td>${fmtNum(v, 3)}</td><td>${fmtNum(cf, 3)}</td><td class="${ok ? "val-t" : "val-f"}">${ok ? "✓" : "✗"}</td></tr>`; }).join("")}</tbody></table></div>`;
      out.innerHTML = `<div class="callout callout-success"><div class="callout-title">3rd-Order Distinct Real Roots / Bậc 3 — 3 nghiệm phân biệt</div><div class="mono fw-700">${escHtml(closed)}</div></div>
        <ol class="step-list">
          <li class="step-item"><div><strong>PTĐT:</strong> <code>${charStr}</code> ⇒ <strong>r₁=${fmtNum(r1)}, r₂=${fmtNum(r2)}, r₃=${fmtNum(r3)}</strong>.</div></li>
          <li class="step-item"><div><strong>3×3 System (n=0,1,2):</strong> α₁+α₂+α₃=${fmtNum(a0)}; ${fmtNum(r1)}α₁+${fmtNum(r2)}α₂+${fmtNum(r3)}α₃=${fmtNum(a1)}; ${fmtNum(r1 * r1)}α₁+${fmtNum(r2 * r2)}α₂+${fmtNum(r3 * r3)}α₃=${fmtNum(a2)}.</div></li>
          <li class="step-item"><div><strong>Constants:</strong> <strong>α₁=${fmtNum(al1, 3)}, α₂=${fmtNum(al2, 3)}, α₃=${fmtNum(al3, 3)}</strong>.</div></li>
        </ol>${tbl}`;
    }

    el.querySelector("#recTab2").addEventListener("click", () => { el.querySelector("#recTab2").classList.add("active"); el.querySelector("#recTab3").classList.remove("active"); el.querySelector("#recPane2").hidden = false; el.querySelector("#recPane3").hidden = true; solve2(); });
    el.querySelector("#recTab3").addEventListener("click", () => { el.querySelector("#recTab3").classList.add("active"); el.querySelector("#recTab2").classList.remove("active"); el.querySelector("#recPane3").hidden = false; el.querySelector("#recPane2").hidden = true; solve3(); });
    el.querySelector("#recRun2").addEventListener("click", solve2);
    el.querySelector("#recRun3").addEventListener("click", solve3);
    el.querySelectorAll("[data-r2-p]").forEach((b) => b.addEventListener("click", () => { const p = presets2[Number(b.dataset.r2P)]; el.querySelector("#recC1").value = p.c1; el.querySelector("#recC2").value = p.c2; el.querySelector("#recA0").value = p.a0; el.querySelector("#recA1").value = p.a1; solve2(); }));
    el.querySelectorAll("[data-r3-p]").forEach((b) => b.addEventListener("click", () => { const p = presets3[Number(b.dataset.r3P)]; el.querySelector("#r3C1").value = p.c1; el.querySelector("#r3C2").value = p.c2; el.querySelector("#r3C3").value = p.c3; el.querySelector("#r3A0").value = p.a0; el.querySelector("#r3A1").value = p.a1; el.querySelector("#r3A2").value = p.a2; solve3(); }));
    solve2();
  }

  // --- LAB 3: STARS & BARS ---
  function mountStarsLab(el) {
    const presets = [
      { label: "Bank #34(b) (3=13)", n: 3, k: 13, l: "0,3,0", u: ",,5" },
      { label: "Bank #35(b) (3=15)", n: 3, k: 15, l: "1,0,0", u: ",,7" },
      { label: "Bank #36(b) (3=14)", n: 3, k: 14, l: "0,0,3", u: ",6," },
      { label: "Bank #37(b) (3=16)", n: 3, k: 16, l: "0,3,0", u: "6,," },
      { label: "Bank #54(d) (6=24)", n: 6, k: 24, l: "1,3,8,0,0,0", u: "5,7,,,," },
      { label: "Bank #61(b) (6=25)", n: 6, k: 25, l: "2,4,5,0,0,0", u: "7,8,,,," },
      { label: "Bank #63(b) (6=28)", n: 6, k: 28, l: "1,4,4,0,0,0", u: "6,9,,,," }
    ];
    el.innerHTML = `
      <div class="lab-panel">
        <div class="flex justify-between items-center flex-wrap gap-2 mb-3">
          <div><span class="badge badge-ch2">Lab 03 • Ch 2</span><h3 class="card-title mt-2"><span class="i-en">Stars &amp; Bars / Combinations with Repetition</span><span class="i-vi paren">Máy tính Tổ hợp lặp &amp; Bù trừ</span></h3></div>
          <div class="flex flex-wrap gap-2">${presets.map((p, i) => `<button type="button" class="chip" data-sb-p="${i}">${escHtml(p.label)}</button>`).join("")}</div>
        </div>
        <div class="lab-controls">
          <div class="field"><label for="sbN">Variables n</label><input id="sbN" type="number" min="1" max="10" value="3" style="width:80px" /></div>
          <div class="field"><label for="sbK">Total sum k</label><input id="sbK" type="number" min="0" max="60" value="13" style="width:86px" /></div>
          <div class="field grow"><label for="sbL">Lower bounds l₁..lₙ (comma-sep)</label><input id="sbL" class="mono-in" type="text" value="0,3,0" /></div>
          <div class="field grow"><label for="sbU">Upper bounds u₁..uₙ (blank = none)</label><input id="sbU" class="mono-in" type="text" value=",,5" /></div>
          <button type="button" class="btn btn-primary" id="sbRunBtn">Compute</button>
        </div>
        <div id="sbOut"></div>
      </div>`;
    const out = el.querySelector("#sbOut");
    function run() {
      const n = Math.max(1, Math.min(10, Math.floor(Number(el.querySelector("#sbN").value) || 3)));
      const k = Math.max(0, Math.floor(Number(el.querySelector("#sbK").value) || 0));
      const lRaw = el.querySelector("#sbL").value.split(",").map((s) => s.trim());
      const uRaw = el.querySelector("#sbU").value.split(",").map((s) => s.trim());
      const ls = Array.from({ length: n }, (_, i) => Number(lRaw[i] || 0));
      const us = Array.from({ length: n }, (_, i) => (uRaw[i] !== undefined && uRaw[i] !== "" ? Number(uRaw[i]) : null));
      const sumL = ls.reduce((a, b) => a + b, 0);
      const kPrime = k - sumL;
      if (kPrime < 0) { out.innerHTML = `<div class="callout callout-danger"><div class="callout-title">Answer = 0</div><div>Sum of lower bounds exceeds k.</div></div>`; return; }
      const activeUpper = [];
      for (let i = 0; i < n; i++) {
        if (us[i] !== null) {
          const uPrime = us[i] - ls[i];
          if (uPrime < 0) { out.innerHTML = `<div class="callout callout-danger"><div class="callout-title">Answer = 0</div><div>x${i + 1}: u &lt; l.</div></div>`; return; }
          activeUpper.push({ idx: i + 1, uPrime, shift: uPrime + 1 });
        }
      }
      let ans = 0n; const pieTerms = [];
      for (let mask = 0; mask < (1 << activeUpper.length); mask++) {
        let shiftSum = 0, pop = 0; const chosen = [];
        for (let b = 0; b < activeUpper.length; b++) if ((mask >> b) & 1) { pop++; shiftSum += activeUpper[b].shift; chosen.push(`y${activeUpper[b].idx}≥${activeUpper[b].shift}`); }
        const rem = kPrime - shiftSum, term = rem >= 0 ? nCrBig(n + rem - 1, rem) : 0n;
        ans += (pop % 2 === 0 ? 1n : -1n) * term;
        pieTerms.push({ sign: pop % 2 === 0 ? "+" : "−", desc: chosen.length ? chosen.join(" ∧ ") : "All (unbounded)", rem, term });
      }
      let visual = "";
      if (kPrime <= 18 && n <= 8) {
        const starHtml = []; let left = kPrime;
        for (let i = 0; i < n; i++) { const take = i === n - 1 ? left : Math.floor(kPrime / n); left -= take; for (let s = 0; s < take; s++) starHtml.push(`<span class="sb-star">★</span>`); if (i < n - 1) starHtml.push(`<span class="sb-bar"></span>`); }
        visual = `<div class="text-xs text-muted mt-3">Sample Stars &amp; Bars (${kPrime} ★, ${n - 1} |):</div><div class="sb-visual">${starHtml.join("")}</div>`;
      }
      out.innerHTML = `<div class="callout callout-success"><div class="callout-title">Exact Number of Integer Solutions</div><div class="mono" style="font-size:1.5rem;font-weight:800;">${ans.toLocaleString()}</div></div>
        <ol class="step-list">
          <li class="step-item"><div><strong>Shift lower bounds:</strong> ${ls.map((l, i) => `y${i + 1}=x${i + 1}${l ? "−" + l : ""}`).join(", ")} ⇒ <code>Σyᵢ = ${k} − ${sumL} = ${kPrime}</code>.</div></li>
          <li class="step-item"><div><strong>Unbounded |U|:</strong> <code>C(${n + kPrime - 1}, ${n - 1}) = ${nCrBig(n + kPrime - 1, kPrime).toLocaleString()}</code>.</div></li>
          ${activeUpper.length ? `<li class="step-item"><div><strong>PIE Table:</strong><div class="table-wrap mt-2"><table class="data-table center"><thead><tr><th>Sign</th><th>Event</th><th>New RHS</th><th>C(n+k''−1,k'')</th></tr></thead><tbody>${pieTerms.map((t) => `<tr><td><strong>${t.sign}</strong></td><td class="mono">${escHtml(t.desc)}</td><td>${t.rem >= 0 ? t.rem : t.rem + " (0)"}</td><td class="fw-700">${t.term.toLocaleString()}</td></tr>`).join("")}</tbody></table></div></div></li>` : ""}
        </ol>${visual}`;
    }
    el.querySelector("#sbRunBtn").addEventListener("click", run);
    el.querySelectorAll("[data-sb-p]").forEach((btn) => btn.addEventListener("click", () => {
      const p = presets[Number(btn.dataset.sbP)];
      el.querySelector("#sbN").value = p.n; el.querySelector("#sbK").value = p.k; el.querySelector("#sbL").value = p.l; el.querySelector("#sbU").value = p.u; run();
    }));
    run();
  }

  // --- LAB 4: BIG-O COMPLEXITY LAB ---
  function mountBigOLab(el) {
    const snippets = [
      { title: "Single Loop (Linear)", code: "for (i = 0; i < n; i++)\n    sum += A[i];", ans: "O(n)", whyEn: "Active operation runs n times.", whyVi: "Vòng lặp chạy đúng n lần." },
      { title: "Bubble Sort (PTIT p.50)", code: "for (i = 1; i < n; i++)\n  for (j = i+1; j <= n; j++)\n    if (A[i] > A[j]) swap(A[i], A[j]);", ans: "O(n²)", whyEn: "(n−1)+(n−2)+…+1 = n(n−1)/2 ≤ n².", whyVi: "Tổng số so sánh là n(n−1)/2 = O(n²)." },
      { title: "Doubling Counter", code: "for (i = 1; i < n; i *= 2)\n    count++;", ans: "O(log n)", whyEn: "i doubles each step ⇒ ⌈log₂ n⌉ iterations.", whyVi: "Biến i nhân đôi mỗi bước nên chạy ⌈log₂ n⌉ lần." },
      { title: "Outer Linear + Inner Halving", code: "for (i = 0; i < n; i++)\n  for (j = n; j >= 1; j /= 2)\n    work();", ans: "O(n log n)", whyEn: "Product rule: n × log₂ n.", whyVi: "Quy tắc nhân: n × log₂ n." },
      { title: "Sequential Blocks (Sum Rule)", code: "sortBubble(A, n);   // O(n²)\nprintArray(A, n);   // O(n)", ans: "O(n²)", whyEn: "Sum rule: max(O(n²), O(n)) = O(n²).", whyVi: "Quy tắc tổng: giữ bậc lớn nhất max(n², n) = n²." },
      { title: "Naive Recursive Fibonacci", code: "fib(n) {\n  if (n <= 1) return n;\n  return fib(n-1) + fib(n-2);\n}", ans: "O(2ⁿ)", whyEn: "2 recursive branches per call (tightly O(φⁿ)).", whyVi: "Mỗi lời gọi đẻ 2 nhánh con → hàm mũ." }
    ];
    el.innerHTML = `
      <div class="lab-panel">
        <div class="flex justify-between items-center flex-wrap gap-2 mb-3">
          <div><span class="badge badge-ch3">Lab 04 • Ch 3</span><h3 class="card-title mt-2"><span class="i-en">Big-O Growth Visualizer &amp; Loop Analyzer</span><span class="i-vi paren">Biểu đồ tăng trưởng &amp; Phân tích vòng lặp</span></h3></div>
          <div class="flex items-center gap-2">
            <label class="text-sm fw-700" for="bigoN">n = <span id="bigoNVal" class="mono">16</span></label>
            <input id="bigoN" type="range" min="4" max="32" value="16" style="width:140px;" />
            <button type="button" class="btn btn-sm" id="bigoScaleBtn">Scale: Log</button>
          </div>
        </div>
        <div id="bigoChart" class="tree-wrap"></div>
        <div id="bigoTbl"></div>
        <div class="grid-3 mt-4">${snippets.map((sn, i) => `<div class="card" style="padding:14px;"><div class="fw-700 text-sm">${escHtml(sn.title)}</div><pre class="code-block" style="font-size:0.74rem;padding:9px;">${escHtml(sn.code)}</pre><button type="button" class="btn btn-sm" data-sn-btn="${i}">Reveal Big-O</button><div class="mt-2 text-xs" id="sn-ans-${i}" hidden><strong class="badge badge-ch3">${sn.ans}</strong><div class="lang-en mt-2">${escHtml(sn.whyEn)}</div><div class="lang-vi mt-2">${escHtml(sn.whyVi)}</div></div></div>`).join("")}</div>
      </div>`;
    let logScale = true;
    const fns = [
      { name: "O(1)", col: "#64748b", fn: () => 1 },
      { name: "O(log n)", col: "#0f766e", fn: (n) => Math.log2(Math.max(2, n)) },
      { name: "O(n)", col: "#2563eb", fn: (n) => n },
      { name: "O(n log n)", col: "#6d28d9", fn: (n) => n * Math.log2(Math.max(2, n)) },
      { name: "O(n²)", col: "#b45309", fn: (n) => n * n },
      { name: "O(2ⁿ)", col: "#be123c", fn: (n) => Math.pow(2, n) }
    ];
    function factStr(n) { let r = 1n; for (let i = 2n; i <= BigInt(n); i++) r *= i; const s = r.toString(); return s.length > 10 ? s[0] + "." + s.slice(1, 3) + "×10^" + (s.length - 1) : Number(r).toLocaleString(); }
    function render() {
      const N = Number(el.querySelector("#bigoN").value);
      el.querySelector("#bigoNVal").textContent = N;
      el.querySelector("#bigoScaleBtn").textContent = logScale ? "Scale: Log" : "Scale: Linear";
      const W = 720, H = 250, padL = 54, padR = 92, padT = 18, padB = 34, plotW = W - padL - padR, plotH = H - padT - padB;
      const maxLin = Math.min(Math.pow(2, N), N * N * 2);
      const maxVal = logScale ? Math.log10(Math.max(10, Math.pow(2, N))) : maxLin;
      const mapX = (x) => padL + ((x - 1) / (N - 1)) * plotW;
      const mapY = (y) => padT + plotH - (Math.max(0, logScale ? Math.log10(Math.max(1, y)) : Math.min(y, maxVal)) / maxVal) * plotH;
      let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`;
      for (let g = 0; g <= 4; g++) svg += `<line x1="${padL}" y1="${padT + (plotH * g) / 4}" x2="${W - padR}" y2="${padT + (plotH * g) / 4}" stroke="var(--border)" stroke-dasharray="3 3" />`;
      svg += `<line x1="${padL}" y1="${padT}" x2="${padL}" y2="${H - padB}" stroke="var(--border-strong)" stroke-width="1.5" /><line x1="${padL}" y1="${H - padB}" x2="${W - padR}" y2="${H - padB}" stroke="var(--border-strong)" stroke-width="1.5" />`;
      svg += `<text x="${padL + plotW / 2}" y="${H - 8}" text-anchor="middle" font-size="11" fill="var(--ink-muted)">Input size n (1 → ${N})${logScale ? " • log₁₀ y-axis" : " • linear y-axis (capped at 2n²)"}</text>`;
      fns.forEach((f) => {
        let d = ""; for (let x = 1; x <= N; x++) d += (x === 1 ? "M" : "L") + mapX(x).toFixed(1) + " " + mapY(f.fn(x)).toFixed(1) + " ";
        svg += `<path d="${d}" fill="none" stroke="${f.col}" stroke-width="2.4" /><text x="${W - padR + 8}" y="${mapY(f.fn(N)) + 4}" font-family="var(--font-mono)" font-size="11" font-weight="700" fill="${f.col}">${f.name}</text>`;
      });
      el.querySelector("#bigoChart").innerHTML = svg + `</svg>`;
      const rows = [["O(1)", "1"], ["O(log log n)", fmtNum(Math.log2(Math.max(2, Math.log2(Math.max(2, N)))), 2)], ["O(log₂ n)", fmtNum(Math.log2(N), 2)], ["O(n)", N.toLocaleString()], ["O(n log₂ n)", fmtNum(N * Math.log2(N), 1)], ["O(n²)", (N * N).toLocaleString()], ["O(n³)", (N * N * N).toLocaleString()], ["O(2ⁿ)", N <= 30 ? Math.pow(2, N).toLocaleString() : Math.pow(2, N).toExponential(2)], ["O(n!)", factStr(N)]];
      el.querySelector("#bigoTbl").innerHTML = `<div class="table-wrap"><table class="data-table center"><thead><tr>${rows.map((r) => `<th>${r[0]}</th>`).join("")}</tr></thead><tbody><tr>${rows.map((r) => `<td>${r[1]}</td>`).join("")}</tr></tbody></table></div>`;
    }
    el.querySelector("#bigoN").addEventListener("input", render);
    el.querySelector("#bigoScaleBtn").addEventListener("click", () => { logScale = !logScale; render(); });
    el.querySelectorAll("[data-sn-btn]").forEach((btn) => btn.addEventListener("click", () => { const box = el.querySelector("#sn-ans-" + btn.dataset.snBtn); box.hidden = !box.hidden; }));
    render();
  }

  // --- LAB 5: GENERATION TRACER ---
  function mountGenLab(el) {
    const presets = [
      { label: "Bank #12b Perm 568397421", mode: "perm", n: 9, k: 9, start: "5,6,8,3,9,7,4,2,1", steps: 4 },
      { label: "Bank #13b Perm 458796321", mode: "perm", n: 9, k: 9, start: "4,5,8,7,9,6,3,2,1", steps: 4 },
      { label: "Bank #15b Comb (9,4) 2,6,8,9", mode: "comb", n: 9, k: 4, start: "2,6,8,9", steps: 4 },
      { label: "Bank #17b Bin 101111111", mode: "bin", n: 9, k: 9, start: "101111111", steps: 4 },
      { label: "Bank #18b Bin 101100111", mode: "bin", n: 9, k: 9, start: "101100111", steps: 4 },
      { label: "SET 01 Comb (6,3) 1,3,6", mode: "comb", n: 6, k: 3, start: "1,3,6", steps: 4 }
    ];
    el.innerHTML = `
      <div class="lab-panel">
        <div class="flex justify-between items-center flex-wrap gap-2 mb-3">
          <div><span class="badge badge-ch3">Lab 05 • Ch 3</span><h3 class="card-title mt-2"><span class="i-en">Lexicographic Generation Tracer (No Pseudocode!)</span><span class="i-vi paren">Mô phỏng từng bước Phương pháp sinh</span></h3></div>
          <div class="flex flex-wrap gap-2">${presets.map((p, i) => `<button type="button" class="chip" data-gn-p="${i}">${escHtml(p.label)}</button>`).join("")}</div>
        </div>
        <div class="lab-controls">
          <div class="field"><label for="gnMode">Type</label><select id="gnMode"><option value="perm">Permutation</option><option value="comb">k-Combination</option><option value="bin">Binary String</option></select></div>
          <div class="field"><label for="gnN">n</label><input id="gnN" type="number" min="2" max="12" value="9" style="width:70px" /></div>
          <div class="field"><label for="gnK">k (comb)</label><input id="gnK" type="number" min="1" max="12" value="4" style="width:78px" /></div>
          <div class="field grow"><label for="gnStart">Starting config</label><input id="gnStart" class="mono-in" type="text" value="5,6,8,3,9,7,4,2,1" /></div>
          <div class="field"><label for="gnSteps">Steps</label><input id="gnSteps" type="number" min="1" max="10" value="4" style="width:70px" /></div>
          <button type="button" class="btn btn-primary" id="gnRunBtn">Trace Steps</button>
        </div>
        <div id="gnOut"></div>
      </div>`;
    const out = el.querySelector("#gnOut");
    const parseArr = (str, mode) => mode === "bin" ? str.replace(/[^01]/g, "").split("").map(Number) : (str.includes(",") ? str.split(",") : str.replace(/\s+/g, "").split("")).map((s) => Number(s.trim())).filter((v) => !Number.isNaN(v));
    const cellsHtml = (arr, piv, swp, chg) => `<div class="digits-row">${arr.map((v, idx) => { const i1 = idx + 1; const cls = i1 === piv ? "pivot" : i1 === swp ? "swapped" : chg.has(i1) ? "changed" : ""; return `<div class="digit-cell ${cls}"><span class="digit-idx">${i1}</span>${v}</div>`; }).join("")}</div>`;
    function run() {
      const mode = el.querySelector("#gnMode").value, n = Number(el.querySelector("#gnN").value), k = Number(el.querySelector("#gnK").value);
      const steps = Math.max(1, Math.min(10, Number(el.querySelector("#gnSteps").value) || 4));
      let cur = parseArr(el.querySelector("#gnStart").value, mode);
      if (!cur.length) { out.innerHTML = `<div class="callout callout-danger">Invalid input.</div>`; return; }
      let html = `<div class="text-xs text-muted mb-2">Legend: <span class="badge badge-ch3">Pivot</span> <span class="badge badge-ch4">Swapped aₖ</span> <span class="badge badge-ch2">Updated/Reversed</span>${mode === "comb" ? ` • Bounds: <code>(${Array.from({ length: cur.length }, (_, i) => n - cur.length + i + 1).join(",")})</code>` : ""}</div>`;
      html += `<div class="card mb-2" style="padding:10px 14px;"><div class="text-xs fw-700 text-muted">Start:</div>${cellsHtml(cur, -1, -1, new Set())}</div>`;
      for (let t = 1; t <= steps; t++) {
        const prev = cur.slice();
        if (mode === "bin") {
          let i = cur.length - 1; while (i >= 0 && cur[i] === 1) i--;
          if (i < 0) { html += `<div class="callout callout-warn">Last binary string reached!</div>`; break; }
          cur[i] = 1; const chg = new Set(); for (let j = i + 1; j < cur.length; j++) { cur[j] = 0; chg.add(j + 1); }
          html += `<div class="card mb-2" style="padding:10px 14px;"><div class="text-sm fw-700">Step ${t}: Pivot i=${i + 1} (flip 0→1, reset trailing 1s to 0)</div><div class="flex items-center flex-wrap gap-2">${cellsHtml(prev, i + 1, -1, new Set())}<span>→</span>${cellsHtml(cur, i + 1, -1, chg)}</div></div>`;
        } else if (mode === "comb") {
          const kk = cur.length; let i = kk - 1; while (i >= 0 && cur[i] === n - kk + i + 1) i--;
          if (i < 0) { html += `<div class="callout callout-warn">Last combination reached!</div>`; break; }
          const ov = cur[i]; cur[i] = ov + 1; const chg = new Set(); for (let j = i + 1; j < kk; j++) { cur[j] = cur[i] + (j - i); chg.add(j + 1); }
          html += `<div class="card mb-2" style="padding:10px 14px;"><div class="text-sm fw-700">Step ${t}: Pivot i=${i + 1} (${ov} &lt; ${n - kk + i + 1}) ⇒ a${i + 1}=${cur[i]}, reset tail</div><div class="flex items-center flex-wrap gap-2">${cellsHtml(prev, i + 1, -1, new Set())}<span>→</span>${cellsHtml(cur, i + 1, -1, chg)}</div></div>`;
        } else {
          const nn = cur.length; let j = nn - 2; while (j >= 0 && cur[j] > cur[j + 1]) j--;
          if (j < 0) { html += `<div class="callout callout-warn">Last permutation reached!</div>`; break; }
          let kk = nn - 1; while (cur[kk] < cur[j]) kk--;
          const aj = cur[j], ak = cur[kk]; [cur[j], cur[kk]] = [cur[kk], cur[j]];
          let l = j + 1, r = nn - 1; const chg = new Set(); while (l < r) { [cur[l], cur[r]] = [cur[r], cur[l]]; chg.add(l + 1); chg.add(r + 1); l++; r--; }
          html += `<div class="card mb-2" style="padding:10px 14px;"><div class="text-sm fw-700">Step ${t}: Pivot j=${j + 1} (${aj}&lt;${prev[j + 1]}), swap a${kk + 1}=${ak}, reverse [${j + 2}..${nn}]</div><div class="flex items-center flex-wrap gap-2">${cellsHtml(prev, j + 1, kk + 1, new Set())}<span>→</span>${cellsHtml(cur, j + 1, -1, chg)}</div></div>`;
        }
      }
      out.innerHTML = html;
    }
    el.querySelector("#gnRunBtn").addEventListener("click", run);
    el.querySelectorAll("[data-gn-p]").forEach((b) => b.addEventListener("click", () => {
      const p = presets[Number(b.dataset.gnP)]; el.querySelector("#gnMode").value = p.mode; el.querySelector("#gnN").value = p.n; el.querySelector("#gnK").value = p.k; el.querySelector("#gnStart").value = p.start; el.querySelector("#gnSteps").value = p.steps; run();
    }));
    run();
  }

  // --- LAB 6: KNAPSACK 0-1 B&B ---
  function mountKnapsackLab(el) {
    const presets = [
      { label: "Bank #64 (Ch4 1a, b=10)", b: 10, items: "5:4, 1:2, 9:7, 3:3" },
      { label: "Bank #65 (Ch4 1b, b=12)", b: 12, items: "7:5, 3:3, 2:6, 1:4" },
      { label: "Bank #66 (10 items, b=62!)", b: 62, items: "30:15, 19:12, 13:9, 38:27, 20:15, 6:5, 8:8, 19:20, 10:12, 11:15" },
      { label: "SET 02 (b=8)", b: 8, items: "10:5, 5:3, 3:2, 6:4" },
      { label: "SET 08 (b=5, Reorder!)", b: 5, items: "8:4, 5:3, 4:2" }
    ];
    el.innerHTML = `
      <div class="lab-panel">
        <div class="flex justify-between items-center flex-wrap gap-2 mb-3">
          <div><span class="badge badge-ch4">Lab 06 • Ch 4</span><h3 class="card-title mt-2"><span class="i-en">0-1 Knapsack Branch &amp; Bound (with Zoom Tree)</span><span class="i-vi paren">Cây Nhánh cận Cái túi 0-1 (Zoom + Log đầy đủ)</span></h3></div>
          <div class="flex flex-wrap gap-2">${presets.map((p, i) => `<button type="button" class="chip" data-kp-p="${i}">${escHtml(p.label)}</button>`).join("")}</div>
        </div>
        <div class="lab-controls">
          <div class="field"><label for="kpB">Capacity b</label><input id="kpB" type="number" min="1" value="62" style="width:86px" /></div>
          <div class="field grow"><label for="kpItems">Items as <code>value:weight</code></label><input id="kpItems" class="mono-in" type="text" value="30:15, 19:12, 13:9, 38:27, 20:15, 6:5, 8:8, 19:20, 10:12, 11:15" /></div>
          <button type="button" class="btn btn-primary" id="kpRunBtn">Build B&amp;B Tree</button>
        </div>
        <div id="kpOut"></div>
      </div>`;
    const out = el.querySelector("#kpOut");
    function run() {
      const b = Number(el.querySelector("#kpB").value);
      const raw = el.querySelector("#kpItems").value.split(",").map((s, idx) => { const parts = s.trim().split(":"); return { name: "x" + (idx + 1), c: Number(parts[0]), a: Number(parts[1]) }; }).filter((it) => Number.isFinite(it.c) && Number.isFinite(it.a) && it.a > 0);
      if (!raw.length || b <= 0) { out.innerHTML = `<div class="callout callout-danger">Invalid capacity or items.</div>`; return; }
      const res = solveKnapsackBB(raw, b, 450);
      const ratioTbl = `<div class="table-wrap"><table class="data-table center"><thead><tr><th>Order</th><th>Item</th><th>cⱼ</th><th>aⱼ</th><th>cⱼ/aⱼ</th><th>x*</th></tr></thead><tbody>${res.sorted.map((it, i) => `<tr><td>${i + 1}</td><td class="fw-700">${it.name}</td><td>${it.c}</td><td>${it.a}</td><td class="mono">${fmtNum(it.ratio, 3)}</td><td class="${res.xBestSorted[i] ? "val-t" : ""}">${res.xBestSorted[i]}</td></tr>`).join("")}</tbody></table></div>`;
      const initZ = res.nodes.length > 35 ? 0.55 : res.nodes.length > 18 ? 0.75 : 1;
      out.innerHTML = `
        <div class="callout callout-success">
          <div class="callout-title">Optimal Solution • ${res.nodes.length} nodes explored${res.truncated ? " (node cap hit)" : ""}</div>
          <div class="mono fw-700">x* (original order) = (${res.xBestOrig.join(", ")}) &nbsp;|&nbsp; f* = ${fmtNum(res.fBest)} &nbsp;|&nbsp; Total weight = ${fmtNum(res.totalWeight)} / ${b}</div>
        </div>
        ${ratioTbl}
        ${wrapZoomTree(renderKnapsackTreeSVG(res, true), { initialZoom: initZ, caption: "Click any node to inspect details • Use − / + to zoom" })}
        <div id="kpNodeBox"></div>
        <details open class="mt-3"><summary class="fw-700 text-sm" style="cursor:pointer;">Complete DFS Trace Log (${res.trace.length} steps)</summary><ol class="step-list mt-2">${res.trace.map((t) => `<li class="step-item"><div class="mono text-xs">${escHtml(t)}</div></li>`).join("")}</ol></details>`;
      bindZoomTrees(out);
      out.querySelectorAll(".tree-node").forEach((g) => g.addEventListener("click", () => {
        const nd = res.nodes.find((x) => x.id === Number(g.dataset.nodeId));
        if (!nd) return;
        out.querySelectorAll(".tree-node").forEach((x) => x.classList.toggle("selected", x === g));
        out.querySelector("#kpNodeBox").innerHTML = `<div class="card mt-2" style="padding:12px 16px;"><strong>Node #${nd.id} (${escHtml(nd.status === "root" ? "ROOT" : nd.edgeLabel)})</strong> — σ = ${fmtNum(nd.sigma)}, w = ${fmtNum(nd.w)}, g = ${nd.g === null ? "N/A" : fmtNum(nd.g)}<br><span class="text-sm text-muted">${escHtml(nd.note)} • Assignment so far: <code>(${nd.assignment.join(", ")})</code></span></div>`;
      }));
    }
    el.querySelector("#kpRunBtn").addEventListener("click", run);
    el.querySelectorAll("[data-kp-p]").forEach((b) => b.addEventListener("click", () => { const p = presets[Number(b.dataset.kpP)]; el.querySelector("#kpB").value = p.b; el.querySelector("#kpItems").value = p.items; run(); }));
    run();
  }

  // --- LAB 7: TSP MATRIX REDUCTION ---
  function mountTSPLab(el) {
    const presets = [
      { label: "Bank #67 (Ch4 Bài 3, 6×6!)", m: [[null,31,15,23,10,17],[16,null,24,7,12,12],[34,3,null,25,54,25],[15,20,33,null,50,40],[16,10,32,3,null,23],[18,20,13,28,21,null]] },
      { label: "Bank #68 (PTIT p.92, LB₀=81)", m: [[null,3,93,13,33,9],[4,null,77,42,21,16],[45,17,null,36,16,28],[39,90,80,null,56,7],[28,46,88,33,null,25],[3,88,18,46,92,null]] },
      { label: "SET 01 (LB₀=30)", m: [[null,10,15,20],[5,null,9,10],[6,13,null,12],[8,8,9,null]] },
      { label: "SET 03 (True LB₀=114!)", m: [[null,3,93,13],[4,null,77,42],[45,17,null,36],[39,90,80,null]] },
      { label: "SET 05 (LB₀=14)", m: [[null,4,8,7],[4,null,5,6],[8,5,null,3],[7,6,3,null]] },
      { label: "SET 07 (LB₀=19)", m: [[null,2,9,10],[1,null,6,4],[15,7,null,8],[6,3,12,null]] },
      { label: "SET 09 (LB₀=15)", m: [[null,7,3,12],[3,null,6,14],[5,8,null,6],[9,3,5,null]] }
    ];
    el.innerHTML = `
      <div class="lab-panel">
        <div class="flex justify-between items-center flex-wrap gap-2 mb-3">
          <div><span class="badge badge-ch4">Lab 07 • Ch 4</span><h3 class="card-title mt-2"><span class="i-en">TSP Matrix Reduction Interactive Stepper (Little)</span><span class="i-vi paren">Bộ rút gọn ma trận TSP từng bước</span></h3></div>
          <div class="flex flex-wrap gap-2">${presets.map((p, i) => `<button type="button" class="chip" data-tsp-p="${i}">${escHtml(p.label)}</button>`).join("")}</div>
        </div>
        <div class="lab-controls">
          <div class="field grow"><label for="tspInput">Cost matrix (one row per line, use <code>inf</code> for ∞)</label><textarea id="tspInput" class="mono-in" rows="5"></textarea></div>
          <button type="button" class="btn btn-primary" id="tspRunBtn">Reduce &amp; Solve</button>
        </div>
        <div id="tspOut"></div>
      </div>`;
    const textarea = el.querySelector("#tspInput"), out = el.querySelector("#tspOut");
    const setMatrixText = (m) => { textarea.value = m.map((r) => r.map((v) => (v === null ? "inf" : v)).join(", ")).join("\n"); };

    function run() {
      try {
        const mat = textarea.value.trim().split(/\n+/).map((line) => line.split(/[,\s]+/).filter(Boolean).map((tok) => {
          const lc = tok.toLowerCase(); if (lc === "inf" || lc === "∞" || lc === "-") return Infinity;
          const num = Number(tok); if (!Number.isFinite(num)) throw new Error(`Invalid number "${tok}"`); return num;
        }));
        const n = mat.length; if (n < 3 || n > 6 || mat.some((r) => r.length !== n)) throw new Error("Please enter a square 3×3 to 6×6 matrix.");
        const res = solveTSPReduction(mat, 140);
        const initZ = res.nodes.length > 20 ? 0.65 : res.nodes.length > 10 ? 0.8 : 1;

        function renderDetail(nodeId) {
          const nd = res.nodes.find((x) => x.id === nodeId) || res.nodes[0];
          const r = nd.red;
          out.querySelector("#tspNodeDetail").innerHTML = `
            <div class="card mt-3" style="padding:16px;">
              <div class="flex justify-between items-center flex-wrap gap-2 mb-2">
                <div class="fw-700">Node #${nd.id}: <span class="mono">${escHtml(nd.status === "root" ? "ROOT" : nd.edgeLabel)}</span> ${nd.edges.length ? `• Selected: <code>${nd.edges.map((e) => "(" + e[0] + "," + e[1] + ")").join(", ")}</code>` : ""}</div>
                <span class="badge ${nd.status === "optimal" ? "badge-success" : nd.status === "pruned" ? "badge-danger" : "badge-primary"}">${escHtml(nd.note)}</span>
              </div>
              <div class="text-sm text-muted mb-3">rᵢ mins = (${r.rowMins.join(", ")}) ⇒ Σr = <strong>${fmtNum(r.rowSum)}</strong> &nbsp;|&nbsp; sⱼ mins = (${r.colMins.join(", ")}) ⇒ Σs = <strong>${fmtNum(r.colSum)}</strong> &nbsp;|&nbsp; LB = <strong>${fmtNum(nd.lb)}</strong></div>
              <div class="flex flex-wrap gap-3 items-center">
                <div><div class="text-xs fw-700 text-muted mb-2">Before reduction:</div>${renderTSPMatrixHTML(nd.rawMat, nd.rowIds, nd.colIds, { rowMins: r.rowMins, colMins: r.colMins, rowSum: r.rowSum, colSum: r.colSum })}</div>
                <div><div class="text-xs fw-700 text-muted mb-2">Reduced + θ(i,j) (red = max):</div>${renderTSPMatrixHTML(r.reduced, nd.rowIds, nd.colIds, { penalties: nd.pen.penalties, best: nd.pen.best })}</div>
              </div>
            </div>`;
          out.querySelectorAll(".tree-node").forEach((g) => g.classList.toggle("selected", Number(g.dataset.nodeId) === nd.id));
        }

        out.innerHTML = `
          <div class="callout callout-success">
            <div class="callout-title">Optimal Tour (Little's Matrix Reduction) • ${res.nodes.length} nodes${res.truncated ? " (cap hit)" : ""}</div>
            <div class="mono fw-700">${res.optimalTours.length ? res.optimalTours.join("  OR  ") : "None"} &nbsp;|&nbsp; Cost = ${fmtNum(res.bestCost)} &nbsp;|&nbsp; Initial LB₀ = ${fmtNum(res.nodes[0].lb)}</div>
          </div>
          ${wrapZoomTree(renderTSPTreeSVG(res, true), { initialZoom: initZ, caption: "Click any node to inspect its reduced matrix & θ(i,j) penalties" })}
          <div id="tspNodeDetail"></div>
          <details class="mt-3"><summary class="fw-700 text-sm" style="cursor:pointer;">Show All ${res.nodes.length} Nodes Summary Table</summary><div class="table-wrap mt-2"><table class="data-table"><thead><tr><th>#</th><th>Edge</th><th>Size</th><th>LB</th><th>Branch / Status</th></tr></thead><tbody>${res.nodes.map((nd) => `<tr><td class="mono">${nd.id}</td><td class="mono">${escHtml(nd.status === "root" ? "ROOT" : nd.edgeLabel)}</td><td class="mono">${nd.rowIds.length}×${nd.colIds.length}</td><td class="mono fw-700">${fmtNum(nd.lb)}</td><td class="text-xs">${escHtml(nd.note)}</td></tr>`).join("")}</tbody></table></div></details>`;
        bindZoomTrees(out);
        out.querySelectorAll(".tree-node").forEach((g) => g.addEventListener("click", () => renderDetail(Number(g.dataset.nodeId))));
        renderDetail(0);
      } catch (e) {
        out.innerHTML = `<div class="callout callout-danger"><div class="callout-title">Matrix Error</div><div>${escHtml(e.message)}</div></div>`;
      }
    }
    el.querySelector("#tspRunBtn").addEventListener("click", run);
    el.querySelectorAll("[data-tsp-p]").forEach((b) => b.addEventListener("click", () => { setMatrixText(presets[Number(b.dataset.tspP)].m); run(); }));
    setMatrixText(presets[0].m);
    run();
  }

  function mountLabById(labId, container) {
    if (!container) return;
    if (labId === "lab-truth") mountTruthLab(container);
    else if (labId === "lab-recurrence") mountRecurrenceLab(container);
    else if (labId === "lab-stars") mountStarsLab(container);
    else if (labId === "lab-bigo") mountBigOLab(container);
    else if (labId === "lab-gen") mountGenLab(container);
    else if (labId === "lab-knapsack") mountKnapsackLab(container);
    else if (labId === "lab-tsp") mountTSPLab(container);
  }

  window.DM1_SOLVERS = {
    LAB_DEFS,
    solveKnapsackBB,
    renderKnapsackTreeSVG,
    solveTSPReduction,
    renderTSPMatrixHTML,
    renderTSPTreeSVG,
    renderTruthTableHTML,
    renderBacktrackTreeSVG,
    wrapZoomTree,
    bindZoomTrees,
    mountLabById,
    fmtNum
  };
})();
