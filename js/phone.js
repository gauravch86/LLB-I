/* Phone study: today’s cards, flip to learn, and the same topic test as the website. */
(function (g) {
  const KNOW = "llb1-phone-know-v1";
  const EXAMS = [
    { paper: "k1001", date: "2027-01-05", label: "5 Jan · Jurisprudence" },
    { paper: "k1002", date: "2027-01-07", label: "7 Jan · Constitution" },
    { paper: "k1003", date: "2027-01-09", label: "9 Jan · Torts" },
    { paper: "k1004", date: "2027-01-11", label: "11 Jan · Crimes" },
    { paper: "k1005", date: "2027-01-13", label: "13 Jan · Contract" }
  ];

  const state = { paper: "", index: 0, flipped: false, mode: "home", test: null };

  function known() {
    try { return JSON.parse(localStorage.getItem(KNOW) || "{}"); }
    catch { return {}; }
  }
  function setKnown(id, yes) {
    const data = known();
    if (yes) data[id] = Date.now();
    else delete data[id];
    localStorage.setItem(KNOW, JSON.stringify(data));
  }

  function daysTo(date) {
    const exam = new Date(date + "T09:00:00+05:30");
    return Math.max(0, Math.ceil((exam - Date.now()) / 86400000));
  }

  function nextExam() {
    return EXAMS.find((e) => daysTo(e.date) > 0) || EXAMS[EXAMS.length - 1];
  }

  function cardsFor(paper) {
    const all = g.LLBPhoneCards || [];
    return paper ? all.filter((c) => c.paper === paper) : all;
  }

  function dueCards(paper) {
    const seen = known();
    const list = cardsFor(paper);
    const due = list.filter((c) => !seen[c.id]);
    return due.length ? due : list;
  }

  function paperName(id) {
    const paper = g.LLB && g.LLB.papers && g.LLB.papers[id];
    return paper ? paper.short : id;
  }

  function homeHtml() {
    const next = nextExam();
    const seen = known();
    const rows = EXAMS.map((e) => {
      const list = cardsFor(e.paper);
      const done = list.filter((c) => seen[c.id]).length;
      return `<button type="button" class="phone-paper" data-phone-paper="${e.paper}">
        <strong>${e.label}</strong>
        <span>${daysTo(e.date)} days · ${done}/${list.length} cards known</span>
      </button>`;
    }).join("");
    return `<section class="phone-shell" id="topic-phone">
      <p class="kicker">Phone study · 9 days of revision</p>
      <h1>Today’s cards</h1>
      <p class="lede">The laptop portal is the full book. This screen is the high-priority deck: definitions you can revise in a queue, then a test that tells you whether the topic is ready to seal.</p>
      <div class="phone-next">
        <p>Next paper: <strong>${next.label}</strong></p>
        <button type="button" class="phone-primary" data-phone-start="${next.paper}">Start today’s cards</button>
        <button type="button" class="phone-secondary" data-phone-testpaper="${next.paper}">Test today’s paper</button>
      </div>
      <div class="phone-papers">${rows}</div>
      <p class="note">Add this page to your home screen. Open <strong>#/phone</strong>. A browser cannot wake the phone by itself. Use the reminder button, and keep this page as the study screen.</p>
      <button type="button" class="phone-secondary" data-phone-remind>Remind me to revise</button>
      <p class="note" id="phoneRemindNote"></p>
    </section>`;
  }

  function cardHtml() {
    const deck = dueCards(state.paper);
    if (!deck.length) return homeHtml();
    if (state.index >= deck.length) state.index = 0;
    const card = deck[state.index];
    const seen = known();
    return `<section class="phone-shell" id="topic-phone">
      <button type="button" class="text-link" data-phone-home>All papers</button>
      <p class="kicker">${paperName(state.paper)} · card ${state.index + 1} of ${deck.length}</p>
      <button type="button" class="phone-card ${state.flipped ? "flipped" : ""}" data-phone-flip>
        <span class="phone-card-kicker">${state.flipped ? "Answer" : "Tap to reveal"}</span>
        <strong>${state.flipped ? card.back : card.front}</strong>
        ${state.flipped ? `<em>Write: ${card.write}</em>` : `<span class="phone-hint">Say the answer before you tap.</span>`}
      </button>
      <div class="phone-actions">
        <button type="button" class="phone-secondary" data-phone-again>Again</button>
        <button type="button" class="phone-primary" data-phone-know>I know this</button>
      </div>
      <button type="button" class="text-link" data-phone-testtopic="${card.topicId}">Test this topic</button>
      <p class="note">${Object.keys(seen).length} cards marked known on this phone.</p>
    </section>`;
  }

  function testHtml() {
    const test = state.test;
    if (!test) return homeHtml();
    if (test.stage === "objective") {
      const q = test.objective[test.qi];
      if (!q) {
        test.stage = "subjective";
        test.qi = 0;
        return testHtml();
      }
      return `<section class="phone-shell" id="topic-phone">
        <p class="kicker">Objective · ${test.qi + 1} of ${test.objective.length}</p>
        <h1>${test.title}</h1>
        <p class="phone-q">${q.q}</p>
        <div class="phone-options">${q.options.map((opt, i) => `<button type="button" class="phone-option" data-phone-answer="${i}">${opt}</button>`).join("")}</div>
      </section>`;
    }
    if (test.stage === "subjective") {
      const q = test.subjective[test.qi];
      if (!q) return resultHtml();
      const revealed = test.reveal;
      return `<section class="phone-shell" id="topic-phone">
        <p class="kicker">Written answer · ${test.qi + 1} of ${test.subjective.length}</p>
        <h1>${test.title}</h1>
        <p class="phone-q">${q.q}</p>
        <textarea id="phoneWrite" rows="7" placeholder="Write the answer as you would in the hall.">${test.draft || ""}</textarea>
        ${revealed ? `<div class="check-body phone-model"><p><strong>Model answer</strong></p>${q.model}</div>
          <p class="note">Mark yourself honestly. A point counts only if your answer actually contained it.</p>
          <label><input type="checkbox" data-mark="def"> I stated the definition or the rule.</label>
          <label><input type="checkbox" data-mark="ing"> I gave the ingredients, grounds, or tests.</label>
          <label><input type="checkbox" data-mark="case"> I named the case or the article, with the holding.</label>
          <label><input type="checkbox" data-mark="close"> I closed with the conclusion the question asked for.</label>
          <button type="button" class="phone-primary" data-phone-mark>Save this written answer</button>`
        : `<button type="button" class="phone-primary" data-phone-reveal>Show the model answer</button>`}
      </section>`;
    }
    return resultHtml();
  }

  function resultHtml() {
    const test = state.test;
    const obj = test.objective.length ? Math.round((test.objScore / test.objective.length) * 100) : 0;
    const sub = test.subjective.length ? Math.round((test.subScore / (test.subjective.length * 4)) * 100) : 0;
    const score = test.subjective.length ? Math.round(obj * 0.5 + sub * 0.5) : obj;
    const result = g.LLBAssess.record(test.topicId || ("paper-" + test.paper), { score, obj, sub, title: test.title });
    const ready = score >= 80;
    return `<section class="phone-shell" id="topic-phone">
      <p class="kicker">Assessment</p>
      <h1>${score}%</h1>
      <p>Objective ${obj}%.${test.subjective.length ? " Written answers " + sub + "%." : ""}</p>
      <p class="lede">${g.LLBAssess.standing(result)}</p>
      ${test.misses.length ? `<h2>Revise these</h2><ul>${test.misses.map((m) => `<li>${m}</li>`).join("")}</ul>` : "<p>No objective miss.</p>"}
      ${ready && test.topicId ? `<button type="button" class="phone-primary" data-seal="${test.topicId}">Seal this topic</button>` : ""}
      ${test.topicId ? `<button type="button" class="phone-secondary" data-phone-testtopic="${test.topicId}">Test again</button>` : ""}
      <button type="button" class="text-link" data-phone-home>Back to cards</button>
    </section>`;
  }

  function startTopicTest(topicId) {
    const built = g.LLBAssess.build(topicId);
    if (!built) return;
    state.mode = "test";
    state.test = {
      topicId,
      paper: built.paperId,
      title: built.title,
      objective: built.objective,
      subjective: built.subjective,
      stage: built.objective.length ? "objective" : "subjective",
      qi: 0,
      objScore: 0,
      subScore: 0,
      misses: [],
      reveal: false,
      draft: ""
    };
  }

  function startPaperTest(paperId) {
    const paper = g.LLB.papers[paperId];
    const topics = (paper.topics || []).filter((t) => t.yield === "high").slice(0, 6);
    const objective = [];
    topics.forEach((t) => {
      const built = g.LLBAssess.build(t.id);
      if (built && built.objective[0]) objective.push(built.objective[0]);
    });
    state.mode = "test";
    state.paper = paperId;
    state.test = {
      topicId: "",
      paper: paperId,
      title: paper.short + " · mixed test",
      objective,
      subjective: [],
      stage: "objective",
      qi: 0,
      objScore: 0,
      subScore: 0,
      misses: [],
      reveal: false,
      draft: ""
    };
  }

  function render(id) {
    if (state.mode === "test") return testHtml();
    if (id && g.LLB.papers[id]) {
      state.paper = id;
      state.mode = "cards";
      return cardHtml();
    }
    if (state.mode === "cards" && state.paper) return cardHtml();
    state.mode = "home";
    return homeHtml();
  }

  function refresh() {
    const main = document.getElementById("main");
    if (main) main.innerHTML = render(state.paper && state.mode === "cards" ? state.paper : "");
  }

  function onClick(e) {
    const home = e.target.closest("[data-phone-home]");
    if (home) { state.mode = "home"; state.paper = ""; state.test = null; location.hash = "#/phone"; refresh(); return true; }
    const start = e.target.closest("[data-phone-start], [data-phone-paper]");
    if (start) {
      state.paper = start.getAttribute("data-phone-start") || start.getAttribute("data-phone-paper");
      state.mode = "cards";
      state.index = 0;
      state.flipped = false;
      location.hash = "#/phone/" + state.paper;
      refresh();
      return true;
    }
    if (e.target.closest("[data-phone-flip]")) { state.flipped = !state.flipped; refresh(); return true; }
    if (e.target.closest("[data-phone-again]")) { state.flipped = false; state.index += 1; refresh(); return true; }
    if (e.target.closest("[data-phone-know]")) {
      const deck = dueCards(state.paper);
      const card = deck[state.index];
      if (card) setKnown(card.id, true);
      state.flipped = false;
      refresh();
      return true;
    }
    const testTopic = e.target.closest("[data-phone-testtopic]");
    if (testTopic) { startTopicTest(testTopic.getAttribute("data-phone-testtopic")); refresh(); return true; }
    const testPaper = e.target.closest("[data-phone-testpaper]");
    if (testPaper) { startPaperTest(testPaper.getAttribute("data-phone-testpaper")); refresh(); return true; }
    const ans = e.target.closest("[data-phone-answer]");
    if (ans && state.test) {
      const q = state.test.objective[state.test.qi];
      const picked = Number(ans.getAttribute("data-phone-answer"));
      if (picked === q.answer) state.test.objScore += 1;
      else state.test.misses.push(q.why);
      state.test.qi += 1;
      refresh();
      return true;
    }
    if (e.target.closest("[data-phone-reveal]") && state.test) {
      const box = document.getElementById("phoneWrite");
      state.test.draft = box ? box.value : "";
      state.test.reveal = true;
      refresh();
      return true;
    }
    if (e.target.closest("[data-phone-mark]") && state.test) {
      const marks = [...document.querySelectorAll("[data-mark]")].filter((el) => el.checked).length;
      state.test.subScore += marks;
      state.test.qi += 1;
      state.test.reveal = false;
      state.test.draft = "";
      refresh();
      return true;
    }
    if (e.target.closest("[data-phone-remind]")) {
      remind();
      return true;
    }
    return false;
  }

  async function remind() {
    const note = document.getElementById("phoneRemindNote");
    if (!("Notification" in window)) {
      if (note) note.textContent = "This browser cannot show reminders. Keep #/phone on the home screen and open it when you have five minutes.";
      return;
    }
    const perm = await Notification.requestPermission();
    if (perm !== "granted") {
      if (note) note.textContent = "Reminder permission was not given. The card deck still works without it.";
      return;
    }
    const next = nextExam();
    new Notification("LL.B. revision", { body: "Open today’s cards. Next paper: " + next.label + ". Ten minutes is enough for one definition and one test." });
    if (note) note.textContent = "Reminder sent. Open this page again later today. A website cannot push a card while the phone is locked, unless the browser allows notifications and the page is installed.";
  }

  g.LLBPhone = { render, onClick, nextExam };
})(window);
