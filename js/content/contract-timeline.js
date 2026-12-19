/* Contract-I timeline: evolution since 1872, and sections 1 to 75 with the leading case. */
(function (g) {
  const evolution = [
    { year: "1872", line: "Indian Contract Act enacted. In force on 1 September 1872.", caseName: "Starting point. English rules are codified, with Indian changes such as section 2(d) and section 74." },
    { year: "1872", line: "The Act then also covered sale of goods, indemnity, guarantee, bailment, agency and partnership.", caseName: "Those chapters later left the Act. Contract-I today is sections 1 to 75." },
    { year: "1882", line: "Transfer of Property Act. Sale of immovable property leaves ordinary contract practice.", caseName: "Contract Act still governs the agreement to sell." },
    { year: "1899", line: "Privy Council holds that a minor’s agreement is void, not voidable.", caseName: "Mohori Bibee v Dharmodas Ghose." },
    { year: "1903", line: "Indian courts refuse to widen restraint of trade beyond section 27.", caseName: "Madhub Chunder v Rajcoomar Doss." },
    { year: "1930", line: "Sale of Goods Act. Sections 76 to 123 are repealed from the Contract Act.", caseName: "Movable goods get their own code." },
    { year: "1932", line: "Indian Partnership Act. The partnership chapter leaves the Contract Act.", caseName: "Partnership is no longer a Contract Act chapter." },
    { year: "1954", line: "Supreme Court restates public policy under section 23.", caseName: "Gherulal Parakh v Mahadeodas Maiya." },
    { year: "1962", line: "Supreme Court states the measure of damages and the duty to mitigate.", caseName: "Murlidhar Chiranjilal v Harishchandra Dwarkadas." },
    { year: "1963", line: "Section 74: a named sum is a ceiling, and the court gives reasonable compensation.", caseName: "Fateh Chand v Balkishan Dass." },
    { year: "1963", line: "Specific Relief Act replaces the Act of 1877. Specific performance remains a separate remedy.", caseName: "Mention it only as the remedy beside damages." },
    { year: "1968", line: "Indian statement of frustration under section 56.", caseName: "Satyabrata Ghose v Mugneeram Bangur." },
    { year: "1986", line: "Consumer Protection Act. A consumer gets a quicker remedy beside the Contract Act.", caseName: "Replaced by the Consumer Protection Act, 2019." },
    { year: "1996", line: "Arbitration and Conciliation Act. An arbitration clause is the main exception to section 28.", caseName: "Section 28 still voids a total bar on suing." },
    { year: "1997", line: "Section 28 amended. A clause that only shortens the time for suit can be valid.", caseName: "A clause that extinguishes the right itself remains suspect. Read the current section." },
    { year: "2003", line: "Genuine pre-estimate of loss can be recovered without proof of exact loss.", caseName: "ONGC v Saw Pipes." },
    { year: "2018", line: "Specific Relief Amendment. Specific performance becomes the rule, not a rare discretion.", caseName: "Still outside the Contract-I essay, but the remedy changed." },
    { year: "2019", line: "Consumer Protection Act, 2019. Unfair contracts and product liability sit beside Contract-I.", caseName: "Use Commission, not the old Forum." }
  ];

  const sections = [
    ["1", "Short title, extent and commencement. The Act came into force on 1 September 1872.", "No leading case. This is the starting date."],
    ["2", "Definitions: proposal, promise, consideration, agreement, contract, void and voidable.", "Carlill v Carbolic Smoke Ball Co., on offer and acceptance."],
    ["3", "Communication, acceptance and revocation of proposals.", "Entores v Miles Far East, on instantaneous communication."],
    ["4", "When communication is complete.", "Bhagwandas v Girdharilal, telephone acceptance. Felthouse v Bindley, silence is not acceptance."],
    ["5", "When a proposal or acceptance may be revoked.", "Byrne v Van Tienhoven, revocation must reach before acceptance is complete."],
    ["6", "How revocation is made: notice, lapse, failure of condition, death or insanity.", "Bradbury v Morgan, death of the proposer."],
    ["7", "Acceptance must be absolute and unqualified.", "Hyde v Wrench, a counter-offer is not acceptance."],
    ["8", "Acceptance by performing the condition, or by receiving consideration.", "Carlill v Carbolic Smoke Ball Co."],
    ["9", "Promises may be express or implied.", "Upton-on-Severn v Powell, an implied promise from conduct."],
    ["10", "Which agreements are contracts: free consent, capacity, lawful consideration and object, and not declared void.", "Balfour v Balfour, a social promise is not a contract."],
    ["11", "Competence: majority, sound mind, and not disqualified by law.", "Mohori Bibee v Dharmodas Ghose."],
    ["12", "Sound mind: capacity to understand the contract and to judge its effect.", "Inder Singh v Parmeshwardhari Singh, unsoundness must be proved."],
    ["13", "Consent means agreeing on the same thing in the same sense.", "Raffles v Wichelhaus, two ships named Peerless."],
    ["14", "Free consent is consent not caused by coercion, undue influence, fraud, misrepresentation or mistake.", "The sections 15 to 22 unpack this definition."],
    ["15", "Coercion: an act forbidden by the penal law, or unlawful detention of property.", "Chikkam Ammiraju v Chikkam Seshamma."],
    ["16", "Undue influence: one party dominates the will of the other and gains an unfair advantage.", "Mannu Singh v Umadat Pandey."],
    ["17", "Fraud: a false statement made knowingly, concealment, or a promise made without intention to perform.", "Derry v Peek, the English root of fraud. Mere silence is not fraud unless there is a duty to speak."],
    ["18", "Misrepresentation: an innocent false statement, or a breach of duty without intent to deceive.", "Section 19 keeps the contract voidable, with a diligence exception."],
    ["19", "A contract caused by coercion, fraud or misrepresentation is voidable.", "If the truth could have been found by ordinary diligence, misrepresentation may not avoid the contract."],
    ["19A", "A contract caused by undue influence is voidable, and the court may set it aside on terms.", "Ladli Prasad v Karnal Distillery."],
    ["20", "Mistake of both parties about a fact essential to the agreement makes it void.", "Couturier v Hastie, goods that had already perished."],
    ["21", "A mistake of Indian law does not make the contract voidable. A mistake of foreign law is treated as a mistake of fact.", "No need for a long case. State the rule."],
    ["22", "A mistake of one party about a fact does not, by itself, make the contract voidable.", "Unilateral mistake is not enough under this section."],
    ["23", "Consideration or object is unlawful if it is forbidden, defeats the law, is fraudulent, injures person or property, or is immoral or opposed to public policy.", "Gherulal Parakh v Mahadeodas Maiya."],
    ["24", "If any part of a single consideration or object is unlawful, the agreement is void.", "Read with sections 57 and 58, which separate legal and illegal promises."],
    ["25", "An agreement without consideration is void, with three exceptions: love and affection, past voluntary service, and a time-barred debt.", "Kedarnath Bhattacharji v Gorie Mahomed, a promise to a charity acted upon."],
    ["26", "An agreement in restraint of marriage is void.", "A short note. Give the section and the minor exception."],
    ["27", "An agreement in restraint of trade is void, except a reasonable restraint on the seller of goodwill.", "Madhub Chunder v Rajcoomar Doss. Nordenfelt is the English comparison."],
    ["28", "An agreement restraining legal proceedings is void, subject to the arbitration exception and the later time-limit amendment.", "State the rule, then the arbitration exception."],
    ["29", "An agreement whose meaning is not certain, or capable of being made certain, is void.", "Uncertainty is section 29. Do not cite section 30 for this."],
    ["30", "A wagering agreement is void. It is not, by this section alone, illegal.", "Carlill is not a wager. Insurance needs an insurable interest."],
    ["31", "A contingent contract depends on a collateral event.", "Distinguish it from a wager under section 30."],
    ["32", "A contract contingent on an event happening is enforceable only if the event happens.", "The event must be collateral, not the mere will of the promisor."],
    ["33", "A contract contingent on an event not happening is enforceable when that event becomes impossible.", "State the rule with one example."],
    ["34", "If the event is the future conduct of a living person, and that person acts so that the event becomes impossible, the event is deemed impossible.", "One illustration is enough."],
    ["35", "A contingent contract fixed to a time becomes void if the event does not happen in that time, or becomes impossible before it.", "Pair with section 36."],
    ["36", "An agreement contingent on an impossible event is void.", "Impossibility is judged at the time of the agreement."],
    ["37", "Parties must perform, or offer to perform, unless performance is dispensed with or excused.", "The root of discharge by performance."],
    ["38", "If the promisee refuses a proper tender, the promisor is not liable for non-performance.", "A valid tender is an offer of performance."],
    ["39", "If a party refuses to perform the promise in its entirety, the other party may end the contract.", "Hochster v De La Tour, anticipatory breach."],
    ["40", "If the contract shows that the promisor must perform personally, the promisor must do so.", "A promise to paint a portrait is the usual illustration."],
    ["41", "If the promisee accepts performance from a third person, he cannot later enforce it against the promisor.", "Acceptance discharges the promisor."],
    ["42", "Joint liability passes to the survivors, and then to representatives.", "A short performance rule."],
    ["43", "Any one joint promisor may be compelled to perform, with a right of contribution.", "Joint and several liability."],
    ["44", "Release of one joint promisor does not discharge the others.", "The released promisor may still be liable to contribute."],
    ["45", "Joint rights pass to the promisees jointly, then to survivors, then to representatives.", "The mirror of section 42."],
    ["46", "If no time is fixed, performance must be within a reasonable time.", "Reasonable time depends on the facts."],
    ["47", "If a day is fixed and no application is needed, performance is on that day, in business hours, at the proper place.", "State the rule."],
    ["48", "If the promisee must apply, the application must be at the proper place and in usual business hours.", "State the rule."],
    ["49", "If no place is fixed, the promisor must ask the promisee to appoint a reasonable place.", "State the rule."],
    ["50", "Performance may be in the manner and at the time which the promisee prescribes or sanctions.", "State the rule."],
    ["51", "A promisor need not perform a reciprocal promise unless the other side is ready and willing.", "Mutual and concurrent promises."],
    ["52", "Reciprocal promises are performed in the order fixed by the contract, or by the nature of the transaction.", "State the rule."],
    ["53", "If one party prevents performance, the contract is voidable at the option of the other, who may claim compensation.", "Prevention is treated as a breach."],
    ["54", "If the promise which must be performed first is not performed, the other party need not perform, and may claim compensation.", "Dependent promises."],
    ["55", "If time is of the essence and performance is late, the contract is voidable. If time is not of the essence, the remedy is compensation.", "Hind Construction Contractors v State of Maharashtra."],
    ["56", "An agreement to do an impossible act is void. A contract becomes void if performance later becomes impossible or unlawful.", "Taylor v Caldwell. Satyabrata Ghose v Mugneeram Bangur."],
    ["57", "Where reciprocal promises include legal and illegal parts, the legal part is a contract and the illegal part is void.", "Severance of promises."],
    ["58", "Where an alternative promise has a legal and an illegal branch, only the legal branch can be enforced.", "State the rule."],
    ["59", "If the debtor says which debt a payment is for, the creditor must apply it to that debt.", "Appropriation by the debtor."],
    ["60", "If the debtor does not say, the creditor may apply the payment to any lawful debt due.", "Appropriation by the creditor."],
    ["61", "If neither appropriates, payment goes to the debts in order of time. If the debts are of equal date, it goes proportionately.", "The Indian rule. Clayton’s Case is the English running-account rule."],
    ["62", "If the parties novate, rescind or alter the contract, the original contract need not be performed.", "Novation needs a valid new contract."],
    ["63", "The promisee may dispense with or remit performance, wholly or in part, without fresh consideration.", "This is wider than the English rule in Foakes v Beer."],
    ["64", "A person who rescinds a voidable contract must restore any benefit received.", "Restitution after rescission."],
    ["65", "A person who received an advantage under a void agreement, or under a contract that becomes void, must restore it or compensate for it.", "Mohori Bibee limits restitution against a minor. Satyabrata Ghose uses section 65 after frustration."],
    ["66", "Rescission of a voidable contract is communicated or revoked in the same way as a proposal.", "Read with sections 3 to 6."],
    ["67", "If the promisee neglects to give reasonable facilities, the promisor is excused for non-performance caused by that neglect.", "State the rule."],
    ["68", "Necessaries supplied to a person incapable of contracting may be reimbursed from that person’s property.", "Mohori Bibee. The minor is not personally liable."],
    ["69", "A person who pays money which another was bound to pay, and in which he is interested, may recover it.", "A quasi-contract. No offer is required."],
    ["70", "A person who enjoys the benefit of a non-gratuitous lawful act must compensate the person who did it.", "State of West Bengal v B.K. Mondal."],
    ["71", "A finder of goods has the duties of a bailee.", "The finder must take reasonable care."],
    ["72", "Money paid, or a thing delivered, by mistake or under coercion must be repaid or returned.", "Sales Tax Officer v Kanhaiya Lal."],
    ["73", "Compensation for loss which naturally arose from the breach, or which the parties knew to be likely. Remote loss is excluded. The plaintiff must mitigate.", "Hadley v Baxendale. Murlidhar Chiranjilal."],
    ["74", "If a sum is named, or there is a penalty, the court gives reasonable compensation not exceeding that sum.", "Fateh Chand v Balkishan Dass. ONGC v Saw Pipes. Maula Bux v Union of India."],
    ["75", "A person who rightfully rescinds a contract is entitled to compensation for the damage caused by non-fulfilment.", "Rescission does not wipe out the claim for loss."]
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
      <h2 class="section-title">Evolution since 1872</h2>
      <p class="note">Read this rail first. Each line is one step. The second line is the case or the reason to remember.</p>
      <ol class="ctl-rail">${evo}</ol>
      <h2 class="section-title">Sections 1 to 75</h2>
      <p class="note">Contract-I stops at section 75. Each row is one section, one sharp line, and the case or rule to cite. Sections 76 onwards left the Act when sale of goods and partnership got their own statutes.</p>
      <ol class="ctl-rail">${secs}</ol>
    </section>`;
  }

  function searchBlob() {
    return evolution.map(function (r) { return r.year + " " + r.line + " " + r.caseName; }).join(" ") + " " +
      sections.map(function (r) { return r.join(" "); }).join(" ");
  }

  g.LLBContractTimeline = { render: render, searchBlob: searchBlob };
})(window);
