// 108～115 學測自然科歷年分析與全真模擬考網站 — 互動邏輯主程式
(function () {
  "use strict";

  // 自動將第 1 回（傳統全域變數）掛載至統一多回次架構 window.EXAM_BANK
  window.EXAM_BANK = window.EXAM_BANK || {};
  window.EXAM_BANK["1"] = window.EXAM_BANK["1"] || {};
  if (window.EXAM_QUESTIONS && !window.EXAM_BANK["1"].questions) {
    window.EXAM_BANK["1"].questions = window.EXAM_QUESTIONS;
  }
  if (window.EXAM_TEACHER_META && !window.EXAM_BANK["1"].teacherMeta) {
    window.EXAM_BANK["1"].teacherMeta = window.EXAM_TEACHER_META;
  }
  if (window.EXAM_SOLUTIONS && !window.EXAM_BANK["1"].solutions) {
    window.EXAM_BANK["1"].solutions = window.EXAM_SOLUTIONS;
  }

  function getActiveExamId() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("exam") || "1";
    return window.EXAM_BANK[id] && window.EXAM_BANK[id].questions ? id : "1";
  }

  const activeExamId = getActiveExamId();
  const STORAGE_KEY = `gsat_science_mock_student_v1_e${activeExamId}`;
  const FLAG_KEY = `gsat_science_mock_flags_v1_e${activeExamId}`;
  const SELF_NONCHOICE_KEY = `gsat_science_mock_self_nc_v1_e${activeExamId}`;

  const page = document.body.dataset.page || "home";

  // 切換回次條（共用於學生版、教師版、獨立詳解頁）
  function renderExamSwitcher(currentPageFile) {
    const bar = document.getElementById("exam-switcher-bar");
    const catalog = window.EXAM_CATALOG || [];
    if (!bar || !catalog.length) return;

    bar.innerHTML = catalog
      .map((item) => {
        const isCur = item.id === activeExamId;
        const hasData = !!(window.EXAM_BANK[item.id] && window.EXAM_BANK[item.id].questions);
        return `
          <a class="exam-switch-pill ${isCur ? "is-active" : ""}" href="${currentPageFile}?exam=${item.id}" ${!hasData ? 'style="opacity:0.55;pointer-events:none"' : ""}>
            <strong>${escapeHtml(item.shortLabel)}</strong>
            <span>${escapeHtml(item.styleTag)}</span>
          </a>
        `;
      })
      .join("");

    // 同步頁首與頁面內跳轉連結帶上 ?exam=X
    document.querySelectorAll('a[href="student.html"], a[href="teacher.html"], a[href="solutions.html"]').forEach((a) => {
      const baseHref = a.getAttribute("href");
      a.setAttribute("href", `${baseHref}?exam=${activeExamId}`);
    });
  }

  function updateExamHeroHeader(exam, suffixText) {
    const titleEl = document.getElementById("exam-page-title");
    const subEl = document.getElementById("exam-page-subtitle");
    const cat = (window.EXAM_CATALOG || []).find((c) => c.id === activeExamId);
    if (titleEl && cat) {
      titleEl.textContent = `${cat.title}（${suffixText}）`;
    }
    if (subEl && cat) {
      subEl.textContent = `${cat.specs}｜${cat.difficultyBadge}｜題組涵蓋：${cat.groupsSummary}`;
    }
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getAllQuestionsFlat(examObj) {
    const target = examObj || (window.EXAM_BANK[activeExamId] && window.EXAM_BANK[activeExamId].questions);
    if (!target) return [];
    const list = [...target.part1];
    target.part2Groups.forEach((g) => {
      g.questions.forEach((q) => list.push(q));
    });
    return list;
  }

  function renderTableHtml(table) {
    if (!table) return "";
    const ths = table.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("");
    const trs = table.rows
      .map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`)
      .join("");
    return `<div style="overflow-x:auto"><table class="q-table"><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table></div>`;
  }

  function renderFigureHtml(figKey) {
    if (!figKey || !window.EXAM_FIGURES || !window.EXAM_FIGURES[figKey]) return "";
    return window.EXAM_FIGURES[figKey];
  }

  function formatInquiryZh(code) {
    if (!code) return "";
    const map = {
      "po-V": "觀察與定題",
      "pe-V": "計畫與執行",
      "pa-V": "分析與發現",
      "pc-V": "討論與傳達"
    };
    return code
      .split("/")
      .map((s) => {
        const k = s.trim();
        return map[k] ? `${map[k]}（${k}）` : k;
      })
      .join("／");
  }

  function subjectBadgeClass(subj) {
    const map = {
      physics: "badge-physics",
      chemistry: "badge-chemistry",
      biology: "badge-biology",
      earth: "badge-earth",
      inquiry: "badge-inquiry"
    };
    return map[subj] || "badge-slate";
  }

  // =========================================================================
  // PAGE 1: HOME (index.html)
  // =========================================================================
  function initHomePage() {
    const data = window.GSAT_ANALYSIS;
    if (!data) return;

    // 1. Render Years Cards + Filter
    let activeEraFilter = "all";
    const yearsContainer = document.getElementById("years-grid");
    const yearFilterBtns = document.querySelectorAll("[data-year-filter]");

    function renderYears() {
      const filtered = data.years.filter((y) => {
        if (activeEraFilter === "108") return y.curriculum === "108課綱";
        if (activeEraFilter === "99") return y.curriculum !== "108課綱";
        return true;
      });
      yearsContainer.innerHTML = filtered
        .map((y) => {
          const isNew = y.curriculum === "108課綱";
          return `
            <article class="year-card">
              <div>
                <div class="year-head">
                  <h3 class="year-title">${y.year} 學年度（${y.adYear}）</h3>
                  <span class="badge ${isNew ? "badge-physics" : "badge-slate"}">${escapeHtml(y.curriculum)}</span>
                </div>
                <div class="year-meta" style="margin:6px 0 10px">
                  <span>共 ${y.totalQuestions} 題（滿分 ${y.maxScore}／${y.durationMin} 分鐘）</span>
                  <span>・${escapeHtml(y.difficulty)}</span>
                </div>
                <div class="standards-row" aria-label="${y.year}年五標級分">
                  <div class="std-item"><span>頂標</span><strong>${y.standards.top}</strong></div>
                  <div class="std-item"><span>前標</span><strong>${y.standards.front}</strong></div>
                  <div class="std-item"><span>均標</span><strong>${y.standards.avg}</strong></div>
                  <div class="std-item"><span>後標</span><strong>${y.standards.back}</strong></div>
                  <div class="std-item"><span>底標</span><strong>${y.standards.bottom}</strong></div>
                </div>
                <ul class="year-highlights" style="margin-top:10px">
                  ${y.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
                </ul>
              </div>
              <div class="year-footer">
                <span>${escapeHtml(y.chartsCount)}</span>
                <a class="btn btn-outline btn-sm" href="${data.officialPortal.url}" target="_blank" rel="noopener noreferrer">官方下載 ↗</a>
              </div>
            </article>
          `;
        })
        .join("");
    }

    yearFilterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        yearFilterBtns.forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        activeEraFilter = btn.dataset.yearFilter;
        renderYears();
      });
    });
    renderYears();

    // 2. Era Comparison Chart (Donut + Format Stacked Bar)
    let activeEraChart = "newEra";
    const eraChartBtns = document.querySelectorAll("[data-era-chart]");
    const eraSummaryEl = document.getElementById("era-summary");
    const eraSvgWrap = document.getElementById("era-svg-wrap");

    function renderEraChart() {
      const era = data.eraComparison[activeEraChart];
      eraSummaryEl.textContent = era.summary;

      // Pure SVG 4-subject ring + format bars
      const radius = 56;
      const circumference = 2 * Math.PI * radius;
      let offset = 0;
      const rings = era.shares
        .map((s) => {
          const dash = (s.percent / 100) * circumference;
          const el = `<circle cx="95" cy="95" r="${radius}" fill="none" stroke="${s.color}" stroke-width="24"
            stroke-dasharray="${dash} ${circumference - dash}" stroke-dashoffset="${-offset}"
            transform="rotate(-90 95 95)"/>`;
          offset += dash;
          return el;
        })
        .join("");

      const legend = era.shares
        .map(
          (s, idx) => `
          <g transform="translate(195, ${24 + idx * 38})">
            <rect x="0" y="0" width="14" height="14" rx="3" fill="${s.color}"/>
            <text x="22" y="12" font-size="12.5" font-weight="700" fill="#0f172a">${s.name}（${s.percent}%）</text>
            <text x="22" y="28" font-size="11" fill="#475569">${s.detail}</text>
          </g>
        `
        )
        .join("");

      // Stacked bar for format split
      let barX = 16;
      const totalBarW = 460;
      const stackedRects = era.formatShares
        .filter((f) => f.percent > 0)
        .map((f) => {
          const w = (f.percent / 100) * totalBarW;
          const r = `<rect x="${barX}" y="202" width="${w}" height="24" fill="${f.color}" rx="2"/>
            <text x="${barX + w / 2}" y="218" font-size="10.5" fill="#fff" text-anchor="middle" font-weight="700">${f.score}分</text>`;
          barX += w;
          return r;
        })
        .join("");

      const formatLegend = era.formatShares
        .map(
          (f, i) => `
          <g transform="translate(${16 + i * 162}, 242)">
            <rect x="0" y="0" width="10" height="10" rx="2" fill="${f.color}"/>
            <text x="15" y="9" font-size="10.5" fill="#334155">${f.name} (${f.percent}%)</text>
          </g>
        `
        )
        .join("");

      eraSvgWrap.innerHTML = `
        <svg viewBox="0 0 500 266" role="img" aria-label="四科配分與題型結構圖">
          ${rings}
          <text x="95" y="91" font-size="13" font-weight="800" fill="#0f172a" text-anchor="middle">四科均權</text>
          <text x="95" y="110" font-size="12" font-weight="700" fill="#2563eb" text-anchor="middle">1 : 1 : 1 : 1</text>
          ${legend}
          <text x="16" y="192" font-size="12" font-weight="700" fill="#0f172a">卷面配分結構（總分 128 分）</text>
          ${stackedRects}
          ${formatLegend}
        </svg>
      `;
    }

    eraChartBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        eraChartBtns.forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        activeEraChart = btn.dataset.eraChart;
        renderEraChart();
      });
    });
    renderEraChart();

    // 3. 108~115 Five Standards Trend Line Chart (Pure SVG)
    const trendSvgWrap = document.getElementById("standards-svg-wrap");
    if (trendSvgWrap) {
      const chronological = [...data.years].reverse(); // 108 -> 115
      const xStart = 55;
      const xStep = 58;
      const yBottom = 210;
      const yTop = 30;
      const mapY = (val) => yBottom - ((val - 4) / 11) * (yBottom - yTop); // scale 4..15

      const series = [
        { key: "top", label: "頂標", color: "#2563eb" },
        { key: "front", label: "前標", color: "#0d9488" },
        { key: "avg", label: "均標", color: "#16a34a" },
        { key: "back", label: "後標", color: "#d97706" },
        { key: "bottom", label: "底標", color: "#64748b" }
      ];

      const gridLines = [5, 7, 9, 11, 13, 15]
        .map((v) => {
          const y = mapY(v);
          return `<line x1="45" y1="${y}" x2="480" y2="${y}" stroke="#e2e8f0" stroke-width="1"/>
                  <text x="38" y="${y + 4}" font-size="10.5" fill="#64748b" text-anchor="end">${v}</text>`;
        })
        .join("");

      // Vertical divider between 110 (idx 2) and 111 (idx 3)
      const splitX = xStart + 2.5 * xStep;

      const xLabels = chronological
        .map((y, idx) => {
          const x = xStart + idx * xStep;
          return `<text x="${x}" y="232" font-size="11" fill="#334155" text-anchor="middle" font-weight="600">${y.year}</text>`;
        })
        .join("");

      const polylines = series
        .map((s) => {
          const pts = chronological
            .map((y, idx) => `${xStart + idx * xStep},${mapY(y.standards[s.key])}`)
            .join(" ");
          const dots = chronological
            .map((y, idx) => {
              const cx = xStart + idx * xStep;
              const cy = mapY(y.standards[s.key]);
              return `<circle cx="${cx}" cy="${cy}" r="3.6" fill="${s.color}" stroke="#fff" stroke-width="1.2"/>
                      <text x="${cx}" y="${cy - 7}" font-size="9.5" fill="${s.color}" text-anchor="middle" font-weight="700">${y.standards[s.key]}</text>`;
            })
            .join("");
          return `<polyline points="${pts}" fill="none" stroke="${s.color}" stroke-width="2.4"/>${dots}`;
        })
        .join("");

      const legend = series
        .map(
          (s, i) => `
          <g transform="translate(${50 + i * 86}, 248)">
            <line x1="0" y1="6" x2="18" y2="6" stroke="${s.color}" stroke-width="3"/>
            <text x="23" y="10" font-size="11" fill="#334155" font-weight="600">${s.label}</text>
          </g>
        `
        )
        .join("");

      trendSvgWrap.innerHTML = `
        <svg viewBox="0 0 500 266" role="img" aria-label="108至115學年度學測自然科五標級分趨勢圖">
          ${gridLines}
          <rect x="${splitX}" y="22" width="${480 - splitX}" height="188" fill="#eff6ff" fill-opacity="0.45"/>
          <line x1="${splitX}" y1="22" x2="${splitX}" y2="210" stroke="#3b82f6" stroke-dasharray="4 3" stroke-width="1.5"/>
          <text x="${splitX + 6}" y="35" font-size="10" fill="#1d4ed8" font-weight="700">108 課綱新制（111年起）→</text>
          <text x="${splitX - 6}" y="35" font-size="10" fill="#64748b" text-anchor="end">← 99 課綱</text>
          <line x1="45" y1="210" x2="480" y2="210" stroke="#0f172a" stroke-width="1.6"/>
          ${xLabels}
          ${polylines}
          ${legend}
        </svg>
      `;
    }

    // 4. Subject Concept Weights Interactive Tabs
    let activeSubjectTab = "physics";
    const subjTabBtns = document.querySelectorAll("[data-subject-tab]");
    const subjWeightContainer = document.getElementById("subject-weight-detail");

    function renderSubjectWeights() {
      const info = data.subjectTopicWeights[activeSubjectTab];
      subjWeightContainer.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px; padding:12px 16px; border-radius:10px; background:${info.bg}; border:1px solid var(--border)">
          <div>
            <strong style="font-size:1.1rem; color:${info.color}">${escapeHtml(info.name)}</strong>
            <span style="margin-left:10px; font-size:0.88rem; color:var(--text-muted)">${escapeHtml(info.avgQuestions)}</span>
          </div>
          <div style="font-size:0.88rem; color:var(--text); max-width:680px">${escapeHtml(info.trendNote)}</div>
        </div>
        <div class="bar-list">
          ${info.topics
            .map(
              (t) => `
              <div class="bar-item">
                <div class="bar-item-head">
                  <span class="bar-item-title">${escapeHtml(t.name)}</span>
                  <span class="bar-item-pct" style="color:${info.color}">${t.weight}%</span>
                </div>
                <div class="bar-track">
                  <div class="bar-fill" style="width:${Math.min(100, t.weight * 2.4)}%; background:${info.color}"></div>
                </div>
                <div class="bar-meta">
                  <span class="badge badge-slate">${escapeHtml(t.freq)}</span>
                  <span class="badge" style="background:${info.bg}; color:${info.color}">${escapeHtml(t.trend)}</span>
                  <span>歷屆代表情境：${escapeHtml(t.examples)}</span>
                </div>
              </div>
            `
            )
            .join("")}
        </div>
      `;
    }

    subjTabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        subjTabBtns.forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        activeSubjectTab = btn.dataset.subjectTab;
        renderSubjectWeights();
      });
    });
    renderSubjectWeights();

    // 4.5. 108 Curriculum Frequency Ranking & Hotspots
    const rankingTbody = document.getElementById("ranking-tbody");
    const hotspotsGrid = document.getElementById("hotspots-grid");
    if (rankingTbody && Array.isArray(data.frequencyRanking)) {
      let rankSubj = "all";
      let rankSort = "freq";
      const rankSubjBtns = document.querySelectorAll("[data-rank-subj]");
      const rankSortBtns = document.querySelectorAll("[data-rank-sort]");

      function tierBadgeClass(tier) {
        if (tier === "S+" || tier === "S") return "tier-s";
        if (tier === "A+" || tier === "A") return "tier-a";
        return "tier-b";
      }

      function renderRanking() {
        let rows = data.frequencyRanking.filter((r) => {
          const okSubj = rankSubj === "all" || r.subject === rankSubj;
          const okTier = rankSort !== "tierS" || r.tier === "S+" || r.tier === "S";
          return okSubj && okTier;
        });

        if (rankSort === "heat") {
          rows = [...rows].sort((a, b) => b.heatScore - a.heatScore || a.rank - b.rank);
        } else {
          rows = [...rows].sort((a, b) => a.rank - b.rank);
        }

        rankingTbody.innerHTML = rows
          .map(
            (r, idx) => `
            <tr>
              <td style="text-align:center"><span class="rank-circle">${idx + 1}</span></td>
              <td>
                <span class="tier-badge ${tierBadgeClass(r.tier)}">${escapeHtml(r.tier)} 級</span>
                <div class="heat-bar-wrap" title="下屆易命題熱度 ${r.heatScore}/100">
                  <div class="heat-bar-fill" style="width:${r.heatScore}%"></div>
                </div>
                <div style="font-size:0.76rem; color:var(--text-light); margin-top:2px">熱度 ${r.heatScore}</div>
              </td>
              <td>
                <span class="badge ${subjectBadgeClass(r.subject)}" style="margin-bottom:4px">${escapeHtml(r.subjectName)}</span>
                <strong style="display:block; margin-bottom:3px">${escapeHtml(r.topic)}</strong>
                <span style="font-size:0.79rem; color:var(--text-muted)">課綱：${escapeHtml(r.code)}</span>
              </td>
              <td style="font-size:0.84rem">
                <div><strong>新課綱：${r.newEraFreq} / 5 屆</strong></div>
                <div style="color:var(--text-muted)">近 8 屆：${r.totalFreq} / 8 屆</div>
                <div style="font-size:0.78rem; color:var(--primary-mid); margin-top:3px">${escapeHtml(r.avgVolume)}</div>
              </td>
              <td style="font-size:0.84rem">
                <div style="margin-bottom:4px"><strong>已考：</strong>${escapeHtml(r.testedExamples)}</div>
                <div style="color:#0f766e"><strong>易命題：</strong>${escapeHtml(r.nextLikelyAngle)}</div>
              </td>
              <td>
                ${r.mockRefs
                  .map((num) => `<a class="mock-ref-chip" href="teacher.html#q-${num}">第${num}題</a>`)
                  .join("")}
              </td>
            </tr>
          `
          )
          .join("");
      }

      rankSubjBtns.forEach((b) =>
        b.addEventListener("click", () => {
          rankSubjBtns.forEach((x) => x.classList.remove("is-active"));
          b.classList.add("is-active");
          rankSubj = b.dataset.rankSubj;
          renderRanking();
        })
      );
      rankSortBtns.forEach((b) =>
        b.addEventListener("click", () => {
          rankSortBtns.forEach((x) => x.classList.remove("is-active"));
          b.classList.add("is-active");
          rankSort = b.dataset.rankSort;
          renderRanking();
        })
      );
      renderRanking();
    }

    if (hotspotsGrid && Array.isArray(data.highPotentialHotspots)) {
      hotspotsGrid.innerHTML = data.highPotentialHotspots
        .map(
          (h, i) => `
          <article class="hotspot-card">
            <div class="hotspot-head">
              <span class="hotspot-num">熱點 ${i + 1}</span>
              <div class="hotspot-tags">${h.tags.map((t) => `<span class="badge badge-slate">${escapeHtml(t)}</span>`).join("")}</div>
            </div>
            <h4>${escapeHtml(h.title)}</h4>
            <p class="hotspot-why"><strong>為什麼容易考：</strong>${escapeHtml(h.whyHot)}</p>
            <p class="hotspot-tip"><strong>備考拿分關鍵：</strong>${escapeHtml(h.prepTip)}</p>
          </article>
        `
        )
        .join("");
    }

    // 5. 108 Curriculum Mapping Matrix + Filter + Search
    let currSubject = "all";
    let currQuery = "";
    const currTbody = document.getElementById("curriculum-tbody");
    const currFilterBtns = document.querySelectorAll("[data-curr-filter]");
    const currSearch = document.getElementById("curriculum-search");

    function renderCurriculumTable() {
      const q = currQuery.trim().toLowerCase();
      const rows = data.curriculumLinks.filter((item) => {
        const matchSubj = currSubject === "all" || item.subject === currSubject;
        const matchQuery =
          !q ||
          item.code.toLowerCase().includes(q) ||
          item.unit.toLowerCase().includes(q) ||
          item.concept.toLowerCase().includes(q) ||
          item.curriculumDesc.toLowerCase().includes(q) ||
          item.examLogic.toLowerCase().includes(q);
        return matchSubj && matchQuery;
      });

      if (!rows.length) {
        currTbody.innerHTML = `<tr><td colspan="5" style="text-align:center; padding:28px; color:var(--text-light)">查無符合「${escapeHtml(currQuery)}」的課綱條目，請嘗試其他關鍵字。</td></tr>`;
        return;
      }

      currTbody.innerHTML = rows
        .map(
          (r) => `
          <tr>
            <td>
              <span class="badge ${subjectBadgeClass(r.subject)}" style="margin-bottom:6px">${escapeHtml(r.subjectName)}</span><br/>
              <span class="badge-code">${escapeHtml(r.code)}</span>
              <div style="font-size:0.8rem; color:var(--text-light); margin-top:4px">${escapeHtml(r.unit)}</div>
            </td>
            <td>
              <strong style="display:block; margin-bottom:4px">${escapeHtml(r.concept)}</strong>
              <span style="font-size:0.86rem; color:var(--text-muted)">${escapeHtml(r.curriculumDesc)}</span>
            </td>
            <td style="font-size:0.87rem">${escapeHtml(r.examLogic)}</td>
            <td style="font-size:0.85rem; color:var(--text-muted)">${escapeHtml(r.crossLink)}</td>
            <td>
              ${r.mockRefs
                .map(
                  (num) =>
                    `<a class="mock-ref-chip" href="teacher.html#q-${num}" title="前往教師版第 ${num} 題">第${num}題</a>`
                )
                .join("")}
            </td>
          </tr>
        `
        )
        .join("");
    }

    currFilterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        currFilterBtns.forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        currSubject = btn.dataset.currFilter;
        renderCurriculumTable();
      });
    });
    if (currSearch) {
      currSearch.addEventListener("input", (e) => {
        currQuery = e.target.value;
        renderCurriculumTable();
      });
    }
    renderCurriculumTable();

    // 6. Render 4 Mock Exam Set Cards on Home Page
    const setsGrid = document.getElementById("home-exam-sets");
    if (setsGrid && Array.isArray(window.EXAM_CATALOG)) {
      setsGrid.innerHTML = window.EXAM_CATALOG.map(
        (c) => `
        <article class="exam-set-card">
          <div>
            <div class="exam-set-head">
              <span class="badge badge-physics">${escapeHtml(c.shortLabel)}</span>
              <span class="badge badge-slate">${escapeHtml(c.styleTag)}</span>
            </div>
            <h3>${escapeHtml(c.title)}</h3>
            <div class="exam-set-specs">${escapeHtml(c.specs)}｜${escapeHtml(c.difficultyBadge)}</div>
            <p class="exam-set-groups"><strong>五大混合題組：</strong>${escapeHtml(c.groupsSummary)}</p>
          </div>
          <div class="exam-set-actions">
            <a class="btn btn-primary btn-sm" href="student.html?exam=${c.id}">學生版（無答案）</a>
            <a class="btn btn-teal btn-sm" href="teacher.html?exam=${c.id}">教師版（課綱）</a>
            <a class="btn btn-outline btn-sm" href="solutions.html?exam=${c.id}">完整詳解</a>
          </div>
        </article>
      `
      ).join("");
    }
  }

  // =========================================================================
  // PAGE 2: STUDENT EDITION (student.html) — STRICTLY ZERO ANSWERS!
  // =========================================================================
  function initStudentPage() {
    renderExamSwitcher("student.html");
    const exam = window.EXAM_BANK[activeExamId] && window.EXAM_BANK[activeExamId].questions;
    if (!exam) return;
    updateExamHeroHeader(exam, "學生版・嚴格無答案");

    let answers = {};
    let flags = {};
    try {
      answers = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      flags = JSON.parse(localStorage.getItem(FLAG_KEY) || "{}");
    } catch (e) {
      answers = {};
      flags = {};
    }

    function saveAnswers() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(answers));
        localStorage.setItem(FLAG_KEY, JSON.stringify(flags));
      } catch (e) {}
      updateProgressUI();
    }

    // Render instructions
    const instrEl = document.getElementById("exam-instructions");
    if (instrEl) {
      instrEl.innerHTML = exam.meta.instructions.map((line) => `<li>${escapeHtml(line)}</li>`).join("");
    }

    // Render questions
    const examBody = document.getElementById("student-exam-body");
    const allQs = getAllQuestionsFlat(exam);

    function buildQuestionCard(q) {
      const typeLabel =
        q.type === "single"
          ? `單選題・${q.score} 分`
          : q.type === "multi"
          ? `多選題（應選 ${q.requiredCount} 項）・${q.score} 分`
          : `非選擇題・${q.score} 分`;

      let bodyHtml = "";
      if (q.type === "single") {
        const cur = answers[q.num] || "";
        bodyHtml = `<div class="options-list">
          ${q.options
            .map(
              (opt) => `
              <label class="option-item ${cur === opt.key ? "is-selected" : ""}">
                <input type="radio" name="q_${q.num}" value="${opt.key}" ${cur === opt.key ? "checked" : ""}/>
                <span class="opt-key">(${opt.key})</span>
                <span>${escapeHtml(opt.text)}</span>
              </label>
            `
            )
            .join("")}
        </div>`;
      } else if (q.type === "multi") {
        const curArr = Array.isArray(answers[q.num]) ? answers[q.num] : [];
        bodyHtml = `<div class="options-list">
          ${q.options
            .map(
              (opt) => `
              <label class="option-item ${curArr.includes(opt.key) ? "is-selected" : ""}">
                <input type="checkbox" name="q_${q.num}" value="${opt.key}" ${curArr.includes(opt.key) ? "checked" : ""}/>
                <span class="opt-key">(${opt.key})</span>
                <span>${escapeHtml(opt.text)}</span>
              </label>
            `
            )
            .join("")}
        </div>`;
      } else {
        const curText = typeof answers[q.num] === "string" ? answers[q.num] : "";
        bodyHtml = `
          <textarea class="nonchoice-area" data-nonchoice="${q.num}" placeholder="${escapeHtml(q.placeholder || "請在此作答...")}">${escapeHtml(curText)}</textarea>
          <div style="font-size:0.8rem; color:var(--text-light); margin-top:4px">提示：您的作答文字將自動暫存於本機瀏覽器，本頁不顯示答案。</div>
        `;
      }

      const isFlagged = !!flags[q.num];
      return `
        <article class="question-card" id="q-${q.num}">
          <div class="q-header">
            <div class="q-num-wrap">
              <span class="q-num">第 ${q.num} 題</span>
              <span class="q-type-tag">${typeLabel}</span>
            </div>
            <button type="button" class="flag-btn ${isFlagged ? "is-flagged" : ""}" data-flag="${q.num}">
              ${isFlagged ? "🚩 已標記待複查" : "⚑ 標記複查"}
            </button>
          </div>
          <p class="q-stem">${escapeHtml(q.stem)}</p>
          ${renderTableHtml(q.table)}
          ${renderFigureHtml(q.figure)}
          ${bodyHtml}
        </article>
      `;
    }

    let html = `
      <div class="part-banner">
        <h2>第壹部分：選擇題（第 1～36 題，占 72 分）</h2>
        <p>每題 2 分。第 1～6、10～15、19～24、28～33 題為單選題；第 7～9、16～18、25～27、34～36 題為多選題。</p>
      </div>
    `;
    html += exam.part1.map(buildQuestionCard).join("");

    html += `
      <div class="part-banner">
        <h2>第貳部分：混合題或非選擇題（第 37～56 題，占 56 分）</h2>
        <p>共 5 大跨科與探究實作題組；選擇題每題 2 分（共 24 分），非選擇題每題 4 分（共 32 分）。非選擇題請清楚寫出推論或計算步驟。</p>
      </div>
    `;

    exam.part2Groups.forEach((g) => {
      html += `
        <section class="group-box">
          <h3>${escapeHtml(g.title)}（本題組共 ${g.totalScore} 分）</h3>
          <p class="group-context">${escapeHtml(g.context)}</p>
          ${renderTableHtml(g.table)}
          ${renderFigureHtml(g.figure)}
        </section>
      `;
      html += g.questions.map(buildQuestionCard).join("");
    });

    examBody.innerHTML = html;

    // Build navigator grid
    const navGrid = document.getElementById("q-nav-grid");
    navGrid.innerHTML = allQs
      .map((q) => `<a class="q-nav-btn" id="nav-q-${q.num}" href="#q-${q.num}">${q.num}</a>`)
      .join("");

    // Event delegation for inputs & flags
    examBody.addEventListener("change", (e) => {
      const input = e.target;
      if (input.type === "radio" && input.name.startsWith("q_")) {
        const num = Number(input.name.slice(2));
        answers[num] = input.value;
        const card = input.closest(".question-card");
        card.querySelectorAll(".option-item").forEach((el) => el.classList.remove("is-selected"));
        input.closest(".option-item").classList.add("is-selected");
        saveAnswers();
      } else if (input.type === "checkbox" && input.name.startsWith("q_")) {
        const num = Number(input.name.slice(2));
        const card = input.closest(".question-card");
        const checked = Array.from(card.querySelectorAll(`input[name="q_${num}"]:checked`))
          .map((el) => el.value)
          .sort();
        if (checked.length) {
          answers[num] = checked;
        } else {
          delete answers[num];
        }
        input.closest(".option-item").classList.toggle("is-selected", input.checked);
        saveAnswers();
      }
    });

    examBody.addEventListener("input", (e) => {
      const ta = e.target;
      if (ta.matches("textarea[data-nonchoice]")) {
        const num = Number(ta.dataset.nonchoice);
        if (ta.value.trim()) {
          answers[num] = ta.value;
        } else {
          delete answers[num];
        }
        saveAnswers();
      }
    });

    examBody.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-flag]");
      if (!btn) return;
      const num = Number(btn.dataset.flag);
      flags[num] = !flags[num];
      if (!flags[num]) delete flags[num];
      btn.classList.toggle("is-flagged", !!flags[num]);
      btn.textContent = flags[num] ? "🚩 已標記待複查" : "⚑ 標記複查";
      saveAnswers();
    });

    function isQuestionAnswered(num) {
      const val = answers[num];
      if (Array.isArray(val)) return val.length > 0;
      return typeof val === "string" && val.trim().length > 0;
    }

    function updateProgressUI() {
      let count = 0;
      allQs.forEach((q) => {
        const done = isQuestionAnswered(q.num);
        if (done) count++;
        const navBtn = document.getElementById(`nav-q-${q.num}`);
        if (navBtn) {
          navBtn.classList.toggle("is-answered", done);
          navBtn.classList.toggle("is-flagged", !!flags[q.num]);
        }
      });
      const progEl = document.getElementById("progress-text");
      if (progEl) progEl.textContent = `已作答 ${count} / ${allQs.length} 題`;
    }
    updateProgressUI();

    // Clear all button
    const clearBtn = document.getElementById("btn-clear-answers");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        if (!confirm("確定要清空所有作答紀錄與複查標記嗎？")) return;
        answers = {};
        flags = {};
        saveAnswers();
        location.reload();
      });
    }

    // 110-minute Exam Countdown Timer
    let remainingSec = exam.meta.durationMinutes * 60;
    let timerId = null;
    const timerDisplay = document.getElementById("timer-display");
    const timerBox = document.getElementById("timer-box");
    const btnToggle = document.getElementById("btn-timer-toggle");
    const btnReset = document.getElementById("btn-timer-reset");

    function renderTimer() {
      const mins = Math.floor(remainingSec / 60);
      const secs = remainingSec % 60;
      timerDisplay.textContent = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
      timerBox.classList.toggle("is-warning", remainingSec <= 15 * 60);
    }
    renderTimer();

    btnToggle.addEventListener("click", () => {
      if (timerId) {
        clearInterval(timerId);
        timerId = null;
        btnToggle.textContent = "繼續計時";
      } else {
        btnToggle.textContent = "暫停";
        timerId = setInterval(() => {
          if (remainingSec > 0) {
            remainingSec--;
            renderTimer();
          } else {
            clearInterval(timerId);
            timerId = null;
            btnToggle.textContent = "時間到";
            alert("110 分鐘測驗時間結束！請停止作答，接著可開啟「獨立答案詳解」核對解答。");
          }
        }, 1000);
      }
    });

    btnReset.addEventListener("click", () => {
      if (timerId) {
        clearInterval(timerId);
        timerId = null;
      }
      remainingSec = exam.meta.durationMinutes * 60;
      btnToggle.textContent = "開始計時";
      renderTimer();
    });
  }

  // =========================================================================
  // PAGE 3: TEACHER EDITION (teacher.html)
  // =========================================================================
  function initTeacherPage() {
    renderExamSwitcher("teacher.html");
    const bankItem = window.EXAM_BANK[activeExamId];
    const exam = bankItem && bankItem.questions;
    const metaMap = bankItem && bankItem.teacherMeta;
    if (!exam || !metaMap) return;
    updateExamHeroHeader(exam, "教師版・答案與 108 課綱標註");

    const allQs = getAllQuestionsFlat(exam);

    // 1. Render Quick Reference Table (56 Questions Blueprint)
    const blueprintBody = document.getElementById("blueprint-tbody");
    if (blueprintBody) {
      blueprintBody.innerHTML = allQs
        .map((q) => {
          const m = metaMap[q.num];
          return `
            <tr>
              <td><a href="#q-${q.num}" style="font-weight:800">第 ${q.num} 題</a></td>
              <td><span class="badge ${subjectBadgeClass(m.subject)}">${escapeHtml(m.subjectName)}</span>${m.crossSubjects.length ? `<div style="font-size:0.75rem; color:var(--text-light); margin-top:2px">跨：${escapeHtml(m.crossSubjects.join("、"))}</div>` : ""}</td>
              <td><strong style="color:#0f766e">${escapeHtml(m.answer)}</strong></td>
              <td><span class="badge-code">${escapeHtml(m.curriculumCode)}</span>${m.inquiryCode ? ` <span class="badge badge-inquiry">${escapeHtml(formatInquiryZh(m.inquiryCode))}</span>` : ""}</td>
              <td style="font-size:0.86rem">${escapeHtml(m.concept)}</td>
              <td style="font-size:0.82rem; white-space:nowrap">${escapeHtml(m.cognitiveLevel)}（${escapeHtml(m.passRate)}）</td>
            </tr>
          `;
        })
        .join("");
    }

    // 2. Render Teacher Annotated Questions with Filters
    let filterSubj = "all";
    let filterPart = "all";
    let filterSearch = "";

    const teacherBody = document.getElementById("teacher-exam-body");
    const subjBtns = document.querySelectorAll("[data-t-subj]");
    const partBtns = document.querySelectorAll("[data-t-part]");
    const searchInput = document.getElementById("teacher-search");

    function matchesFilter(q) {
      const m = metaMap[q.num];
      const okSubj =
        filterSubj === "all" ||
        (filterSubj === "cross"
          ? m.crossSubjects.length > 0 || !!m.inquiryCode
          : m.subject === filterSubj);
      const okPart =
        filterPart === "all" ||
        (filterPart === "part1" && q.part === 1) ||
        (filterPart === "part2" && q.part === 2) ||
        (filterPart === "nonchoice" && q.type === "nonchoice");
      const kw = filterSearch.trim().toLowerCase();
      const okKw =
        !kw ||
        String(q.num) === kw ||
        q.stem.toLowerCase().includes(kw) ||
        m.concept.toLowerCase().includes(kw) ||
        m.curriculumCode.toLowerCase().includes(kw) ||
        m.curriculumText.toLowerCase().includes(kw);
      return okSubj && okPart && okKw;
    }

    function buildTeacherCard(q) {
      const m = metaMap[q.num];
      const correctKeys = q.type === "nonchoice" ? [] : m.answer.split("");
      const typeLabel =
        q.type === "single"
          ? `單選題・${q.score} 分`
          : q.type === "multi"
          ? `多選題（應選 ${q.requiredCount} 項）・${q.score} 分`
          : `非選擇題・${q.score} 分`;

      let optHtml = "";
      if (q.options) {
        optHtml = `<div class="options-list">
          ${q.options
            .map((opt) => {
              const isRight = correctKeys.includes(opt.key);
              return `
                <div class="option-item ${isRight ? "is-correct-opt" : ""}" style="cursor:default">
                  <span class="opt-key">${isRight ? "✅ " : ""}(${opt.key})</span>
                  <span>${escapeHtml(opt.text)}</span>
                </div>
              `;
            })
            .join("")}
        </div>`;
      }

      return `
        <article class="question-card" id="q-${q.num}">
          <div class="q-header">
            <div class="q-num-wrap">
              <span class="q-num">第 ${q.num} 題</span>
              <span class="teacher-ans-pill">答案：${escapeHtml(m.answer)}</span>
              <span class="badge ${subjectBadgeClass(m.subject)}">${escapeHtml(m.subjectName)}</span>
              <span class="q-type-tag">${typeLabel}</span>
            </div>
            <a class="btn btn-outline btn-sm no-print" href="solutions.html?exam=${activeExamId}#q-${q.num}">查看詳解 →</a>
          </div>
          <p class="q-stem">${escapeHtml(q.stem)}</p>
          ${renderTableHtml(q.table)}
          ${renderFigureHtml(q.figure)}
          ${optHtml}
          <div class="teacher-meta-box">
            <div class="teacher-meta-grid">
              <div class="meta-row"><strong>🎯 出題觀念：</strong>${escapeHtml(m.concept)}</div>
              <div class="meta-row"><strong>📘 108 課綱對應：</strong><span class="badge-code">${escapeHtml(m.curriculumCode)}</span> ${m.inquiryCode ? `<span class="badge badge-inquiry">探究：${escapeHtml(formatInquiryZh(m.inquiryCode))}</span>` : ""}<div style="margin-top:3px; color:#334155">${escapeHtml(m.curriculumText)}</div></div>
              <div class="meta-row"><strong>📊 命題規格：</strong>${escapeHtml(m.cognitiveLevel)}｜預估通過率 ${escapeHtml(m.passRate)}${m.crossSubjects.length ? `｜跨科：${escapeHtml(m.crossSubjects.join("、"))}` : ""}</div>
              <div class="meta-row"><strong>📈 歷年趨勢連結：</strong>${escapeHtml(m.trendLink)}</div>
            </div>
          </div>
        </article>
      `;
    }

    function renderTeacherExam() {
      let html = "";
      const p1Matches = exam.part1.filter(matchesFilter);
      if (p1Matches.length) {
        html += `<div class="part-banner"><h2>第壹部分：選擇題（篩選顯示 ${p1Matches.length} 題）</h2><p>題號旁即附參考答案、核心命題觀念與 108 課綱對應條目。</p></div>`;
        html += p1Matches.map(buildTeacherCard).join("");
      }

      let p2Html = "";
      let p2Count = 0;
      exam.part2Groups.forEach((g) => {
        const gMatches = g.questions.filter(matchesFilter);
        if (!gMatches.length) return;
        p2Count += gMatches.length;
        p2Html += `
          <section class="group-box">
            <h3>${escapeHtml(g.title)}（共 ${g.totalScore} 分）</h3>
            <p class="group-context">${escapeHtml(g.context)}</p>
            ${renderTableHtml(g.table)}
            ${renderFigureHtml(g.figure)}
          </section>
          ${gMatches.map(buildTeacherCard).join("")}
        `;
      });

      if (p2Count) {
        html += `<div class="part-banner"><h2>第貳部分：混合題與非選擇題（篩選顯示 ${p2Count} 題）</h2><p>跨科整合與探究實作評量，標註對應之 108 課綱學習內容與探究表現指標（po / pe / pa / pc）。</p></div>${p2Html}`;
      }

      teacherBody.innerHTML =
        html || `<div class="card" style="text-align:center; padding:36px; color:var(--text-light)">查無符合條件的題目，請調整篩選條件。</div>`;
    }

    subjBtns.forEach((b) =>
      b.addEventListener("click", () => {
        subjBtns.forEach((x) => x.classList.remove("is-active"));
        b.classList.add("is-active");
        filterSubj = b.dataset.tSubj;
        renderTeacherExam();
      })
    );
    partBtns.forEach((b) =>
      b.addEventListener("click", () => {
        partBtns.forEach((x) => x.classList.remove("is-active"));
        b.classList.add("is-active");
        filterPart = b.dataset.tPart;
        renderTeacherExam();
      })
    );
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        filterSearch = e.target.value;
        renderTeacherExam();
      });
    }
    renderTeacherExam();
  }

  // =========================================================================
  // PAGE 4: STANDALONE SOLUTIONS HANDBOOK (solutions.html)
  // =========================================================================
  function initSolutionsPage() {
    renderExamSwitcher("solutions.html");
    const bankItem = window.EXAM_BANK[activeExamId];
    const exam = bankItem && bankItem.questions;
    const metaMap = bankItem && bankItem.teacherMeta;
    const solMap = bankItem && bankItem.solutions;
    if (!exam || !metaMap || !solMap) return;
    updateExamHeroHeader(exam, "獨立完整 56 題答案詳解");

    const allQs = getAllQuestionsFlat(exam);
    const groupById = {};
    exam.part2Groups.forEach((g) => (groupById[g.groupId] = g));

    let importedAnswers = null;
    let selfNcScores = {};
    try {
      selfNcScores = JSON.parse(localStorage.getItem(SELF_NONCHOICE_KEY) || "{}");
    } catch (e) {
      selfNcScores = {};
    }

    let filterSubj = "all";
    let filterType = "all";

    // Official GSAT Choice Scoring Function
    function gradeChoiceQuestion(q, userAns) {
      const m = metaMap[q.num];
      if (q.type === "single") {
        if (!userAns) return { earned: 0, status: "wrong", display: "未作答" };
        const ok = userAns === m.answer;
        return { earned: ok ? q.score : 0, status: ok ? "full" : "wrong", display: userAns };
      }
      if (q.type === "multi") {
        if (!Array.isArray(userAns) || !userAns.length) {
          return { earned: 0, status: "wrong", display: "未作答" };
        }
        const correctSet = new Set(m.answer.split(""));
        const userSet = new Set(userAns);
        const allKeys = ["A", "B", "C", "D", "E"];
        let wrongCount = 0;
        allKeys.forEach((k) => {
          if (correctSet.has(k) !== userSet.has(k)) wrongCount++;
        });
        const ratio = Math.max(0, (5 - 2 * wrongCount) / 5);
        const earned = Number((q.score * ratio).toFixed(1));
        const status = wrongCount === 0 ? "full" : earned > 0 ? "partial" : "wrong";
        return { earned, status, display: userAns.join("") };
      }
      return { earned: 0, status: "nonchoice", display: userAns || "未作答" };
    }

    const scoreSummaryWrap = document.getElementById("score-summary-wrap");
    const btnImport = document.getElementById("btn-import-score");

    function updateScoreSummary() {
      if (!importedAnswers || !scoreSummaryWrap) return;
      let p1Score = 0;
      let p2ChoiceScore = 0;
      let ncSelfTotal = 0;
      let wrongChoiceCount = 0;

      allQs.forEach((q) => {
        if (q.type === "nonchoice") {
          ncSelfTotal += Number(selfNcScores[q.num] || 0);
        } else {
          const g = gradeChoiceQuestion(q, importedAnswers[q.num]);
          if (q.part === 1) p1Score += g.earned;
          else p2ChoiceScore += g.earned;
          if (g.status !== "full") wrongChoiceCount++;
        }
      });

      const total = Number((p1Score + p2ChoiceScore + ncSelfTotal).toFixed(1));
      scoreSummaryWrap.innerHTML = `
        <div class="score-summary-grid">
          <div class="score-box"><strong>${p1Score.toFixed(1)} / 72</strong><span>第壹部分選擇題</span></div>
          <div class="score-box"><strong>${p2ChoiceScore.toFixed(1)} / 24</strong><span>第貳部分選擇題</span></div>
          <div class="score-box"><strong>${ncSelfTotal} / 32</strong><span>非選擇題自評總分</span></div>
          <div class="score-box" style="border-color:#2563eb; background:#eff6ff"><strong>${total} / 128</strong><span>預估原始總分（待訂正選擇 ${wrongChoiceCount} 題）</span></div>
        </div>
      `;
    }

    if (btnImport) {
      btnImport.addEventListener("click", () => {
        try {
          const raw = localStorage.getItem(STORAGE_KEY);
          if (!raw || raw === "{}") {
            alert("目前在本機瀏覽器尚未偵測到「學生版」作答紀錄。請先前往學生版模擬考頁面作答，再回來匯入對答案！");
            return;
          }
          importedAnswers = JSON.parse(raw);
          updateScoreSummary();
          renderSolutions();
        } catch (e) {
          alert("讀取本機作答紀錄失敗。");
        }
      });
    }

    const solBody = document.getElementById("solutions-body");

    function renderSolutions() {
      const list = allQs.filter((q) => {
        const m = metaMap[q.num];
        const okSubj = filterSubj === "all" || m.subject === filterSubj;
        let okType = true;
        if (filterType === "nonchoice") okType = q.type === "nonchoice";
        else if (filterType === "part2") okType = q.part === 2;
        else if (filterType === "wrong") {
          if (!importedAnswers) okType = true;
          else if (q.type === "nonchoice") okType = true;
          else okType = gradeChoiceQuestion(q, importedAnswers[q.num]).status !== "full";
        }
        return okSubj && okType;
      });

      solBody.innerHTML = list
        .map((q) => {
          const m = metaMap[q.num];
          const s = solMap[q.num];
          const correctKeys = q.type === "nonchoice" ? [] : m.answer.split("");

          let userBadge = "";
          if (importedAnswers) {
            if (q.type !== "nonchoice") {
              const g = gradeChoiceQuestion(q, importedAnswers[q.num]);
              const cls = g.status === "full" ? "is-full" : g.status === "partial" ? "is-partial" : "is-wrong";
              userBadge = `<span class="user-check-tag ${cls}">你的作答：${escapeHtml(g.display)}（得 ${g.earned} / ${q.score} 分）</span>`;
            } else {
              const curSelf = Number(selfNcScores[q.num] || 0);
              const userTxt = importedAnswers[q.num] || "（未填寫）";
              userBadge = `
                <div style="margin-top:8px; width:100%; background:#fff; border:1px solid var(--border); border-radius:8px; padding:10px 12px; font-size:0.86rem">
                  <div style="margin-bottom:6px"><strong>你的非選作答：</strong>${escapeHtml(userTxt)}</div>
                  <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap">
                    <span>依評分原則自評：</span>
                    ${[0, 2, 4]
                      .map(
                        (pt) =>
                          `<button type="button" class="pill ${curSelf === pt ? "is-active" : ""}" style="padding:3px 10px; font-size:0.8rem" data-self-nc="${q.num}" data-pt="${pt}">${pt} 分</button>`
                      )
                      .join("")}
                  </div>
                </div>
              `;
            }
          }

          let detailHtml = "";
          if (q.type !== "nonchoice" && s.optionNotes) {
            detailHtml = `
              <div class="sol-block">
                <div class="sol-block-title">逐選項解析（(A)～(E) 正誤判斷）</div>
                <ul class="opt-notes-list">
                  ${Object.keys(s.optionNotes)
                    .map((k) => {
                      const isRight = correctKeys.includes(k);
                      return `<li class="${isRight ? "is-correct-note" : ""}"><strong>${isRight ? "✅ " : "❌ "}(${k})</strong> ${escapeHtml(s.optionNotes[k])}</li>`;
                    })
                    .join("")}
                </ul>
              </div>
            `;
          } else if (q.type === "nonchoice") {
            detailHtml = `
              <div class="sol-block">
                <div class="sol-block-title">滿分參考解答</div>
                <div class="model-answer-box">${escapeHtml(s.modelAnswer)}</div>
              </div>
              <div class="sol-block">
                <div class="sol-block-title">大考中心規格・分項評分原則（滿分 4 分）</div>
                <div class="rubric-box">
                  <ul>${s.rubric.map((r) => `<li>${escapeHtml(r)}</li>`).join("")}</ul>
                </div>
              </div>
            `;
          }

          const groupBanner =
            q.groupId && groupById[q.groupId]
              ? `<div style="font-size:0.82rem; color:var(--primary-mid); font-weight:700; margin-bottom:6px">所屬題組：${escapeHtml(groupById[q.groupId].title)}</div>`
              : "";

          return `
            <article class="solution-card" id="q-${q.num}">
              ${groupBanner}
              <div class="q-header">
                <div class="q-num-wrap">
                  <span class="q-num">第 ${q.num} 題</span>
                  <span class="badge ${subjectBadgeClass(m.subject)}">${escapeHtml(m.subjectName)}</span>
                  <span class="badge-code">${escapeHtml(m.curriculumCode)}</span>
                  ${m.inquiryCode ? `<span class="badge badge-inquiry">探究：${escapeHtml(formatInquiryZh(m.inquiryCode))}</span>` : ""}
                </div>
                <span class="q-type-tag">${q.type === "single" ? "單選 2分" : q.type === "multi" ? "多選 2分" : "非選 4分"}</span>
              </div>

              <div class="sol-answer-banner">
                <span class="sol-answer-text">標準答案：${escapeHtml(m.answer)}</span>
                ${userBadge}
              </div>

              <details class="stem-details">
                <summary>展開檢視原題題幹與選項</summary>
                <p style="margin:8px 0 6px; font-size:0.92rem">${escapeHtml(q.stem)}</p>
                ${renderTableHtml(q.table)}
                ${renderFigureHtml(q.figure)}
              </details>

              <div class="sol-block">
                <div class="sol-block-title">解題關鍵</div>
                <div style="font-size:0.94rem; font-weight:600; color:#1e293b">${escapeHtml(s.keyPoint)}</div>
              </div>

              <div class="sol-block">
                <div class="sol-block-title">詳解推導步驟</div>
                <ol class="sol-steps">${s.steps.map((st) => `<li>${escapeHtml(st)}</li>`).join("")}</ol>
              </div>

              ${detailHtml}

              <div class="misconception-box">
                <strong>⚠️ 常見迷思與考場提醒：</strong>${escapeHtml(s.misconception)}
              </div>
            </article>
          `;
        })
        .join("");
    }

    solBody.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-self-nc]");
      if (!btn) return;
      const num = Number(btn.dataset.selfNc);
      const pt = Number(btn.dataset.pt);
      selfNcScores[num] = pt;
      try {
        localStorage.setItem(SELF_NONCHOICE_KEY, JSON.stringify(selfNcScores));
      } catch (err) {}
      updateScoreSummary();
      renderSolutions();
    });

    document.querySelectorAll("[data-s-subj]").forEach((b) =>
      b.addEventListener("click", () => {
        document.querySelectorAll("[data-s-subj]").forEach((x) => x.classList.remove("is-active"));
        b.classList.add("is-active");
        filterSubj = b.dataset.sSubj;
        renderSolutions();
      })
    );

    document.querySelectorAll("[data-s-type]").forEach((b) =>
      b.addEventListener("click", () => {
        document.querySelectorAll("[data-s-type]").forEach((x) => x.classList.remove("is-active"));
        b.classList.add("is-active");
        filterType = b.dataset.sType;
        renderSolutions();
      })
    );

    const btnExpandAll = document.getElementById("btn-expand-stems");
    const btnCollapseAll = document.getElementById("btn-collapse-stems");
    if (btnExpandAll) {
      btnExpandAll.addEventListener("click", () => {
        document.querySelectorAll(".stem-details").forEach((d) => (d.open = true));
      });
    }
    if (btnCollapseAll) {
      btnCollapseAll.addEventListener("click", () => {
        document.querySelectorAll(".stem-details").forEach((d) => (d.open = false));
      });
    }

    renderSolutions();
  }

  // Boot by page type
  if (page === "home") initHomePage();
  else if (page === "student") initStudentPage();
  else if (page === "teacher") initTeacherPage();
  else if (page === "solutions") initSolutionsPage();
})();
