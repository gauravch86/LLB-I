/* Topic assessment: objective questions, written answers, and a seal recommendation. */
(function (g) {
  const STORE = "llb1-assess-v1";

  function load() {
    try { return JSON.parse(localStorage.getItem(STORE) || "{}"); }
    catch { return {}; }
  }
  function save(data) { localStorage.setItem(STORE, JSON.stringify(data)); }

  function papers() {
    return (g.LLB && g.LLB.papers) || {};
  }

  function findTopic(topicId) {
    for (const paper of Object.values(papers())) {
      const topic = (paper.topics || []).find((t) => t.id === topicId);
      if (topic) return { paper, topic };
    }
    return null;
  }

  function hashSeed(text) {
    let h = 2166136261;
    for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
    return h >>> 0;
  }

  function shuffle(list, seed) {
    const arr = list.slice();
    let s = seed || 1;
    for (let i = arr.length - 1; i > 0; i--) {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      const j = s % (i + 1);
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function plain(html) {
    return String(html || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  }

  function clip(text, n) {
    const t = plain(text);
    return t.length > n ? t.slice(0, n - 1).trim() + "…" : t;
  }

  function paperCases(paper) {
    const out = [];
    (paper.topics || []).forEach((topic) => {
      (topic.cases || []).forEach((c) => {
        if (c && c.name && c.point) out.push({ topicId: topic.id, name: c.name, point: c.point });
      });
    });
    return out;
  }

  function build(topicId) {
    const found = findTopic(topicId);
    if (!found) return null;
    const { paper, topic } = found;
    const seed = hashSeed(topicId);
    const objective = [];
    const others = paperCases(paper).filter((c) => c.topicId !== topic.id);
    (topic.cases || []).slice(0, 3).forEach((c, idx) => {
      if (!c.point) return;
      const distractors = shuffle(others, seed + idx).slice(0, 3).map((d) => d.point);
      if (distractors.length < 3) return;
      const options = shuffle([c.point, ...distractors], seed + idx + 9);
      objective.push({
        id: topic.id + "-case-" + idx,
        q: "Which line correctly states why " + c.name + " is cited?",
        options,
        answer: options.indexOf(c.point),
        why: c.name + ": " + c.point
      });
    });
    const rival = shuffle((paper.topics || []).filter((t) => t.id !== topic.id && t.summary), seed + 3).slice(0, 3);
    if (topic.summary && rival.length === 3) {
      const options = shuffle([topic.summary, ...rival.map((t) => t.summary)], seed + 11);
      objective.push({
        id: topic.id + "-summary",
        q: "Which statement is the correct short account of this topic: " + topic.title + "?",
        options: options.map((o) => clip(o, 220)),
        answer: options.indexOf(topic.summary),
        why: topic.summary
      });
    }
    const answers = (g.LLBSealAnswers && g.LLBSealAnswers[topic.id]) || [];
    const subjective = (topic.check || []).slice(0, 3).map((q, i) => ({
      id: topic.id + "-write-" + i,
      q: "Write the hall answer for this point: " + q,
      model: answers[i] || "<p>" + (topic.summary || "") + "</p>",
      keys: keyTerms(answers[i] || topic.summary || "")
    }));
    return { topicId, paperId: paper.id, title: topic.title, objective, subjective };
  }

  function keyTerms(html) {
    const text = plain(html);
    const words = text.match(/[A-Z][A-Za-z.'’-]{3,}|Article \d+[A-Z]?|section \d+[A-Z]?|BNS \d+/g) || [];
    const uniq = [];
    words.forEach((w) => { if (!uniq.includes(w) && uniq.length < 8) uniq.push(w); });
    return uniq;
  }

  function coverage(answer, keys) {
    const text = String(answer || "").toLowerCase();
    const hit = keys.filter((k) => text.includes(String(k).toLowerCase()));
    return { hit, miss: keys.filter((k) => !hit.includes(k)), ratio: keys.length ? hit.length / keys.length : 0 };
  }

  function record(topicId, result) {
    const all = load();
    all[topicId] = { ...result, at: Date.now() };
    save(all);
    return all[topicId];
  }

  function last(topicId) { return load()[topicId] || null; }

  function standing(result) {
    if (!result) return "No assessment yet.";
    if (result.score >= 80) return "Ready to seal. You scored " + result.score + "%.";
    if (result.score >= 60) return "Almost there. You scored " + result.score + "%. Revise the missed points, then test again.";
    return "Not ready to seal. You scored " + result.score + "%. Read the card, then take the test again.";
  }

  const web = { topicId: "", stage: "idle", qi: 0, objScore: 0, subScore: 0, misses: [], reveal: false, draft: "", built: null };

  function panelHtml(topicId) {
    const prev = last(topicId);
    if (web.topicId !== topicId || web.stage === "idle") {
      return `<section class="assess-panel" data-assess-panel="${topicId}">
        <h2 class="section-title">Assess this topic</h2>
        <p class="note">Take an objective test, then write the seal points. The score says whether this topic is ready to seal. 80% is the line.</p>
        ${prev ? `<p class="assess-last">${standing(prev)}</p>` : ""}
        <button type="button" class="phone-primary" data-assess-start="${topicId}">Start the assessment</button>
      </section>`;
    }
    const built = web.built;
    if (web.stage === "objective") {
      const q = built.objective[web.qi];
      if (!q) { web.stage = "subjective"; web.qi = 0; return panelHtml(topicId); }
      return `<section class="assess-panel" data-assess-panel="${topicId}">
        <h2 class="section-title">Objective · ${web.qi + 1} of ${built.objective.length}</h2>
        <p class="phone-q">${q.q}</p>
        <div class="phone-options">${q.options.map((opt, i) => `<button type="button" class="phone-option" data-assess-answer="${i}">${opt}</button>`).join("")}</div>
      </section>`;
    }
    if (web.stage === "subjective") {
      const q = built.subjective[web.qi];
      if (!q) return resultHtml(topicId);
      return `<section class="assess-panel" data-assess-panel="${topicId}">
        <h2 class="section-title">Written answer · ${web.qi + 1} of ${built.subjective.length}</h2>
        <p class="phone-q">${q.q}</p>
        <textarea id="assessWrite" rows="7" placeholder="Write the answer as you would in the hall.">${web.draft || ""}</textarea>
        ${web.reveal ? `<div class="check-body"><p><strong>Model answer</strong></p>${q.model}</div>
          <p class="note">Mark a point only if your written answer actually contained it.</p>
          <label><input type="checkbox" data-assess-mark="def"> I stated the definition or the rule.</label>
          <label><input type="checkbox" data-assess-mark="ing"> I gave the ingredients, grounds, or tests.</label>
          <label><input type="checkbox" data-assess-mark="case"> I named the case or the article, with the holding.</label>
          <label><input type="checkbox" data-assess-mark="close"> I closed with the conclusion.</label>
          <button type="button" class="phone-primary" data-assess-save>Save this written answer</button>`
        : `<button type="button" class="phone-primary" data-assess-reveal>Show the model answer</button>`}
      </section>`;
    }
    return resultHtml(topicId);
  }

  function resultHtml(topicId) {
    const built = web.built;
    const obj = built.objective.length ? Math.round((web.objScore / built.objective.length) * 100) : 0;
    const sub = built.subjective.length ? Math.round((web.subScore / (built.subjective.length * 4)) * 100) : 0;
    const score = Math.round((built.objective.length ? obj : sub) * (built.objective.length && built.subjective.length ? 0.5 : 1) + (built.objective.length && built.subjective.length ? sub * 0.5 : 0));
    const result = record(topicId, { score, obj, sub, title: built.title });
    web.stage = "done";
    return `<section class="assess-panel" data-assess-panel="${topicId}">
      <h2 class="section-title">Where you stand</h2>
      <p class="assess-score">${score}%</p>
      <p>Objective ${obj}%. Written answers ${sub}%.</p>
      <p>${standing(result)}</p>
      ${web.misses.length ? `<ul>${web.misses.map((m) => `<li>${m}</li>`).join("")}</ul>` : "<p>No objective miss.</p>"}
      ${score >= 80 ? `<button type="button" class="seal-btn" data-seal="${topicId}">Seal this topic</button>` : `<p class="note">Do not seal yet. Open the seal checklist, rewrite the missed points, and take the assessment again.</p>`}
      <button type="button" class="phone-secondary" data-assess-start="${topicId}">Test again</button>
    </section>`;
  }

  function refreshPanel(topicId) {
    const panel = document.querySelector(`[data-assess-panel="${topicId}"]`);
    if (panel) panel.outerHTML = panelHtml(topicId);
  }

  function onClick(e) {
    const start = e.target.closest("[data-assess-start]");
    if (start) {
      const topicId = start.getAttribute("data-assess-start");
      const built = build(topicId);
      web.topicId = topicId;
      web.built = built;
      web.stage = built.objective.length ? "objective" : "subjective";
      web.qi = 0;
      web.objScore = 0;
      web.subScore = 0;
      web.misses = [];
      web.reveal = false;
      web.draft = "";
      refreshPanel(topicId);
      return true;
    }
    const ans = e.target.closest("[data-assess-answer]");
    if (ans && web.built) {
      const q = web.built.objective[web.qi];
      const picked = Number(ans.getAttribute("data-assess-answer"));
      if (picked === q.answer) web.objScore += 1;
      else web.misses.push(q.why);
      web.qi += 1;
      refreshPanel(web.topicId);
      return true;
    }
    if (e.target.closest("[data-assess-reveal]")) {
      const box = document.getElementById("assessWrite");
      web.draft = box ? box.value : "";
      web.reveal = true;
      refreshPanel(web.topicId);
      return true;
    }
    if (e.target.closest("[data-assess-save]")) {
      web.subScore += [...document.querySelectorAll("[data-assess-mark]")].filter((el) => el.checked).length;
      web.qi += 1;
      web.reveal = false;
      web.draft = "";
      refreshPanel(web.topicId);
      return true;
    }
    return false;
  }

  g.LLBAssess = { build, coverage, record, last, standing, plain, findTopic, panelHtml, onClick };
})(window);

