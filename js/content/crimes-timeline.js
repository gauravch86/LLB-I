/* Crimes timeline: from Macaulay’s draft to the Sanhita, and the sections to cite. */
(function (g) {
  const evolution = [
    { year: "1833", line: "Charter Act. One legislature for British India, and a Law Member on the Governor-General’s Council.", caseName: "Thomas Babington Macaulay became the first Law Member." },
    { year: "1834", line: "First Indian Law Commission appointed, with Macaulay as chairman.", caseName: "Other members: J. M. Macleod, G. W. Anderson and F. Millett." },
    { year: "1837", line: "Draft Penal Code submitted. This is the foundation of the later Code.", caseName: "Textbooks call the Code Macaulay’s Code for this reason. The draft was not yet law." },
    { year: "1860", line: "Indian Penal Code enacted on 6 October 1860, as Act 45 of 1860.", caseName: "Barnes Peacock led the final revision. Macaulay had died in December 1859." },
    { year: "1862", line: "The Code came into force on 1 January 1862.", caseName: "One code replaced the scattered criminal laws of British India." },
    { year: "1870", line: "Section 124A, sedition, inserted. It was not in the Code as enacted in 1860.", caseName: "James Fitzjames Stephen, Law Member. Act 27 of 1870." },
    { year: "1898", line: "Section 124A replaced. Hatred or contempt of the Government was added.", caseName: "Indian Penal Code (Amendment) Act, 1898." },
    { year: "1922", line: "Mahatma Gandhi tried for sedition. He pleaded guilty and was sentenced.", caseName: "Use only as history of how wide section 124A was used." },
    { year: "1962", line: "Supreme Court upheld section 124A, but only for speech that incites violence or tends to public disorder.", caseName: "Kedar Nath Singh v State of Bihar. His appeal was dismissed." },
    { year: "1983", line: "Section 498A inserted. Cruelty by the husband or his relatives became a specific offence.", caseName: "Criminal Law (Second Amendment) Act, 1983. Now BNS sections 85 and 86." },
    { year: "1986", line: "Section 304B inserted. Dowry death became a separate offence.", caseName: "Now BNS section 80. Kans Raj; Satbir Singh." },
    { year: "2013", line: "Criminal Law (Amendment) Act, after the December 2012 Delhi case. Sexual offences were widened.", caseName: "Sections 354A to 354D were added: harassment, assault to disrobe, voyeurism, stalking." },
    { year: "2018", line: "Section 497, adultery, struck down as unconstitutional.", caseName: "Joseph Shine v Union of India, 27 September 2018. Adultery may still be a ground for divorce." },
    { year: "2018", line: "Death penalty provided for rape of a girl under twelve.", caseName: "Criminal Law (Amendment) Act, 2018." },
    { year: "2023", line: "Bharatiya Nyaya Sanhita enacted. Amit Shah introduced the Bills. President Droupadi Murmu gave assent on 25 December 2023.", caseName: "Act 45 of 2023. The revised Bill was passed by Parliament in December 2023." },
    { year: "2024", line: "The Sanhita came into force on 1 July 2024, and the Indian Penal Code was repealed.", caseName: "Write BNS numbers first. Put the IPC number in brackets." }
  ];

  const sections = [
    ["3(5)", "Common intention. When several persons do a criminal act in furtherance of the common intention of all, each is liable as if he had done it alone. Old IPC 34.", "Barendra Kumar Ghosh. Mehboob Shah: similar intention is not common intention."],
    ["4", "Punishments: death, imprisonment for life, imprisonment, forfeiture, fine, and community service.", "Community service is a BNS addition. Name it in a short note on punishments."],
    ["14–17", "Mistake of fact, and acts done by a person bound by law or justified by law. Old IPC 76 to 79.", "A mistake of fact in good faith may excuse. A mistake of law does not."],
    ["18", "Accident in doing a lawful act, without criminal intention or knowledge. Old IPC 80.", "The act must be lawful, and done with proper care."],
    ["19", "Necessity. An act done to avoid other harm, without criminal intent. Old IPC 81.", "The harm avoided must be the greater harm. State the illustration."],
    ["20–21", "Infancy. A child under seven is not liable. A child of seven to twelve is liable only if he had sufficient maturity. Old IPC 82 and 83.", "State the two ages. Do not invent a third age."],
    ["22", "Unsoundness of mind. The accused must be incapable of knowing the nature of the act, or that it is wrong or contrary to law. Old IPC 84.", "R v McNaughten. Dahyabhai Chhaganbhai Thakkar. Hari Singh Gond."],
    ["23–24", "Intoxication. Involuntary intoxication may excuse. Voluntary intoxication does not, except where a specific intention is required and the intoxication prevented it.", "Read section 24 with the offence charged. Do not say drunkenness is always a defence."],
    ["34–44", "Private defence of body and property. Old IPC 96 to 106.", "Amjad Khan. Darshan Singh. The force must not be more than necessary."],
    ["45–60", "Abetment by instigation, conspiracy, or intentional aid. Old IPC 107 to 120.", "Faguna Kanta Nath v State of Assam, on abetment by aid."],
    ["61", "Criminal conspiracy. An agreement to do an illegal act, or a legal act by illegal means. Old IPC 120A and 120B.", "Kehar Singh v State (Delhi Administration)."],
    ["62", "Attempt. An attempt to commit an offence punishable with imprisonment. Old IPC 511.", "Abhayanand Mishra. State of Maharashtra v Mohd. Yakub."],
    ["63–73", "Rape and related sexual offences. Old IPC 375 onwards.", "Independent Thought v Union of India, on a wife under 18."],
    ["78", "Stalking. Old IPC 354D.", "A short note. Give the ingredients from the bare Act."],
    ["80", "Dowry death. Old IPC 304B.", "Kans Raj. Shanti v State of Haryana. Satbir Singh."],
    ["82", "Bigamy. Marrying again during the life of a husband or wife. Old IPC 494.", "Sarla Mudgal. Lily Thomas. Conversion does not end the first marriage."],
    ["85–86", "Cruelty by the husband or his relative. Old IPC 498A.", "A short note. Pair it with dowry death, and keep the two offences separate."],
    ["100", "Culpable homicide. Old IPC 299.", "Reg v Govinda. State of A.P. v Rayavarapu Punnayya."],
    ["101", "Murder. Old IPC 300. The five exceptions can reduce murder to culpable homicide not amounting to murder.", "Virsa Singh, on clause (c). K.M. Nanavati, on grave and sudden provocation."],
    ["103", "Punishment for murder. Old IPC 302. Read section 103(2) in the bare Act before you mention group murder.", "Virsa Singh, if the question is whether the killing was murder."],
    ["105", "Punishment for culpable homicide not amounting to murder. Old IPC 304.", "Use this when an exception to murder applies."],
    ["106", "Causing death by negligence. Old IPC 304A. This is not murder.", "Jacob Mathew v State of Punjab."],
    ["109", "Attempt to murder. Old IPC 307.", "Distinguish attempt to murder from attempt under section 62."],
    ["114", "Hurt: bodily pain, disease or infirmity. Old IPC 319.", "The statute is the authority. Do not invent a case."],
    ["116", "Grievous hurt. The eight kinds. Old IPC 320.", "Learn the eight kinds. Fracture of a bone or tooth is one of them."],
    ["126", "Wrongful restraint. Old IPC 339.", "Bird v Jones is the civil cousin: blocking one way is not total confinement."],
    ["127", "Wrongful confinement. Old IPC 340.", "Restraint keeps a person from one direction. Confinement keeps him within limits."],
    ["137", "Kidnapping. Old IPC 359 and 361.", "S. Varadarajan v State of Madras: taking or enticing needs an active step."],
    ["138", "Abduction. Compelling or inducing a person to go from a place by force or deceit. Old IPC 362.", "Abduction by itself is not always a complete offence. Kidnapping from guardianship is."],
    ["152", "Acts endangering the sovereignty, unity and integrity of India. This is not a copy of old section 124A.", "Kedar Nath Singh is history. Do not write disaffection towards the Government as the present offence."],
    ["189", "Unlawful assembly. Five or more persons, with one of the stated common objects. Old IPC 141.", "A lawful meeting can become unlawful when the common object changes."],
    ["190", "Common object. Every member is liable for an offence committed in prosecution of the common object. Old IPC 149.", "Mizaji v State of U.P. Lalji v State of U.P. This is not section 3(5)."],
    ["191", "Rioting. An unlawful assembly using force or violence. Old IPC 146.", "Every member of that assembly is guilty of rioting."],
    ["194", "Affray. Two or more persons fighting in a public place and disturbing the peace. Old IPC 159.", "Two persons are enough. A private fight inside a house is not affray."],
    ["303", "Theft. Dishonest moving of movable property out of a person’s possession, without consent. Old IPC 378.", "Pyare Lal Bhargava v State of Rajasthan. Temporary taking can still be theft."],
    ["304", "Snatching. A new named offence. Theft becomes snatching when the offender suddenly or quickly seizes, or takes away, the property.", "A short note for 2026. Give the ingredients. Do not hunt for an old IPC section."],
    ["308", "Extortion. Putting a person in fear of injury and dishonestly inducing delivery of property. Old IPC 383.", "The victim delivers the property. In theft, the offender takes it."],
    ["309", "Robbery. Theft or extortion with violence or instant fear. Old IPC 390.", "Violence, or fear of instant hurt, is what raises theft or extortion to robbery."],
    ["310", "Dacoity. Robbery by five or more persons. Old IPC 391.", "Five persons. Preparation and assembly to commit dacoity are also punished."],
    ["314", "Dishonest misappropriation of property. The offender already has the property, and then converts it. Old IPC 403.", "This is not theft. Nothing was taken out of another’s possession at that moment."],
    ["316", "Criminal breach of trust. Property was entrusted, and the offender dishonestly misuses it. Old IPC 405.", "A cashier, a carrier, or an agent. The trust comes first."],
    ["318", "Cheating. Deception, and dishonest inducement. Old IPC 415. The aggravated form is the old section 420.", "Hridaya Ranjan Prasad Verma. A later breach of contract is not, by itself, cheating."]
  ];

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function render() {
    const evo = evolution.map(function (r) {
      return `<li class="ctl-row"><span class="ctl-key">${esc(r.year)}</span><span><strong>${esc(r.line)}</strong><em>${esc(r.caseName)}</em></span></li>`;
    }).join("");
    const secs = sections.map(function (r) {
      return `<li class="ctl-row"><span class="ctl-key">s.${esc(r[0])}</span><span><strong>${esc(r[1])}</strong><em>${esc(r[2])}</em></span></li>`;
    }).join("");
    return `<section class="ctl-wrap">
      <h2 class="section-title">From Macaulay’s draft to the Sanhita</h2>
      <p class="note">Read this rail first. Each line is one step. The second line names the person, the Act, or the case.</p>
      <ol class="ctl-rail">${evo}</ol>
      <h2 class="section-title">Sections to cite, with the old IPC number</h2>
      <p class="note">Each row is one BNS section, one line on what it covers, and the case or rule to cite. Read the bare Act once before the examination.</p>
      <ol class="ctl-rail">${secs}</ol>
    </section>`;
  }

  function searchBlob() {
    return evolution.map(function (r) { return r.year + " " + r.line + " " + r.caseName; }).join(" ") + " " +
      sections.map(function (r) { return r.join(" "); }).join(" ");
  }

  g.LLBCrimesTimeline = { render: render, searchBlob: searchBlob };
})(window);
