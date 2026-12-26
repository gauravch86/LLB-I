/* Evolution timelines. Years from standard public sources; “c.” where the taught date is a range. */
(function (g) {
  g.LLB = g.LLB || {};

  const timelines = {
    "juris-defs": {
      id: "juris-defs",
      featured: true,
      title: "Evolution — Sem-1 cast (K-1001, chronological)",
      lede: "One left-rail, the whole CCS roll-call in year order. School chips colour the nodes; Where is the country so the map sits next to the doctrine. Gold B-A-H-G-S-P is a compact definitions inset (and a filter), not the only timeline. Toggle Matrix for the same beats as a study sheet.",
      hook: "Primary rail is chronological. Matrix is the same cast in columns. Filter by school if you want a family. Dual-tradition names wear one chip; the other tradition is a word in Said / Challenged.",
      matrix: {
        tagline: "Clear · Compact · Connected",
        tagKicker: "Study-aid"
      },
      note: "Salmond 1902 slightly predates Gray 1909 — badges are publication years. Realists sit after Pound as a school even though Holmes’s 1897 seed is earlier. Marx is dated to the 1859 base/superstructure text. Kohler’s one home is Natural (CCS revival with Stammler). C.K. Allen wears Definitions / sources.",
      spine: {
        lead: "Definition jobs — from ",
        parts: [
          { label: "ought", note: "philosophy" },
          { label: "is/command", note: "Austin" },
          { label: "form", note: "Holland" },
          { label: "courts", note: "Gray" },
          { label: "first principles", note: "Salmond" },
          { label: "social ends", note: "Pound" }
        ]
      },
      defInset: {
        kicker: "Compact definitions inset — not the full rail",
        name: "B-A-H-G-S-P",
        boxKicker: "Definitions",
        line: "Bentham — Austin — Holland — Gray — Salmond — Pound",
        hook: "Bentham · Austin · Holland · Gray · Salmond · Pound — what the word ‘jurisprudence’ is for. Use the filter chip to show only these six."
      },
      filters: [
        { id: "defs", label: "B-A-H-G-S-P" },
        { id: "nl", label: "Natural", school: "nl" },
        { id: "analytical", label: "Analytical", school: "analytical" },
        { id: "historical", label: "Historical", school: "historical" },
        { id: "socio", label: "Sociological", school: "socio" },
        { id: "realist", label: "Realist", school: "realist" },
        { id: "marx", label: "Marxist", school: "marx" },
        { id: "sources", label: "Definitions / sources", school: "sources" }
      ],
      kernels: [
        { school: "analytical", scope: "Analytical", name: "A → K → H", line: "Austin — Kelsen — Hart", hook: "Austin command → Kelsen Grundnorm → Hart primary/secondary rules. Blue Analytical chips only — not a floating legend." },
        { school: "socio", scope: "Sociological", name: "I → D → P", line: "Ihering — Duguit — Pound", hook: "Ihering purpose/struggle → Duguit solidarity → Pound social engineering. Sociological chips only." }
      ],
      beats: [
        {
          year: "c. 4th c. BCE",
          name: "Aristotle",
          school: "nl",
          schoolLabel: "Natural",
          country: "Greece",
          work: "Nicomachean Ethics · Politics (widely taught date)",
          landmark: "Nicomachean Ethics · Politics",
          doctrine: "Jurisprudence starts as philosophy of law and justice. Natural vs merely conventional rules; the just constitution measures human enactments.",
          said: "Jurisprudence starts as philosophy of law and justice; natural vs merely conventional rules.",
          shift: "Opens the file: ‘law’ is not only what a ruler barks. Validity has a moral checksum — the ought.",
          challenged: "‘Law’ is not only what a ruler barks. Validity has a moral checksum — the ought."
        },
        {
          year: "c. 200 CE",
          name: "Ulpian",
          school: "nl",
          schoolLabel: "Natural",
          country: "Roman Empire",
          work: "Digest 1.1.10 — jurisprudentia as justice-science (iustitia / suum cuique; taught from Justinian’s compilation)",
          landmark: "Digest 1.1.10 — jurisprudentia",
          doctrine: "Roman jurisprudentia: justice is the constant will to give each person their due (suum cuique tribuere). Precepts: live honourably, harm no one, render each their own. Ius as a definitional science, not a command list.",
          said: "Justice is the constant will to give each person their due (suum cuique). Ius as a definitional science, not a command list.",
          shift: "Plants the Roman definitional root: jurisprudence talks justice and ius, not only the prince’s will. Aquinas will baptise this later.",
          challenged: "Jurisprudence talks justice and ius, not only the prince’s will."
        },
        {
          year: "c. 1265–74",
          name: "Thomas Aquinas",
          school: "nl",
          schoolLabel: "Natural",
          country: "Italy",
          work: "Summa Theologiae — eternal / natural / human law",
          landmark: "Summa Theologiae — eternal / natural / human law",
          doctrine: "Human law participates in eternal law via natural law. An unjust enactment is a corruption of law (exam phrase: lex injusta non est lex — handle it as a measure, not a riot permit).",
          said: "Human law participates in eternal law via natural law; an unjust enactment is a corruption of law.",
          shift: "Gives classical NL its medieval OS. Aristotle’s ought gets a theology and a hierarchy of laws.",
          challenged: "Gives classical NL its medieval OS. Aristotle’s ought gets a theology."
        },
        {
          year: "1789 / c. 1791",
          name: "Jeremy Bentham",
          school: "analytical",
          schoolLabel: "Analytical",
          country: "England",
          defJob: true,
          work: "IPML 1789; Anarchical Fallacies (written c. 1791)",
          landmark: "IPML 1789; Anarchical Fallacies",
          doctrine: "Utility is the test. Natural-rights talk is mysticism — ‘nonsense upon stilts.’ Codify; censor bad law; count pain and pleasure.",
          said: "Utility is the test. Natural-rights talk is mysticism — ‘nonsense upon stilts.’",
          shift: "Torches the classical ought-as-rights fog. Keeps an ought (greatest happiness) but makes it a reform calculator — groundwork Austin will dry into positivism.",
          challenged: "Torches the classical ought-as-rights fog. Keeps an ought as a reform calculator."
        },
        {
          year: "1814",
          name: "Friedrich Carl von Savigny",
          school: "historical",
          schoolLabel: "Historical",
          country: "Germany",
          work: "Vom Beruf unserer Zeit (against a rushed German civil code)",
          landmark: "Vom Beruf unserer Zeit",
          doctrine: "Law grows like language. Volksgeist lives first in custom, then in juristic working-out. You cannot committee-ship a people’s spirit on a statute timetable.",
          said: "Law grows like language. Volksgeist lives first in custom, then in juristic working-out.",
          shift: "Replaces both eternal NL codes and midnight legislation-worship with organic growth. The Historical school’s opening shot.",
          challenged: "Replaces eternal NL codes and midnight legislation-worship with organic growth."
        },
        {
          year: "1832",
          name: "John Austin",
          school: "analytical",
          schoolLabel: "Analytical",
          country: "England",
          defJob: true,
          work: "The Province of Jurisprudence Determined",
          landmark: "The Province of Jurisprudence Determined",
          doctrine: "Jurisprudence = philosophy of positive law. Law properly so called = command of a political superior + sanction. Splits is from ought.",
          said: "Law properly so called = command of a political superior + sanction. Splits is from ought.",
          shift: "Kicks morals out of the validity test. Bentham’s expositor-mode wins; NL and Volksgeist are not what makes a rule ‘law.’ Opens A→K→H (Austin → Kelsen Grundnorm → Hart).",
          challenged: "Kicks morals out of the validity test. Opens A→K→H."
        },
        {
          year: "1859",
          name: "Karl Marx",
          school: "marx",
          schoolLabel: "Marxist",
          country: "Germany / England",
          work: "Preface to A Contribution to the Critique of Political Economy (1859); Capital 1867 — with Engels on ideology",
          landmark: "Preface to the Critique of Political Economy (1859)",
          doctrine: "Law is superstructure. Base (forces/relations of production) shapes legal form. It presents class interest as universal right. The State is not Austin’s neutral sovereign; it is organised class power with a legal face.",
          said: "Law is superstructure. Base (production) shapes legal form; class interest wears a universal-right face.",
          shift: "Short beat, high contrast: Austin’s command and (later) Pound’s engineering both look naive if the machine itself is class. Pound reforms inside the market-State; Marx wants a different machine.",
          challenged: "Austin’s command and Pound’s engineering look naive if the machine itself is class."
        },
        {
          year: "1861",
          name: "Sir Henry Maine",
          school: "historical",
          schoolLabel: "Historical",
          country: "England",
          work: "Ancient Law",
          landmark: "Ancient Law",
          doctrine: "Progressive societies move from status to contract: birth-caste position → individual agreement. Comparative-historical method; village communities.",
          said: "Progressive societies move from status to contract: birth-caste position → individual agreement.",
          shift: "Gives Savigny’s spirit a vector. (Write the critique: labour/consumer statutes are status returning as protection.)",
          challenged: "Gives Savigny’s spirit a vector. (Labour/consumer statutes are status returning as protection.)"
        },
        {
          year: "1877",
          name: "Rudolf von Ihering",
          school: "socio",
          schoolLabel: "Sociological",
          country: "Germany",
          work: "Der Zweck im Recht (1877–83); Der Kampf ums Recht (1872) — Interessenjurisprudenz",
          landmark: "Der Zweck im Recht (1877–83)",
          doctrine: "Law is purpose plus struggle, not a quiet garden of rights. Interests fight (Interessenjurisprudenz); the legal order is an instrument for ends. Bridge from historical/analytical crystal to sociology.",
          said: "Law is purpose plus struggle. Interests fight; the legal order is an instrument for ends.",
          shift: "Breaks law-as-logical-crystal. Opens I→D→P: purpose (Zweck) enters what law is doing.",
          challenged: "Breaks law-as-logical-crystal. Opens I→D→P."
        },
        {
          year: "1880",
          name: "Thomas Erskine Holland",
          school: "analytical",
          schoolLabel: "Analytical",
          country: "England",
          defJob: true,
          work: "The Elements of Jurisprudence (1st ed.)",
          landmark: "The Elements of Jurisprudence",
          doctrine: "Jurisprudence is the formal science of positive law — the structure of legal relations (right, duty, person), not the contents of one code. ‘Eye of law.’",
          said: "Jurisprudence is the formal science of positive law — structure of relations, not one code’s contents.",
          shift: "Austin’s province was still a bit of political theory. Holland says: stop narrating England; diagram the forms.",
          challenged: "Stop narrating England; diagram the forms."
        },
        {
          year: "1902",
          name: "John Salmond",
          school: "analytical",
          schoolLabel: "Analytical",
          country: "New Zealand",
          defJob: true,
          work: "Jurisprudence (1st ed.)",
          landmark: "Jurisprudence (1st ed.)",
          doctrine: "Jurisprudence is the science of the first principles of the civil law. Also: principles the State recognises in administering justice.",
          said: "Jurisprudence is the science of the first principles of the civil law.",
          shift: "Sharper definitional-school framing than Austin’s ‘philosophy.’ Classroom-ready first principles, not a sovereign’s biography.",
          challenged: "Sharper definitional-school framing than Austin’s ‘philosophy.’"
        },
        {
          year: "1902",
          name: "Rudolf Stammler",
          school: "nl",
          schoolLabel: "Natural",
          country: "Germany",
          work: "Die Lehre von dem richtigen Recht (1902); ‘natural law with a variable content’ — just law",
          landmark: "Die Lehre von dem richtigen Recht — just law",
          doctrine: "There is no eternal code of detailed rules. There is a method of just law — stable form, changing payload as society changes.",
          said: "Natural law with a variable content — stable form, changing payload as society changes.",
          shift: "Reboots the ought Austin killed, without pretending 13th-century property rules are natural forever. CCS named revival payload.",
          challenged: "Reboots the ought Austin killed, without a frozen 13th-century code."
        },
        {
          year: "1909",
          name: "John Chipman Gray",
          school: "analytical",
          schoolLabel: "Analytical",
          country: "United States",
          defJob: true,
          work: "The Nature and Sources of the Law",
          landmark: "The Nature and Sources of the Law",
          doctrine: "Law is the rules courts lay down for rights and duties. Statutes are sources of law; they are not the law until a court speaks.",
          said: "Law is the rules courts lay down. Statutes are sources until a court speaks.",
          shift: "Moves the camera from sovereign/form to the bench. Realist as a word, not a second chip: paper rules are hypotheses until judicial organs run them.",
          challenged: "Moves the camera from sovereign/form to the bench."
        },
        {
          year: "1909",
          name: "Josef Kohler",
          school: "nl",
          schoolLabel: "Natural",
          country: "Germany",
          work: "Lehrbuch der Rechtsphilosophie (1909) — neo-Hegelian cultural revival",
          landmark: "Lehrbuch der Rechtsphilosophie (1909)",
          doctrine: "Law is cultural evolution. Jural postulates of a civilisation grow as culture grows — neo-Hegelian, not Volksgeist-romantic freeze.",
          said: "Law is cultural evolution. Jural postulates of a civilisation grow as culture grows.",
          shift: "One Natural home (CCS revival with Stammler). Culture, not sociological: historicises like Savigny, but the vector is civilisation-forward, not folk-past.",
          challenged: "One Natural home (CCS revival with Stammler). Civilisation-forward, not folk-past."
        },
        {
          year: "c. 1908–19",
          name: "Léon Duguit",
          school: "socio",
          schoolLabel: "Sociological",
          country: "France",
          work: "Le droit social (1908); Law in the Modern State (1919)",
          landmark: "Le droit social; Law in the Modern State",
          doctrine: "No metaphysical sovereign, no mystical subjective right. Law = obligatory rules of social solidarity (interdependence) — objective law. Property is a social function.",
          said: "Law = obligatory rules of social solidarity. Property is a social function.",
          shift: "Middle of I→D→P. Deletes Austin’s legally unlimited root user. Even the State is under the SLA of solidarity.",
          challenged: "Deletes Austin’s legally unlimited root user. Even the State is under solidarity."
        },
        {
          year: "c. 1922",
          name: "Roscoe Pound",
          school: "socio",
          schoolLabel: "Sociological",
          country: "United States",
          defJob: true,
          work: "Introduction to the Philosophy of Law (1922); social-engineering lectures c. 1921–23",
          landmark: "Introduction to the Philosophy of Law (1922)",
          doctrine: "Law is social engineering — maximum wants, minimum friction. Inventory individual / public / social interests; jural postulates of the civilisation. Sociology enters what law does.",
          said: "Law is social engineering — maximum wants, minimum friction.",
          shift: "Closes I→D→P. Definition becomes a verb (a task). Contrast Marx: Pound patches the ToS; Marx asks who owns the racks.",
          challenged: "Closes I→D→P. Definition becomes a verb. Pound patches the ToS; Marx asks who owns the racks."
        },
        {
          year: "1927",
          name: "C.K. Allen",
          school: "sources",
          schoolLabel: "Definitions / sources",
          country: "Australia / England",
          work: "Law in the Making (1st ed. 1927)",
          landmark: "Law in the Making",
          doctrine: "Classroom map of how law is made: custom, precedent, legislation, equity — sources as a living system, not Austin’s single command-pipe. Exam-adjacent with historical (custom) and analytical (form) classrooms.",
          said: "How law is made: custom, precedent, legislation, equity — sources as a living system.",
          shift: "When the question is sources, Allen is the named toolkit; Austin’s sovereign is too thin for custom and case-law. One Definitions / sources chip — not a second Historical or Analytical badge.",
          challenged: "When the question is sources, Austin’s sovereign is too thin for custom and case-law."
        },
        {
          year: "c. 1897–1940",
          name: "American Realists (Holmes / Llewellyn / Frank)",
          school: "realist",
          schoolLabel: "Realist",
          country: "United States",
          work: "Holmes, Path of the Law (1897); Llewellyn rule-scepticism; Frank fact-scepticism (1930s)",
          landmark: "Path of the Law; rule- and fact-scepticism",
          doctrine: "Law is prediction of what courts will do (Holmes). Paper rules under-determine outcomes (Llewellyn). The wild card is often fact-finding, not doctrine (Frank). Law-in-action, not law-in-books.",
          said: "Law is prediction of what courts will do. Law-in-action, not law-in-books.",
          shift: "After Gray’s court-camera and Pound’s tidy engineering: Realists distrust both the paper rule and the interest-balance spreadsheet. Analytical spine (no NL) + sociological method (watch officials), minus Pound’s pretty scheduler.",
          challenged: "Distrust both the paper rule and Pound’s interest-balance spreadsheet."
        },
        {
          year: "1934",
          name: "Hans Kelsen",
          school: "analytical",
          schoolLabel: "Analytical",
          country: "Austria",
          work: "Reine Rechtslehre (1934; 2nd ed. 1960). English: General Theory of Law and State (1945)",
          landmark: "Reine Rechtslehre — Grundnorm",
          doctrine: "Pure theory: strip sociology and morals. Each norm is authorised by a higher norm, terminating in a presupposed Grundnorm — the base ‘ought’ you clone the system with, not a moral proof. Validity ≠ justice.",
          said: "Each norm is authorised by a higher norm, terminating in a presupposed Grundnorm. Validity ≠ justice.",
          shift: "Middle of A→K→H. Replaces Austin’s person-sovereign with a validity pyramid. The State is the legal order personified. Say Grundnorm in the exam sentence.",
          challenged: "Replaces Austin’s person-sovereign with a validity pyramid. Say Grundnorm."
        },
        {
          year: "1961",
          name: "H.L.A. Hart",
          school: "analytical",
          schoolLabel: "Analytical",
          country: "England",
          work: "The Concept of Law",
          landmark: "The Concept of Law",
          doctrine: "Law is the union of primary (duty) and secondary rules — recognition, change, adjudication. Obligation ≠ being obliged. Officials’ practice (rule of recognition), not a gunman and not a floating Grundnorm.",
          said: "Law is the union of primary (duty) and secondary rules — recognition, change, adjudication.",
          shift: "Closes A→K→H. Kills the gunman theory; explains power-conferring rules Austin could only squint at. Soft landing for Indian constitutional pedigree.",
          challenged: "Closes A→K→H. Kills the gunman theory; explains power-conferring rules."
        }
      ]
    },

    "nl-revival": {
      id: "nl-revival",
      title: "Evolution — natural law, eclipse, revival",
      hook: "Reason → rights → Austin kills the ought → Stammler (variable content) / Kohler (culture) reboot the checksum.",
      beats: [
        {
          year: "c. 4th c. BCE–1274",
          name: "Classical natural law",
          work: "Aristotle · Cicero · Aquinas (Summa, c. 1265–74)",
          doctrine: "Higher reason measures human law. Unjust enactment is a corruption of law — handle the slogan carefully; it is not a riot permit.",
          shift: "Law has a moral spec. Positive law is a build that can fail CI."
        },
        {
          year: "1625 / 1689",
          name: "Early-modern rights strand",
          work: "Grotius De Jure Belli (1625); Locke Two Treatises (1689)",
          doctrine: "Grotius secularises NL (‘even if God did not exist’). Locke ties it to rights the State does not create.",
          shift: "From cosmic order to portable rights the sovereign cannot mint."
        },
        {
          year: "1832",
          name: "Nineteenth-century eclipse",
          work: "Austin’s Province as the demolition job",
          doctrine: "If law is the sovereign’s command, ‘higher law’ is smuggled morals. Science-envy + sovereignty theory sideline NL.",
          shift: "Ought is kicked upstairs to ethics. Validity becomes pedigree."
        },
        {
          year: "1902 / 1909",
          name: "German revival — Stammler & Kohler",
          work: "Stammler Lehre von dem richtigen Recht (1902); Kohler Rechtsphilosophie (1909)",
          doctrine: "Stammler: natural law with a variable content — stable just-law form, changing payload. Kohler: law as cultural evolution, not a frozen Roman past.",
          shift: "Brings the ought back without pretending 13th-century property rules are eternal. CCS named payload."
        }
      ]
    },

    "analytical-akh": {
      id: "analytical-akh",
      title: "Evolution — analytical positivism (Austin → Kelsen → Hart)",
      hook: "Command → pyramid → ruleset. Three kernels, not ‘all Englishmen who hate natural law.’",
      beats: [
        {
          year: "1832",
          name: "Austin — command OS",
          work: "Province of Jurisprudence Determined",
          doctrine: "Sovereign + habit of obedience + sanction. International law and conventions demoted to ‘positive morality.’",
          shift: "Replaces NL validity with a gunman-shaped compiler. Beautiful if your only type is Command."
        },
        {
          year: "1934",
          name: "Kelsen — pure pyramid",
          work: "Reine Rechtslehre (1934; 2nd ed. 1960). English: General Theory of Law and State (1945)",
          doctrine: "Strip sociology and morals. Norms authorised by higher norms, terminating in a presupposed Grundnorm. Validity ≠ justice.",
          shift: "Replaces Austin’s person-sovereign with a validity chain. The State is the legal order personified — no dualism."
        },
        {
          year: "1961",
          name: "Hart — primary + secondary rules",
          work: "The Concept of Law",
          doctrine: "Duty-rules plus recognition, change, adjudication. Obligation ≠ being obliged. Officials’ practice, not a barking sovereign.",
          shift: "Kills the gunman theory. Explains power-conferring rules (wills, contracts, legislation) Austin could only squint at."
        }
      ]
    },

    "kelsen-pure": {
      id: "kelsen-pure",
      title: "Evolution — Pure Theory (purity → pyramid → Indian reconstruction)",
      hook: "Strip morals → stack norms → presuppose a base. 26 Jan 1950 is an illustration of Grundnorm change, not Kelsen’s biography.",
      beats: [
        {
          year: "1934",
          name: "Reine Rechtslehre",
          work: "Pure Theory of Law (1st ed.; 2nd ed. 1960)",
          doctrine: "Strip sociology, psychology, morals. Law is a hierarchy of norms, each authorised by a higher norm. Validity is membership, not justice.",
          shift: "Replaces Austin’s person-sovereign with an ought-science. ‘Pure’ is method, not moral cleanliness."
        },
        {
          year: "1945",
          name: "General Theory of Law and State",
          work: "English landing of the Pure Theory",
          doctrine: "Grundnorm as presupposition: the historically first constitution ought to be obeyed. State = legal order personified. Efficacy of the order as a whole vs validity of a norm.",
          shift: "Gives CCS the vocabulary of validity chains, revolution as new presupposition, and sanction as directed coercive ought — not Austin’s evil."
        },
        {
          year: "26 Jan 1950",
          name: "Indian reconstruction (not Kelsen’s date)",
          work: "Constitution of India comes into force; Art. 372 reception",
          doctrine: "Classroom illustration: jurists presuppose a new base — ‘the Constitution of India ought to be obeyed.’ Old laws are re-validated, not magically the Raj’s chain.",
          shift: "Use as Grundnorm-change, not as ‘Grundnorm = Constitution’ and not as ‘Veda = Grundnorm.’ Kesavananda then tests whether even Art. 368 is unconditioned."
        }
      ]
    },

    "hist-savigny-maine": {
      id: "hist-savigny-maine",
      title: "Evolution — historical school",
      hook: "Savigny = Volksgeist (don’t ship a hasty code). Maine = status → contract (progressive societies).",
      beats: [
        {
          year: "1814",
          name: "Savigny — vocation pamphlet",
          work: "Vom Beruf unserer Zeit (against a rushed German civil code)",
          doctrine: "Law grows like language. Volksgeist first lives in custom, then in juristic working-out. Legislation is late and dangerous if it cuts the spirit.",
          shift: "Replaces both eternal NL codes and midnight command-legislation with organic growth."
        },
        {
          year: "1861",
          name: "Maine — comparative arrow",
          work: "Ancient Law",
          doctrine: "Progressive societies move from status to contract: birth-caste position → individual agreement. Village communities; patriarchal theory.",
          shift: "Gives historical jurisprudence a one-line law of motion. Savigny’s spirit gets a vector. (Modern labour/consumer statutes are the counter-arrow — write that critique.)"
        }
      ]
    },

    "socio-pound": {
      id: "socio-pound",
      title: "Evolution — sociological jurisprudence",
      hook: "Ihering purpose → Ehrlich living law → Pound engineers interests / Duguit solidarity kills the Austinian root user.",
      beats: [
        {
          year: "1877",
          name: "Ihering — purpose in law",
          work: "Der Zweck im Recht (1877–83); Kampf ums Recht (1872)",
          doctrine: "Law is not a quiet garden of rights; it is purpose plus struggle. Interests fight; the legal order is an instrument.",
          shift: "Breaks the picture of law as a logical crystal. Purpose (Zweck) enters the definition of what law is doing."
        },
        {
          year: "1913",
          name: "Ehrlich — living law",
          work: "Grundlegung der Soziologie des Rechts",
          doctrine: "Paper rules in the code are not the law that actually orders associations. Watch factories, families, trade — the living law.",
          shift: "Splits law-in-books from law-in-action. The statute is a hypothesis about society."
        },
        {
          year: "c. 1908–19",
          name: "Duguit — social solidarity",
          work: "Le droit social (1908); Law in the Modern State (1919)",
          doctrine: "No metaphysical sovereign, no mystical subjective right. Law = obligatory rules of interdependence. Property is a social function.",
          shift: "Deletes Austin’s legally unlimited root user. Even the State is under the SLA of solidarity."
        },
        {
          year: "c. 1922",
          name: "Pound — social engineering",
          work: "Philosophy of Law (1922); interest-inventory lectures",
          doctrine: "Maximise satisfied claims with minimum friction. Inventory individual / public / social interests; jural postulates change with civilisation.",
          shift: "Turns the sociological revolt into an exam-ready method. CCS 20-marker engine."
        }
      ]
    },

    "art21": {
      id: "art21",
      title: "Evolution — Article 21 (Gopalan → Maneka → Puttaswamy)",
      hook: "From a positivist silo to a golden triangle, then a privacy major-version.",
      beats: [
        {
          year: "1950",
          name: "A.K. Gopalan",
          work: "AIR 1950 SC 27",
          doctrine: "‘Procedure established by law’ means any legally enacted procedure. Arts. 19 and 21 live in silos. No US due-process import.",
          shift: "Locks 21 as a thin positivist clause. Detention law that is ‘law’ is enough."
        },
        {
          year: "1978",
          name: "Maneka Gandhi",
          work: "(1978) 1 SCC 248",
          doctrine: "Procedure must be fair, just and reasonable. 14–19–21 are a golden triangle. Passport impoundment without hearing fails.",
          shift: "Overwrites Gopalan’s silo. Natural-law energy re-enters a positivist text. The single most important K-1002 holding."
        },
        {
          year: "2017",
          name: "K.S. Puttaswamy (privacy)",
          work: "(2017) 10 SCC 1 (9-judge)",
          doctrine: "Privacy is a Fundamental Right in 21 (and the 14/19 cluster). Tests: legality, necessity, proportionality. Overrules stray M.P. Sharma / Kharak Singh notes.",
          shift: "Major version bump on Maneka’s dignity/liberty stack. Not a new article — a named package inside 21."
        }
      ]
    },

    "basic-structure": {
      id: "basic-structure",
      title: "Evolution — basic structure (Golaknath → Kesavananda → Minerva)",
      hook: "Freeze FRs → amend-but-don’t-delete-the-architecture → DPSPs cannot autocracy the rights wheel.",
      beats: [
        {
          year: "1967",
          name: "I.C. Golaknath",
          work: "AIR 1967 SC 1643",
          doctrine: "Constitutional amendments are ‘law’ under Art. 13. Parliament cannot abridge FRs by amendment.",
          shift: "FR-entrenchment high-water. Political sequel: 24th Amendment. (Champakam 1951 sits earlier as FR-trumps-DPSP, not this doctrine yet.)"
        },
        {
          year: "1973",
          name: "Kesavananda Bharati",
          work: "(1973) 4 SCC 225",
          doctrine: "Parliament can amend any part, including FRs, but cannot damage the basic structure. Golaknath’s absolute freeze dies; 24th survives in this frame.",
          shift: "Replaces ‘FRs are untouchable’ with ‘identity of the Constitution is untouchable.’ The live OS of Indian public law."
        },
        {
          year: "1980",
          name: "Minerva Mills",
          work: "(1980) 3 SCC 625",
          doctrine: "42nd Amendment’s attempt to immunise all DPSPs via expanded 31C, and to exclude judicial review of amendments, struck. FRs and DPSPs are two wheels.",
          shift: "Stops ‘social revolution’ from deleting the rights wheel. Harmony, not DPSP autocracy. 31C as a 39(b)(c) shield, not a dictatorship."
        }
      ]
    },

    "equality-ews": {
      id: "equality-ews",
      title: "Evolution — equality & reservation (Indra Sawhney → EWS)",
      hook: "Mandal OS (1992) → promotion saga → 103rd EWS / Janhit (2022).",
      beats: [
        {
          year: "1992",
          name: "Indra Sawhney",
          work: "(1992) Supp (3) SCC 217",
          doctrine: "16(4) is a facet of equality. 50% ceiling as a general rule. Creamy layer for OBCs. No reservation in promotions (as then held).",
          shift: "Turns reservation from a political slogan into a justiciable operating system. Still the 20-marker kernel."
        },
        {
          year: "2006 / 2018",
          name: "Nagaraj → Jarnail (promotions)",
          work: "M. Nagaraj (2006) 8 SCC 212; Jarnail Singh (2018) 10 SCC 396",
          doctrine: "SC/ST promotion reservations survive via later amendments, with conditions. Creamy layer for SC/ST in promotions as refined.",
          shift: "Patches Sawhney’s ‘no promotions’ holding. Don’t write 1992 as if promotions never came back."
        },
        {
          year: "2019 / 2022",
          name: "EWS — 103rd Amendment & Janhit",
          work: "Arts. 15(6)/16(6); Janhit Abhiyan (judgment 7 Nov 2022; (2023) 5 SCC 1)",
          doctrine: "Up to 10% for economically weaker sections other than 15(4)/16(4) classes. Majority upholds; dissents worry about exclusion and the 50% ceiling.",
          shift: "Adds an economic flag beside caste-backwardness flags. Ceiling debate is the live critique paragraph."
        }
      ]
    },

    "press-speech": {
      id: "press-speech",
      title: "Evolution — speech & press (Indian milestones)",
      hook: "Circulation, the First Amendment widening of Article 19(2), newsprint and price controls, then Shreya Singhal on vagueness.",
      beats: [
        {
          year: "1950",
          name: "Romesh Thappar",
          work: "AIR 1950 SC 124",
          doctrine: "Freedom of circulation is inside 19(1)(a). Public order ≠ security of the State. A ban on entry of a journal failed the then-thin 19(2).",
          shift: "The press is part of freedom of speech. There is no separate press article. The First Amendment, 1951, then widened Article 19(2)."
        },
        {
          year: "1962 / 1972",
          name: "Sakal Papers → Bennett Coleman",
          work: "AIR 1962 SC 305; (1972) 2 SCC 788",
          doctrine: "Price-page orders and newsprint controls can choke circulation and so choke 19(1)(a). Indirect strangulation still counts.",
          shift: "The fight moved from outright bans to economic controls on the press. Indian Express (1985) later dealt with a tax that crippled a newspaper."
        },
        {
          year: "2015",
          name: "Shreya Singhal",
          work: "(2015) 5 SCC 1",
          doctrine: "IT Act s.66A struck: vagueness, overbreadth, chilling effect. Discussion / advocacy / incitement — only the last is the crime gate.",
          shift: "A restriction on online speech must still fall within Article 19(2). Annoyance is not one of those grounds."
        }
      ]
    },

    "rylands-mehta": {
      id: "rylands-mehta",
      title: "Evolution — strict → absolute liability",
      hook: "Rylands has an exception list. Oleum gas stripped the exceptions and scaled damages to the enterprise.",
      beats: [
        {
          year: "1868",
          name: "Rylands v Fletcher",
          work: "(1868) LR 3 HL 330",
          doctrine: "Bring a dangerous thing onto land, non-natural use, it escapes → strict liability. Defences: Act of God, stranger, consent, plaintiff’s default, statute.",
          shift: "Fault drops out of the leaky-tank case. Still not ‘absolute’ — the exception list is the whole point of the name."
        },
        {
          year: "1987",
          name: "M.C. Mehta (Oleum gas)",
          work: "(1987) 1 SCC 395",
          doctrine: "Hazardous/inherently dangerous enterprise: absolute, non-delegable duty. No Rylands excuses. Compensation tracks the enterprise’s magnitude.",
          shift: "India refuses to run Bhopal-class harm through English Act-of-God loopholes. Rylands is not abolished; it is the wrong frame for mass industrial disaster."
        }
      ]
    },

    "state-torts": {
      id: "state-torts",
      title: "Evolution — State liability (Kasturilal → constitutional torts)",
      hook: "Crown plugin → Kasturilal shield → Nagendra Rao deletes it → Art. 21 compensation as a second track.",
      beats: [
        {
          year: "1861 / 1962",
          name: "P&O distinction → Vidyawati",
          work: "P&O Steam Navigation (1861); State of Rajasthan v Vidyawati, AIR 1962 SC 933",
          doctrine: "Colonial sovereign vs non-sovereign functions. Vidyawati: jeep negligence on tour — State pays. Art. 300: Union/States are suable.",
          shift: "Cracks the ‘king can do no wrong’ import for ordinary driving. The old distinction is already leaking."
        },
        {
          year: "1965",
          name: "Kasturilal",
          work: "AIR 1965 SC 1039",
          doctrine: "Police seize gold; constable steals it. Court calls it a sovereign function — no damages. Infamous.",
          shift: "Re-hardens the crown plugin for police custody of property. Later courts isolate this as bad history."
        },
        {
          year: "1993 / 1994",
          name: "Nilabati Behera → Nagendra Rao",
          work: "(1993) 2 SCC 746; (1994) 6 SCC 205",
          doctrine: "Custodial death: public-law compensation under 21, distinct from private tort. Nagendra Rao: sovereign/non-sovereign split is obsolete in a welfare State.",
          shift: "Two tracks now: tort damages (distinction dying) and constitutional torts (dignity/custody). Write both in a 20-marker."
        }
      ]
    },

    "donoghue-india": {
      id: "donoghue-india",
      title: "Evolution — negligence (Donoghue → Indian reception)",
      hook: "Neighbour principle lands; India keeps the four-stage pipeline and writes its own professional/medical overlay.",
      beats: [
        {
          year: "1932",
          name: "Donoghue v Stevenson",
          work: "[1932] AC 562",
          doctrine: "Duty to persons so closely and directly affected that I ought reasonably to have them in contemplation. Manufacturer → consumer; the snail in the bottle.",
          shift: "Kills privity as a negligence shield. Duty becomes a relationship test, not a contract ticket."
        },
        {
          year: "1966 / 2005",
          name: "Indian reception",
          work: "MCD v Subhagwanti, AIR 1966 SC 1750; Jacob Mathew (2005) 6 SCC 1",
          doctrine: "Same pipeline: duty → breach → causation → damage. Clock-tower collapse / res ipsa flavour. Doctors: Bolam-style responsible body; criminal negligence is gross, not mere error.",
          shift: "Does not rewrite Donoghue; it localises it. Wagon Mound remoteness and Indian medical overlay are add-on modules, not a new tort."
        }
      ]
    },

    "ipc-bns": {
      id: "ipc-bns",
      title: "From the Indian Penal Code, 1860, to the Bharatiya Nyaya Sanhita, 2023",
      hook: "The Bharatiya Nyaya Sanhita keeps most of the old criminal law, under new section numbers. On a BNS paper, write the new number first, and do not treat section 124A or section 497 as if they were still in force.",
      note: "The Sanhita came into force on 1 July 2024. Open Learn more on any step for the people and the background.",
      labels: {
        year: "Year",
        who: "Who or what",
        landmark: "Law or case",
        said: "What happened",
        shift: "Why it matters in the exam"
      },
      beats: [
        {
          year: "1834–1837",
          name: "Thomas Babington Macaulay drafts the Penal Code",
          work: "First Indian Law Commission. Draft Penal Code submitted in 1837.",
          doctrine: "Macaulay was the first Law Member under the Charter Act of 1833. He chaired the Commission. The other members were J. M. Macleod, G. W. Anderson and F. Millett. They prepared one written penal code for British India.",
          shift: "This draft is why textbooks call the later Code Macaulay’s Code. The draft itself was not yet the law.",
          learnMore: "<p>Before this draft, criminal law in British India was scattered. The Presidency towns used English criminal law. Other areas used a mixture of Muslim criminal law, Hindu rules, and Company regulations.</p><p>Macaulay wanted one code, with a general part and a special part, and with illustrations that showed each rule in a concrete case. The prefatory letter is dated 14 October 1837.</p><p class=\"tl-exam-line\"><strong>One line for the exam.</strong> The Indian Penal Code is called Macaulay’s Code because its foundation is the Draft Penal Code of 1837, prepared by the First Law Commission under Macaulay.</p>"
        },
        {
          year: "1860 / 1862",
          name: "Indian Penal Code enacted",
          work: "Act 45 of 1860. Passed on 6 October 1860. In force on 1 January 1862.",
          doctrine: "Barnes Peacock, later the first Chief Justice of the Calcutta High Court, led the final revision. The Code gave India one set of definitions, punishments, exceptions, and offences.",
          shift: "Macaulay died in December 1859. He did not live to see the Code enacted. Write both dates: enacted in 1860, in force in 1862.",
          learnMore: "<p>The draft waited more than twenty years. It was criticised, revised, and finally passed as the Indian Penal Code, 1860. The official name is the Indian Penal Code. “Macaulay’s Code” is the textbook name.</p><p>The Code still matters in 2026 because old judgments, and papers that still print IPC numbers, use these sections. Learn the BNS number, and keep the IPC number in brackets.</p><p class=\"tl-exam-line\"><strong>One line for the exam.</strong> IPC enacted 6 October 1860, in force 1 January 1862. Macaulay died in 1859.</p>"
        },
        {
          year: "1870 / 1898",
          name: "James Fitzjames Stephen inserts the law of sedition",
          work: "Section 124A inserted by Act 27 of 1870. Widened by Act 4 of 1898.",
          doctrine: "The Code of 1860 had no sedition section. Macaulay’s draft had one, as section 113, but it was left out. Stephen, then Law Member, brought it in as section 124A: exciting disaffection towards the Government established by law.",
          shift: "Do not say that the Code, as enacted in 1860, already contained section 124A. In 1898 the words hatred and contempt were added.",
          learnMore: "<p>James Fitzjames Stephen was the Law Member who introduced the 1870 amendment. He said the omission of a sedition section from the 1860 Code was a mistake. Barnes Peacock later wrote that the omission appeared to have been an oversight.</p><p>The 1870 explanation is important. Disapproval of government measures was not sedition, if the speaker still accepted the lawful authority of the Government. In 1898 the section was replaced, and hatred or contempt of the Government was added.</p><p>Famous prosecutions followed, including those of Bal Gangadhar Tilak in 1897 and 1908, and of Mahatma Gandhi in 1922.</p><p class=\"tl-exam-line\"><strong>One line for the exam.</strong> Section 124A was inserted in 1870 by James Fitzjames Stephen. It was not in the Code as enacted in 1860.</p>"
        },
        {
          year: "1962",
          name: "Kedar Nath Singh v State of Bihar",
          work: "AIR 1962 SC 955. Decided on 20 January 1962.",
          doctrine: "Kedar Nath Singh was a Forward Communist Party worker from Bihar. In 1953 he made a speech attacking the Congress government. He was convicted of sedition. The Supreme Court upheld section 124A, but only for speech that incites violence or tends to create public disorder.",
          shift: "His appeal was dismissed, so the conviction stood. The lasting rule is the limit: strong criticism of government, without incitement to violence or disorder, was not sedition.",
          learnMore: "<p>Parties: appellant, Kedar Nath Singh. Respondent, State of Bihar. The Constitution Bench was led by Chief Justice B. P. Sinha.</p><p>The Court held that section 124A was a reasonable restriction on free speech under Article 19(2), because it was aimed at public order. The section could not be used against mere criticism, however strong.</p><p>On a BNS paper, write this case as history. Section 124A is not in the Sanhita. The nearest provision is section 152, and its words are different.</p><p class=\"tl-exam-line\"><strong>One line for the exam.</strong> Kedar Nath Singh, 1962: section 124A was upheld, but sedition required incitement to violence or a tendency to public disorder.</p>"
        },
        {
          year: "2018",
          name: "Joseph Shine v Union of India",
          work: "(2019) 3 SCC 39. Decided on 27 September 2018.",
          doctrine: "Joseph Shine is a businessman from Kerala, then living in Italy. He filed a public interest petition. A five-judge bench struck down section 497, the adultery section, and the related complaint rule in the Code of Criminal Procedure.",
          shift: "Adultery stopped being that crime. It can still be a ground for divorce. The Bharatiya Nyaya Sanhita does not bring section 497 back.",
          learnMore: "<p>Parties: petitioner, Joseph Shine. Respondent, Union of India. The bench was Chief Justice Dipak Misra, and Justices A. M. Khanwilkar, R. F. Nariman, D. Y. Chandrachud and Indu Malhotra.</p><p>Section 497 punished only the man who had intercourse with another man’s wife, and only if the husband had not consented. The wife could not be punished, and a wife could not prosecute her own husband under that section. The Court held that this treated the wife as the husband’s property, and that it violated Articles 14, 15 and 21.</p><p>If an old question says adultery, write the death of section 497. Do not answer as if the section were still a crime.</p><p class=\"tl-exam-line\"><strong>One line for the exam.</strong> Joseph Shine, 27 September 2018: section 497 was struck down. Adultery is no longer that offence.</p>"
        },
        {
          year: "2023 / 2024",
          name: "Bharatiya Nyaya Sanhita enacted and brought into force",
          work: "Act 45 of 2023. Assent on 25 December 2023. In force on 1 July 2024.",
          doctrine: "Amit Shah, Minister of Home Affairs, introduced the Bills in the Lok Sabha on 11 August 2023. Parliament passed the revised Bill in December 2023. President Droupadi Murmu gave assent on 25 December 2023. The Sanhita replaced the Indian Penal Code on 1 July 2024.",
          shift: "Most offences keep the old idea under a new number. Section 124A is not carried forward as sedition. The nearest provision is section 152. Adultery is omitted. Community service is a new punishment. Snatching is a named offence in section 304.",
          learnMore: "<p>Three laws came into force together on 1 July 2024. The Bharatiya Nyaya Sanhita replaces the Indian Penal Code. The Bharatiya Nagarik Suraksha Sanhita replaces the Code of Criminal Procedure. The Bharatiya Sakshya Adhiniyam replaces the Indian Evidence Act. This paper is the Sanhita, the law of offences.</p><p>Write the new numbers. Common intention is section 3(5), the old section 34. Common object is section 190, the old section 149. Section 149 of the Sanhita is a different offence, about collecting arms to wage war. Mixing those two numbers is a common mistake.</p><p class=\"tl-exam-line\"><strong>One line for the exam.</strong> BNS, Act 45 of 2023, in force 1 July 2024. Write BNS numbers first, and put the IPC number in brackets.</p>"
        }
      ]
    },

    "ch-murder-code": {
      id: "ch-murder-code",
      title: "Culpable homicide and murder — from the old Code to the Sanhita",
      hook: "Every murder is culpable homicide. Murder is the graver form. The Sanhita keeps this scheme. Only the section numbers change.",
      note: "Learn the map: BNS 100 is old 299, BNS 101 is old 300, BNS 103 is old 302, BNS 105 is old 304, and BNS 106 is old 304A.",
      labels: {
        year: "Year",
        who: "Who or what",
        landmark: "Law or case",
        said: "What happened",
        shift: "Why it matters in the exam"
      },
      beats: [
        {
          year: "English common law",
          name: "Edward Coke and Matthew Hale",
          work: "Murder as unlawful killing with malice aforethought. The lesser killing was manslaughter.",
          doctrine: "English judges used malice, express or implied, to separate murder from manslaughter. Indian courts do not need the whole English scheme. They need the contrast.",
          shift: "This was a judge-made distinction, not a numbered Indian section. The Indian Code later put the distinction into two sections.",
          learnMore: "<p>Edward Coke and Matthew Hale were English writers on criminal law. Their phrase, malice aforethought, meant the guilty mind that made a killing murder.</p><p>In an Indian answer, use this only as background. Then write the Code.</p>"
        },
        {
          year: "1837 / 1860",
          name: "Macaulay’s draft, then sections 299 and 300",
          work: "Draft Penal Code, 1837. Indian Penal Code, 1860, in force in 1862.",
          doctrine: "Section 299 defined culpable homicide. Section 300 said when culpable homicide is murder. Section 304 punished culpable homicide that is not murder. Section 304A was a separate offence: death by a rash or negligent act.",
          shift: "The Code replaced the single word malice with a graded set of intentions and knowledge. Reg v Govinda in 1876 is the teaching case on the difference.",
          learnMore: "<p>Culpable homicide is the wider offence. Murder is culpable homicide with the higher intention or knowledge stated in section 300, unless an exception applies.</p><p>The five exceptions matter. Grave and sudden provocation, exceeding private defence in good faith, a public servant exceeding power in good faith, a sudden fight without premeditation, and consent, can pull murder down to culpable homicide not amounting to murder.</p><p class=\"tl-exam-line\"><strong>One line for the exam.</strong> IPC 299 is culpable homicide. IPC 300 is murder. Every murder is culpable homicide. Not every culpable homicide is murder.</p>"
        },
        {
          year: "1958",
          name: "Virsa Singh v State of Punjab",
          work: "AIR 1958 SC 465.",
          doctrine: "Virsa Singh thrust a spear into the victim, who died. The Supreme Court held that if the accused intended the injury, and that injury was sufficient in the ordinary course of nature to cause death, the offence is murder.",
          shift: "The prosecution need not prove that the accused intended death, if the third clause of the murder section is proved.",
          learnMore: "<p>Parties: appellant, Virsa Singh. Respondent, State of Punjab. The State’s conviction for murder was upheld.</p><p>This is the case to cite on the third clause, now clause (c) of BNS section 101.</p>"
        },
        {
          year: "2023 / 2024",
          name: "The same scheme in the Bharatiya Nyaya Sanhita",
          work: "Sections 100, 101, 103, 105 and 106. In force on 1 July 2024.",
          doctrine: "Section 100 is old section 299. Section 101 is old section 300. Section 103 punishes murder, the old section 302. Section 105 punishes culpable homicide not amounting to murder, the old section 304. Section 106 is death by negligence, the old section 304A.",
          shift: "Do not invent a new theory of killing. Write the map, then the case. Check the text of section 103(2) in the bare Act before the examination.",
          learnMore: "<p>Section 103(2) deals with murder by a group on certain grounds. Older IPC books do not have it. Read the current section before you mention it.</p><p>Section 106 is not murder. A rash or negligent act that causes death is a different offence. Jacob Mathew v State of Punjab is the case on criminal medical negligence.</p>"
        }
      ]
    },

    "consideration-eng-in": {
      id: "consideration-eng-in",
      title: "Evolution — consideration (English vs Indian)",
      hook: "English: past generally no, must move from the promisee. India s.2(d): past yes (at desire), any other person can pay the price.",
      beats: [
        {
          year: "1840 / 1861",
          name: "English classical locks",
          work: "Eastwood v Kenyon (1840); Tweddle v Atkinson (1861)",
          doctrine: "Past consideration is generally no consideration. Stranger to the consideration cannot sue. Privity hardens (later Dunlop 1915).",
          shift: "Price of the promise must be a bargained-for exchange from the promisee — not a grateful memory, not a third person’s payment."
        },
        {
          year: "1872 / 1882",
          name: "Indian fork — s.2(d) + Chinnaya",
          work: "Contract Act 1872; Chinnaya v Ramayya (1882) 4 Mad 137",
          doctrine: "Act/abstinence/promise at the promisor’s desire, by promisee or any other person — including past. Chinnaya lets the sister-beneficiary sue.",
          shift: "Statute overwrites the English locks. s.25 then whitelist-opens love/affection, past voluntary service, time-barred debt. Privity is qualified, not abolished."
        }
      ]
    },

    "frustration": {
      id: "frustration",
      title: "Evolution — frustration (Taylor → Satyabrata)",
      hook: "Hall burns → s.56 Indianises ‘impossible’ → hardship is still your process.",
      beats: [
        {
          year: "1863 / 1903",
          name: "English doctrine",
          work: "Taylor v Caldwell (1863); Krell v Henry [1903] 2 KB 740",
          doctrine: "Destruction of the subject-matter (music hall) kills the contract. Krell: frustration of the adventure (coronation procession).",
          shift: "Replaces absolute-contract stubbornness with a kill signal when the specified job becomes impossible or radically different."
        },
        {
          year: "1954",
          name: "Satyabrata Ghose",
          work: "AIR 1954 SC 44",
          doctrine: "s.56 ‘impossible’ is not physics-only; it includes impracticability and frustration of the adventure. Mere commercial hardship / price rise is not frustration.",
          shift: "Indianises Taylor/Krell. Energy Watchdog (2017) later: force-majeure clauses first; s.56 is residual. Self-induced frustration is no frustration."
        }
      ]
    },

    "standard-form": {
      id: "standard-form",
      title: "Evolution — standard-form / unfair terms",
      hook: "Notice ladder (Olley/Thornton) → Indian unconscionability → CPA 2019 unfair-contract overlay.",
      beats: [
        {
          year: "1949 / 1971",
          name: "English notice ladder",
          work: "Olley [1949] 1 KB 532; Thornton [1971] 2 QB 163",
          doctrine: "Killer clauses need reasonable notice at or before formation. Ticket machines and hotel-room boards after check-in fail. Onerous terms need a red hand.",
          shift: "Standard form is valid in principle; the fight is incorporation, not a ban on printed terms."
        },
        {
          year: "2019",
          name: "CPA unfair-contract overlay",
          work: "Consumer Protection Act 2019 (plus s.23/s.16 Contract Act)",
          doctrine: "One-sided deposits, unilateral termination, excessive penalties can be unfair contracts in consumer disputes. Lily White remains the classroom Indian exclusion case.",
          shift: "Statute now polices fairness, not only notice. Syllabus-relevant overlay — freedom of contract is not freedom to hide the landmine."
        }
      ]
    }
  };

const jurisLearnMore = {
  "Aristotle": `<div class="tl-learn">
<p>This note is about Aristotle, in ancient Greece. He is not writing a code of laws. He asks a prior question: what makes a rule <em>fair</em>, and not only "the ruler said it"?</p>
<p><strong>Break it down.</strong></p>
<p><strong>1. He splits rules into two piles.</strong></p>
<ul>
<li><strong>Natural rules.</strong> Rules a decent community would recognise almost anywhere. Do not kill an innocent person. Keep a promise. Give people what they have earned.</li>
<li><strong>Conventional rules.</strong> Local choices. Which side of the road you drive on. What the tax rate is. What the uniform looks like. These are real rules. They do not, by themselves, tell you what is fair.</li>
</ul>
<p>A set of rules for a city is fair when it aims at the good of everyone, not at the ruler's friends. For him, jurisprudence (the study of what law is) begins as the study of justice.</p>
<p><strong>2. A simple example.</strong> A college fine for returning a library book late is conventional. The college could have picked another amount. A warden who takes a student's phone just because he feels like it fails the fairness test. This is an everyday picture. It is not a section of an Indian Act.</p>
<p><strong>3. Who he pushed back against.</strong> The easy line that law is whatever the person in power shouts. Aristotle says you can have an order that people obey, and it can still fail to be a just law.</p>
<p class="tl-exam-line"><strong>One line for the exam.</strong> Aristotle — the study of law starts as the study of justice. Natural rules are the measure of merely local rules.</p>
</div>`,

  "Ulpian": `<div class="tl-learn">
<p>This note is about Ulpian, a Roman lawyer. Students meet him in Justinian's Digest (a later collection), so the date on the card means "taught from that book," not a blog post from the year 200.</p>
<p><strong>Break it down.</strong></p>
<p><strong>1. His definition, in plain words.</strong> Jurisprudence (<em>jurisprudentia</em>) is the study of what is just and what is unjust. Justice is not a mood. It is a steady will to give each person what is theirs. The Latin is <em>suum cuique tribuere</em> — "to each their own."</p>
<p>He hangs three short rules on that:</p>
<ul>
<li>Live honourably.</li>
<li>Harm no one.</li>
<li>Give each person what is due to them.</li>
</ul>
<p>Notice what he does not say. He does not say "because the prince ordered it." <em>Ius</em> just means a right relation between people. He treats that as something you can study, like a science, not as a list of commands.</p>
<p><strong>2. A simple example.</strong> Two neighbours share a lane. One blocks it with a cart. The question is not who shouts louder. The owner is due his cart. The neighbour is due a way through. This is a picture of "to each their own." It is not a section of Indian easement law.</p>
<p><strong>3. Who he pushed back against.</strong> The idea that law is only the prince's order-list. He starts the line this rail keeps: jurisprudence talks about justice and what each person is due. Aquinas later builds on him. Austin later tries to take justice out of the test of "is this law?"</p>
<p class="tl-exam-line"><strong>One line for the exam.</strong> Ulpian — justice is the steady will to give each person what is theirs. Jurisprudence studies right, not a command list.</p>
</div>`,

  "Thomas Aquinas": `<div class="tl-learn">
<p>This note is about Thomas Aquinas, in medieval Italy. He takes Aristotle's idea of fairness and arranges laws in a stack. The order of the stack matters.</p>
<p><strong>Break it down.</strong></p>
<ul>
<li><strong>Eternal law.</strong> God's reason for the whole world. You do not need the theology to use the exam point. It is the top of his stack.</li>
<li><strong>Natural law.</strong> The part of that reason a human mind can grasp: life, family, knowledge, living together in a community.</li>
<li><strong>Human law.</strong> What a city actually writes down. It counts as real law, for him, when it shares in the higher layers. If it does not, it is a <em>corruption</em> of law: force may still back it, but it has missed the job of law, which is to lead people to the common good.</li>
</ul>
<p>The exam Latin is <em>lex injusta non est lex</em>. It means "an unjust law is not a law." Read it as a test of the rule, not as permission to riot. He does not mean a student who dislikes a fee notice may burn the office.</p>
<p><strong>2. A simple example.</strong> "Shops must shut by 10 pm" can be a fair human law. It is about noise and rest. "Only one community may keep a shop" does not give each person what is due. Indian courts do not apply Aquinas. They apply the Constitution. This is a classroom picture of a fairness test, not Indian doctrine.</p>
<p><strong>3. Who he pushed back against.</strong> The idea that the ruler's signature is enough, all by itself. He gives Aristotle's "ought" a ladder of laws. Much later, Austin will say that ladder is morals smuggled into law.</p>
<p class="tl-exam-line"><strong>One line for the exam.</strong> Aquinas — human law should share in natural law. <em>Lex injusta non est lex</em> means an unjust law is a corruption of law, not a licence to riot.</p>
</div>`,

  "Jeremy Bentham": `<div class="tl-learn">
<p>This note is about Jeremy Bentham, in England. He still asks "what ought the law to be?", but he throws out talk of eternal natural rights. His test is usefulness.</p>
<p><strong>Break it down.</strong></p>
<ul>
<li><strong>Utility.</strong> A law is good when it increases the happiness of the greatest number: more pleasure, less pain, counted as carefully as you can.</li>
<li><strong>Expositor.</strong> The lawyer who says what the law <em>is</em>.</li>
<li><strong>Censor.</strong> The lawyer who says what the law <em>ought</em> to be, and then helps write that better law in plain words so ordinary people can read it. That writing-down is codification.</li>
<li><strong>"Nonsense upon stilts."</strong> His name for grand lists of natural rights that you are not allowed to argue with. Pretty words, he says, with nothing holding them up, because a right that cannot survive a count of pain and pleasure is a slogan.</li>
</ul>
<p><strong>2. A simple example.</strong> Should a lane ban loudspeakers after 10 pm? Bentham does not ask "is silence a natural right?" He asks who is hurt, and whether the quieter rule adds more comfort than it takes away. A speaker outside a hospital ward loses. Do not write that Bentham made India's noise rules. He only supplies the test.</p>
<p><strong>3. Who he pushed back against.</strong> Old natural law, when it treats rights as eternal and beyond argument. He does not delete the question "what ought the law to be?" He turns that question into a practical count. Austin later keeps the "what the law is" half, and drops the reform half.</p>
<p class="tl-exam-line"><strong>One line for the exam.</strong> Bentham — test a law by the greatest happiness of the greatest number. Natural-rights talk is "nonsense upon stilts." Separate what the law is from what it ought to be.</p>
</div>`,

  "Friedrich Carl von Savigny": `<div class="tl-learn">
<p>This note is about Savigny, in Germany, 1814. Someone wanted to drop a ready-made French-style code on the German states overnight. Savigny said: not yet.</p>
<p><strong>Break it down.</strong></p>
<ul>
<li><strong>Law grows like a language.</strong> You do not invent a people's language in a committee on Monday and expect them to speak it on Tuesday. Law, he says, is similar.</li>
<li><strong>Volksgeist</strong> (the people's spirit). The shared habits and feelings of a people about how disputes should be settled. It is not a racial slogan, and it is not "whatever a crowd shouts this week."</li>
<li><strong>Custom first, jurists later.</strong> The law lives first in what people already do. Lawyers and scholars tidy it afterwards. A written code is healthy only when that lived law is already mature.</li>
</ul>
<p><strong>2. A simple example.</strong> A housing society already knows who sweeps the stairs and when the gate shuts. A brand-new rulebook that ignores those habits is a joke in the lift. This is a picture. India's Contract Act was written by a committee, and it works. Savigny is a warning about rules with no roots. He does not cancel Indian codes.</p>
<p><strong>3. Who he pushed back against.</strong> Two ideas at once. One: a single rational code fits every nation forever. Two: a legislature can create a people's law just by passing a statute on a timetable. He opens the Historical school: study how the law grew, before you rush to codify it.</p>
<p class="tl-exam-line"><strong>One line for the exam.</strong> Savigny — law grows like language, from the people's shared habits (<em>Volksgeist</em>), custom first. Do not force a code onto a people before that law is ready.</p>
</div>`,

  "John Austin": `<div class="tl-learn">
<p>This note is about John Austin, England, 1832, in <em>The Province of Jurisprudence Determined</em>. He draws a fence around the word "law" and leaves a lot of serious rules outside it.</p>
<p><strong>Break it down.</strong></p>
<p><strong>1. Jurisprudence, for him, studies positive law.</strong> Positive law means law as it is actually laid down, not law as it ought to be. He separates <em>is</em> from <em>ought</em>. A cruel statute can still be valid law. Your disgust is a different subject.</p>
<p><strong>2. Law "properly so called" is a command.</strong> Four parts:</p>
<ul>
<li>A wish of a political superior (the person or body in charge).</li>
<li>Addressed to people who are politically below that superior.</li>
<li>Backed by a <strong>sanction</strong> — a punishment or other harm if you disobey.</li>
<li>From a <strong>sovereign</strong>: the person or body the bulk of people habitually obey, and who habitually obeys no one else.</li>
</ul>
<p>Miss that test — morals, fashion, a club rule, international courtesy — and Austin calls it positive morality, not law properly so called.</p>
<p><strong>3. A simple example.</strong> "Wear a helmet or pay the fine" fits. It is a State order plus a punishment. A gurudwara's rule about covering your head is serious, and it is still not the State's command, so for Austin it is not law properly so called. A classroom limit, not a claim about Indian law: Parliament is not his unlimited sovereign. Article 13 and the basic-structure idea legally limit the highest law-maker. Austin struggles there. He does not explain the Constitution.</p>
<p><strong>4. Who he pushed back against.</strong> Using fairness, or Savigny's people's spirit, as the test of what counts as law. Bentham's "what ought it to be?" is sent off to ethics. On this page he starts the line A → K → H: Austin's command, later Kelsen's basic norm, later Hart's rules. He is the first name, not the whole line.</p>
<p class="tl-exam-line"><strong>One line for the exam.</strong> Austin — law properly so called is the sovereign's command, backed by a sanction. Jurisprudence studies law as it is, not as it ought to be.</p>
</div>`,

  "Karl Marx": `<div class="tl-learn">
<p>This note is about Karl Marx, from the 1859 Preface. You do not need the whole of <em>Capital</em> for this card. He refuses to treat the statute book as a neutral referee.</p>
<p><strong>Break it down.</strong></p>
<ul>
<li><strong>Base.</strong> How a society produces things (farms, factories, shops) and who owns that kit.</li>
<li><strong>Superstructure.</strong> What sits on top of that, including law, courts, and the official story of "rights." The base shapes the legal forms — property, contract, crime — so they look like fairness for everyone, while mostly protecting the class that owns the kit.</li>
<li><strong>"Universal right."</strong> Often, in his view, a class interest wearing the language of a right that belongs to everybody.</li>
<li><strong>The State.</strong> Not Austin's impartial sovereign sitting above the fight. Organised class power with a legal face: police, courts, and Acts that keep the existing pattern of ownership running.</li>
</ul>
<p><strong>2. A simple example.</strong> A city clears street vendors so a mall can have a clean footpath. The notice says "public order" and "the same rules for all." Marx asks who gains the clean footpath, and who loses a day's wage. This is a habit of asking whose interest a neutral-looking rule carries. It is not a finding that every municipal rule is a plot, and it is not a reason to treat the Constitution as a disguise.</p>
<p><strong>3. Who he pushed back against.</strong> The picture of law as a clean command from a neutral sovereign. Looking forward on this rail, he also cuts against Pound: Pound wants to repair the machine so more wants get served. Marx asks who owns the machine.</p>
<p class="tl-exam-line"><strong>One line for the exam.</strong> Marx — law is part of the superstructure. The economic base shapes it, so a class interest can look like a right for everyone.</p>
</div>`,

  "Sir Henry Maine": `<div class="tl-learn">
<p>This note is about Sir Henry Maine, England, 1861, in <em>Ancient Law</em>. Savigny said law grows. Maine adds a direction to that growth.</p>
<p><strong>Break it down.</strong></p>
<p><strong>1. From status to contract.</strong> In progressive societies, he says, people move from status to contract.</p>
<ul>
<li><strong>Status.</strong> Your rights and duties arrive with birth. You are the child of this family, a member of this caste or clan. You do not negotiate them.</li>
<li><strong>Contract.</strong> You take rights and duties on by agreement, as an individual. You bargain.</li>
</ul>
<p>He compares older and newer societies, including village communities. He is naming a movement. He is not saying every bargain is fair.</p>
<p><strong>2. A simple example, and the usual criticism.</strong> A joint family in which one <em>karta</em> alone deals with the outside world is closer to status. Your legal position came with birth. A tenant who signs a lease, and can leave when the term ends, is closer to contract. Say the criticism in the same breath: labour laws, rent control, and consumer laws bring status <em>back</em>, this time as protection, because a "free" contract was hurting the weaker side. The State writes a minimum wage or a safety rule. The person does not bargain for it.</p>
<p><strong>3. Who he pushed back against.</strong> A people's spirit that only looks backward, and the idea that logic alone explains law. Savigny said: grow like a language. Maine says: and the growth has a direction — from birth-position to agreement.</p>
<p class="tl-exam-line"><strong>One line for the exam.</strong> Maine — progressive societies move from status (rights by birth) to contract (rights by agreement). Welfare laws bring a protective status back.</p>
</div>`,

  "Rudolf von Ihering": `<div class="tl-learn">
<p>This note is about Rudolf von Ihering, in Germany. Earlier writers often treated law like a perfect crystal: clean, logical, finished in a library. Ihering said no.</p>
<p><strong>Break it down.</strong> Law is two things at once.</p>
<ul>
<li><strong>Purpose (<em>Zweck</em>).</strong> Law always has a goal. It is not just logic. It is a tool to achieve some social purpose. A law against theft has a purpose: protect property, and keep the peace.</li>
<li><strong>Struggle (<em>Kampf</em>).</strong> Rights are not handed to you for free. You have to fight for them. Law is born from a struggle between different interests in society.</li>
</ul>
<p><strong>Jurisprudence of interests</strong> (<em>Interessenjurisprudenz</em>) is his name for this. Society is full of competing interests: landlord and tenant, worker and owner, husband and wife. Law's job is to balance these fighting interests.</p>
<p><strong>2. A simple example.</strong> A rent Act is not a pretty definition of the word "lease." The landlord wants rent and the flat back. The tenant wants a roof and a fair increase. The Act is the balance that fight produced.</p>
<p><strong>3. Who he pushed back against.</strong> Savigny's quiet picture, in which a people's spirit ripens like a language and nobody pushes. Ihering says growth is a fight. He also pushes against the jurisprudence of concepts (<em>Begriffsjurisprudenz</em>): spinning neat definitions in a library and calling the result law. Definitions are tools for ends. That is the bridge to Pound, who later calls the same job social engineering. On this page the sociological line I → D → P (Ihering, Duguit, Pound) starts here.</p>
<p class="tl-exam-line"><strong>One line for the exam.</strong> Ihering — law is purpose plus struggle. It balances competing interests. It is not just a set of polished definitions.</p>
</div>`,

  "Thomas Erskine Holland": `<div class="tl-learn">
<p>This note is about Thomas Erskine Holland, England, 1880. He says jurisprudence is not the job of learning one country's laws.</p>
<p><strong>Break it down.</strong></p>
<p>Learning the Penal Code, or English land law, is learning the <em>contents</em>. Jurisprudence is the formal science: you study the structure, the grammar of law, which is the same everywhere. Three things make that structure.</p>
<ul>
<li><strong>Right</strong> — what you can claim.</li>
<li><strong>Duty</strong> — what you must do.</li>
<li><strong>Person</strong> — who has the rights and the duties.</li>
</ul>
<p>Grammar (subject, verb, object) is the same shape for every sentence, whatever the story is. Holland says right, duty, and person are the grammar of every law, in every country. He calls jurisprudence the <strong>eye of law</strong>: the eye that sees the form, not the details. A theft section in one code and a theft section in another can use different words and different punishments. The form is still a person, a duty not to take, and a right in the owner. The punishment figure is contents. Contents belong on the criminal-law paper.</p>
<p><strong>2. A simple example.</strong> "A must pay B ₹500" and "the State must not stop C from speaking" look nothing like each other. Holland's eye sorts both into person, right, and duty, and stops. He is not asking whether ₹500 is fair.</p>
<p><strong>3. Who he pushed back against.</strong> Austin's account was still a bit of political theory: a sovereign, a habit of obedience, a story about England. Holland says: stop narrating England. Draw the forms. Do not mix him up with Austin. Form is not a second barking sovereign. He also does not watch social purposes (that is Pound) or what a court does on a Monday (that is the Realists).</p>
<p class="tl-exam-line"><strong>One line for the exam.</strong> Holland — jurisprudence is the formal science of positive law. Right, duty, and person are the grammar. The "eye of law" sees form, not one code's contents.</p>
</div>`,

  "John Salmond": `<div class="tl-learn">
<p>This note is about John Salmond. He gives a definition built for the classroom and the exam.</p>
<p><strong>Break it down.</strong></p>
<p><strong>Jurisprudence is the science of the first principles of civil law.</strong></p>
<ul>
<li><strong>"Civil law" here does not mean civil cases as against criminal cases.</strong> He means the law of the State — the law the State actually enforces in court.</li>
<li><strong>"First principles"</strong> means the basic ideas behind all of those laws: what a right is, a duty, a person, property, possession, and so on.</li>
<li><strong>A fence.</strong> He studies only the principles the State recognises when it administers justice. If the State does not recognise it, it is not law for Salmond. So he is a positivist in a clean sense: law is what the State recognises.</li>
</ul>
<p><strong>2. A simple example.</strong> An elder's view of how brothers should share a house can be morally serious. It becomes part of Salmond's subject when a court, applying the State's law, recognises a right or a possession. Until then it is advice, not a first principle of civil law.</p>
<p><strong>3. Who he pushed back against.</strong> Austin called jurisprudence the "philosophy of positive law." That was a bit vague, a bit philosophical, mixed with talk about the sovereign's power, history, and politics. Salmond says: make it sharp and ready for class. Do not narrate the sovereign's life story. Give students clear definitions they can use in exams and in court. That is why his book was the famous textbook in India and England for about a hundred years. He made the analytical school easy to teach.</p>
<p class="tl-exam-line"><strong>One line for the exam.</strong> Austin: law is the command of the sovereign. Holland: law is the form of right, duty, and person. Salmond: jurisprudence is the science of the first principles of civil law, as the State recognises them.</p>
</div>`,

  "Rudolf Stammler": `<div class="tl-learn">
<p>This note is about Rudolf Stammler, in Germany. He brings natural law back, but not as a frozen list of medieval rules.</p>
<p><strong>Break it down.</strong> Old natural law, in Aquinas, sounded like eternal rules that never change. Stammler says that is wrong. He splits the idea in two.</p>
<ul>
<li><strong>Form — stable.</strong> The method of a just law does not change. Law should aim at justice, at a just community. The form is always "be just."</li>
<li><strong>Content — changing.</strong> The actual rules change as society changes. What was just in 1800 may not be just in 1900.</li>
</ul>
<p>So his phrase is <strong>natural law with a variable content</strong>. In a feudal society, "be just" might mean protect the landlords. In an industrial society, "be just" might mean protect the workers. Same form. Different rules. He is not handing you a thirteenth-century rulebook and calling it eternal.</p>
<p><strong>2. A simple example.</strong> "Do not let the stronger party eat the weaker" can stay as the form. In a factory town the actual rule might be a limit on working hours. In a city of delivery riders the actual rule might be "do not switch the rider off with no reason." The aim did not change. The rule did. A minimum-wage law is that <em>kind</em> of changing rule. It is not "Stammler's Act."</p>
<p><strong>3. Who he pushed back against.</strong> He brings back the "ought" (the question of a just law) that Austin had pushed out of legal study. He does it without pretending thirteenth-century property rules are natural forever. On this page, CCS calls this the revival of natural law. Kohler shares that Natural label, by a different road.</p>
<p class="tl-exam-line"><strong>One line for the exam.</strong> Stammler — natural law with a variable content. The aim of justice stays. The actual rules change with society.</p>
</div>`,

  "John Chipman Gray": `<div class="tl-learn">
<p>This note is about John Chipman Gray, in the United States, 1909. He moves the camera off the statute book and onto the court.</p>
<p><strong>Break it down.</strong></p>
<ul>
<li><strong>Law</strong>, for him, is the rules courts lay down for rights and duties.</li>
<li><strong>A source of law</strong> is the raw material: a statute, a custom, even a professor's opinion. It is not itself the law until a court takes it and applies it.</li>
<li>Before the court speaks, you are guessing. After the court speaks, you have a rule you can rely on, because a court has used it.</li>
</ul>
<p>You can hear a realist note in him (watch the court, not only the paper). This page still gives him the Analytical label. He is talking about rules of right and duty, not about morals. He simply will not let the sovereign's ink be the last word.</p>
<p><strong>2. A simple example.</strong> An Act says "no dismissal without notice." Until a labour court or a High Court says what "notice" means for a person on probation, the worker is guessing. Gray's sentence: the Act is a source. The court's rule is the law. Do not write "in India, statutes are not law." That is his limit, and it feels too court-heavy in a system that also treats a duly made Act as law from the day it starts. Say the limit out loud.</p>
<p><strong>3. Who he pushed back against.</strong> Austin, who put law entirely in the sovereign's command. And Holland, whose grammar never watches an actual decision. Later Realists go further: do not just say "the court lays the rule down." Predict what the court will do.</p>
<p class="tl-exam-line"><strong>One line for the exam.</strong> Gray — law is what the courts lay down. Statutes and customs are sources until a court speaks.</p>
</div>`,

  "Josef Kohler": `<div class="tl-learn">
<p>This note is about Josef Kohler, in Germany. Like Stammler, he brings natural law back. He does it by talking about culture, not about a fixed form.</p>
<p><strong>Break it down.</strong></p>
<ul>
<li><strong>Law is cultural evolution.</strong> Law is not fixed forever. It grows as a civilisation grows.</li>
<li><strong>Jural postulates.</strong> The basic legal assumptions a civilisation lives by. For example: property should be protected, contracts should be honoured, no one should harm others. These are not eternal. When the culture changes, the assumptions change, and the law changes with them.</li>
<li><strong>Neo-Hegelian.</strong> He follows Hegel's idea that history is the forward movement of culture. Law is part of that movement. You can remember "culture moves forward" and skip the philosophy label if you must.</li>
</ul>
<p>This is not Savigny's wish to preserve old custom. Savigny loved the people's spirit and wanted the past kept. Kohler says: do not freeze the past. Culture moves forward. Law must move forward too.</p>
<p><strong>2. A simple example.</strong> A world of family fields may treat property as "do not split the family land." A city of companies may treat property as shares, leases, and data, and may add an assumption the farm world never needed: the person faced with a printed form should not be left alone with it. New environmental duties beside old ownership are that <em>kind</em> of shift. Indian law is not "Hegel unfolding."</p>
<p><strong>3. Who he pushed back against.</strong> A frozen natural law, and a folk-past that only looks back. He shares the Natural label with Stammler for this revival: Stammler is "same aim, changing rules"; Kohler is "culture, moving forward." Pound later borrows the words "jural postulates." Kohler stays on the Natural chip on this rail, not the Sociological one.</p>
<p class="tl-exam-line"><strong>One line for the exam.</strong> Kohler — law is the forward growth of a civilisation's basic legal assumptions (jural postulates), not a frozen folk-past.</p>
</div>`,

  "Léon Duguit": `<div class="tl-learn">
<p>This note is about Léon Duguit, in France. He wants the mystery taken out of public law. People need each other. That fact, he says, is what makes law.</p>
<p><strong>Break it down.</strong></p>
<ul>
<li><strong>No mystical sovereign.</strong> There is no ruler standing above society with a magic right to command.</li>
<li><strong>No "subjective right" you own like a pen.</strong> He does not believe in a little invisible property in your will that exists before society.</li>
<li><strong>Social solidarity</strong> (people depend on each other). The baker needs the doctor. The doctor needs the driver. The city needs all three. Law is the set of duties this mutual need requires. He calls that <strong>objective law</strong>: rules demanded by the fact of mutual need, not by a ruler's will and not by a theory of natural rights.</li>
<li><strong>Property is a social function.</strong> You hold a building or a business because you are doing a job for other people, not because you have a private empire. Even the government is under that law. It is an organ with a job, not Austin's unlimited boss.</li>
</ul>
<p><strong>2. A simple example.</strong> A landlord who locks an empty building while people cannot find a room is, for Duguit, failing a job, not exercising a pure right. A municipality that refuses water to a neighbourhood is not "sovereign, so the discussion is over." It has broken the duty of mutual need. Directive Principles in India can remind you of "property as a job for society." They are constitutional text. Do not write "Article 39 is Duguit."</p>
<p><strong>3. Who he pushed back against.</strong> Austin's legally unlimited sovereign, and the picture of rights as trumps that exist before society. He is the middle of I → D → P: Ihering said interests fight; Duguit says the result is a duty of solidarity that binds the State too. Pound will later list the same social worries. Duguit will not let you bargain that duty away.</p>
<p class="tl-exam-line"><strong>One line for the exam.</strong> Duguit — law is the duty that comes from people needing each other. There is no mystical sovereign, and property is a social job.</p>
</div>`,

  "Roscoe Pound": `<div class="tl-learn">
<p>This note is about Roscoe Pound, in the United States. He treats law as a job to be done, not as a portrait of concepts.</p>
<p><strong>Break it down.</strong></p>
<p><strong>1. Social engineering</strong> is his name for the job. Satisfy as many wants as you can, with as little friction and waste as you can. People want safety, income, a good name, a home, a say. Those wants clash. Law is the workshop that ranks them for a time, so the city does not spend all its energy on the clash.</p>
<p><strong>2. He sorts the wants into three lists.</strong></p>
<ul>
<li><strong>Individual interests:</strong> body, reputation, property, contract.</li>
<li><strong>Public interests:</strong> claims of the State itself.</li>
<li><strong>Social interests:</strong> security, the family, morals, resources, economic progress.</li>
</ul>
<p><strong>Jural postulates</strong> — a phrase he borrows from Kohler — are the basic assumptions of a civilisation that this ranking should respect. For example: people may control what they have acquired. For Pound, you have not described law until you have said what law <em>does</em>.</p>
<p><strong>3. A simple example.</strong> A factory wants to run. A lane wants sleep and clean air. Do not stop at "who gave the order?" Ask which mix — shorter hours, filters, a gap between the gate and the houses — wastes least. Environmental limits in the manner of <em>M.C. Mehta</em> are a picture of that weighing. They are Supreme Court doctrine, not a transcript of Pound.</p>
<p><strong>4. Who he pushed back against.</strong> Law as a closed set of definitions, and law as a bare command. He closes I → D → P: Ihering's purpose, Duguit's solidarity, his own engineering. Set him beside Marx in one sentence. Pound repairs the machine so more wants get served. Marx asks who owns the machine. A fair question back at Pound: who appointed the engineer, and whose trouble gets written off as "waste"?</p>
<p class="tl-exam-line"><strong>One line for the exam.</strong> Pound — law is social engineering: as many wants as possible, as little friction as possible, by weighing individual, public, and social interests.</p>
</div>`,

  "C.K. Allen": `<div class="tl-learn">
<p>This note is about C.K. Allen, and his book <em>Law in the Making</em> (1927). Use him when the question is "where does law come from?", not when the question is "what is justice?"</p>
<p><strong>Break it down.</strong> Austin's single pipe — a sovereign commands, subjects obey — is too thin for that question. Allen says law is made in more than one way, and the ways work together.</p>
<ul>
<li><strong>Custom.</strong> Practices people already treat as binding. A court may later recognise them.</li>
<li><strong>Precedent.</strong> What a higher court has decided, which later courts follow.</li>
<li><strong>Legislation.</strong> Acts and rules, made on purpose and dated.</li>
<li><strong>Equity.</strong> The body of fairness that grew up beside the strict common law. Most of it is absorbed now. You still have to be able to name it as a source.</li>
</ul>
<p>He is the toolkit for a sources answer. This page gives him one chip only: Definitions / sources. It does not also badge him Historical or Analytical.</p>
<p><strong>2. A simple example.</strong> One shop dispute can use four doors. The Sale of Goods Act is legislation. A High Court decision on quality is precedent. A trade habit about when payment is due may be custom, if it is certain, reasonable, and treated as binding. A harsh forfeiture that a court softens still has the smell of equity. A full Indian answer also names the Constitution. Allen's list is the spine of that answer, not the whole list.</p>
<p><strong>3. Who he pushed back against.</strong> Writing "law is the command of the sovereign" even when the question is about sources. A command theory cannot comfortably say why a custom or a decided case binds.</p>
<p class="tl-exam-line"><strong>One line for the exam.</strong> Allen — law is made through custom, precedent, legislation, and equity together, not through one command alone.</p>
</div>`,

  "American Realists (Holmes / Llewellyn / Frank)": `<div class="tl-learn">
<p>This note is about the American Realists. Three names carry it, and they are not copies of each other. The card uses a span of years because Holmes writes in 1897 and the group is taught after Pound.</p>
<p><strong>Break it down.</strong> Stop admiring the rule in the book. Watch what officials actually do.</p>
<ul>
<li><strong>Holmes</strong> (<em>The Path of the Law</em>): if you want to know the law, predict what the courts will do in fact. His "bad man" does not care about the sermon. He cares about the consequence: what will they do to me?</li>
<li><strong>Llewellyn — rule-scepticism.</strong> The paper rule does not, by itself, decide the case. One sentence can be read two ways. A lot of the real work is which reading the court chooses.</li>
<li><strong>Frank — fact-scepticism.</strong> Even a clear rule meets unclear facts. Witnesses forget. The wrong person is believed. The file is a story.</li>
</ul>
<p>Together: <strong>law in action</strong>, not law in books.</p>
<p><strong>2. A simple example.</strong> Same bail section, two Mondays, two judges. The text did not change. One judge is content with a clean record. The other wants sureties the family cannot raise. The law that person meets is Monday's decision. This is not "Indian judges ignore the BNS." It is a warning that outcomes also move with the facts, the workload, and who is believed.</p>
<p><strong>3. Who they pushed back against.</strong> Gray had pointed at the court, but he still trusted the rule the court lays down. Pound had a tidy chart of interests. Realists distrust both the paper rule and that tidy chart. They do not bring back a natural-law fairness test. They watch officials.</p>
<p class="tl-exam-line"><strong>One line for the exam.</strong> American Realists — law in action is a prediction of what officials will do. Paper rules (Llewellyn) and the facts as found (Frank) can both slip.</p>
</div>`,

  "Hans Kelsen": `<div class="tl-learn">
<p>This note is about Hans Kelsen, and the Pure Theory of Law. "Pure" does not mean the law is morally clean. It means he wants a study of law that does not borrow its tests from morals or from sociology.</p>
<p><strong>Break it down.</strong></p>
<p><strong>1. A pyramid of norms</strong> (he calls the shape a <em>Stufenbau</em>). A norm is a legal "ought" — a rule saying something ought to be done. Each rule is valid because a higher rule authorises it.</p>
<ul>
<li>A municipal bye-law is valid because an Act allows it.</li>
<li>The Act is valid because the Constitution allows it.</li>
</ul>
<p>At the top you cannot keep finding a higher legal rule, or you go in a circle. So you <em>assume</em> a starting point. That assumption is the <strong>Grundnorm</strong> (basic norm). Roughly: "the historically first constitution ought to be obeyed." It is not a proof that the constitution is just. It is not Austin's person with a gun. It is the assumption you need if the documents below are going to count as law at all.</p>
<p><strong>Validity</strong> means "this rule is inside the chain." It does not mean "this rule is fair." A cruel rule can be valid. A kind custom that no higher rule recognises is not, inside this study, a legal norm.</p>
<p><strong>2. A simple example.</strong> A traffic challan is "valid" in Kelsen's sense when the rule it quotes was made under the motor-vehicles law, and that law sits under the Constitution you are already treating as the place you start. Whether the fine is too heavy is a political question. He parks it outside the pure theory. A classroom picture of 26 January 1950: people can be described as starting from a new assumption — the Constitution of India ought to be obeyed. Do not write "Grundnorm means the Constitution." Do not write "the Vedas are the Grundnorm." The Grundnorm is the assumption, not the document.</p>
<p><strong>3. Who he pushed back against.</strong> Austin's human sovereign. Kelsen replaces the person with a chain of authorisation. He also says the State <em>is</em> the legal order, not a second thing standing beside the law. He is the middle of A → K → H. Hart will look at what officials actually accept, instead of a floating assumption.</p>
<p class="tl-exam-line"><strong>One line for the exam.</strong> Kelsen — a rule is valid because a higher rule authorises it, up to an assumed basic norm (Grundnorm). Valid is not the same as just.</p>
</div>`,

  "H.L.A. Hart": `<div class="tl-learn">
<p>This note is about H.L.A. Hart and his 1961 book <em>The Concept of Law</em>. He asks a plain question: what makes a set of rules a legal system, and not just orders from a man with a gun?</p>
<p><strong>Break it down.</strong></p>
<p><strong>1. The main idea: law is two kinds of rules, working together.</strong></p>
<ul>
<li><strong>Primary rules (duty rules).</strong> Rules that tell people what they must or must not do. For example, do not steal, and do not kill.</li>
<li><strong>Secondary rules (power rules).</strong> "Rules about rules." They repair a society that only has "do this" and "don't do that," so a modern legal system can work.
<ul>
<li><strong>Rule of recognition.</strong> The test officials (judges, for example) use to identify which rules count as law in that system. A simple picture of an Indian test is "what the Constitution validates is law." Hart did not draft Article 13. This is a picture, not Indian doctrine.</li>
<li><strong>Rule of change.</strong> Rules that give someone authority to make a law, change a law, or cancel a law. For example, how Parliament passes an Act.</li>
<li><strong>Rule of adjudication.</strong> Rules that give courts the power to decide whether a primary rule has been broken.</li>
</ul>
</li>
</ul>
<p>A will or a contract is often a power rule: a recipe, not a threat. Do the steps, and the law treats the result as valid. Miss the steps, and the result is simply void. You have not "disobeyed."</p>
<p><strong>2. "Being obliged" is not the same as "having an obligation."</strong></p>
<ul>
<li><strong>Being obliged (Austin's picture).</strong> You comply only out of fear of punishment. A robber says "your money or your life." You hand over the wallet. You were forced.</li>
<li><strong>Having an obligation (Hart's picture).</strong> You follow the rule because it is accepted as a standard, from what he calls the internal point of view. Officials use it as the test. You are not only afraid of being caught.</li>
</ul>
<p><strong>3. A simple example.</strong> The Succession Act tells you how to make a will. Skip the signatures and you have not disobeyed an order. You have failed to use a power, so there is no will.</p>
<p><strong>4. Who he pushed back against.</strong> He closes the line A → K → H (Austin, then Kelsen, then Hart). Austin's command describes a gunman. A gunman cannot explain wills, contracts, or officials who accept a rule rather than only fear it. Kelsen explains a chain of rules by assuming a basic norm. Hart looks at the social practice of officials: the rule of recognition is that practice, described from inside.</p>
<p class="tl-exam-line"><strong>One line for the exam.</strong> Hart — law is duty-rules plus rules of recognition, change, and adjudication. Being forced by a threat is not the same as having a legal obligation.</p>
</div>`
};
  timelines["juris-defs"].beats.forEach((beat) => {
    const note = jurisLearnMore[beat.name];
    if (!note) return;
    const picture = g.LLB.memoryFigure ? g.LLB.memoryFigure(beat.name) : "";
    beat.learnMore = picture + note;
  });

  g.LLB.timelines = timelines;
  g.LLB.topicTimelines = {
    "j-def-evolution": [{ id: "juris-defs", mode: "full" }],
    "j-natural": ["nl-revival"],
    "j-analytical": ["analytical-akh"],
    "j-kelsen-pure": ["kelsen-pure"],
    "j-historical": ["hist-savigny-maine"],
    "j-socio": ["socio-pound"],
    "c-21": ["art21"],
    "c-fr-dpsp-cases": ["basic-structure"],
    "c-15-16-reservation": ["equality-ews"],
    "c-14-18": ["equality-ews"],
    "c-19a": ["press-speech"],
    "t-strict": ["rylands-mehta"],
    "t-rylands-elements": ["rylands-mehta"],
    "t-mehta-absolute": ["rylands-mehta"],
    "t-vicarious": ["state-torts"],
    "t-kasturilal": ["state-torts"],
    "t-negligence": ["donoghue-india"],
    "cr-general": ["ipc-bns"],
    "cr-homicide": ["ch-murder-code"],
    "cr-bns152": ["ipc-bns"],
    "k-consideration": ["consideration-eng-in"],
    "k-eng-vs-indian": ["consideration-eng-in"],
    "k-discharge": ["frustration"],
    "k-frustration-limits": ["frustration"],
    "k-standard": ["standard-form"]
  };
})(window);
