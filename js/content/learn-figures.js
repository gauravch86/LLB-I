/* Small picture-stories for the evolution rail. Inline drawings, real-size labels. */
(function (g) {
  g.LLB = g.LLB || {};

  function ico(kind, body) {
    return `<svg class="tl-ico tl-ico-${kind}" viewBox="0 0 64 64" aria-hidden="true">${body}</svg>`;
  }

  function person(kind) {
    const mouth = kind === "bad"
      ? `<path d="M26 23 Q32 19 38 23" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>`
      : kind === "fear"
      ? `<circle cx="32" cy="23" r="2.1" fill="currentColor"/>`
      : `<path d="M26 21 Q32 27 38 21" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>`;
    const eyes = kind === "fear"
      ? `<circle cx="27" cy="16" r="1.7" fill="currentColor"/><circle cx="37" cy="16" r="1.7" fill="currentColor"/><path d="M22 12 l5 2 M42 12 l-5 2" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>`
      : `<circle cx="27" cy="16" r="1.5" fill="currentColor"/><circle cx="37" cy="16" r="1.5" fill="currentColor"/>`;
    const arms = kind === "bad"
      ? `<path d="M32 36 H46" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><rect x="44" y="32.5" width="16" height="6" rx="1.2" fill="currentColor"/><rect x="44" y="38" width="5" height="9" rx="1" fill="currentColor"/>`
      : kind === "fear"
      ? `<path d="M32 36 H18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><rect x="4" y="31" width="16" height="11" rx="2" fill="var(--gold)" stroke="var(--gold)"/>`
      : `<path d="M18 36 H46" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>`;
    return ico(kind, `
      <circle cx="32" cy="16" r="10" fill="none" stroke="currentColor" stroke-width="2.2"/>
      ${eyes}${mouth}
      <path d="M32 26 V44 M32 44 L22 58 M32 44 L42 58" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      ${arms}
    `);
  }

  const icons = {
    scales: ico("gold", `<path d="M32 10 V50 M16 54 H48 M14 18 H50" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M14 18 L8 32 H20 Z M50 18 L44 32 H56 Z" fill="none" stroke="currentColor" stroke-width="2"/>`),
    book: ico("blue", `<path d="M10 14 H30 V52 H10 Z M34 14 H54 V52 H34 Z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16 24 H24 M16 32 H24 M40 24 H48 M40 32 H48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>`),
    act: ico("gold", `<rect x="16" y="8" width="32" height="46" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M22 20 H42 M22 28 H42 M22 36 H34" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="32" cy="46" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/>`),
    pages: ico("blue", `<rect x="14" y="12" width="26" height="34" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><rect x="24" y="18" width="26" height="34" rx="2" fill="var(--elev)" stroke="currentColor" stroke-width="2"/><path d="M30 30 H44 M30 38 H40" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>`),
    tree: ico("teal", `<rect x="28" y="36" width="8" height="16" fill="currentColor"/><circle cx="32" cy="24" r="14" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M22 22 H42 M26 16 H38" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>`),
    eye: ico("gold", `<path d="M6 32 Q32 12 58 32 Q32 52 6 32 Z" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="32" cy="32" r="7" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="32" cy="32" r="2.5" fill="currentColor"/>`),
    target: ico("gold", `<circle cx="32" cy="32" r="20" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="32" cy="32" r="12" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="32" cy="32" r="4" fill="currentColor"/>`),
    factory: ico("crimson", `<rect x="6" y="30" width="36" height="22" fill="none" stroke="currentColor" stroke-width="2"/><rect x="42" y="14" width="12" height="38" fill="none" stroke="currentColor" stroke-width="2"/><path d="M46 10 V14 M14 40 H22 M26 40 H34" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>`),
    court: ico("gold", `<path d="M8 28 H56 M32 28 V18 M18 18 H46" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M14 28 V48 M26 28 V48 M38 28 V48 M50 28 V48 M8 48 H56" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`),
    stamp: ico("muted", `<circle cx="32" cy="28" r="14" fill="none" stroke="currentColor" stroke-width="2"/><path d="M32 42 V56 M22 56 H42" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M18 18 L46 38" stroke="var(--crimson)" stroke-width="2.4"/>`),
    field: ico("teal", `<path d="M8 44 H56 M14 44 V28 H26 V44 M34 44 V22 H50 V44" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="20" cy="18" r="5" fill="var(--gold)"/>`),
    city: ico("blue", `<path d="M8 52 V28 H22 V52 M22 52 V16 H38 V52 M38 52 V24 H54 V52" fill="none" stroke="currentColor" stroke-width="2"/><path d="M14 34 H18 M28 24 H32 M44 32 H48" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>`),
    family: ico("teal", `<circle cx="22" cy="16" r="6" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="40" cy="18" r="5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M22 22 V36 M14 30 H28 M22 36 L16 50 M22 36 L28 50 M40 24 V38 M34 32 H46 M40 38 L34 50 M40 38 L46 50" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`),
    handshake: ico("gold", `<path d="M8 34 H24 L32 28 L40 34 H56" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M24 34 V42 H40 V34" fill="none" stroke="currentColor" stroke-width="2"/>`),
    link: ico("gold", `<circle cx="18" cy="32" r="8" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="46" cy="32" r="8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M26 32 H38" stroke="currentColor" stroke-width="2.2"/>`),
    wrench: ico("gold", `<path d="M40 14 a10 10 0 0 0-12 12 L12 42 l8 8 16-16 a10 10 0 0 0 12-12 l-8 6 -6-6 z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>`),
    judge: ico("gold", `<circle cx="32" cy="16" r="8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M18 28 H46 L40 52 H24 Z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M32 28 V18" stroke="currentColor" stroke-width="2"/>`),
    cross: ico("muted", `<circle cx="32" cy="32" r="18" fill="none" stroke="currentColor" stroke-width="2"/><path d="M22 22 L42 42 M42 22 L22 42" stroke="var(--crimson)" stroke-width="2.4" stroke-linecap="round"/>`)
  };

  function step(n, icon, title, line) {
    return `<div class="tl-step"><span class="tl-step-n">${n}</span>${icon}<b>${title}</b><small>${line}</small></div>`;
  }

  function actor(kind, title, line) {
    return `<div class="tl-actor">${person(kind)}<b>${title}</b><small>${line}</small></div>`;
  }

  function card(name, year, hook, scene, story) {
    return `<figure class="tl-fig">
      <div class="tl-fig-stamp"><span class="tl-fig-name">${name}</span><span class="tl-fig-year">${year}</span></div>
      <p class="tl-fig-hook">${hook}</p>
      <div class="tl-scene">${scene}</div>
      <figcaption><strong>Remember the picture.</strong> ${story}</figcaption>
    </figure>`;
  }

  const figures = {
    "Aristotle": card(
      "Aristotle",
      "c. 4th c. BCE",
      "Fair everywhere · or only here",
      `<div class="tl-cols">
        <div class="tl-col">${icons.scales}<b>Natural</b><small>Do not kill. Keep a promise. Almost any decent city would say this.</small></div>
        <div class="tl-col">${icons.city}<b>Conventional</b><small>Which side of the road. The tax rate. A local choice, not the test of fairness.</small></div>
      </div>`,
      "It is the 4th century BCE. Aristotle puts rules in two baskets. The scales are rules of fairness you would recognise almost anywhere. The city skyline is a local choice. Say it back: Aristotle, 4th century BCE, natural rules measure merely local ones."
    ),
    "Ulpian": card(
      "Ulpian",
      "c. 200 CE",
      "Honour · harm no one · each their due",
      `<div class="tl-flow">
        ${step("1", person("calm"), "Live honourably", "A steady character, not a mood.")}
        ${step("2", icons.cross, "Harm no one", "Do not injure the person next to you.")}
        ${step("3", icons.scales, "Each their due", "The cart to its owner. The lane to the neighbour.")}
      </div>`,
      "It is about 200 CE, in the Roman lawyers' book we read through Justinian. Ulpian draws three pictures, not a prince's order. Say it back: Ulpian, c. 200 CE, give each person what is theirs."
    ),
    "Thomas Aquinas": card(
      "Thomas Aquinas",
      "c. 1265–74",
      "A ladder of laws",
      `<div class="tl-pyramid" aria-hidden="true">
        <div class="tl-py tl-py-1">Eternal law <small>the top of his stack</small></div>
        <div class="tl-py tl-py-2">Natural law <small>life, family, living together</small></div>
        <div class="tl-py tl-py-3">Human law <small>what a city writes down</small></div>
        <div class="tl-py tl-py-4 tl-py-crack">Unjust rule <small>lex injusta — a cracked copy, not real law</small></div>
      </div>`,
      "It is about 1265–74. Aquinas stacks laws. A city rule belongs on the ladder only if it shares the fairness above it. The cracked bottom bar is the exam Latin: an unjust law is not really a law. That is a test, not permission to riot. Say it back: Aquinas, c. 1265–74, an unjust law is a corruption of law."
    ),
    "Jeremy Bentham": card(
      "Jeremy Bentham",
      "1789",
      "Count happiness · rights on stilts fall",
      `<div class="tl-cols">
        <div class="tl-col">${icons.scales}<b>Utility</b><small>More pleasure, less pain, for the greatest number.</small></div>
        <div class="tl-col tl-col-tilt">${icons.stamp}<b>Nonsense upon stilts</b><small>Grand “natural rights” with nothing holding them up.</small></div>
      </div>`,
      "It is 1789. Bentham's picture is a scale: whose pain, whose comfort, what adds up. The other picture is a sign on wobbly stilts, his name for rights you are not allowed to argue with. Say it back: Bentham, 1789, greatest happiness, and natural rights are nonsense upon stilts."
    ),
    "Friedrich Carl von Savigny": card(
      "Savigny",
      "1814",
      "Grows like a language",
      `<div class="tl-cols">
        <div class="tl-col">${icons.tree}<b>Custom, then jurists</b><small>Law grows the way a language grows. Roots first.</small></div>
        <div class="tl-col">${icons.stamp}<b>Not a code tonight</b><small>1814: do not drop a ready-made code on a people overnight.</small></div>
      </div>`,
      "It is 1814. Savigny draws a tree, not a rubber stamp. The people's shared habits — Volksgeist, their spirit of law — are the roots. A rushed code is the crossed stamp. Say it back: Savigny, 1814, law grows like language."
    ),
    "John Austin": card(
      "John Austin",
      "1832",
      "Order · fear · wallet",
      `<div class="tl-cast">
        ${actor("bad", "Man with a gun", "Gives the order: hand it over.")}
        <div class="tl-cast-mid"><span class="tl-cast-arrow">wallet</span><small>or else — the harm</small></div>
        ${actor("fear", "Afraid man", "Obeys because he is afraid.")}
      </div>`,
      "It is 1832. John Austin's picture of “law properly so called” is this scene. The order is the command. The fear of harm is the sanction. The person everyone habitually obeys, and who obeys no one, is the sovereign. A club rule or a moral rule has no gun from the State, so for him it is not law properly so called. Say it back: Austin, 1832, command plus sanction."
    ),
    "Karl Marx": card(
      "Karl Marx",
      "1859",
      "Who owns the tools, shapes the law",
      `<div class="tl-stack">
        <div class="tl-floor">${icons.court}<div><b>Superstructure</b><small>Law, courts, the language of “rights for all”.</small></div></div>
        <div class="tl-floor tl-floor-base">${icons.factory}<div><b>Base</b><small>How things are made, and who owns the kit. 1859.</small></div></div>
      </div>`,
      "It is 1859. Marx draws a building. The ground floor is the base: production, and who owns it. The upper floor is law. The ground floor shapes the upstairs, so a class interest can sound like a right for everyone. Say it back: Marx, 1859, law is superstructure."
    ),
    "Sir Henry Maine": card(
      "Sir Henry Maine",
      "1861",
      "Birth → bargain → protection returns",
      `<div class="tl-flow">
        ${step("1", icons.family, "Status", "Rights arrive with birth. Family, caste, clan.")}
        ${step("2", icons.handshake, "Contract", "Rights arrive by agreement. Ancient Law, 1861.")}
        ${step("3", icons.act, "Status returns", "Wage laws and rent laws protect the weaker side.")}
      </div>`,
      "It is 1861. Maine draws an arrow: from the family you were born into, to the bargain you sign. Then a third picture, because the story does not end: labour and rent laws bring a protective status back. Say it back: Maine, 1861, status to contract."
    ),
    "Rudolf von Ihering": card(
      "Rudolf von Ihering",
      "1877",
      "A purpose, and a fight",
      `<div class="tl-cols">
        <div class="tl-col">${icons.target}<b>Purpose (Zweck)</b><small>A theft law exists to protect property and keep the peace.</small></div>
        <div class="tl-col">${person("calm")}<b>Struggle (Kampf)</b><small>Landlord and tenant both pull. Law is the balance.</small></div>
      </div>`,
      "It is 1877. Ihering refuses the picture of law as a perfect crystal made in a library. One drawing is a target: law has a purpose. The other is a fight between interests. You are not handed rights for free. Say it back: Ihering, 1877, purpose plus struggle."
    ),
    "Thomas Erskine Holland": card(
      "T. E. Holland",
      "1880",
      "The eye sees the grammar",
      `<div class="tl-holland">
        ${icons.eye}
        <div class="tl-flow">
          ${step("1", person("calm"), "Person", "Who has the claim.")}
          ${step("2", icons.scales, "Right", "What they can claim.")}
          ${step("3", icons.act, "Duty", "What someone must do.")}
        </div>
      </div>`,
      "It is 1880. Holland's eye does not read one country's code. It sees the same three pieces in every law, the way grammar sees subject, verb, and object in every sentence. The punishment figure is contents. He does not study contents. Say it back: Holland, 1880, right, duty, person — the eye of law."
    ),
    "John Salmond": card(
      "John Salmond",
      "1902",
      "First principles the State recognises",
      `<div class="tl-board">
        <p class="tl-board-title">Science of first principles of civil law</p>
        <ul class="tl-board-list">
          <li>Right</li><li>Duty</li><li>Person</li><li>Property</li><li>Possession</li>
        </ul>
        <p class="tl-board-seal">State seal · recognised in court · 1902</p>
      </div>`,
      "It is 1902. Salmond writes a classroom board, not a life of the sovereign. “Civil law” here means the State's law, not “civil as against criminal.” Only what the State recognises in court goes on the board. Say it back: Salmond, 1902, first principles of civil law."
    ),
    "Rudolf Stammler": card(
      "Rudolf Stammler",
      "1902",
      "Same frame · picture inside changes",
      `<div class="tl-frame">
        <p class="tl-frame-label">Form stays: be just</p>
        <div class="tl-cols">
          <div class="tl-col"><b>1800</b><small>In that society, “just” may mean protect landlords.</small></div>
          <div class="tl-col"><b>1900</b><small>In a factory society, “just” may mean protect workers.</small></div>
        </div>
      </div>`,
      "It is 1902. Stammler draws a frame that does not change, and a picture inside that does. The frame is “aim at a just community.” The picture is the actual rule. He is not handing you a medieval rulebook and calling it eternal. Say it back: Stammler, 1902, natural law with a variable content."
    ),
    "John Chipman Gray": card(
      "John Chipman Gray",
      "1909",
      "The book is a source · the court speaks the law",
      `<div class="tl-flow">
        ${step("1", icons.book, "Statute", "Raw material. A source, not yet the law.")}
        ${step("2", icons.judge, "The court", "Applies it. Now you can rely on a rule.")}
        ${step("3", person("calm"), "What you can count on", "Until then, a worker is still guessing.")}
      </div>`,
      "It is 1909. Gray's picture is a book walking into a court. The Act says “no dismissal without notice,” but “notice” for a probationer is still a guess until a court says so. Do not turn this into “Indian statutes are not law.” Say the limit, and say it back: Gray, 1909, courts lay down the law."
    ),
    "Josef Kohler": card(
      "Josef Kohler",
      "1909",
      "Do not freeze the past · culture moves",
      `<div class="tl-flow">
        ${step("1", icons.field, "Then", "A family field. “Do not split the land.”")}
        ${step("2", icons.city, "Later", "A city. Shares, leases, new duties.")}
        ${step("3", icons.stamp, "Not Savigny", "He loved old custom. Kohler will not freeze it.")}
      </div>`,
      "It is 1909. Kohler draws an arrow forward, not a museum. Jural postulates are the basic assumptions a civilisation lives by — protect property, keep contracts, harm no one — and they grow when the culture grows. Say it back: Kohler, 1909, law moves forward with culture."
    ),
    "Léon Duguit": card(
      "Léon Duguit",
      "c. 1908–19",
      "People need each other",
      `<div class="tl-flow">
        ${step("1", person("calm"), "Baker", "Needs the doctor.")}
        ${step("2", person("calm"), "Doctor", "Needs the driver.")}
        ${step("3", icons.link, "Solidarity", "Law is the duty that mutual need creates.")}
      </div>`,
      "It is about 1908–19. Duguit draws three people who cannot live alone, not a king above society and not a right you own like a pen. Property, in his picture, is a job you do for others. Even the government is under that duty. Say it back: Duguit, social solidarity, property is a function."
    ),
    "Roscoe Pound": card(
      "Roscoe Pound",
      "c. 1922",
      "Rank the wants · less friction",
      `<div class="tl-flow">
        ${step("1", person("calm"), "Individual", "Body, name, property, contract.")}
        ${step("2", icons.court, "Public", "Claims of the State itself.")}
        ${step("3", icons.factory, "Social", "Safety, family, resources, work.")}
        ${step("4", icons.wrench, "Engineering", "As many wants as possible, as little waste.")}
      </div>`,
      "It is about 1922. Pound's picture is a workshop, not a portrait of definitions. A factory wants to run. A lane wants sleep. He asks which mix wastes least. Say it back: Pound, c. 1922, law is social engineering."
    ),
    "C.K. Allen": card(
      "C.K. Allen",
      "1927",
      "Four ways law is made",
      `<div class="tl-flow">
        ${step("1", icons.link, "Custom", "People already treat it as binding.")}
        ${step("2", icons.pages, "Precedent", "A later court follows an earlier decision.")}
        ${step("3", icons.act, "Legislation", "An Act, made on purpose and dated.")}
        ${step("4", icons.scales, "Equity", "Fairness that grew beside the strict rule.")}
      </div>`,
      "It is 1927, Law in the Making. Allen's picture is four icons in a row, one path, not Austin's single man with a gun. When the question is “where does law come from?”, walk the four. Say it back: Allen, 1927, custom, precedent, legislation, equity."
    ),
    "American Realists (Holmes / Llewellyn / Frank)": card(
      "American Realists",
      "c. 1897–1940",
      "The book · and Monday's court",
      `<div class="tl-cols">
        <div class="tl-col">${icons.book}<b>Law in books</b><small>Holmes, 1897: the “bad man” ignores the sermon. He asks what they will do to him.</small></div>
        <div class="tl-col">${icons.judge}<b>Law in action</b><small>Llewellyn: the paper can be read two ways. Frank: the facts wobble.</small></div>
      </div>`,
      "The card spans about 1897 to 1940 because Holmes plants the seed and the group is taught later. The picture is a closed book beside what a judge does on a Monday. Same bail section, two Mondays, two different sureties. Say it back: Realists, law in action, not law in books."
    ),
    "Hans Kelsen": card(
      "Hans Kelsen",
      "1934",
      "A pyramid · the tip is only assumed",
      `<div class="tl-pyramid">
        <div class="tl-py tl-py-1">Grundnorm <small>assumed: the first constitution ought to be obeyed</small></div>
        <div class="tl-py tl-py-2">Constitution <small>authorises the Act</small></div>
        <div class="tl-py tl-py-3">Act <small>authorises the bye-law</small></div>
        <div class="tl-py tl-py-4">Bye-law · challan <small>valid because it sits in the chain — not because it is fair</small></div>
      </div>`,
      "It is 1934. Kelsen's picture is a pyramid. The wide bottom is the many small rules. Each is allowed by the one above. The tip is dashed on purpose: the Grundnorm is an assumption, not a document, and not a proof that the law is just. Do not say the Grundnorm is the Constitution, and do not say it is the Vedas. Say it back: Kelsen, 1934, validity is the chain, up to an assumed basic norm."
    ),
    "H.L.A. Hart": card(
      "H.L.A. Hart",
      "1961",
      "Duty rules + rules about rules",
      `<div class="tl-cols">
        <div class="tl-col">${person("calm")}<b>Primary rules</b><small>Do not steal. Do not kill. Duties.</small></div>
        <div class="tl-col">
          <b>Secondary rules</b>
          <small>Recognition — which rules count.</small>
          <small>Change — who may make or cancel a law.</small>
          <small>Adjudication — who decides a breach.</small>
        </div>
      </div>
      <div class="tl-cast tl-cast-mini">
        ${actor("bad", "Being obliged", "Wallet, because of the gun. Fear only.")}
        ${actor("calm", "Having an obligation", "The rule is accepted as the standard. 1961.")}
      </div>`,
      "It is 1961, The Concept of Law. Hart draws two pictures. Austin's man with a gun shows being forced. Hart's second picture shows officials who accept a test for what counts as law. A will is a recipe, not a threat: miss the signatures and there is no will. You did not “disobey.” Say it back: Hart, 1961, primary rules plus recognition, change, and adjudication."
    )
  };

  g.LLB.memoryFigure = function (name) {
    return figures[name] || "";
  };
})(window);
