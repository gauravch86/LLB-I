(function () {
  const STORAGE = "llb1-progress-v1";
  const THEME_KEY = "llb1-theme";
  const papers = window.LLB && window.LLB.papers ? window.LLB.papers : {};
  const extra = window.LLB && window.LLB.pages ? window.LLB.pages : {};

  const subjectNav = document.getElementById("subjectNav");
  const topicNav = document.getElementById("topicNav");
  const sidebarTitle = document.getElementById("sidebarTitle");
  const filterRow = document.getElementById("filterRow");
  const main = document.getElementById("main");
  const sidebar = document.getElementById("sidebar");
  const globalProgress = document.getElementById("globalProgress");
  const searchOverlay = document.getElementById("searchOverlay");
  const searchInput = document.getElementById("searchInput");
  const searchResults = document.getElementById("searchResults");

  let filter = "all";
  let charts = [];

  function loadProgress() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE) || "{}");
    } catch {
      return {};
    }
  }
  function saveProgress(p) {
    localStorage.setItem(STORAGE, JSON.stringify(p));
  }
  function sortedTopics(paper) {
    return (paper.topics || []).slice().sort((a, b) => (a.seq || 99) - (b.seq || 99));
  }
  function allTopics() {
    const list = [];
    Object.values(papers).forEach((paper) => {
      sortedTopics(paper).forEach((t) => list.push({ paper, topic: t }));
    });
    return list;
  }
  function sealedCount() {
    const p = loadProgress();
    const all = allTopics();
    const n = all.filter((x) => p[x.topic.id]).length;
    return { n, t: all.length };
  }
  function setTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
    document.getElementById("themeBtn").textContent = theme === "light" ? "Dark" : "Light";
  }

  function parseHash() {
    const raw = (location.hash || "#/overview").replace(/^#\/?/, "");
    const [page, id] = raw.split("/");
    return { page: page || "overview", id: id || "" };
  }

  const EXTRA_DEFAULTS = { overview: "dash", strategy: "method", resources: "publishers", logbook: "all" };
  const LOG_FILTERS = [
    ["all", "All"],
    ["k1001", "Jurisprudence"],
    ["k1002", "Constitution"],
    ["k1003", "Torts + CPA"],
    ["k1004", "Crimes"],
    ["k1005", "Contract"],
    ["site", "Site"]
  ];
  let scrollToken = 0;

  function headerOffset() {
    const top = document.querySelector(".topbar");
    const nav = document.querySelector(".subject-nav");
    return (top ? top.offsetHeight : 72) + (nav ? nav.offsetHeight : 58) + 12;
  }

  function revealSidebarLink() {
    const active = document.querySelector(".topic-link.active");
    const nav = document.getElementById("topicNav");
    if (!active || !nav) return;
    const a = active.getBoundingClientRect();
    const n = nav.getBoundingClientRect();
    if (a.top < n.top) nav.scrollTop -= n.top - a.top;
    else if (a.bottom > n.bottom) nav.scrollTop += a.bottom - n.bottom;
  }

  function findJumpTarget(id) {
    if (id) {
      return (
        document.getElementById("topic-" + id) ||
        document.getElementById("sec-" + id) ||
        document.querySelector("#main [data-jump=\"" + id + "\"]")
      );
    }
    return document.querySelector("#main .hero, #main article.topic[id], #main .panel[id]");
  }

  function pageAlreadyMounted(page) {
    if (page === "overview") return !!document.getElementById("topic-dash");
    if (page === "resources") return !!document.getElementById("topic-publishers");
    if (page === "strategy") return !!document.getElementById("topic-method");
    if (page === "logbook") {
      const el = document.getElementById("topic-logbook");
      return !!(el && el.getAttribute("data-jump") === (parseHash().id || "all"));
    }
    if (page === "phone") return false;
    const paper = papers[page];
    if (!paper) return false;
    const first = sortedTopics(paper)[0];
    return !!(first && document.getElementById("topic-" + first.id));
  }

  function scrollToHashTarget(id) {
    const target = findJumpTarget(id);
    if (!target) return false;
    const scroller = document.scrollingElement || document.documentElement;
    const y = Math.max(0, scroller.scrollTop + target.getBoundingClientRect().top - headerOffset());
    scroller.scrollTop = y;
    revealSidebarLink();
    return true;
  }

  function afterPaint(fn) {
    requestAnimationFrame(() => requestAnimationFrame(fn));
  }

  function queueScroll(id) {
    const token = ++scrollToken;
    const run = () => {
      if (token !== scrollToken) return;
      scrollToHashTarget(id || "");
    };
    run();
    afterPaint(run);
    [32, 80, 160, 320, 640, 1000].forEach((ms) => setTimeout(run, ms));
  }

  function syncChrome() {
    navTabs();
    renderSidebar();
  }

  function go(page, id) {
    const next = id ? `#/${page}/${id}` : `#/${page}`;
    sidebar.classList.remove("open");
    if (location.hash === next) {
      queueScroll(id || "");
      return;
    }
    history.pushState({ page, id: id || "" }, "", next);
    if (pageAlreadyMounted(page)) {
      syncChrome();
      queueScroll(id || "");
      return;
    }
    render();
  }

  function onRouteChange() {
    const { page, id } = parseHash();
    if (pageAlreadyMounted(page)) {
      syncChrome();
      queueScroll(id || "");
      return;
    }
    render();
  }

  function destroyCharts() {
    charts.forEach((c) => {
      try { c.destroy(); } catch { /* ignore */ }
    });
    charts = [];
  }

  function navTabs() {
    const tabs = [
      { id: "overview", label: "Overview", small: "Dashboard" },
      { id: "phone", label: "Phone cards", small: "Revise" },
      { id: "k1001", label: "Jurisprudence", small: "K-1001" },
      { id: "k1002", label: "Constitution", small: "K-1002" },
      { id: "k1003", label: "Torts + CPA", small: "K-1003" },
      { id: "k1004", label: "Crimes · BNS", small: "K-1004" },
      { id: "k1005", label: "Contract-I", small: "K-1005" },
      { id: "logbook", label: "Logbook", small: "What’s new" },
      { id: "strategy", label: "Exam strategy", small: "Jan 2027" },
      { id: "resources", label: "Resources", small: "Books + YT" }
    ];
    const { page } = parseHash();
    subjectNav.innerHTML = tabs
      .map(
        (t) =>
          `<button class="tab ${t.id === page ? "active" : ""}" type="button" data-nav="${t.id}"><small>${t.small}</small>${t.label}</button>`
      )
      .join("");
  }

  function renderSidebar() {
    const { page, id } = parseHash();
    const paper = papers[page];
    filterRow.innerHTML = "";
    if (!paper) {
      sidebarTitle.textContent =
        page === "resources" ? "Shelf" : page === "strategy" ? "Plan" : page === "logbook" ? "Logbook" : "Navigate";
      const extras =
        page === "resources"
          ? [
              ["publishers", "Publishers"],
              ["youtube", "YouTube"],
              ["bnsmap", "BNS ↔ IPC map"],
              ["copyright", "How to cite"]
            ]
          : page === "strategy"
            ? [
                ["method", "Study method"],
                ["answers", "Answer formula"],
                ["heatmap", "PYQ heatmap"]
              ]
            : page === "logbook"
              ? LOG_FILTERS
              : [
                  ["dash", "Dashboard"],
                  ["papers", "Five papers"],
                  ["countdown", "Jan 2027"],
                  ["heatmap", "PYQ heatmap"],
                  ["coverage", "Syllabus map"]
                ];
      topicNav.innerHTML = extras
        .map(
          ([eid, label]) =>
            `<button class="topic-link ${id === eid || (!id && eid === extras[0][0]) ? "active" : ""}" data-nav="${page}" data-topic="${eid}">${label}</button>`
        )
        .join("");
      return;
    }
    sidebarTitle.textContent = paper.short;
    ["all", "high", "open", "sealed"].forEach((f) => {
      const b = document.createElement("button");
      b.className = "chip" + (filter === f ? " on" : "");
      b.textContent = f;
      b.onclick = () => {
        filter = f;
        renderSidebar();
      };
      filterRow.appendChild(b);
    });
    const prog = loadProgress();
    const topics = sortedTopics(paper);
    topicNav.innerHTML = topics
      .filter((t) => {
        if (filter === "high") return t.yield === "high";
        if (filter === "sealed") return !!prog[t.id];
        if (filter === "open") return !prog[t.id];
        return true;
      })
      .map((t) => {
        const active = t.id === id || (!id && t.id === topics[0].id);
        return `<button class="topic-link ${active ? "active" : ""} ${prog[t.id] ? "sealed" : ""} ${t.yield === "high" ? "high" : ""}" data-nav="${page}" data-topic="${t.id}">
          <span class="dot"></span>
          <span>${t.title}${t.readAs ? `<div class="yield">${t.readAs}</div>` : t.yield === "high" ? '<div class="yield">high-yield</div>' : ""}</span>
        </button>`;
      })
      .join("");
  }

  function studyList(items) {
    return `<ul>${(items || []).map((item) => `<li>${item}</li>`).join("")}</ul>`;
  }

  function studyHtml(block) {
    if (!block) return "";
    return `<section class="study-block">
      <h2 class="section-title">Study this for the exam</h2>
      <p class="note">Read the definitions, then the explanation. Use the bullets to plan a 10-mark or a 20-mark answer. Then write from the hall answer below.</p>
      <h3>Definitions</h3>
      ${studyList(block.definitions)}
      <h3>Explanation</h3>
      ${studyList(block.explain)}
      <h3>How to approach a 10-mark answer</h3>
      ${studyList(block.ten)}
      <h3>How to approach a 20-mark answer</h3>
      ${studyList(block.twenty)}
      <h3>Cases, and how to remember them</h3>
      ${studyList(block.cases)}
    </section>`;
  }

  function topicHtml(paper, topic) {
    const prog = loadProgress();
    const sealed = !!prog[topic.id];
    const cases = (topic.cases || [])
      .map((c) => {
        const note = (window.LLBCaseNotes && window.LLBCaseNotes[c.name]) || {};
        const parties = c.sides || (window.LLBCaseParties && window.LLBCaseParties[c.name]) || "";
        const about = note.about || c.claim || "";
        const won = note.won || c.won || "";
        const holding = note.holding || "";
        const claim = note.claim || c.claim || "";
        const more = parties || about || won || holding || claim
          ? `<div class="case-more">
              ${parties ? `<p><strong>Parties.</strong> ${parties}</p>` : ""}
              ${claim ? `<p><strong>The claim.</strong> ${claim}</p>` : ""}
              ${about ? `<p><strong>About the case.</strong> ${about}</p>` : ""}
              ${won ? `<p><strong>Who won.</strong> ${won}</p>` : ""}
              ${holding ? `<p><strong>Why we cite it.</strong> ${holding}</p>` : ""}
              ${note.remember ? `<p><strong>How to remember.</strong> ${note.remember}</p>` : ""}
              ${note.write ? `<p><strong>How to write it.</strong> ${note.write}</p>` : ""}
              ${c.point ? `<p><strong>Remember.</strong> ${c.point}</p>` : ""}
            </div>`
          : "";
        const detail = paper.id === "k1002" && more
          ? `<div class="case-fold">${c.point ? `<p class="case-hook">${c.point}</p>` : ""}<details class="case-expand"><summary><span class="case-plus" aria-hidden="true">+</span><span class="case-expand-closed">Expand the case</span><span class="case-expand-open">Hide the case</span></summary>${more}</details></div>`
          : more || `<span>${c.point}</span>`;
        return `<div class="case${parties || about || won ? " case-full" : ""}"><div><strong>${c.name}</strong><div class="search-query">${c.citation || ""}</div></div>${detail}</div>`;
      })
      .join("");
    const pyqs = (topic.pyqs || [])
      .map(
        (q) => `<article class="pyq">
          <div class="meta">${q.year} · ${q.section || "theme"} · ${q.marks || ""} marks</div>
          <h4>${q.q}</h4>
          <ol class="outline">${(q.outline || []).map((li) => `<li>${li}</li>`).join("")}</ol>
        </article>`
      )
      .join("");
    const yt = (topic.youtube || paper.youtube || [])
      .slice(0, 3)
      .map(
        (y) => `<div class="yt-card"><strong>${y.title}</strong><div class="search-query">Search: ${y.search}</div>
        <p><a href="https://www.youtube.com/results?search_query=${encodeURIComponent(y.search)}" target="_blank" rel="noopener">Open YouTube search</a></p></div>`
      )
      .join("");
    const checks = (topic.check || [])
      .map((c, i) => {
        const answers = (window.LLBSealAnswers && window.LLBSealAnswers[topic.id]) || [];
        const answer = answers[i] || "";
        if (!answer) return `<li>${c}</li>`;
        return `<li class="check-row"><details class="check-expand"><summary><span class="check-q">${c}</span><span class="check-action"><span class="check-open-label">Show the full-mark answer</span><span class="check-close-label">Hide the answer</span></span></summary><div class="check-body">${answer}</div></details></li>`;
      })
      .join("");
    const worked = (topic.workedAnswers || (window.LLB.workedAnswers && window.LLB.workedAnswers[topic.id]) || [])
      .map(
        (w) => `<article class="worked">
          <div class="meta">${[w.year || "theme", w.section, w.marks ? w.marks + " marks" : ""].filter(Boolean).join(" · ")}</div>
          <h3>${w.title}</h3>
          <div class="worked-body">${w.answer}</div>
        </article>`
      )
      .join("");
    const workedBlock = worked
      ? `<h2 class="section-title">Worked answers (adapt in the hall)</h2>
      <p class="note">Full answers you can learn and write. Start with the definition, then the section or article, then the ingredients, then two or three cases with the holding, then a short conclusion. If the paper asks a 10-mark question, keep the same order and cut the illustrations. Confirm the year’s wording with college.</p>
      ${worked}`
      : "";
    const shelf = paper.shelf
      ? `<aside class="note shelf-banner"><h3>Primary textbook (optional extract lookup)</h3><p>${paper.shelf.primary}${topic.readAs ? ` · <em>${topic.readAs}</em>` : ""}. <strong>This card is the study source</strong> — doctrine, landmarks, and worked answers below. The physical book is optional for longer case extracts. Unique/Nitin is last-week question-shape drill only.</p></aside>`
      : "";
    return `<article class="topic" id="topic-${topic.id}">
      <div class="topic-head">
        <div>
          <p class="kicker">${paper.code} · ${topic.readAs || "Unit " + (topic.unit || "—")} ${topic.yield === "high" ? '<span class="badge">High-yield PYQ</span>' : ""}</p>
          <h1>${topic.title}</h1>
          <p class="lede">${topic.summary || ""}</p>
        </div>
        <button class="seal-btn ${sealed ? "sealed" : ""}" data-seal="${topic.id}">${sealed ? "Sealed ✓" : "Seal this topic"}</button>
      </div>
      ${shelf}
      ${paper.id === "k1002" && window.LLBConstitutionStudy && window.LLBConstitutionStudy[topic.id] ? studyHtml(window.LLBConstitutionStudy[topic.id]) : ""}
      <h2 class="section-title">Concept</h2>
      <div class="explainer">${topic.explainer}</div>
      ${topic.amendmentRail && window.LLBAmendments ? window.LLBAmendments.render() : ""}
      ${topic.articleRail && window.LLBArticles ? window.LLBArticles.render() : ""}
      ${topic.contractRail && window.LLBContractTimeline ? window.LLBContractTimeline.render() : ""}
      ${topic.crimesRail && window.LLBCrimesTimeline ? window.LLBCrimesTimeline.render() : ""}
      ${
        topic.hall
          ? `<h2 class="section-title">Write this in the hall</h2>
      <p class="note">Plain answer you can write. Read the concept above first, then write from this block. It is exam prose, not a software analogy.</p>
      <div class="worked-body hall-answer">${topic.hall}</div>`
          : ""
      }
      ${
        topic.analogy && paper.id !== "k1002"
          ? `<aside class="analogy"><h3>${topic.analogy.title || "Engineer analogy"}</h3><p>${topic.analogy.body}</p></aside>`
          : ""
      }
      ${window.LLBTimeline ? window.LLBTimeline.renderForTopic(topic.id) : ""}
      <h2 class="section-title">Diagram</h2>
      ${(topic.diagrams || (topic.diagram ? [topic.diagram] : [])).map((d) => window.LLBDiagrams.render(d)).join("")}
      ${
        topic.mnemonic
          ? `<aside class="mnemonic"><h3>Memory hook · ${topic.mnemonic.name}</h3><p><strong>${topic.mnemonic.hook}</strong></p><p>${topic.mnemonic.recite || ""}</p></aside>`
          : ""
      }
      <h2 class="section-title">Landmark cases / statutes</h2>
      ${paper.id === "k1002" && cases ? `<p class="note">The short line is the point to remember. Press + to read the claim, what happened, who won, and why the case is cited. <button type="button" class="text-link" data-case-expand-all>Expand all cases</button></p>` : ""}
      <div class="cases">${cases}</div>
      ${workedBlock}
      <h2 class="section-title">CCS-style questions (skeleton only)</h2>
      <p class="note">Public PYQ <em>themes</em> (≈2018–2025). The full prose to reuse is in <strong>Worked answers</strong> above where this card has them. Outlines here are a hall checklist, not the study source.</p>
      ${pyqs}
      ${window.LLBAssess ? window.LLBAssess.panelHtml(topic.id) : ""}
      <h2 class="section-title">Seal checklist</h2>
      <p class="note">Do not seal this topic until you can write every point below. Open a point to read the full answer: the same content, length, and coverage you should write in the hall. ${checks.includes("check-expand") ? `<button type="button" class="text-link" data-check-expand-all>Open all answers</button>` : ""}</p>
      <ul class="check-list">${checks}</ul>
      <h2 class="section-title">Watch next</h2>
      <div class="yt-row">${yt}</div>
    </article>`;
  }

  function overviewHtml() {
    const { n, t } = sealedCount();
    const exam = new Date("2027-01-05T09:00:00+05:30");
    const days = Math.max(0, Math.ceil((exam - Date.now()) / 86400000));
    const cards = Object.values(papers)
      .map((p) => {
        const prog = loadProgress();
        const tot = sortedTopics(p).length;
        const done = sortedTopics(p).filter((x) => prog[x.id]).length;
        const pct = tot ? Math.round((done / tot) * 100) : 0;
        return `<div class="card" data-nav="${p.id}">
          <div class="code">${p.code}</div>
          <h3>${p.title}</h3>
          <p>${p.blurb}</p>
          <div class="meter" aria-label="${pct}% sealed"><span style="width:${pct}%"></span></div>
          <p>${done}/${tot} topics sealed</p>
        </div>`;
      })
      .join("");
    return `<section class="hero" id="topic-dash" data-jump="dash">
      <p class="kicker">Gaurav · Engineer → advocate track</p>
      <h2>Five papers, one operating system</h2>
      <p class="lede">CCS University Meerut LL.B. 3-year Semester 1. HLM College, Ghaziabad. Datesheet: 5 January 2027 Jurisprudence, 7 January Constitution, 9 January Torts, 11 January BNS, 13 January Contract. Each chapter card now carries a full 20-mark answer. Track new content in <button type="button" class="text-link" data-nav="logbook">Logbook</button>.</p>
      <p><button type="button" class="phone-primary" data-nav="phone">Open phone cards and topic tests</button></p>
      <div class="stat-row">
        <div class="stat"><b>${days}</b>days to 5 Jan 2027</div>
        <div class="stat"><b>${n}/${t}</b>topics sealed</div>
        <div class="stat"><b>500</b>theory marks</div>
        <div class="stat"><b>BNS</b>primary for Crimes</div>
      </div>
    </section>
    <section class="panel" id="topic-papers" data-jump="papers">
      <h2 class="display">Papers</h2>
      <div class="grid-cards">${cards}</div>
    </section>
    <section class="panel">
      <h2 class="display">How to use this bench</h2>
      <ol>
        <li>Open a topic → read concept + analogy → redraw the diagram from memory.</li>
        <li>Recite the mnemonic in 60 seconds; write a 5-line mini-answer.</li>
        <li>Attempt the CCS-style outline under time (20-marker ≈ 25–30 min).</li>
        <li>Hit <strong>Seal this topic</strong> only when you can do that without scrolling.</li>
        <li>Read the matching chapter in the <strong>primary textbook</strong> (Paranjape / Narender Kumar / Bangia) for case extracts — this site does not copy those books.</li>
        <li>Use Unique/Nitin 30 Q&amp;A as a <em>private question bank after</em> the textbook + this site + bare act.</li>
      </ol>
    </section>
    <section class="panel">
      <h2 class="display">Primary shelf (buy / use)</h2>
      <ol>
        <li>K-1001 — Dr. N.V. Paranjape, <em>Studies in Jurisprudence &amp; Legal Theory</em> (Central Law Agency)</li>
        <li>K-1002 — Dr. Narender Kumar, <em>Introduction To The Constitution Law Of India</em> (Allahabad Law Agency, latest)</li>
        <li>K-1003 — Dr. R.K. Bangia, <em>Law of Torts</em> (Allahabad Law Agency; CPA 2019 ed.)</li>
        <li>K-1004 — Dr. N.V. Paranjape, <em>The Bharatiya Nyaya Sanhita, 2023</em></li>
        <li>K-1005 — Dr. R.K. Bangia, <em>Law of Contract</em> (Contract-I / Ss. 1–75)</li>
      </ol>
      <p>Jain Book Agency Constitution bare act stays on the desk for K-1002. Unique 30 Q&amp;A is drill-only.</p>
      <aside class="note"><h3>Syllabus vs exam titles</h3>
        <p>Official CCS PDF (Aug 2025 CDN) still lists K-1001–K-1005, with Paper IV titled IPC. Public Dec 2024/2025 papers title Crimes as Bharatiya Nyaya Sanhita 2023. This site follows <strong>Paranjape BNS</strong> first with IPC mapping. Infipark “revision” pages that swap Contract for Legal Method do not displace the official K-1005 paper unless HLM issues a circular.</p>
      </aside>
    </section>
    <section class="panel" id="topic-countdown" data-jump="countdown">
      <h2 class="display">January 2027 datesheet</h2>
      <p>${days} days remain until the first paper. Write one full answer a day from the chapter card, then seal the topic only when you can write it without looking.</p>
      <table class="compare">
        <thead><tr><th>Date</th><th>Paper</th></tr></thead>
        <tbody>
          <tr><td>5 January 2027</td><td>K-1001 Jurisprudence</td></tr>
          <tr><td>7 January 2027</td><td>K-1002 Constitution</td></tr>
          <tr><td>9 January 2027</td><td>K-1003 Torts and Consumer Protection</td></tr>
          <tr><td>11 January 2027</td><td>K-1004 Crimes — BNS</td></tr>
          <tr><td>13 January 2027</td><td>K-1005 Contract-I</td></tr>
        </tbody>
      </table>
      <div class="stat-row">
        <div class="stat"><b>${days}</b>days remaining</div>
        <div class="stat"><b>5 × 100</b>theory marks</div>
        <div class="stat"><b>${n}/${t}</b>topics sealed</div>
      </div>
    </section>
    <section class="panel" id="topic-heatmap" data-jump="heatmap">
      <h2 class="display">PYQ frequency (theme heatmap)</h2>
      <p>Relative weight from public CCS transcriptions 2018–2025 — not an official mark scheme. Use it to sequence revision, not to skip syllabus tails.</p>
      <canvas id="heatChart" height="120"></canvas>
    </section>
    <section class="panel" id="topic-coverage" data-jump="coverage">
      <h2 class="display">Official CCS Sem-1 map (nothing extra required)</h2>
      <p>Checked against the <a href="https://cdn.ccsuniversity.ac.in/public/pdf/2025/08/2%20llb%20syllabus.pdf" target="_blank" rel="noopener">CCS LL.B. syllabus PDF (Aug 2025 CDN)</a>, papers K-1001–K-1005. Every numbered unit is on this site. A second wave of <strong>mid-grain PYQ cards</strong> (distinctions, ingredients lists, case ladders) now has its own left-nav rows so a 10-marker is not buried inside a school/chapter essay.</p>
      <table class="compare">
        <thead><tr><th>Paper</th><th>Official unit</th><th>On this site</th></tr></thead>
        <tbody>
          <tr><td>K-1001</td><td>Intro; Natural (Stammler/Kohler); Analytical (Austin/Kelsen/Hart); Historical (Savigny/Maine); Sociological (Pound/Duguit); American Realism; Marxist economic</td><td>19 sidebar topics with a <strong>one-home</strong> rule: intro = nature/utility; evolution card = Rail | Matrix changelog; Sec A drill = unique shorts + pointers; school cards = doctrine; drills = one angle (Austin command, <strong>Kelsen Pure Theory unpack</strong>, Hart RCA, Indian thought ↔ Western schools). Full <strong>worked answers</strong> on every high-yield card. Vertical evolution timelines on schools, the Kelsen unpack, and the dedicated definitions card — not on intro</td></tr>
          <tr><td>K-1002</td><td>Nature (federal + form of govt); Preamble; FR general; 14–18; 19(1)(a); 20; 21; 21A; 23–24; 25–28; 29–30; 32; DPSP; Duties</td><td>24 sidebar topics — official units plus Art. 12; eclipse/severability/waiver; Emergency 358/359; 14 classification; 15–16/EWS; 19 suite traps; privacy; HMPCQ writs; FR–DPSP ladder; Art. 300A bridge. 21A / 23–24 / Duties expanded. CCS lists only <em>19(1)(a)</em>. Timelines on Art. 21, basic structure, reservation, press</td></tr>
          <tr><td>K-1003</td><td>Intro (incl. damnum/injuria, mental element, parties, strict/absolute); justifications; vicarious/State/joint; negligence, nuisance, trespass, defamation; CPA consumer / service / enforcement</td><td>22 topics. Pigeon-hole; who may sue; Rylands/Mehta/Kasturilal; Wagon Mound; res ipsa; medical negligence; contributory vs composite; nervous shock; nuisance/trespass deepened; service vs for service; CPA 2019 hierarchy. Timelines: strict→absolute; Kasturilal→constitutional torts; Donoghue reception</td></tr>
          <tr><td>K-1004</td><td>General principles; inchoate; general exceptions; body; property; State/public tranquility; marriage (bigamy/adultery)</td><td>27 topics. Dedicated BNS cards include stages essay; definitions shorts; legal vs medical insanity; WR/WC &amp; riot/affray; dowry death 80 vs 304B; stalking 78; child cluster; snatching 304. Official PDF still says IPC; site teaches <strong>BNS first</strong>. Timelines: IPC→BNS code shifts; CH/murder numbering map</td></tr>
          <tr><td>K-1005</td><td>Purpose/scope; proposal; consideration/privity; lawful object; capacity/restitution; consent; standard form; void/voidable; contingent; quasi; discharge/frustration; compensation</td><td>26 topics — CCS units plus offer vs ITT; English vs Indian consideration; CUFM; ss.26–28; wager vs contingent; contingent 32–36 tree; standard-form notice; novation s.62; discharge checklist; quantum meruit; Hadley/s.73. Timelines: consideration fork; Taylor→Satyabrata; standard-form/CPA unfair terms</td></tr>
        </tbody>
      </table>
      <p><strong>Not Sem-1 (do not study these here):</strong> Jurisprudence-II concepts (person, possession, ownership — K-2001); Union Parliament/Executive (K-2002); Family Law; Contract-II. Infipark pages that swap K-1005 for Legal Method are not the official CCS PDF.</p>
      <p>Track new content in <button type="button" class="text-link" data-nav="logbook">Logbook</button>.</p>
    </section>`;
  }

  function logbookNavPage(paper) {
    if (!paper || paper === "site") return "";
    return String(paper).replace(/^K-/, "k");
  }

  function logbookHtml(filterId) {
    const filter = filterId || "all";
    const entries = (window.LLB && window.LLB.logbook) || [];
    const shown = entries.filter((e) => {
      if (filter === "all") return true;
      if (filter === "site") return e.paper === "site";
      return logbookNavPage(e.paper) === filter;
    });
    const chips = LOG_FILTERS.map(
      ([fid, label]) =>
        `<button type="button" class="chip ${fid === filter ? "on" : ""}" data-nav="logbook" data-topic="${fid}">${label}</button>`
    ).join("");
    const rows = shown
      .map((e) => {
        const jump = e.topicId && e.paper !== "site";
        const title = jump
          ? `<button type="button" class="log-title" data-nav="${logbookNavPage(e.paper)}" data-topic="${e.topicId}">${e.title}</button>`
          : `<span class="log-title static">${e.title}</span>`;
        return `<li class="log-entry">
          <div class="log-meta">
            <span class="badge log-${e.type}">${e.type}</span>
            <span class="log-paper">${e.paper}</span>
            <time datetime="${e.date}">${e.date}</time>
          </div>
          ${title}
          <p class="log-note">${e.note || ""}</p>
        </li>`;
      })
      .join("");
    return `<section class="hero" id="topic-logbook" data-jump="${filter}">
      <p class="kicker">What’s new · reverse chronological</p>
      <h2>Logbook</h2>
      <p class="lede">Every promised card in this expansion, clickable. Filter by paper; the title jumps to the live topic.</p>
      <div class="filter-row log-chips">${chips}</div>
      <p class="log-count">${shown.length} ${shown.length === 1 ? "entry" : "entries"} shown</p>
    </section>
    <section class="panel">
      <ol class="log-list">${rows || "<li class=\"log-entry\">No entries in this filter.</li>"}</ol>
    </section>`;
  }

  function pageHtml(page, id) {
    if (page === "overview") return overviewHtml();
    if (page === "phone") return window.LLBPhone ? window.LLBPhone.render(id) : `<section class="panel"><p>Phone cards failed to load.</p></section>`;
    if (page === "strategy") return extra.strategy(id);
    if (page === "resources") return extra.resources(id);
    if (page === "logbook") return logbookHtml(id);
    const paper = papers[page];
    if (!paper) return `<section class="panel"><p>Unknown page.</p></section>`;
    const topics = sortedTopics(paper);
    return topics.map((t) => topicHtml(paper, t)).join("");
  }

  function paintHeatChart() {
    const el = document.getElementById("heatChart");
    if (!el || typeof Chart === "undefined") return;
    const chart = new Chart(el, {
      type: "bar",
      data: {
        labels: [
          "Pound / Kelsen / Austin",
          "Art. 21 + 14/16 + quasi-federal",
          "Damnum / State liability",
          "CH vs murder + 34/149",
          "Consideration / frustration"
        ],
        datasets: [
          {
            label: "Relative PYQ pressure",
            data: [92, 95, 88, 96, 90],
            backgroundColor: ["#d4af37", "#6ea8ff", "#3fa796", "#c45c4a", "#f0d78c"]
          }
        ]
      },
      options: {
        animation: false,
        plugins: { legend: { display: false } },
        scales: {
          y: { beginAtZero: true, max: 100, ticks: { color: "#b8ae97" }, grid: { color: "rgba(212,175,55,0.12)" } },
          x: { ticks: { color: "#b8ae97", maxRotation: 20 }, grid: { display: false } }
        }
      }
    });
    charts.push(chart);
  }

  function updateProgressChip() {
    const { n, t } = sealedCount();
    globalProgress.textContent = `${n}/${t} sealed`;
  }

  function render() {
    destroyCharts();
    navTabs();
    renderSidebar();
    const { page, id } = parseHash();
    document.body.classList.toggle("phone-mode", page === "phone");
    main.innerHTML = pageHtml(page, id);
    updateProgressChip();
    if (page === "overview") paintHeatChart();
    if (window.LLBAmendments) window.LLBAmendments.bind(main);
    if (window.LLBArticles) window.LLBArticles.bind(main);
    sidebar.classList.remove("open");
    main.focus({ preventScroll: true });
    queueScroll(id || EXTRA_DEFAULTS[page] || "", false);
  }

  function searchIndex() {
    const hits = [];
    Object.values(papers).forEach((paper) => {
      paper.topics.forEach((t) => {
        const blob = [
          t.title,
          t.summary,
          t.explainer,
          window.LLBConstitutionStudy && window.LLBConstitutionStudy[t.id] ? JSON.stringify(window.LLBConstitutionStudy[t.id]) : "",
          window.LLBSealAnswers && window.LLBSealAnswers[t.id] ? window.LLBSealAnswers[t.id].join(" ") : "",
          t.mnemonic && t.mnemonic.hook,
          (t.cases || []).map((c) => [c.name, c.sides, c.claim, c.won, c.point].filter(Boolean).join(" ")).join(" "),
          (t.tags || []).join(" "),
          (t.pyqs || []).map((q) => q.q).join(" "),
          ((t.workedAnswers || (window.LLB.workedAnswers && window.LLB.workedAnswers[t.id]) || []).map((w) => (w.title || "") + " " + (w.answer || "")).join(" ")),
          window.LLBTimeline ? window.LLBTimeline.searchBlob(t.id) : "",
          t.amendmentRail && window.LLBAmendments ? window.LLBAmendments.searchBlob() : "",
          t.articleRail && window.LLBArticles ? window.LLBArticles.searchBlob() : "",
          t.contractRail && window.LLBContractTimeline ? window.LLBContractTimeline.searchBlob() : "",
          t.crimesRail && window.LLBCrimesTimeline ? window.LLBCrimesTimeline.searchBlob() : ""
        ]
          .join(" ")
          .toLowerCase();
        hits.push({ paper, topic: t, blob });
      });
    });
    return hits;
  }
  const INDEX = searchIndex();

  function runSearch(q) {
    const query = q.trim().toLowerCase();
    if (!query) {
      searchResults.innerHTML = "";
      return;
    }
    const found = INDEX.filter((h) => h.blob.includes(query)).slice(0, 12);
    searchResults.innerHTML = found
      .map(
        (h, i) =>
          `<li><button class="${i === 0 ? "active" : ""}" data-nav="${h.paper.id}" data-topic="${h.topic.id}"><small>${h.paper.code}</small> · ${h.topic.title}</button></li>`
      )
      .join("");
  }

  document.addEventListener("click", (e) => {
    if (window.LLBPhone && window.LLBPhone.onClick(e)) return;
    if (window.LLBAssess && window.LLBAssess.onClick(e)) return;
    const nav = e.target.closest("[data-nav]");
    if (nav && !e.target.closest("[data-seal]")) {
      go(nav.getAttribute("data-nav"), nav.getAttribute("data-topic") || "");
      searchOverlay.hidden = true;
    }
    const seal = e.target.closest("[data-seal]");
    if (seal) {
      const id = seal.getAttribute("data-seal");
      const p = loadProgress();
      if (p[id]) delete p[id];
      else p[id] = Date.now();
      saveProgress(p);
      render();
    }
    if (e.target.id === "searchBtn") {
      searchOverlay.hidden = false;
      searchInput.focus();
    }
    if (e.target.id === "themeBtn") {
      const next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
      setTheme(next);
    }
    const expandCases = e.target.closest("[data-case-expand-all]");
    if (expandCases) {
      const boxes = [...document.querySelectorAll(".case-expand")];
      const open = boxes.some((box) => !box.open);
      boxes.forEach((box) => { box.open = open; });
      expandCases.textContent = open ? "Collapse all cases" : "Expand all cases";
      return;
    }
    const expandChecks = e.target.closest("[data-check-expand-all]");
    if (expandChecks) {
      const card = expandChecks.closest(".topic") || document;
      const boxes = [...card.querySelectorAll(".check-expand")];
      const open = boxes.some((box) => !box.open);
      boxes.forEach((box) => { box.open = open; });
      expandChecks.textContent = open ? "Hide all answers" : "Open all answers";
      return;
    }
    if (e.target.id === "topicsFab") sidebar.classList.toggle("open");
    if (e.target === searchOverlay) searchOverlay.hidden = true;
  });

  searchInput.addEventListener("input", () => runSearch(searchInput.value));
  searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const first = searchResults.querySelector("button");
      if (first) first.click();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && document.activeElement.tagName !== "INPUT") {
      e.preventDefault();
      searchOverlay.hidden = false;
      searchInput.focus();
    }
    if (e.key === "Escape") searchOverlay.hidden = true;
  });

  window.addEventListener("hashchange", onRouteChange);
  window.addEventListener("popstate", onRouteChange);
  document.querySelector(".brand").addEventListener("click", () => go("overview"));

  const savedTheme = localStorage.getItem(THEME_KEY) || "dark";
  setTheme(savedTheme);
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  if (!location.hash) location.hash = "#/overview";
  else render();
})();
