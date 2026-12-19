/* 20-mark answers for chapters whose earlier model answer was only a 10-marker. */
(function (g) {
  function A(year, section, marks, title, paras) {
    return { year: year, section: section, marks: marks, title: title, answer: paras.map(function (p) { return "<p>" + p + "</p>"; }).join("") };
  }
  function add(map) {
    g.LLB.workedAnswers = g.LLB.workedAnswers || {};
    Object.keys(map).forEach(function (k) {
      g.LLB.workedAnswers[k] = (g.LLB.workedAnswers[k] || []).concat(map[k]);
    });
  }
  add({
    "j-hist-vs-legalhist": [
      A("chapter 20-mark", "C", "20", "Distinguish historical jurisprudence from legal history.", [
        "How to draft: define both, give one example of each, name Savigny and Maine on one side, and close with the sentence that dates are not a theory.",
        "Legal history is the record of what happened in a particular legal system. It tells the order of statutes, courts, conquests and repeals. The reception of English law in India, the enactment of the Contract Act in 1872, and the replacement of the Penal Code by the Bharatiya Nyaya Sanhita are legal history. The method is chronology. The product is a timeline of one system.",
        "Historical jurisprudence is a theory about the nature of law drawn from history. It asks what history teaches about how law grows. Savigny said that law is the product of the Volksgeist, the common consciousness of the people, and that custom comes before legislation. Maine said that progressive societies move from status to contract. These are theories. They use history, but they are not a chronicle.",
        "The distinction matters in the examination. A question on the historical school is not answered by narrating Magna Carta or the Regulating Act. It is answered by Savigny’s Volksgeist, his distrust of premature codification, and Maine’s formula, with one criticism. A question on legal history asks what happened, and in what order.",
        "Indian illustration: the passing of the Contract Act is legal history. Maine’s use of Indian village communities, to show a society still organised by status, is historical jurisprudence. A good lawyer needs both. The timeline tells what the law was. The theory tells why law is said to grow.",
        "Conclusion: legal history describes one system. Historical jurisprudence uses history to explain the nature of law. Do not answer one question with the other."
      ])
    ],
    "j-analytical-vs-natural": [
      A("chapter 20-mark", "C", "20", "Distinguish analytical positivism from natural law.", [
        "How to draft: state the is and the ought, name Austin, Kelsen and Hart on one side and the classical and revived natural lawyers on the other, and give one Indian illustration.",
        "Analytical positivism asks what the law is. It separates validity from moral merit. A rule may be valid law even if it is unjust, if it satisfies the test of the system. Natural law asks what the law ought to be. It measures human law by reason, justice, or a moral order.",
        "Austin defined law as the command of a sovereign backed by a sanction. Kelsen built law as a hierarchy of norms, ending in a presupposed Grundnorm, and tried to keep the theory pure of morals and sociology. Hart defined a legal system as a union of primary and secondary rules, closed by a rule of recognition which officials accept. All three refuse to say that an unjust rule is not law merely because it is unjust. They may still criticise the rule.",
        "Natural law, from the classical writers to the revival after the wars, says that an unjust law is a corruption of law, or at least that law is answerable to justice. Stammler spoke of natural law with a variable content. The revival insisted that law cannot be understood as bare power.",
        "Indian illustration: Article 21, after Maneka Gandhi, requires procedure to be just, fair and reasonable. A positivist can say that this is now the law because the Court and the Constitution so provide. A natural lawyer can say that the Court refused to treat any enacted procedure as enough, because liberty has a moral content. Both sentences can be written. They should not be mixed into one.",
        "Conclusion: analytical jurisprudence separates the is from the ought. Natural law joins them. The examination answer states both, names the thinkers, and does not pretend that Indian courts have chosen only one."
      ])
    ],
    "j-socio-vs-hist": [
      A("chapter 20-mark", "C", "20", "Distinguish the sociological school from the historical school.", [
        "How to draft: say that both reject Austin’s sudden command, then separate Savigny and Maine from Pound and Duguit, and give one Indian example.",
        "The historical school and the sociological school both reject the idea that law is only the command of a sovereign, made in a moment. They differ in the question they ask.",
        "The historical school looks backward. Savigny said that law grows with the Volksgeist, silently, like language. Legislation that ignores the people’s consciousness will fail. Maine studied the movement of progressive societies from status to contract, and he used custom and early institutions as evidence. The school explains law by its past.",
        "The sociological school looks at the present task of law. Pound described law as social engineering: the satisfaction of overlapping interests with the least friction. He classified individual, public and social interests. Duguit grounded law in social solidarity, not in sovereign command. The school asks what law does in society now, and how conflicting claims are adjusted.",
        "Indian illustration: Maine’s account of the village community is historical. The reservation cases, and the environmental cases such as M.C. Mehta, are sociological in Pound’s sense, because the court weighs competing interests. A historical answer that ends with Pound has answered the wrong school.",
        "Conclusion: the historical school explains law by growth from the past. The sociological school explains law by its present social function. Both oppose Austin, but they are not the same school."
      ])
    ],
    "j-law-morals": [
      A("chapter 20-mark", "C", "20", "Discuss the relationship between law and morals.", [
        "How to draft: give examples where law and morals meet and where they part, state the positivist separation, state Fuller and Devlin, and close with Hart.",
        "Law and morals overlap, but they are not the same. Murder is both immoral and illegal. A parking rule may be legal without being a moral duty. Gratitude may be a moral duty without being a legal duty. The examination question asks how far the law should enforce morals, and whether an immoral rule can still be law.",
        "The positivist answer is that validity and merit are separate. Hart said that law and morals influence each other, but that a rule does not cease to be law merely because it is unjust. The separation helps the citizen to see the law as it is, and then to criticise it. If every unjust rule were declared not to be law, the criticism would be hidden.",
        "Fuller answered that law has an inner morality. Rules must be general, published, prospective, clear, consistent, possible to obey, stable, and administered as announced. A system which fails these conditions fails as law. Devlin argued that a society may enforce its shared morality, because a society needs a shared moral cement. Hart replied that not every moral disagreement threatens society, and that private immorality is not always the law’s business.",
        "Indian illustration: adultery was a crime under section 497 of the Penal Code. In Joseph Shine the Supreme Court struck it down, holding that the section violated dignity and equality. The case shows morals, constitutional morality, and criminal law meeting. It does not show that every moral wrong is a crime.",
        "Conclusion: law often enforces morals, but it does not enforce all of them. Validity is not the same as justice. Fuller’s inner morality and Devlin’s enforcement thesis are the two answers to set against Hart."
      ])
    ],
    "c-duties": [
      A("chapter 20-mark", "C", "20", "Discuss the Fundamental Duties under Article 51A, and their relation to Fundamental Rights.", [
        "How to draft: state the 42nd and 86th Amendments, list the duties, say they are not directly enforceable, and give one case.",
        "Fundamental Duties were added by the 42nd Amendment, 1976, as Article 51A. The 86th Amendment, 2002, added the duty of a parent or guardian to provide opportunities for education to a child between six and fourteen.",
        "The duties include abiding by the Constitution and respecting the Flag and the Anthem, cherishing the ideals of the freedom struggle, protecting sovereignty and unity, defending the country, promoting harmony, preserving composite culture, protecting the environment, developing scientific temper, safeguarding public property, striving for excellence, and providing education to one’s child.",
        "The duties are not enforceable by a writ in the same way as Fundamental Rights. Article 51A contains no penalty. Their use is interpretive. Courts read them with rights and directive principles. Environmental directions have drawn support from Article 51A(g), read with Article 21. The duty to strive towards excellence has been cited in education cases.",
        "Duties do not cancel rights. A citizen’s freedom of speech is not lost because Article 51A asks him to respect institutions. The proper relation is balance. Rights protect the citizen against the State. Duties remind the citizen of obligations to the Constitution, other citizens, and the environment.",
        "Conclusion: Article 51A is a constitutional reminder, not a substitute for Part III. Write the list, the two amendments, and one case in which a court used a duty."
      ])
    ],
    "t-nervous-shock": [
      A("chapter 20-mark", "C", "20", "Discuss liability for nervous shock in the law of torts.", [
        "How to draft: define the claim, exclude grief, separate primary and secondary victims, and state foreseeability and proximity.",
        "Nervous shock is a recognised psychiatric illness caused by negligence or by an intentional act. Ordinary grief, sorrow, or fright without illness is not actionable. The plaintiff must prove a medical condition, not merely distress.",
        "The illness must be reasonably foreseeable. The usual standard is a person of ordinary fortitude, unless the defendant knew of a special susceptibility. The claim is part of negligence. Duty, breach, causation and damage must still be proved.",
        "A primary victim is a person within the zone of physical danger. A secondary victim suffers shock by witnessing the event or its immediate aftermath. For a secondary victim the court requires a close relationship, proximity of time and place, and perception by the plaintiff’s own senses. Learning of the event later from a third person is usually not enough.",
        "The English line runs through Dulieu v White, Hambrook v Stokes and McLoughlin v O’Brian. Indian courts apply foreseeability and proximity in the same way. The defendant is not liable for every consequence of a frightening event.",
        "Conclusion: nervous shock is actionable when negligence causes a foreseeable psychiatric illness. Grief alone is not a tort."
      ])
    ],
    "cr-mens-rea": [
      A("chapter 20-mark", "C", "20", "Explain mens rea and actus reus, and the exceptions of strict liability.", [
        "How to draft: state the maxim, define both elements, distinguish motive, and explain strict liability.",
        "Actus non facit reum nisi mens sit rea means that the act is not guilty unless the mind is guilty. A crime ordinarily requires actus reus and mens rea.",
        "Actus reus is the external element: the act, the omission where there is a duty to act, the circumstances, and the consequence required by the section. Mens rea is the mental element. The section may require intention, knowledge, rashness or negligence. The prosecution must prove the mental element which that section names.",
        "Motive is the reason for the act. Intention is the decision to bring about the result. A good motive does not excuse an intended crime. A bad motive does not create liability where the required intention is absent.",
        "Strict liability is the exception. Some statutes punish the act without mens rea, usually to protect public welfare. The exception is not presumed. It must appear from the statute. Seriousness of the offence does not by itself remove mens rea.",
        "Conclusion: the guilty act and the guilty mind are both required, unless the statute creates strict liability. Motive explains. It does not replace mens rea."
      ])
    ],
    "cr-unlawful-assembly": [
      A("chapter 20-mark", "C", "20", "Explain unlawful assembly and the liability of its members.", [
        "How to draft: state five persons and the common object, list the objects, then section 190, and distinguish common intention.",
        "Section 189 of the Sanhita defines an unlawful assembly as an assembly of five or more persons with a common object of the kind listed in the section. The objects include overawing the government, resisting the law, committing mischief or criminal trespass, taking property by criminal force, and compelling a person to do what he is not legally bound to do.",
        "A lawful meeting does not become unlawful merely because it is large. The common object must be unlawful in the sense of the section. The object may be formed on the spot. A person who joins, knowing the object, becomes a member.",
        "Section 190 makes every member liable for an offence committed in prosecution of the common object, or which the members knew to be likely. This is constructive liability. A member may be liable even if he did not himself strike the blow.",
        "Common intention under section 3(5) is different. It can apply to two persons, and it requires a shared intention. Common object requires five persons and an unlawful assembly. The two sections should not be written as if they were the same.",
        "Conclusion: unlawful assembly needs five persons and a listed common object. Section 190 then fixes liability on every member for offences done in prosecution of that object."
      ])
    ],
    "k-offer-vs-itt": [
      A("chapter 20-mark", "C", "20", "Distinguish an offer from an invitation to treat, with cases.", [
        "How to draft: define both, give shop, catalogue, advertisement and tender, and cite Boots and Carlill.",
        "A proposal under section 2(a) is a willingness to do or abstain from doing something, signified to another in order to obtain his assent. The proposer intends to be bound when the other accepts.",
        "An invitation to treat is only an invitation to make an offer. The person who displays goods or invites tenders does not promise to be bound by the display itself. He may accept or reject the offer which follows.",
        "A shop window and a self-service shelf are invitations to treat. In Pharmaceutical Society v Boots the customer offered to buy at the counter, and the shop accepted there. A catalogue is usually an invitation. An advertisement is usually an invitation, unless it is definite enough to be an offer. Carlill v Carbolic Smoke Ball Co. is the exception: the company offered a reward for performance, and Mrs Carlill accepted by using the smoke ball.",
        "A notice inviting tenders is an invitation. The tender is the offer. The person inviting tenders may reject the highest or the lowest tender, unless the notice itself promises to accept a particular tender.",
        "Conclusion: an offer is ready for acceptance. An invitation to treat only asks the other party to make an offer. The cases to cite are Boots, Carlill, and the tender illustration."
      ])
    ],
    "k-privity-exceptions": [
      A("chapter 20-mark", "C", "20", "Explain the doctrine of privity of contract and its exceptions in Indian law.", [
        "How to draft: state the rule, separate it from section 2(d), and write each exception with one case or illustration.",
        "Privity means that only a party to a contract can sue on it. A stranger cannot sue merely because the contract benefits him. Dunlop v Selfridge is the English statement. M.C. Chacko v State Bank of Travancore is the Indian authority.",
        "Section 2(d) is not an exception to privity. Consideration may move from a third person, but the plaintiff must still be a party, or must fall within an exception. Chinnaya v Ramayya is a case of a promisee suing, not of a stranger suing.",
        "The exceptions are a beneficiary under a trust, a person claiming under a family or marriage settlement, a person in whose favour the parties acknowledge a liability, a covenant running with land, a right conferred by statute, and an assignee of contractual rights.",
        "The exceptions are closed. A court will not create a new exception merely because the stranger was meant to benefit. The plaintiff must bring the facts within a recognised exception.",
        "Conclusion: a stranger to the contract cannot sue. The Indian exceptions are trust, family settlement, acknowledgement, covenants running with land, statute, and assignment."
      ])
    ],
    "k-wager-contingent": [
      A("chapter 20-mark", "C", "20", "Distinguish a wagering agreement from a contingent contract, and explain whether insurance is a wager.", [
        "How to draft: define both, state section 30 and section 31, and separate insurance, lottery and a contract of sale.",
        "A wager is a promise to pay money or money’s worth on an uncertain event, where neither party has any interest except the stake. Section 30 makes a wagering agreement void. It does not, by itself, make the wager illegal.",
        "A contingent contract under section 31 depends on a collateral event. It is valid, and it is enforced under sections 32 to 36. The parties have a real interest in the contract. In a wager the only interest is the stake.",
        "Insurance is not a wager. The insured has an insurable interest. The object is protection against loss, not a bet. A lottery is generally a wager unless a statute permits it. A competition decided by skill is not a wager. A sale is not a wager merely because the market may move. It becomes a wager if the parties intend only to pay the difference, and never to deliver.",
        "Do not cite section 29 for a wager. Section 29 is uncertainty. Section 30 is wager. Section 31 is contingent contract.",
        "Conclusion: a wager is void. A contingent contract is valid. Insurance is not a wager, because the insured has an insurable interest."
      ])
    ],
    "k-frustration-limits": [
      A("chapter 20-mark", "C", "20", "Explain frustration of contract and the limits of section 56.", [
        "How to draft: state both paragraphs of section 56, cite Taylor v Caldwell and Satyabrata Ghose, and list the limits.",
        "Section 56 says that an agreement to do an impossible act is void. A contract which, after it is made, becomes impossible or unlawful, becomes void when the act becomes impossible or unlawful.",
        "In Taylor v Caldwell a music hall was destroyed by fire before the concerts. The contract was discharged. In Satyabrata Ghose the Supreme Court held that Indian law applies section 56, and that impossibility includes a situation in which the foundation of the contract is destroyed. The word impossible is not confined to physical impossibility.",
        "The limits are these. A rise in price, commercial difficulty, and a bad bargain do not frustrate a contract. Self-induced impossibility does not frustrate it. If the contract provides for the event, the clause is applied first. A force majeure clause is applied before the general doctrine.",
        "After frustration the contract ends without breach. Section 65 may require restoration of a benefit received. Damages for breach are not the remedy, because there is no breach.",
        "Conclusion: frustration requires impossibility, illegality, or a destroyed foundation. Hardship and a bad bargain are not enough."
      ])
    ],
    "k-hadley": [
      A("chapter 20-mark", "C", "20", "Explain remoteness of damage under section 73, with Hadley v Baxendale.", [
        "How to draft: state the two limbs, narrate Hadley, add mitigation, and distinguish tort remoteness.",
        "Section 73 allows compensation for loss which naturally arose in the usual course of things from the breach, or which the parties knew, when they made the contract, to be likely to result from the breach. Remote and indirect loss is not recoverable.",
        "In Hadley v Baxendale the mill stopped because the carriers delayed the broken crankshaft. The mill owners claimed lost profits. The court refused that claim. The carriers had not been told that the mill would stop without the shaft. Ordinary loss from delay could be recovered. The special loss could not, because it was not in the contemplation of both parties at the time of the contract.",
        "The knowledge that matters is knowledge at the time of the contract. If special circumstances are disclosed then, special loss may be recovered. If they are not disclosed, only ordinary loss is recoverable. The plaintiff must also mitigate. He cannot recover a loss which reasonable steps would have avoided.",
        "Contract remoteness is not tort remoteness. Contract uses contemplation. Tort uses the foreseeable kind of damage, from The Wagon Mound. The two tests should not be mixed.",
        "Conclusion: section 73 has two limbs. Hadley is the case. Remote loss, and loss which the plaintiff could have avoided, are not recoverable."
      ])
    ]
  });
})(window);
