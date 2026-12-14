/* ==========================================================================
   會考自然科電學整理小網站 — 頁面渲染與互動邏輯
   ========================================================================== */

(function () {
  "use strict";

  const pageType = document.body.dataset.page;
  const questions = window.CAP_QUESTIONS || [];
  const concepts = window.CAP_CONCEPT_TABLE || [];

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderDataTable(tableData) {
    if (!tableData) return "";
    const headers = tableData.headers
      .map((h) => `<th>${escapeHtml(h)}</th>`)
      .join("");
    const rows = tableData.rows
      .map(
        (row) =>
          `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`
      )
      .join("");

    return `
      <div class="data-table-box">
        <table class="data-table">
          <caption>${escapeHtml(tableData.caption)}</caption>
          <thead><tr>${headers}</tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;
  }

  function renderMedia(q) {
    if (!q.diagramSvg && !q.dataTable) return "";
    const tableHtml = renderDataTable(q.dataTable);
    const svgHtml = q.diagramSvg
      ? `
        <div class="diagram-box">
          ${q.diagramSvg}
          <p class="diagram-caption">${escapeHtml(q.diagramCaption || "")}</p>
        </div>
      `
      : "";
    return `<div class="q-media">${tableHtml}${svgHtml}</div>`;
  }

  /* ========================================================================
     首頁 (index.html)
     ======================================================================== */
  function initHomePage() {
    const tableBody = document.getElementById("concept-table-body");
    const checklistEl = document.getElementById("home-checklist");

    if (tableBody) {
      tableBody.innerHTML = concepts
        .map(
          (item) => `
          <tr>
            <td>
              <div class="concept-name">${escapeHtml(item.concept)}</div>
              <div class="concept-sub">${escapeHtml(item.subtopics)}</div>
            </td>
            <td>${escapeHtml(item.keyPrinciple)}</td>
            <td><span class="formula-pill">${escapeHtml(item.formulaOrRule)}</span></td>
            <td><span class="source-chip">${escapeHtml(item.source)}</span></td>
            <td>
              <div class="table-links">
                <a class="mini-btn student" href="student.html#${item.id}">學生版練習</a>
                <a class="mini-btn teacher" href="teacher.html#${item.id}">教師版解析</a>
              </div>
            </td>
          </tr>
        `
        )
        .join("");
    }

    if (checklistEl) {
      checklistEl.innerHTML = questions
        .map(
          (q) => `
          <article class="checklist-item">
            <div class="checklist-top">
              <span class="year-chip">第 ${q.order} 題｜${q.year} 年</span>
              <span class="source-chip">${escapeHtml(q.source)}</span>
            </div>
            <h3>${escapeHtml(q.topic)}</h3>
            <p>${escapeHtml(q.stem.length > 62 ? q.stem.slice(0, 62) + "…" : q.stem)}</p>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <a class="mini-btn student" href="student.html#${q.id}">學生版（含提示）</a>
              <a class="mini-btn teacher" href="teacher.html#${q.id}">教師版（含解答）</a>
            </div>
          </article>
        `
        )
        .join("");
    }
  }

  /* ========================================================================
     學生版 (student.html) — 嚴格不放答案
     ======================================================================== */
  function initStudentPage() {
    const STORAGE_KEY = "cap_elec_student_choices_v1";
    let savedChoices = {};
    try {
      savedChoices = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    } catch (_) {
      savedChoices = {};
    }

    const container = document.getElementById("question-container");
    const progressEl = document.getElementById("student-progress");
    const clearBtn = document.getElementById("clear-choices-btn");

    function updateProgress() {
      const count = questions.filter((q) => Boolean(savedChoices[q.id])).length;
      if (progressEl) {
        progressEl.textContent = `已標記作答：${count} / ${questions.length} 題`;
      }
    }

    function renderQuestions(yearFilter) {
      const filtered =
        yearFilter === "all"
          ? questions
          : questions.filter((q) => String(q.year) === String(yearFilter));

      container.innerHTML = filtered
        .map((q) => {
          const chosen = savedChoices[q.id] || "";
          const optionsHtml = q.options
            .map((opt) => {
              const selectedClass = chosen === opt.label ? "is-selected" : "";
              return `
                <button type="button"
                  class="option-item ${selectedClass}"
                  data-qid="${q.id}"
                  data-label="${opt.label}"
                  aria-pressed="${chosen === opt.label ? "true" : "false"}">
                  <span class="option-key">${opt.label}</span>
                  <span>${escapeHtml(opt.text)}</span>
                </button>
              `;
            })
            .join("");

          return `
            <article class="question-card" id="${q.id}" data-year="${q.year}">
              <div class="question-meta">
                <div class="question-title-group">
                  <span class="q-num-badge">第 ${q.order} 題</span>
                  <span class="q-topic-badge">${escapeHtml(q.topic)}</span>
                </div>
                <span class="q-source-badge">出處：${escapeHtml(q.source)}</span>
              </div>

              ${q.context ? `<div class="q-context">${escapeHtml(q.context)}</div>` : ""}
              <p class="q-stem">${escapeHtml(q.stem)}</p>
              ${renderMedia(q)}

              <div class="options-list" role="group" aria-label="第 ${q.order} 題作答選項">
                ${optionsHtml}
              </div>

              <div class="hint-controls">
                <button type="button" class="hint-btn" data-hint-target="${q.id}-h1" aria-expanded="false">
                  💡 提示 1：觀念方向
                </button>
                <button type="button" class="hint-btn" data-hint-target="${q.id}-h2" aria-expanded="false">
                  🔍 提示 2：關鍵線索
                </button>
              </div>

              <div class="hint-panels">
                <div class="hint-panel" id="${q.id}-h1" hidden>${escapeHtml(q.hints[0])}</div>
                <div class="hint-panel" id="${q.id}-h2" hidden>${escapeHtml(q.hints[1])}</div>
              </div>

              <p class="student-note">
                ※ 點選選項僅協助自我記錄思考結果，不會顯示對錯或答案。
              </p>
            </article>
          `;
        })
        .join("");

      updateProgress();
    }

    container.addEventListener("click", (e) => {
      const optBtn = e.target.closest("button.option-item");
      if (optBtn) {
        const qid = optBtn.dataset.qid;
        const label = optBtn.dataset.label;
        if (savedChoices[qid] === label) {
          delete savedChoices[qid];
        } else {
          savedChoices[qid] = label;
        }
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(savedChoices));
        } catch (_) {}

        const card = optBtn.closest(".question-card");
        card.querySelectorAll("button.option-item").forEach((btn) => {
          const active = savedChoices[qid] === btn.dataset.label;
          btn.classList.toggle("is-selected", active);
          btn.setAttribute("aria-pressed", active ? "true" : "false");
        });
        updateProgress();
        return;
      }

      const hintBtn = e.target.closest("button.hint-btn");
      if (hintBtn) {
        const panel = document.getElementById(hintBtn.dataset.hintTarget);
        if (!panel) return;
        const willOpen = panel.hidden;
        panel.hidden = !willOpen;
        hintBtn.classList.toggle("is-open", willOpen);
        hintBtn.setAttribute("aria-expanded", willOpen ? "true" : "false");
      }
    });

    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        savedChoices = {};
        try {
          localStorage.removeItem(STORAGE_KEY);
        } catch (_) {}
        container.querySelectorAll("button.option-item").forEach((btn) => {
          btn.classList.remove("is-selected");
          btn.setAttribute("aria-pressed", "false");
        });
        updateProgress();
      });
    }

    bindYearFilter(renderQuestions);
    renderQuestions("all");
    scrollToHashIfPresent();
  }

  /* ========================================================================
     教師版 (teacher.html) — 答案、詳解與常見錯誤
     ======================================================================== */
  function initTeacherPage() {
    const notes = window.CAP_TEACHER_NOTES || {};
    const container = document.getElementById("question-container");
    const expandAllBtn = document.getElementById("expand-all-btn");
    const collapseAllBtn = document.getElementById("collapse-all-btn");
    const printBtn = document.getElementById("print-btn");

    function renderQuestions(yearFilter) {
      const filtered =
        yearFilter === "all"
          ? questions
          : questions.filter((q) => String(q.year) === String(yearFilter));

      container.innerHTML = filtered
        .map((q) => {
          const note = notes[q.id];
          const optionsHtml = q.options
            .map((opt) => {
              const isCorrect = note && note.answer === opt.label;
              return `
                <div class="option-item ${isCorrect ? "is-correct-answer" : ""}">
                  <span class="option-key">${opt.label}</span>
                  <span>${escapeHtml(opt.text)}</span>
                  ${isCorrect ? '<span class="correct-tag">正確答案</span>' : ""}
                </div>
              `;
            })
            .join("");

          const stepsHtml = (note?.solutionSteps || [])
            .map((step) => `<li>${escapeHtml(step)}</li>`)
            .join("");

          const mistakesHtml = (note?.commonMistakes || [])
            .map(
              (m) => `
              <div class="mistake-item">
                <div class="mistake-opt">${escapeHtml(m.option)}</div>
                <div class="mistake-reason"><strong>常見迷思：</strong>${escapeHtml(m.reason)}</div>
                <div class="mistake-fix"><strong>訂正策略：</strong>${escapeHtml(m.correction)}</div>
              </div>
            `
            )
            .join("");

          return `
            <article class="question-card" id="${q.id}" data-year="${q.year}">
              <div class="question-meta">
                <div class="question-title-group">
                  <span class="q-num-badge">第 ${q.order} 題</span>
                  <span class="q-topic-badge">${escapeHtml(q.topic)}</span>
                </div>
                <span class="q-source-badge">出處：${escapeHtml(q.source)}</span>
              </div>

              ${q.context ? `<div class="q-context">${escapeHtml(q.context)}</div>` : ""}
              <p class="q-stem">${escapeHtml(q.stem)}</p>
              ${renderMedia(q)}

              <div class="options-list">
                ${optionsHtml}
              </div>

              <div>
                <button type="button" class="teacher-panel-toggle" data-target="${q.id}-teacher" aria-expanded="true">
                  收合教師詳解與常見錯誤
                </button>
              </div>

              <div class="teacher-box" id="${q.id}-teacher">
                <div class="answer-banner">
                  <span>✅ 官方正確答案：</span>
                  <span>${escapeHtml(note?.answerSummary || "")}</span>
                </div>

                <div class="solution-block">
                  <h4>📘 詳細解析</h4>
                  <ol>${stepsHtml}</ol>
                </div>

                <div class="mistakes-block">
                  <h4>⚠️ 學生常見錯誤（迷思概念與訂正）</h4>
                  <div class="mistake-list">${mistakesHtml}</div>
                </div>

                ${
                  note?.teachingTip
                    ? `<div class="tip-block"><strong>💡 教學小提醒：</strong>${escapeHtml(note.teachingTip)}</div>`
                    : ""
                }
              </div>
            </article>
          `;
        })
        .join("");
    }

    container.addEventListener("click", (e) => {
      const btn = e.target.closest("button.teacher-panel-toggle");
      if (!btn) return;
      const box = document.getElementById(btn.dataset.target);
      if (!box) return;
      const willShow = box.hidden;
      box.hidden = !willShow;
      btn.setAttribute("aria-expanded", willShow ? "true" : "false");
      btn.textContent = willShow ? "收合教師詳解與常見錯誤" : "展開教師詳解與常見錯誤";
    });

    if (expandAllBtn) {
      expandAllBtn.addEventListener("click", () => {
        container.querySelectorAll(".teacher-box").forEach((b) => (b.hidden = false));
        container.querySelectorAll(".teacher-panel-toggle").forEach((btn) => {
          btn.setAttribute("aria-expanded", "true");
          btn.textContent = "收合教師詳解與常見錯誤";
        });
      });
    }

    if (collapseAllBtn) {
      collapseAllBtn.addEventListener("click", () => {
        container.querySelectorAll(".teacher-box").forEach((b) => (b.hidden = true));
        container.querySelectorAll(".teacher-panel-toggle").forEach((btn) => {
          btn.setAttribute("aria-expanded", "false");
          btn.textContent = "展開教師詳解與常見錯誤";
        });
      });
    }

    if (printBtn) {
      printBtn.addEventListener("click", () => window.print());
    }

    bindYearFilter(renderQuestions);
    renderQuestions("all");
    scrollToHashIfPresent();
  }

  /* ========================================================================
     共用：年份篩選 & Anchor 跳轉
     ======================================================================== */
  function bindYearFilter(onFilterChange) {
    const filterGroup = document.getElementById("year-filters");
    if (!filterGroup) return;
    filterGroup.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-year]");
      if (!btn) return;
      filterGroup.querySelectorAll("button[data-year]").forEach((b) => {
        b.classList.remove("is-active");
      });
      btn.classList.add("is-active");
      onFilterChange(btn.dataset.year);
    });
  }

  function scrollToHashIfPresent() {
    if (!window.location.hash) return;
    const id = window.location.hash.slice(1);
    const target = document.getElementById(id);
    if (target) {
      setTimeout(() => {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 60);
    }
  }

  if (pageType === "home") {
    initHomePage();
  } else if (pageType === "student") {
    initStudentPage();
  } else if (pageType === "teacher") {
    initTeacherPage();
  }
})();
