/* SIR ENGLISH AI — Academic Pro Hub (Plan, Mistake Notebook, SRS Vocab, Portfolio)
 * Uses existing session/Telegram auth headers and Cloudflare Worker D1 endpoints.
 * Non-destructive: attaches cleanly alongside app.js without altering existing flows.
 */
(function () {
  function apiBase() {
    return (window.SIR_API_URL || (typeof API === "string" ? API : "")).replace(/\/+$/, "");
  }

  function authHeaders() {
    const h = { "Content-Type": "application/json" };
    try {
      const initData = window.Telegram?.WebApp?.initData || "";
      if (initData) h["X-Init-Data"] = initData;
      const sess = localStorage.getItem("sir_session") || localStorage.getItem("session") || "";
      if (sess) h["X-Session"] = sess;
    } catch (_) {}
    return h;
  }

  async function req(path, method = "GET", body = null) {
    const opts = { method, headers: authHeaders() };
    if (body !== null) opts.body = JSON.stringify(body);
    const r = await fetch(apiBase() + path, opts);
    const data = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(data.detail || data.error || `HTTP ${r.status}`);
    return data;
  }

  function esc(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function mount() {
    if (document.getElementById("sirProFab")) return;

    const fab = document.createElement("button");
    fab.id = "sirProFab";
    fab.type = "button";
    fab.innerHTML = "🎓 Pro Hub";
    document.body.appendChild(fab);

    const modal = document.createElement("div");
    modal.id = "sirProModal";
    modal.innerHTML = `
      <div class="sp-head">
        <h3>🎓 SIR ENGLISH AI — Academic Pro Hub</h3>
        <button class="sp-close" id="spCloseBtn" type="button">✕ Close</button>
      </div>
      <div class="sp-tabs">
        <button class="sp-tab active" data-tab="plan" type="button">📊 Plan</button>
        <button class="sp-tab" data-tab="mistakes" type="button">📝 Mistakes</button>
        <button class="sp-tab" data-tab="vocab" type="button">📚 Vocab (SRS)</button>
        <button class="sp-tab" data-tab="placement" type="button">🧭 Placement</button>
        <button class="sp-tab" data-tab="portfolio" type="button">🏆 Portfolio</button>
        <button class="sp-tab" data-tab="roadmap" type="button">🚀 Roadmap</button>
      </div>
      <div class="sp-body" id="spBody"></div>
    `;
    document.body.appendChild(modal);

    const body = modal.querySelector("#spBody");
    let activeTab = "plan";

    fab.onclick = () => {
      modal.classList.add("open");
      renderTab(activeTab);
    };
    modal.querySelector("#spCloseBtn").onclick = () => modal.classList.remove("open");

    modal.querySelectorAll(".sp-tab").forEach((btn) => {
      btn.onclick = () => {
        modal.querySelectorAll(".sp-tab").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        activeTab = btn.dataset.tab;
        renderTab(activeTab);
      };
    });

    async function renderTab(tab) {
      body.innerHTML = `<div class="sp-card"><span class="sp-muted">Loading...</span></div>`;
      try {
        if (tab === "plan") await renderPlan();
        else if (tab === "mistakes") await renderMistakes();
        else if (tab === "vocab") await renderVocab();
        else if (tab === "placement") await renderPlacement();
        else if (tab === "portfolio") await renderPortfolio();
        else if (tab === "roadmap") renderRoadmap();
      } catch (e) {
        body.innerHTML = `<div class="sp-card"><h4>তথ্য লোড করা যায়নি</h4><p class="sp-muted">${esc(e.message)}</p><p class="sp-muted">টিপস: Cloudflare Worker ডিপ্লয় ও লগইন সেশন চেক করুন।</p></div>`;
      }
    }

    async function renderPlan() {
      const [planRes, adapRes] = await Promise.all([
        req("/api/plan"),
        req("/api/pro/adaptive").catch(() => ({ adaptive: {} })),
      ]);
      const p = planRes.plan || { daily_minutes: 15, goal: "Speaking & Professional Communication" };
      const adap = adapRes.adaptive || {};
      const weakHtml = Object.entries(adap)
        .map(([course, info]) => {
          const cnt = (info.weak_weeks || []).length;
          return `<div class="sp-item"><strong>${esc(course.toUpperCase())}</strong> — সম্পন্ন লেসন: ${info.lessons_done || 0} | রিভিশন দরকার: <span class="sp-badge">${cnt} week(s)</span></div>`;
        })
        .join("");
      body.innerHTML = `
        <div class="sp-card">
          <h4>দৈনিক শেখার লক্ষ্য (Adaptive Study Plan)</h4>
          <label class="sp-muted">প্রতিদিন সময় (মিনিট)</label>
          <select class="sp-select" id="spPlanMins">
            ${[5, 10, 15, 20].map((m) => `<option value="${m}" ${p.daily_minutes === m ? "selected" : ""}>${m} মিনিট / দিন</option>`).join("")}
          </select>
          <label class="sp-muted">মূল লক্ষ্য</label>
          <input class="sp-input" id="spPlanGoal" value="${esc(p.goal)}" placeholder="e.g. Interview & Presentation" />
          <div class="sp-row">
            <button class="sp-btn" id="spPlanSave" type="button">Save Plan</button>
            <button class="sp-btn sec" id="spOpenChrome" type="button">🌐 Browser Tip</button>
          </div>
          <div class="sp-msg" id="spPlanMsg"></div>
        </div>
        <div class="sp-card">
          <h4>আপনার দুর্বল ও রিভিশন জায়গা (Live Data)</h4>
          ${weakHtml || `<p class="sp-muted">এখনো কোনো কুইজ ডাটা নেই। প্রথম লেসন শুরু করুন!</p>`}
        </div>
      `;
      body.querySelector("#spPlanSave").onclick = async () => {
        const mins = parseInt(body.querySelector("#spPlanMins").value, 10);
        const goal = body.querySelector("#spPlanGoal").value.trim();
        await req("/api/plan", "POST", { daily_minutes: mins, goal });
        body.querySelector("#spPlanMsg").textContent = "✅ প্ল্যান সেভ হয়েছে!";
      };
      body.querySelector("#spOpenChrome").onclick = () => {
        const u = location.href;
        navigator.clipboard?.writeText(u).catch(() => {});
        body.querySelector("#spPlanMsg").textContent = "Telegram-এ মাইক আটকালে এই লিংক Chrome-এ খুলুন (কপি হয়েছে)।";
      };
    }

    async function renderMistakes() {
      const res = await req("/api/mistakes");
      const items = res.items || [];
      body.innerHTML = `
        <div class="sp-card">
          <h4>নতুন ভুল যোগ করুন (Mistake Notebook)</h4>
          <input class="sp-input" id="spMkOrig" placeholder="ভুল বাক্য (Original sentence)" />
          <input class="sp-input" id="spMkFix" placeholder="সঠিক বাক্য (Corrected sentence)" />
          <input class="sp-input" id="spMkExp" placeholder="ব্যাখ্যা (বাংলা/ইংরেজি)" />
          <select class="sp-select" id="spMkCat">
            <option value="grammar">Grammar</option>
            <option value="vocab">Vocabulary</option>
            <option value="speaking">Speaking</option>
            <option value="writing">Writing</option>
          </select>
          <button class="sp-btn" id="spMkAdd" type="button">+ Add Mistake</button>
          <div class="sp-msg" id="spMkMsg"></div>
        </div>
        <div class="sp-card">
          <h4>সংরক্ষিত ভুল (${items.length})</h4>
          ${items.length ? items.map((m) => `
            <div class="sp-item">
              <span class="sp-badge">${esc(m.category)}</span> <span class="sp-muted">${esc(m.status)}</span>
              <div><strong>❌</strong> ${esc(m.original)}</div>
              ${m.corrected ? `<div><strong>✅</strong> ${esc(m.corrected)}</div>` : ""}
              ${m.explanation ? `<div class="sp-muted">💡 ${esc(m.explanation)}</div>` : ""}
              ${m.status !== "improved" ? `<button class="sp-btn ok" style="margin-top:6px" data-resolve="${m.id}" type="button">Mark Improved</button>` : ""}
            </div>
          `).join("") : `<p class="sp-muted">এখনো কোনো ভুল যোগ করা হয়নি।</p>`}
        </div>
      `;
      body.querySelector("#spMkAdd").onclick = async () => {
        const original = body.querySelector("#spMkOrig").value.trim();
        if (!original) return;
        await req("/api/mistakes", "POST", {
          original,
          corrected: body.querySelector("#spMkFix").value.trim(),
          explanation: body.querySelector("#spMkExp").value.trim(),
          category: body.querySelector("#spMkCat").value,
        });
        renderMistakes();
      };
      body.querySelectorAll("[data-resolve]").forEach((btn) => {
        btn.onclick = async () => {
          await req("/api/mistakes/resolve", "POST", { id: Number(btn.dataset.resolve) });
          renderMistakes();
        };
      });
    }

    async function renderVocab() {
      const res = await req("/api/vocab");
      const items = res.items || [];
      const now = Date.now() / 1000;
      const due = items.filter((w) => (w.next_review || 0) <= now);
      body.innerHTML = `
        <div class="sp-card">
          <h4>নতুন শব্দ যোগ করুন (Spaced Repetition)</h4>
          <input class="sp-input" id="spVbWord" placeholder="Word (e.g. Negotiate)" />
          <input class="sp-input" id="spVbMeaning" placeholder="English meaning" />
          <input class="sp-input" id="spVbBn" placeholder="বাংলা অর্থ" />
          <input class="sp-input" id="spVbEx" placeholder="Example sentence" />
          <button class="sp-btn" id="spVbAdd" type="button">+ Add Word</button>
        </div>
        <div class="sp-card">
          <h4>রিভিশন বাকি: ${due.length} | মোট শব্দ: ${items.length}</h4>
          ${items.length ? items.map((w) => `
            <div class="sp-item">
              <strong>${esc(w.word)}</strong> ${w.bn ? `— ${esc(w.bn)}` : ""}
              ${w.meaning ? `<div class="sp-muted">${esc(w.meaning)}</div>` : ""}
              ${w.example ? `<div class="sp-muted">“${esc(w.example)}”</div>` : ""}
              <div class="sp-row" style="margin-top:6px">
                <button class="sp-btn warn" data-rev="${w.id}" data-q="again" type="button">Again (1d)</button>
                <button class="sp-btn sec" data-rev="${w.id}" data-q="good" type="button">Good</button>
                <button class="sp-btn ok" data-rev="${w.id}" data-q="easy" type="button">Easy</button>
                <span class="sp-muted">Interval: ${w.interval_days || 1}d</span>
              </div>
            </div>
          `).join("") : `<p class="sp-muted">এখনো কোনো শব্দ যোগ করা হয়নি।</p>`}
        </div>
      `;
      body.querySelector("#spVbAdd").onclick = async () => {
        const word = body.querySelector("#spVbWord").value.trim();
        if (!word) return;
        await req("/api/vocab", "POST", {
          word,
          meaning: body.querySelector("#spVbMeaning").value.trim(),
          bn: body.querySelector("#spVbBn").value.trim(),
          example: body.querySelector("#spVbEx").value.trim(),
        });
        renderVocab();
      };
      body.querySelectorAll("[data-rev]").forEach((btn) => {
        btn.onclick = async () => {
          await req("/api/vocab/review", "POST", { id: Number(btn.dataset.rev), quality: btn.dataset.q });
          renderVocab();
        };
      });
    }

    async function renderPortfolio() {
      const res = await req("/api/portfolio");
      const items = res.items || [];
      body.innerHTML = `
        <div class="sp-card">
          <h4>নতুন কাজ সেভ করুন (Academic Portfolio)</h4>
          <select class="sp-select" id="spPfKind">
            <option value="writing">Writing Sample</option>
            <option value="pitch">60-Second Pitch</option>
            <option value="presentation">Presentation</option>
            <option value="capstone">Capstone Work</option>
          </select>
          <input class="sp-input" id="spPfTitle" placeholder="Title (e.g. My Self-Introduction Pitch)" />
          <textarea class="sp-textarea" id="spPfContent" rows="4" placeholder="Paste your writing, pitch, or research summary..."></textarea>
          <button class="sp-btn" id="spPfAdd" type="button">+ Save to Portfolio</button>
        </div>
        <div class="sp-card">
          <h4>আপনার সংরক্ষিত পোর্টফোলিও (${items.length})</h4>
          ${items.length ? items.map((it) => `
            <div class="sp-item">
              <span class="sp-badge">${esc(it.kind)}</span> <strong>${esc(it.title)}</strong>
              <p style="margin:6px 0; white-space:pre-wrap">${esc(it.content)}</p>
              <button class="sp-btn del" data-del="${it.id}" type="button">Delete</button>
            </div>
          `).join("") : `<p class="sp-muted">এখনো কোনো পোর্টফোলিও কাজ সেভ করা হয়নি।</p>`}
        </div>
      `;
      body.querySelector("#spPfAdd").onclick = async () => {
        const title = body.querySelector("#spPfTitle").value.trim();
        const content = body.querySelector("#spPfContent").value.trim();
        if (!title || !content) return;
        await req("/api/portfolio", "POST", {
          kind: body.querySelector("#spPfKind").value,
          title,
          content,
        });
        renderPortfolio();
      };
      body.querySelectorAll("[data-del]").forEach((btn) => {
        btn.onclick = async () => {
          await req("/api/portfolio/delete", "POST", { id: Number(btn.dataset.del) });
          renderPortfolio();
        };
      });
    }
    async function renderPlacement() {
      const res = await req("/api/placement");
      const qs = res.questions || [];
      body.innerHTML = `
        <div class="sp-card">
          <h4>CEFR লেভেল টেস্ট (A1–C1)</h4>
          <p class="sp-muted">সব প্রশ্নের উত্তর দিয়ে আপনার আসল ইংরেজি লেভেল যাচাই করুন।</p>
          ${qs.map((q, i) => `
            <div class="sp-item">
              <strong>${i + 1}. ${esc(q.q)}</strong>
              <select class="sp-select" data-pq="${i}" style="margin-top:6px">
                <option value="">-- Select answer --</option>
                ${(q.options || []).map((o, oi) => `<option value="${oi}">${esc(o)}</option>`).join("")}
              </select>
            </div>
          `).join("")}
          <button class="sp-btn" id="spPlaceSubmit" type="button" style="margin-top:8px">Check My Level</button>
          <div class="sp-msg" id="spPlaceMsg" style="margin-top:6px"></div>
        </div>
      `;
      body.querySelector("#spPlaceSubmit").onclick = async () => {
        const answers = qs.map((_, i) => {
          const v = body.querySelector(`[data-pq="${i}"]`).value;
          return v === "" ? -1 : parseInt(v, 10);
        });
        if (answers.some((a) => a < 0)) {
          body.querySelector("#spPlaceMsg").textContent = "সব প্রশ্নের উত্তর দিন।";
          return;
        }
        const out = await req("/api/placement/submit", "POST", { answers });
        body.querySelector("#spPlaceMsg").textContent = `✅ আপনার লেভেল: ${out.cefr} (${out.score}/${out.total})`;
      };
    }

    function renderRoadmap() {
      const items = [
        ["Communication Mastery (12 modules)", "✅ Live (96 lessons, 240 quizzes)"],
        ["Networking Mastery (12 modules)", "✅ Live (96 lessons, 240 quizzes)"],
        ["Industry Intelligence (12 modules)", "✅ Live (96 lessons, 240 quizzes)"],
        ["Coach Maya + Groq Whisper Voice STT", "✅ Live (Worker + Browser Voice)"],
        ["Study Plan, Mistakes, Vocab (SRS), Portfolio", "✅ Live (KV Storage)"],
        ["CEFR Placement Check (A1–C1)", "✅ Live (Server-graded)"],
        ["Capstone & Leaderboard", "✅ Live (KV Storage)"],
        ["Phase 11: Critical Thinking, Strategy, Leadership", "⏳ Planned next"],
      ];
      body.innerHTML = `<div class="sp-card"><h4>SIR ENGLISH AI — Master Plan Status</h4>${items.map(([k, v]) => `<div class="sp-item"><strong>${esc(k)}</strong><div class="sp-muted">${esc(v)}</div></div>`).join("")}</div>`;
    }

  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();
