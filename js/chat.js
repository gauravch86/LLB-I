/* Study chatbot. Answers from the portal first, then from Wikipedia if the portal is thin. */
(function () {
  const STOP = new Set(["what", "is", "the", "this", "that", "in", "definition", "please", "explain", "tell", "me", "about", "a", "an", "of", "to", "and", "or", "for", "on", "with", "how", "why", "does", "do", "can", "you", "i"]);
  const REQUESTS = "llb1-change-requests-v1";

  function plain(html) {
    return String(html || "")
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/&amp;/g, "&")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/\s+/g, " ")
      .trim();
  }

  function terms(query) {
    return query.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 2 && !STOP.has(w));
  }

  function clip(text, n) {
    const t = plain(text);
    if (t.length <= n) return t;
    const cut = t.slice(0, n);
    const stop = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("; "));
    return (stop > 180 ? cut.slice(0, stop + 1) : cut).trim() + "…";
  }

  function buildIndex() {
    const rows = [];
    const papers = (window.LLB && window.LLB.papers) || {};
    Object.values(papers).forEach((paper) => {
      (paper.topics || []).forEach((topic) => {
        const hall = topic.hall || "";
        const study = window.LLBConstitutionStudy && window.LLBConstitutionStudy[topic.id];
        const seals = (window.LLBSealAnswers && window.LLBSealAnswers[topic.id]) || [];
        const text = [
          topic.title,
          topic.summary,
          plain(topic.explainer),
          plain(hall),
          study ? [].concat(study.definitions || [], study.explain || [], study.cases || []).join(" ") : "",
          seals.map(plain).join(" "),
          (topic.cases || []).map((c) => [c.name, c.point].filter(Boolean).join(": ")).join(" ")
        ].join(" ");
        rows.push({
          title: topic.title,
          text,
          paper: paper.id,
          topicId: topic.id,
          kind: "topic"
        });
      });
    });
    if (window.LLBArticles && window.LLBArticles.rows) {
      window.LLBArticles.rows.forEach((row) => {
        rows.push({
          title: "Article " + row.no,
          text: "Article " + row.no + ". " + row.line + " " + row.detail,
          paper: "k1002",
          topicId: "c-articles",
          kind: "article"
        });
      });
    }
    (window.LLBPhoneCards || []).forEach((card) => {
      rows.push({
        title: card.front,
        text: card.front + " " + card.back + " " + card.write,
        paper: card.paper,
        topicId: card.topicId,
        kind: "card"
      });
    });
    return rows;
  }

  let INDEX = null;
  function index() {
    if (!INDEX) INDEX = buildIndex();
    return INDEX;
  }

  function score(entry, query, words) {
    const title = entry.title.toLowerCase();
    const hay = (entry.title + " " + entry.text).toLowerCase();
    let s = 0;
    if (hay.includes(query)) s += 14;
    words.forEach((word) => {
      if (title.includes(word)) s += 6;
      else if (hay.includes(word)) s += 2;
    });
    if (words.length && words.every((word) => hay.includes(word))) s += 10;
    if (entry.kind === "article" && words.some((word) => hay.includes(word))) s += 4;
    return s;
  }

  function searchPortal(query) {
    const words = terms(query);
    const q = query.toLowerCase().trim();
    return index()
      .map((entry) => ({ entry, score: score(entry, q, words) }))
      .filter((hit) => hit.score >= 8)
      .sort((a, b) => b.score - a.score)
      .slice(0, 4);
  }

  function sentences(text) {
    return plain(text).split(/(?<=[.!?])\s+/).map((part) => part.trim()).filter((part) => part.length > 30);
  }

  function passages(text, words) {
    const rare = words.filter((word) => word.length >= 6);
    const ranked = sentences(text)
      .map((sentence) => ({ sentence, hits: words.filter((word) => sentence.toLowerCase().includes(word)).length }))
      .filter((item) => item.hits && (!rare.length || rare.some((word) => item.sentence.toLowerCase().includes(word))))
      .sort((a, b) => b.hits - a.hits || b.sentence.length - a.sentence.length);
    const picked = [];
    ranked.forEach((item) => {
      if (picked.length < 3 && !picked.includes(item.sentence)) picked.push(item.sentence);
    });
    return picked;
  }

  function answerFromPortal(query) {
    const hits = searchPortal(query);
    if (!hits.length) return null;
    const words = terms(query);
    const best = hits[0].entry;
    const found = passages(best.text, words);
    const lead = found.length ? found.join(" ") : clip(best.text, 900);
    const rare = words.filter((word) => word.length >= 6);
    const others = hits.slice(1).map((hit) => hit.entry).filter((entry) => {
      if (!rare.length) return true;
      const hay = (entry.title + " " + entry.text).toLowerCase();
      return rare.some((word) => hay.includes(word));
    });
    return { best, lead: clip(lead, 900).replace(/\s+\./g, "."), others, score: hits[0].score };
  }

  function keyTerms(query) {
    const drop = new Set(["wrote", "write", "indian", "constitution", "india", "who", "whom", "whose", "label", "question", "called", "said"]);
    const words = terms(query).filter((word) => !drop.has(word));
    return words.length ? words : terms(query);
  }

  function relevant(query, title, extract) {
    const keys = keyTerms(query);
    if (!keys.length) return false;
    const hay = (title + " " + extract).toLowerCase();
    const rare = keys.filter((word) => word.length >= 5);
    const needed = rare.length ? rare : keys;
    return needed.some((word) => hay.includes(word));
  }

  async function wikiSearch(query) {
    const url = "https://en.wikipedia.org/w/api.php?action=query&list=search&srlimit=6&format=json&origin=*&srsearch=" + encodeURIComponent(query);
    const res = await fetch(url);
    if (!res.ok) throw new Error("Web search failed");
    const data = await res.json();
    return ((data.query && data.query.search) || []).map((hit) => hit.title);
  }

  async function wikiExtract(title) {
    const page = await fetch("https://en.wikipedia.org/w/api.php?action=query&prop=extracts&exintro=1&explaintext=1&redirects=1&format=json&origin=*&titles=" + encodeURIComponent(title));
    if (!page.ok) throw new Error("Web search failed");
    const body = await page.json();
    const first = body && body.query && body.query.pages && Object.values(body.query.pages)[0];
    if (!first || !first.extract) return null;
    return { title: first.title, extract: first.extract };
  }

  async function searchWeb(query) {
    const words = keyTerms(query);
    const attempts = [query, words.join(" ") + " constitution", words.join(" ")].filter((item, i, all) => item && item.trim() && all.indexOf(item) === i);
    for (const attempt of attempts) {
      const titles = await wikiSearch(attempt);
      for (const title of titles) {
        const page = await wikiExtract(title);
        if (!page || !relevant(query, page.title, page.extract)) continue;
        if (/^(?:\w[\w\s.'-]* )?(?:refers to:|may refer to:|is a surname)/i.test(page.extract) || /notable people with the surname/i.test(page.extract)) continue;
        const matched = passages(page.extract, words);
        const extract = matched.length ? matched.join(" ") : page.extract;
        if (!relevant(query, page.title, extract)) continue;
        return {
          title: page.title,
          extract: clip(extract, 900),
          url: "https://en.wikipedia.org/wiki/" + encodeURIComponent(page.title.replace(/ /g, "_"))
        };
      }
    }
    return null;
  }

  function linkFor(entry) {
    if (!entry.paper || !entry.topicId) return "";
    return "#/" + entry.paper + "/" + entry.topicId;
  }

  function escapeHtml(text) {
    return String(text || "").replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  }

  function mount() {
    if (document.getElementById("chatFab")) return;
    const fab = document.createElement("button");
    fab.type = "button";
    fab.id = "chatFab";
    fab.className = "chat-fab";
    fab.textContent = "Ask";
    const panel = document.createElement("section");
    panel.id = "chatPanel";
    panel.className = "chat-panel";
    panel.hidden = true;
    panel.innerHTML = `
      <header class="chat-head">
        <strong>Ask the portal</strong>
        <button type="button" class="icon-btn" id="chatClose" aria-label="Close chat">Close</button>
      </header>
      <div class="chat-log" id="chatLog"></div>
      <form class="chat-form" id="chatForm">
        <input id="chatInput" type="text" autocomplete="off" placeholder="Ask a question, e.g. What is the Seventh Schedule?" />
        <button type="submit" class="phone-primary">Ask</button>
      </form>
      <div class="chat-tools">
        <button type="button" class="text-link" id="chatWeb">Search the web for this question</button>
        <button type="button" class="text-link" id="chatChange">Request a portal change</button>
      </div>
      <form class="chat-change" id="chatChangeForm" hidden>
        <label for="chatChangeText">What should change on the portal?</label>
        <textarea id="chatChangeText" rows="3" placeholder="Example: Add the three lists of the Seventh Schedule to the phone cards."></textarea>
        <button type="submit" class="phone-secondary">Open a GitHub issue</button>
      </form>`;
    document.body.appendChild(fab);
    document.body.appendChild(panel);

    const log = panel.querySelector("#chatLog");
    const input = panel.querySelector("#chatInput");

    function add(html, who) {
      const item = document.createElement("div");
      item.className = "chat-msg " + who;
      item.innerHTML = html;
      log.appendChild(item);
      item.scrollIntoView({ block: "start" });
    }

    function welcome() {
      if (log.childElementCount) return;
      add("<p>Ask a study question. I search this portal first and answer from the notes. If the portal is thin, I can search Wikipedia. A change request opens a GitHub issue. This public page cannot start a Cursor agent, because that would need a private key.</p>", "bot");
    }

    function renderPortal(query, found) {
      const href = linkFor(found.best);
      const more = found.others.map((entry) => {
        const link = linkFor(entry);
        return `<li>${link ? `<a href="${link}">${escapeHtml(entry.title)}</a>` : escapeHtml(entry.title)}</li>`;
      }).join("");
      add(`<p>${escapeHtml(found.lead)}</p>
        <p class="chat-source">From the portal: ${href ? `<a href="${href}">${escapeHtml(found.best.title)}</a>` : escapeHtml(found.best.title)}</p>
        ${more ? `<p class="chat-source">Also on the portal:</p><ul>${more}</ul>` : ""}
        <p class="chat-source">If this is not enough, use Search the web.</p>`, "bot");
    }

    async function ask(query, forceWeb) {
      const q = query.trim();
      if (!q) return;
      add("<p>" + escapeHtml(q) + "</p>", "me");
      const found = forceWeb ? null : answerFromPortal(q);
      if (found && found.score >= 16) {
        renderPortal(q, found);
        return;
      }
      if (found) renderPortal(q, found);
      add("<p>Searching the web…</p>", "bot");
      try {
        const web = await searchWeb(q);
        if (!web) {
          add("<p>The web search did not find a page that matches this question. I will not show an unrelated page. Try the name in full, for example K.C. Wheare, or open the topic from the sidebar.</p>", "bot");
          return;
        }
        add(`<p>${escapeHtml(web.extract)}</p>
          <p class="chat-source">From Wikipedia, outside the portal: <a href="${web.url}" target="_blank" rel="noopener">${escapeHtml(web.title)}</a>. Check it against the bare Act before you write it in the hall.</p>`, "bot");
      } catch (err) {
        add("<p>The web search could not be reached. The portal answer above is the one to use if it appeared.</p>", "bot");
      }
    }

    function toggle(open) {
      panel.hidden = open === undefined ? !panel.hidden : !open;
      if (!panel.hidden) {
        welcome();
        input.focus();
      }
    }
    fab.addEventListener("click", () => toggle());
    const topAsk = document.getElementById("chatOpen");
    if (topAsk) topAsk.addEventListener("click", () => toggle(true));
    panel.querySelector("#chatClose").addEventListener("click", () => { panel.hidden = true; });
    panel.querySelector("#chatForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const q = input.value;
      input.value = "";
      ask(q, false);
    });
    panel.querySelector("#chatWeb").addEventListener("click", () => {
      const q = input.value.trim() || (log.querySelector(".chat-msg.me p") && [...log.querySelectorAll(".chat-msg.me p")].pop().textContent) || "";
      if (!q) {
        add("<p>Type the question first, then search the web.</p>", "bot");
        return;
      }
      ask(q, true);
    });
    panel.querySelector("#chatChange").addEventListener("click", () => {
      panel.querySelector("#chatChangeForm").hidden = false;
    });
    panel.querySelector("#chatChangeForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const text = panel.querySelector("#chatChangeText").value.trim();
      if (!text) return;
      const saved = JSON.parse(localStorage.getItem(REQUESTS) || "[]");
      saved.unshift({ text, at: new Date().toISOString() });
      localStorage.setItem(REQUESTS, JSON.stringify(saved.slice(0, 30)));
      const url = "https://github.com/gauravch86/LLB-I/issues/new?title=" + encodeURIComponent("Portal change: " + text.slice(0, 72)) + "&body=" + encodeURIComponent(text + "\n\nAsked from the study portal.");
      window.open(url, "_blank", "noopener");
      add("<p>The change request is saved on this phone or computer, and a GitHub issue form is open. Submit that issue so the change is recorded. This page cannot edit the portal by itself.</p>", "bot");
    });
  }

  window.LLBChat = { searchPortal, answerFromPortal, searchWeb, mount };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();
