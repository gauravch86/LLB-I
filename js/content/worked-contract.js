/* Full 20-mark answers for K-1005 chapters that previously had only a short note. */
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
    "k-scope": [
      A("chapter 20-mark", "C", "20", "Define a contract and explain the scope of the Indian Contract Act, 1872.", [
        "How to draft: quote section 2(h), state the essentials in section 10, distinguish agreement from contract, and say what Contract-I includes and excludes.",
        "Section 2(h) says that an agreement enforceable by law is a contract. Every contract is an agreement. Every agreement is not a contract. A social promise to dine with a friend is an agreement, but it is not a contract, because the parties do not intend legal relations.",
        "Section 10 says that all agreements are contracts if they are made by the free consent of parties competent to contract, for a lawful consideration and with a lawful object, and are not hereby expressly declared to be void. These are the essentials. If any essential is missing, the agreement is not a contract.",
        "The Indian Contract Act came into force on 1 September 1872. It codified the general principles of contract. Contract-I covers sections 1 to 75: proposal and acceptance, consideration, capacity, free consent, lawful object, void agreements, contingent contracts, performance, quasi-contracts, and remedies for breach. Sale of goods was removed by the Sale of Goods Act, 1930. Partnership was removed by the Partnership Act, 1932.",
        "Indian law follows English principles, but it is a code, and it departs from English law in places. Consideration may move from any other person. Past consideration is good. Section 74 gives reasonable compensation for a named sum, without the English distinction between liquidated damages and penalty in the same form.",
        "Conclusion: a contract is an agreement enforceable by law. Section 10 states the essentials. The Act of 1872 is the general law, and Contract-I is confined to sections 1 to 75."
      ])
    ],
    "k-offer": [
      A("Dec 2024", "C", "20", "Define a proposal and state the legal rules relating to proposal and acceptance.", [
        "How to draft: define proposal and acceptance, state the rules of communication and revocation, and cite Carlill, Hyde v Wrench and Lalman Shukla.",
        "Section 2(a) says that when one person signifies to another his willingness to do or to abstain from doing anything, with a view to obtaining the assent of that other, he is said to make a proposal. The proposal must be definite. It must be communicated. An intention locked in the mind is not a proposal.",
        "Acceptance is the assent to the proposal. Section 7 requires that acceptance be absolute and unqualified. A counter-offer is not acceptance. In <em>Hyde v Wrench</em> an offer to sell for one thousand pounds was met by an offer to buy for nine hundred and fifty. That was a rejection, and the original offer could not later be accepted. Acceptance must also be communicated. Silence is not acceptance. In <em>Felthouse v Bindley</em> the uncle could not treat the nephew’s silence as acceptance.",
        "A general offer may be accepted by any person who performs the condition. In <em>Carlill v Carbolic Smoke Ball Co.</em> the company offered a reward to anyone who used the smoke ball and still caught influenza. Mrs Carlill used it, caught influenza, and recovered the reward. Communication of acceptance was not required in the ordinary way, because the offer itself asked for performance.",
        "A proposal may be revoked before acceptance is complete against the proposer. Acceptance may be revoked before it is complete against the acceptor. In <em>Lalman Shukla v Gauri Dutt</em> a servant who traced the missing boy without knowing of the reward could not claim it, because he had not accepted the offer. Knowledge of the offer is necessary for acceptance.",
        "Conclusion: a proposal is a definite willingness communicated to another. Acceptance must be absolute, communicated, and made with knowledge of the proposal. Revocation is a race against the completion of communication."
      ])
    ],
    "k-consideration": [
      A("Dec 2024", "C", "20", "Define consideration and explain its kinds. How does Indian law differ from English law?", [
        "How to draft: quote section 2(d), state the English rules, state the two Indian widenings, and keep privity separate.",
        "Consideration is the price of the promise. Section 2(d) says that when, at the desire of the promisor, the promisee or any other person has done or abstained from doing, or does or abstains from doing, or promises to do or to abstain from doing, something, such act, abstinence or promise is called a consideration for the promise.",
        "Consideration may be past, present or future. Past consideration is an act already done at the desire of the promisor. Present consideration is an act done at the time of the promise. Future, or executory, consideration is a promise for a promise. Consideration need not be adequate, but it must be real and lawful.",
        "English law requires consideration to move from the promisee. In <em>Tweddle v Atkinson</em> the son could not sue on a promise made to his father. English law also generally refuses past consideration. Indian section 2(d) is wider in both respects. Consideration may move from the promisee or any other person. In <em>Chinnaya v Ramayya</em> the promisee could sue though the consideration moved from her mother. Past consideration is good if it was at the promisor’s desire.",
        "Privity is a different rule. A stranger to the contract cannot sue, even in India, unless an exception applies. Section 2(d) widens who may furnish consideration. It does not abolish privity of parties. Section 25 makes an agreement without consideration void, except a written and registered promise to a near relation out of natural love and affection, compensation for a past voluntary service, and a written promise to pay a time-barred debt.",
        "Conclusion: consideration is the price of the promise. India accepts past consideration and consideration from a third person. India still requires the plaintiff to be a party, unless an exception to privity applies."
      ])
    ],
    "k-object": [
      A("2022", "C", "20", "Discuss lawful object and public policy under section 23.", [
        "How to draft: quote section 23, list the heads of unlawfulness, and use Gherulal Parakh for public policy.",
        "Section 23 says that the consideration or object of an agreement is lawful, unless it is forbidden by law, or is of such a nature that, if permitted, it would defeat the provisions of any law, or is fraudulent, or involves or implies injury to the person or property of another, or the court regards it as immoral or opposed to public policy. In each of these cases the consideration or object is unlawful. An agreement with an unlawful consideration or object is void.",
        "Forbidden by law means prohibited by statute or by a rule having the force of law. Defeating the law includes an agreement whose real purpose is to evade a legal provision. Fraudulent means an agreement to deceive. Injury to person or property includes an agreement to assault or to damage goods. Immoral means contrary to accepted standards of morality, such as an agreement for future illicit cohabitation.",
        "Public policy is the widest head, and the most carefully limited. In <em>Gherulal Parakh v Mahadeodas Maiya</em> the Supreme Court held that the doctrine of public policy is not to be extended lightly. Courts should not invent new heads of public policy without clear reason. An agreement is not void merely because it is harsh. It is void if it falls within a recognised head, such as trading with an enemy, interference with the course of justice, or an agreement to stifle a prosecution.",
        "Sections 26, 27 and 28 are special applications of public policy. An agreement in restraint of marriage, trade, or legal proceedings is void, subject to the exceptions written in those sections. Section 24 says that if any part of a single consideration or object is unlawful, the agreement is void.",
        "Conclusion: section 23 is the test of lawful consideration and object. Public policy is part of that test, but it is applied with restraint, as Gherulal Parakh requires."
      ])
    ],
    "k-capacity": [
      A("Dec 2024", "C", "20", "Who is competent to contract? Explain sound mind and the position of a minor.", [
        "How to draft: quote section 11, explain section 12, state Mohori Bibee, and add necessaries under section 68.",
        "Section 11 says that every person is competent to contract who is of the age of majority according to the law to which he is subject, who is of sound mind, and who is not disqualified from contracting by any law to which he is subject. Majority, sound mind, and absence of disqualification are the three conditions.",
        "Section 12 explains sound mind. A person is of sound mind for the purpose of contracting if, at the time when he makes it, he is capable of understanding it and of forming a rational judgment as to its effect upon his interests. A person who is usually of unsound mind, but occasionally of sound mind, may contract when he is of sound mind. A person who is usually of sound mind, but occasionally of unsound mind, may not contract when he is of unsound mind. The test is capacity at the time of the contract.",
        "A minor is not competent. In <em>Mohori Bibee v Dharmodas Ghose</em> the Privy Council held that a minor’s agreement is void, not merely voidable. The minor cannot ratify it on attaining majority. There is no estoppel against a minor so as to make the agreement valid, even if the minor falsely represented his age. The other party cannot enforce the agreement against the minor.",
        "The law still protects a person who supplies necessaries to a minor. Section 68 allows reimbursement from the minor’s property for necessaries suited to his condition in life. The minor is not personally liable. Persons disqualified by law include, in the cases recognised by law, an alien enemy and, in some circumstances, an insolvent.",
        "Conclusion: competence requires majority, sound mind at the time of the contract, and absence of legal disqualification. A minor’s agreement is void. Necessaries may be recovered only from the minor’s property."
      ])
    ],
    "k-consent": [
      A("Dec 2024", "C", "20", "Define free consent. Explain fraud and the effect of mere silence.", [
        "How to draft: define consent and free consent, then take coercion, undue influence, fraud, misrepresentation and mistake, and give the rule on silence.",
        "Section 13 says that two or more persons are said to consent when they agree upon the same thing in the same sense. This is consensus ad idem. Section 14 says that consent is free when it is not caused by coercion, undue influence, fraud, misrepresentation, or mistake.",
        "Coercion is committing or threatening to commit any act forbidden by the penal law, or the unlawful detaining or threatening to detain any property, with the intention of causing a person to enter into an agreement. Undue influence arises where one party is in a position to dominate the will of the other and uses that position to obtain an unfair advantage. Fraud is a false suggestion, active concealment, a promise made without intention to perform, or any other act fitted to deceive. Misrepresentation is an innocent false statement, or a breach of duty which misleads without intent to deceive.",
        "Mere silence is not fraud. The explanation to section 17 says that silence as to facts likely to affect the willingness of a person to enter into a contract is not fraud, unless the circumstances are such that, regard being had to them, it is the duty of the person keeping silence to speak, or unless the silence is in itself equivalent to speech. Contracts of insurance, and contracts where one party stands in a fiduciary position, may impose a duty to speak.",
        "The effect is not the same in every case. A contract caused by coercion, fraud or misrepresentation is voidable at the option of the party whose consent was not free. If the party whose consent was caused by misrepresentation, or by silence amounting to fraud, had the means of discovering the truth with ordinary diligence, the contract is not voidable on that ground. A contract caused by undue influence is voidable, and the court may set it aside on terms. A mistake of both parties about an essential fact makes the agreement void.",
        "Conclusion: free consent is consent not caused by the five vitiating factors. Fraud requires deception. Silence is fraud only where there is a duty to speak, or where silence is itself equivalent to speech."
      ])
    ],
    "k-standard": [
      A("chapter 20-mark", "C", "20", "Discuss the validity of standard form contracts.", [
        "How to draft: define a standard form contract, state the rule of notice, then fairness, and mention the Consumer Protection Act.",
        "A standard form contract is a printed set of terms offered on a take-it-or-leave-it basis. The other party does not negotiate each term. Tickets, insurance policies, and carriage contracts are common examples. Such a contract is valid in principle. The fight is about incorporation and fairness.",
        "A term binds only if the other party had reasonable notice of it before or at the time of the contract. Notice given after the contract is too late. An onerous or unusual term requires clearer notice. A ticket which refers to conditions on the back may fail if the passenger was not given a fair chance to read them. The party who relies on the printed term must show that it was part of the contract.",
        "Even if the term is incorporated, it may be challenged if it is unfair. Section 23 may strike a term opposed to public policy. Undue influence may be argued where one party dominates the will of the other. Courts construe an ambiguous exemption clause against the party who drafted it.",
        "Where the other party is a consumer, the Consumer Protection Act, 2019, gives a further remedy against an unfair contract. The consumer forum may refuse to enforce a term which causes a significant imbalance. This remedy sits beside the Contract Act. It does not replace the rules of offer, acceptance and notice.",
        "Conclusion: a standard form contract is valid if the terms were brought to the notice of the other party in time, and if the terms are not unfair or opposed to public policy."
      ])
    ],
    "k-void": [
      A("chapter 20-mark", "C", "20", "Distinguish a void agreement from a voidable contract, and explain agreements declared void by the Contract Act.", [
        "How to draft: define void and voidable, then list the agreements which the Act declares void.",
        "Section 2(g) says that an agreement not enforceable by law is void. A void agreement has no legal effect as a contract. Section 2(i) says that an agreement which is enforceable by law at the option of one or more of the parties, but not at the option of the other, is a voidable contract. A voidable contract is valid until the party entitled to avoid it chooses to rescind it.",
        "A contract caused by coercion, undue influence, fraud or misrepresentation is voidable. The party whose consent was not free may affirm it or rescind it. If he rescinds, he must restore the benefit received, under section 64. A void agreement cannot be ratified into a contract by the choice of the parties.",
        "The Act declares several agreements void. An agreement by a minor is void. An agreement without consideration is void, except the cases in section 25. An agreement in restraint of marriage is void under section 26. An agreement in restraint of trade is void under section 27, subject to the goodwill exception. An agreement in restraint of legal proceedings is void under section 28, subject to the arbitration exception. An uncertain agreement is void under section 29. A wager is void under section 30. An agreement to do an impossible act is void under section 56. An agreement with an unlawful object is void under section 23.",
        "The practical difference is enforcement. A voidable contract can be enforced by the party entitled to avoid it, if he chooses to affirm it. A void agreement cannot be enforced by either party. Restitution under section 65 may still require a party to restore an advantage received under a void agreement.",
        "Conclusion: void means no contract. Voidable means a contract which one party may set aside. The Act lists the agreements which are void from the beginning."
      ])
    ],
    "k-contingent": [
      A("2022", "C", "20", "Define a contingent contract and state the rules for its enforcement.", [
        "How to draft: quote section 31, then take sections 32 to 36 in order, and distinguish a contingent contract from a wager.",
        "Section 31 defines a contingent contract as a contract to do or not to do something, if some event, collateral to such contract, does or does not happen. The event must be collateral. It must not be the mere will of the promisor, and it must not be the performance itself.",
        "Section 32 says that a contract contingent on an event happening cannot be enforced unless and until that event happens. If the event becomes impossible, the contract becomes void. Section 33 says that a contract contingent on an event not happening can be enforced when the happening of that event becomes impossible, and not before.",
        "Section 34 deals with an event which is the future conduct of a living person. If that person acts so that the event becomes impossible within a definite time, or otherwise than under further contingencies, the event is deemed impossible. Section 35 deals with a fixed time. If the event does not happen within the fixed time, or becomes impossible before the time expires, the contract becomes void. If the event happens within the time, the contract may be enforced.",
        "Section 36 says that contingent agreements to do or not to do anything, if an impossible event happens, are void, whether the impossibility was known to the parties or not. A contingent contract is not a wager. In a wager neither party has an interest except the stake. In a contingent contract the uncertain event is collateral to a real contract.",
        "Conclusion: a contingent contract is valid, but it is enforced only according to sections 32 to 35. If the event is impossible, section 36 makes the agreement void."
      ])
    ],
    "k-quasi": [
      A("2022", "C", "20", "Explain quasi-contracts under sections 68 to 72.", [
        "How to draft: say that there is no agreement, state the principle of unjust enrichment, and write one paragraph on each section.",
        "Quasi-contracts are not true contracts. There is no offer and no acceptance. The law imposes an obligation to prevent unjust enrichment. Sections 68 to 72 of the Contract Act describe these relations.",
        "Section 68 deals with necessaries supplied to a person incapable of contracting, or to anyone whom he is legally bound to support. The supplier is entitled to be reimbursed from the property of the incapable person. A minor is the usual example. Section 69 deals with a person who is interested in the payment of money which another is bound by law to pay, and who therefore pays it. He is entitled to be reimbursed by the other.",
        "Section 70 deals with a person who lawfully does anything for another, or delivers anything to him, not intending to do so gratuitously, and the other person enjoys the benefit. The latter must compensate the former, or restore the thing. In <em>State of West Bengal v B.K. Mondal</em> the Supreme Court applied section 70 where work was done and the benefit was accepted. Section 71 says that a person who finds goods belonging to another, and takes them into his custody, is subject to the same responsibility as a bailee.",
        "Section 72 says that a person to whom money has been paid, or anything delivered, by mistake or under coercion, must repay or return it. The mistake may be of fact or of law. The duty is to restore what was received without a legal basis.",
        "Conclusion: sections 68 to 72 impose duties without a contract, so that one person does not keep a benefit at the expense of another. The remedy is restitution, not damages for breach of promise."
      ])
    ],
    "k-discharge": [
      A("Dec 2024", "C", "20", "Explain the modes of discharge of a contract, with special reference to frustration.", [
        "How to draft: list the modes, then write frustration under section 56 with Satyabrata Ghose, and state what does not frustrate a contract.",
        "A contract is discharged when the obligation under it comes to an end. The modes are performance, agreement, breach, impossibility or frustration, and operation of law.",
        "Performance discharges the contract when both parties do what they promised. Tender of performance has the same effect if the other party refuses a proper offer. Agreement discharges a contract by novation, rescission, alteration, remission or waiver. Section 62 deals with novation, rescission and alteration. Section 63 allows the promisee to dispense with or remit performance.",
        "Breach discharges the right to insist on performance and gives rise to a claim for damages. The breach may be actual, or anticipatory, where one party refuses to perform before the time for performance. Impossibility is dealt with by section 56. An agreement to do an impossible act is void. A contract to do an act which, after the contract is made, becomes impossible or unlawful, becomes void when the act becomes impossible or unlawful.",
        "In <em>Satyabrata Ghose v Mugneeram Bangur</em> the Supreme Court explained frustration in Indian law. The doctrine applies where the foundation of the contract is destroyed, not merely where performance becomes more expensive. A bad bargain, a rise in price, or a self-induced impossibility does not frustrate the contract. If the contract contains a force majeure clause, that clause is applied first. After frustration, section 65 may require restoration of an advantage received.",
        "Conclusion: contracts end by performance, agreement, breach, frustration, or operation of law. Frustration under section 56 requires impossibility or a destroyed foundation, not mere hardship."
      ])
    ],
    "k-remedies": [
      A("chapter 20-mark", "C", "20", "Explain compensation for breach of contract under sections 73, 74 and 75.", [
        "How to draft: separate section 73 from section 74, state Hadley, cite Fateh Chand and Saw Pipes, and end with section 75 and mitigation.",
        "The ordinary remedy for breach of contract is damages. Section 73 gives compensation for any loss or damage caused by the breach, which naturally arose in the usual course of things from the breach, or which the parties knew, when they made the contract, to be likely to result from the breach. Remote and indirect loss is not compensated. The injured party must mitigate the loss.",
        "Section 73 is the Indian form of the rule in <em>Hadley v Baxendale</em>. The mill owners could not recover lost profits caused by the late return of a crankshaft, because the carriers had not been told that the mill would stop. Ordinary loss was recoverable. Special loss was recoverable only if it was in the contemplation of both parties when they contracted.",
        "Section 74 applies where a sum is named in the contract as the amount to be paid in case of breach, or where the contract contains any other stipulation by way of penalty. The party complaining of the breach is entitled to reasonable compensation not exceeding the named sum, whether or not actual damage is proved. In <em>Fateh Chand v Balkishan Dass</em> the seller could not keep the whole named amount without proof of loss. In <em>ONGC v Saw Pipes</em> the Court held that a genuine pre-estimate may be recovered where the loss is difficult to prove.",
        "Section 73 and section 74 must not be swapped. Section 73 is for unliquidated loss, where no sum is named. Section 74 is for a named sum or a penalty. Section 75 says that a person who rightfully rescinds a contract is entitled to compensation for any damage which he has sustained through the non-fulfilment of the contract.",
        "Conclusion: section 73 compensates natural or contemplated loss. Section 74 caps reasonable compensation at the named sum. Section 75 preserves compensation after rightful rescission."
      ])
    ],
    "k-offer-vs-itt": [
      A("2022", "B", "10", "Distinguish a proposal from an invitation to treat.", [
        "How to draft: define both, give the shop, catalogue and tender examples, and cite Pharmaceutical Society v Boots.",
        "A proposal, under section 2(a), is a willingness to do or abstain from doing something, signified to another with a view to obtaining his assent. The proposer intends to be bound as soon as the other accepts.",
        "An invitation to treat is not a proposal. It is an invitation to the other person to make a proposal. The person who displays goods, issues a catalogue, or invites tenders does not, by that act alone, promise to be bound. He invites offers, which he may accept or reject.",
        "A shop window and a self-service display are invitations to treat. In <em>Pharmaceutical Society of Great Britain v Boots</em> the customer made the offer by taking the goods to the counter, and the shop accepted or refused at the counter. A catalogue and an advertisement are usually invitations to treat, unless the language is so definite that it amounts to an offer, as in <em>Carlill v Carbolic Smoke Ball Co.</em> A tender notice is an invitation. The tender is the offer.",
        "The distinction decides when the contract is formed. If the display were itself an offer, the customer would accept by picking up the goods. Because the display is only an invitation, the shop may refuse to sell. The examination answer should give one example of each, and state who makes the offer.",
        "Conclusion: a proposal waits for acceptance and binds the proposer. An invitation to treat only invites the other party to propose."
      ])
    ],
    "k-comm-revocation": [
      A("chapter 20-mark", "C", "20", "Explain the rules relating to communication and revocation of proposals and acceptances.", [
        "How to draft: state section 4, then section 5, then section 6, and distinguish the postal rule from instantaneous communication.",
        "Section 3 says that communication of a proposal, acceptance or revocation may be made by any act or omission by which the party intends to communicate, or which has the effect of communicating. Section 4 states when communication is complete.",
        "Communication of a proposal is complete when it comes to the knowledge of the person to whom it is made. Communication of an acceptance is complete, as against the proposer, when it is put in a course of transmission so as to be out of the power of the acceptor. As against the acceptor, it is complete when it comes to the knowledge of the proposer. Communication of a revocation is complete, as against the person who makes it, when it is put into transmission, and as against the person to whom it is made, when it comes to his knowledge.",
        "Section 5 states the time for revocation. A proposal may be revoked at any time before the communication of its acceptance is complete as against the proposer, but not afterwards. An acceptance may be revoked at any time before the communication of the acceptance is complete as against the acceptor, but not afterwards. Section 6 states how revocation is made: by notice, by lapse of the prescribed or a reasonable time, by failure of a condition, or by death or insanity of the proposer if the fact comes to the knowledge of the acceptor before acceptance.",
        "The postal rule follows from section 4. Acceptance by post is complete against the proposer when the letter is posted. Revocation of the proposal must reach the acceptor before that moment. In instantaneous modes, such as telephone, the contract is made where the acceptance is heard. In <em>Bhagwandas Goverdhandas Kedia v Girdharilal Parshottamdas</em> the Supreme Court applied that rule. Mental acceptance, without communication, is no acceptance.",
        "Conclusion: communication and revocation are governed by sections 4, 5 and 6. The proposer is bound when acceptance is posted or otherwise completed against him. The acceptor is bound when the proposer knows of the acceptance."
      ])
    ],
    "k-past-consideration": [
      A("chapter 20-mark", "C", "20", "Explain past consideration, executory consideration, and the exceptions in section 25.", [
        "How to draft: define the three tenses, contrast English law, and write the three exceptions in section 25.",
        "Section 2(d) recognises three tenses of consideration. Past consideration is an act or abstinence already done at the desire of the promisor. Executed consideration is an act done in return for a promise. Executory consideration is a promise given for a promise, both to be performed in the future.",
        "English law generally does not treat past consideration as good consideration. An act done before the promise, and not at the promisor’s request, does not support a later promise. Indian law is different. If the past act was done at the desire of the promisor, it is good consideration. The words “has done or abstained from doing” in section 2(d) settle the point.",
        "Section 25 states the general rule that an agreement without consideration is void. It then states three exceptions. First, a promise made on account of natural love and affection between parties standing in a near relation to each other, if it is written and registered. Second, a promise to compensate a person who has already voluntarily done something for the promisor, or something which the promisor was legally compellable to do. Third, a written promise, signed by the person to be charged, to pay a debt barred by limitation.",
        "These exceptions should not be mixed with section 2(d). Past consideration under section 2(d) requires that the act was done at the desire of the promisor. The second exception in section 25 covers a voluntary past act, followed by a promise to compensate. The two rules are neighbours, but they are not the same.",
        "Conclusion: India accepts past consideration. Section 25 saves three agreements which have no consideration. Each exception has its own form, and the form must be stated."
      ])
    ],
    "k-privity-exceptions": [
      A("Dec 2024", "B", "10", "A stranger to a contract cannot sue. Explain the rule and its exceptions.", [
        "How to draft: state privity, distinguish it from section 2(d), and list the Indian exceptions.",
        "Privity of contract means that only a party to the contract can sue upon it. A stranger to the contract cannot sue, even if the contract was made for his benefit. In <em>Dunlop Pneumatic Tyre Co. v Selfridge</em> the English court stated the rule. Indian courts follow the same spine. In <em>M.C. Chacko v State Bank of Travancore</em> the Supreme Court held that a person who is not a party cannot enforce the contract.",
        "The rule must be kept separate from section 2(d). Consideration may move from a third person, but that third person is not, merely for that reason, entitled to sue. The plaintiff must be a party, or must fall within an exception.",
        "The recognised exceptions are these. A beneficiary under a trust may sue, though he was not a party to the creation of the trust. A person for whose benefit a family settlement or marriage settlement is made may sue. A person to whom the parties acknowledge a liability may sue on that acknowledgement. A covenant running with land may bind and benefit later owners. A statute may confer a right on a third person. An assignee of contractual rights may sue, subject to the rules of assignment.",
        "The exceptions are limited. A mere beneficial interest, without trust, acknowledgement, or statute, is not enough. The court will not invent a new exception merely because the result seems fair.",
        "Conclusion: a stranger to the contract cannot sue. Trust, family settlement, acknowledgement, covenants running with land, and statute are the main exceptions."
      ])
    ],
    "k-minor-restitution": [
      A("chapter 20-mark", "C", "20", "Discuss the effects of a minor’s agreement and the limits of restitution.", [
        "How to draft: state Mohori Bibee, no estoppel, no ratification, then sections 64, 65 and 68.",
        "A minor is not competent to contract. In <em>Mohori Bibee v Dharmodas Ghose</em> the Privy Council held that an agreement by a minor is void. It is not a voidable contract which the minor may affirm. The other party cannot sue the minor on the agreement.",
        "Two consequences follow. The minor cannot ratify the agreement after attaining majority, because there was no contract to ratify. The minor is not estopped from pleading minority, even if he falsely represented that he was of age. A false representation does not create a contract which section 11 denies.",
        "Restitution is limited. Section 64 applies to rescission of a voidable contract, and a minor’s agreement is not voidable. Section 65 requires restoration of an advantage received under an agreement discovered to be void. Courts have been cautious in applying section 65 against a minor, because a personal decree would defeat the protection of section 11. If the minor still has the property, the court may, in a proper case, order restoration. The minor is not made to repay as if the contract were valid.",
        "Section 68 is the clear statutory remedy. If a person incapable of contracting is supplied with necessaries suited to his condition in life, the supplier may be reimbursed from the property of the incapable person. The minor is not personally liable. Necessaries mean goods and services suitable to the minor’s station, not luxuries.",
        "Conclusion: a minor’s agreement is void. There is no ratification and no estoppel. Restitution is narrow. Necessaries may be recovered from the minor’s property under section 68."
      ])
    ],
    "k-consent-matrix": [
      A("Dec 2024", "C", "20", "Distinguish coercion, undue influence, fraud and misrepresentation.", [
        "How to draft: define each, state the effect, and end with the rule that mere silence is not fraud.",
        "Free consent is consent not caused by coercion, undue influence, fraud, misrepresentation or mistake. The first four should be distinguished carefully.",
        "Coercion, under section 15, is committing or threatening to commit any act forbidden by the penal law, or unlawfully detaining or threatening to detain property, with the intention of causing a person to enter into an agreement. The threat must be unlawful. A threat to sue, without more, is not coercion. Undue influence, under section 16, arises where the relations between the parties are such that one can dominate the will of the other, and he uses that position to obtain an unfair advantage. The burden may shift to the dominant party where the transaction appears unconscionable.",
        "Fraud, under section 17, requires an intention to deceive. It includes a false statement made knowingly or without belief in its truth, active concealment, a promise made without intention to perform, and any act fitted to deceive. Misrepresentation, under section 18, is an innocent false statement, or a breach of duty which gains an advantage by misleading the other, without an intent to deceive. The difference is the guilty intention. Fraud has it. Misrepresentation does not.",
        "The effect also differs in one respect. Coercion, fraud and misrepresentation make the contract voidable under section 19. Undue influence makes it voidable under section 19A, and the court may impose terms. In the case of misrepresentation, or silence amounting to fraud, the contract is not voidable if the other party could have discovered the truth by ordinary diligence. Mere silence is not fraud unless there is a duty to speak.",
        "Conclusion: coercion is unlawful pressure. Undue influence is abuse of dominance. Fraud is intentional deception. Misrepresentation is innocent misleading. All four destroy free consent, but the intention and the remedy are not identical."
      ])
    ],
    "k-restraints": [
      A("chapter 20-mark", "C", "20", "Explain agreements in restraint of marriage, trade, and legal proceedings.", [
        "How to draft: take sections 26, 27 and 28 separately, and give the exception to each.",
        "Section 26 says that every agreement in restraint of the marriage of any person, other than a minor, is void. A restraint on the marriage of a minor is outside the section. A partial restraint, such as a promise not to marry a particular person, is still a restraint and is void. The law protects freedom of marriage.",
        "Section 27 says that every agreement by which anyone is restrained from exercising a lawful profession, trade or business of any kind is, to that extent, void. Indian law does not adopt the English distinction between reasonable and unreasonable restraints in the same way. In <em>Madhub Chunder v Rajcoomar Doss</em> the court refused to enforce a restraint merely because it was reasonable. The exception is a restraint on the seller of goodwill, if the limits are reasonable as to time and place. Agreements between partners, and some service covenants during employment, are dealt with by the exceptions and by later cases, but the starting rule is that restraint of trade is void.",
        "Section 28 says that every agreement which restricts a party absolutely from enforcing his rights under or in respect of any contract, by the usual legal proceedings, or which limits the time within which he may enforce them, is void to that extent. The exceptions include a contract to refer disputes to arbitration, and the later amendment which permits certain agreements that shorten the period of limitation without extinguishing the right. A total bar on approaching the court is void.",
        "These three sections are applications of public policy. They do not make the whole contract void in every case. Section 27 and section 28 say “to that extent”, so the offending restraint may be severed if the rest can stand.",
        "Conclusion: restraint of marriage is void. Restraint of trade is void, with the goodwill exception. Restraint of legal proceedings is void, with the arbitration exception."
      ])
    ],
    "k-wager-contingent": [
      A("Dec 2024", "B", "10", "Distinguish a wagering agreement from a contingent contract. Is insurance a wager?", [
        "How to draft: define wager and contingent contract, state section 30, and separate insurance, lottery and ordinary speculation.",
        "A wager is an agreement in which two parties promise to pay money or money’s worth on the happening or non-happening of an uncertain event, and neither party has any interest in the event except the stake. Section 30 says that agreements by way of wager are void. They are not, by that section alone, illegal. A collateral transaction is not necessarily void merely because it arises from a wager, except where a statute makes it illegal.",
        "A contingent contract, under section 31, is a contract to do or not to do something if a collateral event happens or does not happen. It is valid, and it is enforced according to sections 32 to 36. The difference is interest. In a contingent contract the parties have a real interest in the contract, and the event is collateral. In a wager the only interest is the winning or losing of the stake.",
        "Insurance is not a wager. The insured has an insurable interest in the life or property. The purpose is indemnity or provision against loss, not a bet. A lottery may be a wager, unless a statute authorises it. A crossword or prize competition which depends on skill is not a wager. A transaction of sale is not a wager merely because the price may rise or fall. It becomes a wager if the parties never intend delivery and intend only to settle the difference.",
        "Section 29 must not be used for this answer. Section 29 is uncertainty. Section 30 is wager. Section 31 is contingent contract.",
        "Conclusion: a wager is void under section 30. A contingent contract is valid under section 31. Insurance is not a wager, because of insurable interest."
      ])
    ],
    "k-frustration-limits": [
      A("Dec 2024", "B", "10", "Explain the doctrine of frustration and its limits.", [
        "How to draft: quote the second paragraph of section 56, cite Satyabrata Ghose, and list what does not frustrate a contract.",
        "Section 56 deals with impossibility. An agreement to do an act impossible in itself is void. A contract to do an act which, after the contract is made, becomes impossible, or, by reason of some event which the promisor could not prevent, unlawful, becomes void when the act becomes impossible or unlawful.",
        "Frustration is the name given to this discharge. In <em>Satyabrata Ghose v Mugneeram Bangur</em> the Supreme Court held that the doctrine applies where the foundation of the contract is gone. The word impossible is not limited to physical impossibility. It includes a change which makes performance radically different from what the parties undertook. The English case <em>Taylor v Caldwell</em>, where a music hall was destroyed by fire, is the usual illustration of supervening impossibility.",
        "The limits are as important as the rule. A mere rise in price, commercial hardship, or a bad bargain does not frustrate the contract. Impossibility caused by the default of the party himself does not frustrate it. If the event was foreseen, and the contract provided for it, the clause governs. If the contract contains a force majeure clause, the court applies that clause before falling back on section 56.",
        "When a contract is frustrated, it becomes void from the moment of the frustrating event. Section 65 may require a party who received an advantage to restore it or to compensate for it. Frustration does not give damages for breach, because the contract has ended without breach.",
        "Conclusion: section 56 discharges a contract when performance becomes impossible or unlawful, or the foundation is destroyed. Hardship, price rise, and self-induced impossibility are outside the doctrine."
      ])
    ],
    "k-hadley": [
      A("2022", "B", "10", "Explain remoteness of damage in the law of contract.", [
        "How to draft: state the two limbs of section 73, narrate Hadley, and add mitigation.",
        "Section 73 provides that compensation is not to be given for any remote and indirect loss or damage sustained by reason of the breach. The recoverable loss is of two kinds. The first is loss which naturally arose in the usual course of things from the breach. The second is loss which the parties knew, when they made the contract, to be likely to result from the breach.",
        "These two limbs come from <em>Hadley v Baxendale</em> (1854). The plaintiffs’ mill was stopped because a crankshaft was broken. The defendants, who were carriers, delayed the return of the shaft from the repairers. The plaintiffs claimed the profits lost while the mill stood idle. The court held that the carriers were not liable for those profits. The carriers had not been told that the mill would stop if the shaft was late. The loss was not the natural consequence in the ordinary course, and it was not in the contemplation of both parties.",
        "The rule is about knowledge at the time of the contract, not at the time of the breach. If special circumstances are disclosed when the contract is made, the defendant may be liable for the special loss. If they are not disclosed, he is liable only for ordinary loss. The plaintiff must also mitigate. He cannot recover a loss which he could reasonably have avoided.",
        "Remoteness in contract is not the same as remoteness in tort. Contract asks what the parties contemplated. Tort asks what kind of damage was foreseeable. The two tests should not be mixed in one answer.",
        "Conclusion: section 73 allows ordinary loss and contemplated special loss. Hadley is the case. Remote loss, and loss which the plaintiff could have avoided, are not recoverable."
      ])
    ],
    "k-novation": [
      A("chapter 20-mark", "C", "20", "Explain novation, rescission and alteration under section 62.", [
        "How to draft: quote section 62, define each of the three, and state that the new contract must be valid.",
        "Section 62 says that if the parties to a contract agree to substitute a new contract for it, or to rescind or alter it, the original contract need not be performed. The section covers three agreements: novation, rescission, and alteration.",
        "Novation is the substitution of a new contract for the old one. The new contract may change the terms, or it may change the parties. If a debtor, a creditor and a third person agree that the third person shall become the debtor, the original debtor is discharged. Novation requires the consent of the parties. A unilateral change is not novation.",
        "The new contract must itself be valid. If the substituted contract is void, the original contract is not discharged, because there is no valid substitution. Consideration for the new contract is found in the discharge of the old one. Rescission is an agreement to put an end to the contract, so that neither party need perform. Alteration is an agreement to change some terms, while the rest of the contract continues.",
        "Section 62 should be distinguished from section 63. Section 63 allows the promisee to dispense with or remit performance, or to extend time, without a new contract and without fresh consideration. Section 62 requires an agreement of both parties to substitute, rescind or alter.",
        "Conclusion: novation replaces the old contract. Rescission ends it. Alteration changes it. In each case the original contract need not be performed, provided the new agreement is valid."
      ])
    ],
    "k-discharge-checklist": [
      A("Dec 2024", "C", "20", "Explain the modes in which a contract may be discharged.", [
        "How to draft: write five modes, each with the section and one example, and give frustration and novation a little more space.",
        "Discharge means that the contractual obligation comes to an end. The principal modes are performance, agreement, breach, impossibility, and operation of law.",
        "Discharge by performance occurs when the parties do what they promised. A valid tender, refused by the promisee, may also discharge the promisor. Discharge by agreement occurs under section 62 by novation, rescission or alteration, and under section 63 by remission or dispensation. The parties who made the contract may agree to end it or to replace it.",
        "Discharge by breach occurs when a party fails to perform, or repudiates the contract before the time for performance. The other party may treat the contract as ended and claim damages under section 73. Discharge by impossibility or frustration occurs under section 56, when performance becomes impossible or unlawful after the contract is made. Hardship is not enough. <em>Satyabrata Ghose</em> is the Indian authority.",
        "Discharge by operation of law includes death of a party where the contract is personal, insolvency in the cases provided by law, and merger of a lower right into a higher right. Material alteration of a written contract by one party, without the consent of the other, may also discharge the other party.",
        "Conclusion: a contract ends by performance, agreement, breach, frustration, or operation of law. A full answer names the section for agreement and for frustration, and gives one example of each mode."
      ])
    ],
    "k-quantum-meruit": [
      A("chapter 20-mark", "C", "20", "Explain the doctrine of quantum meruit.", [
        "How to draft: translate the phrase, state when the claim arises, distinguish it from damages, and connect it with sections 65 and 70.",
        "Quantum meruit means as much as he has earned. It is a claim for reasonable remuneration for work done or goods supplied, where the contract price cannot be recovered, but the other party has received a benefit.",
        "The claim arises in several situations. If one party prevents the other from completing the performance, the party who has done part of the work may claim for the work done. If a contract is discovered to be void, or becomes void, a party who conferred a benefit may claim restitution. If work is done without a fixed price, and the other party accepts the benefit, reasonable payment may be claimed. The claim is not for the full contract price. It is for the value of the benefit.",
        "Quantum meruit is close to quasi-contract. Section 65 requires restoration of an advantage received under an agreement discovered to be void, or under a contract that becomes void. Section 70 requires compensation where a person enjoys the benefit of a non-gratuitous act. In <em>State of West Bengal v B.K. Mondal</em> the Supreme Court applied section 70 to work done and accepted. Where a contract exists and has been fully performed, the remedy is the contract price, not quantum meruit.",
        "The claim must be distinguished from damages under section 73. Damages compensate for loss caused by breach. Quantum meruit pays for benefit conferred. The two may arise from the same facts, but the measure is different.",
        "Conclusion: quantum meruit is reasonable payment for benefit conferred, where the contract price is not recoverable. It rests on restitution, and it is measured by the work or benefit, not by the lost bargain."
      ])
    ],
    "j-shorts": [
      A("chapter 20-mark", "C", "20", "Write short notes on the topics most often asked as four-mark questions in Jurisprudence.", [
        "How to draft: for each short note, give the name, one sentence of doctrine, one limit, and stop. The examiner marks the name and the idea, not a second school essay.",
        "Bentham defined law by utility. The end of law is the greatest happiness of the greatest number. He rejected natural rights as nonsense upon stilts. His limit is that utility can justify a harsh rule if the majority gains. Holland defined jurisprudence as the formal science of positive law. He studied the form of rights and duties, not the justice of the rule. Salmond defined it as the science of the first principles of the civil law. His view is closer to the courtroom, but it says little about society.",
        "Manu’s scheme places law in dharma, custom and royal command. It is not Austin’s sovereign, and it should not be forced into Kelsen’s pyramid. Stone treated jurisprudence as the lawyer’s extraversion: the examination of law in the light of other disciplines. Holland’s “eye of law” means that jurisprudence looks at law as a formal order. These names are asked as shorts. One accurate sentence is worth more than a page of biography.",
        "Ownership and possession are the other common shorts. Ownership is the fullest right the law recognises over a thing. Possession is physical control with the intention to hold. A person may possess without owning, and own without possessing. The law protects possession because it protects peace. Savigny’s animus and corpus are the usual explanation.",
        "Conclusion: a short note names the thinker or the concept, states the doctrine in one or two sentences, and adds one limit or one Indian use. It does not become a 20-mark essay unless the paper asks for one."
      ])
    ],
    "k-timeline": [
      A("chapter 20-mark", "C", "20", "Trace the evolution of Indian contract law since 1872.", [
        "How to draft: start with the Act of 1872, name the chapters that later left the Act, then place the leading cases in date order, and close with the consumer statutes.",
        "The Indian Contract Act was enacted in 1872 and came into force on 1 September 1872. It was a code of the general principles of contract. As enacted, it also contained chapters on sale of goods, indemnity and guarantee, bailment, agency, and partnership. Contract-I, as now studied, is sections 1 to 75.",
        "The first great case on capacity came soon after. In <em>Mohori Bibee v Dharmodas Ghose</em> the Privy Council held that a minor’s agreement is void. In 1903 the Calcutta High Court, in <em>Madhub Chunder v Rajcoomar Doss</em>, refused to cut down section 27 by the English rule of reasonable restraint. These cases show that Indian courts applied the code, and did not treat it as a mere copy of English law.",
        "In 1930 the Sale of Goods Act removed sections 76 to 123 from the Contract Act. In 1932 the Partnership Act removed the partnership chapter. The Contract Act remained the general law of formation, performance and breach. The Specific Relief Act, 1963, replaced the Act of 1877 and continued to govern specific performance as a remedy beside damages.",
        "The Supreme Court then settled several Contract-I rules. <em>Satyabrata Ghose v Mugneeram Bangur</em> stated frustration under section 56. <em>Fateh Chand v Balkishan Dass</em> stated section 74. <em>Murlidhar Chiranjilal</em> stated mitigation and the market-price measure. <em>ONGC v Saw Pipes</em> dealt with a genuine pre-estimate of loss. The Consumer Protection Act, 1986, and the Act of 2019, added a separate remedy for consumers. The Specific Relief Amendment of 2018 made specific performance more readily available.",
        "Conclusion: Indian contract law begins with the code of 1872. Sale and partnership left the code in 1930 and 1932. The later cases explain sections 11, 27, 56, 73 and 74. Consumer law and specific relief sit beside the Contract Act. They do not replace sections 1 to 75."
      ])
    ]
  });
})(window);
