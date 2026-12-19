/* Full 20-mark answers for K-1003 chapters that previously had only a short note. */
(function (g) {
  function A(year, section, marks, title, paras) {
    return { year: year, section: section, marks: marks, title: title, answer: paras.map(function (p) { return "<p>" + p + "</p>"; }).join("") };
  }
  function add(map) {
    g.LLB = g.LLB || {};
    g.LLB.workedAnswers = g.LLB.workedAnswers || {};
    Object.keys(map).forEach(function (k) {
      g.LLB.workedAnswers[k] = (g.LLB.workedAnswers[k] || []).concat(map[k]);
    });
  }
  add({
    "t-justifications": [
      A("chapter 20-mark", "C", "20", "Explain the general defences in tort, and distinguish inevitable accident from Act of God.", [
        "How to draft: define a general defence, then take consent, necessity, inevitable accident, Act of God, statutory authority and private defence, and close with the distinction the paper often asks.",
        "Even if the plaintiff proves the tort, the defendant may escape liability by a general defence. The burden of proving the defence is usually on the defendant.",
        "Volenti non fit injuria means that a person who freely consents to the risk cannot sue. The consent must be free, and it must be to the risk that actually occurred. Mere knowledge of the risk is not always consent. In rescue cases the courts are slow to hold that the rescuer consented. Necessity is a defence where the defendant acted reasonably to prevent a greater harm. It is narrower than consent, and it is not a licence to cause harm for convenience.",
        "Inevitable accident is an accident which ordinary care could not have avoided. In <em>Stanley v Powell</em> a shot glanced off a tree and injured a beater. The defendant was not negligent, and the accident was inevitable. Act of God is narrower. It is an extraordinary operation of natural forces, such as an unprecedented storm, which no human foresight could reasonably have guarded against. In <em>Nichols v Marsland</em> an extraordinary rainfall was treated as an Act of God. The difference is this: inevitable accident may involve human agency without negligence; Act of God is an extraordinary natural event.",
        "Statutory authority protects an act which the statute authorises, if the act is done without negligence. Private defence protects reasonable force used to protect person or property. Mistake is generally no defence in tort, unlike the limited defence of mistake of fact in criminal law.",
        "Conclusion: a general defence does not deny that the act occurred. It denies liability because the plaintiff consented, because the harm was unavoidable, because nature was extraordinary, or because the law authorised the act."
      ])
    ],
    "t-vicarious": [
      A("Dec 2024", "C", "20", "The old distinction between sovereign and non-sovereign functions is no longer invoked to determine State liability. Comment with cases. Also explain joint tortfeasors.", [
        "How to draft: state the master-servant rule, then the old Crown immunity, then Kasturilal and the later cases, and add a short paragraph on joint tortfeasors.",
        "Vicarious liability means that one person is liable for the tort of another. A master is liable for the tort of a servant committed in the course of employment. The servant must be under the master’s control, and the wrongful act must be a mode of doing the job, not a private adventure. An independent contractor is generally not a servant, though the employer may be liable for his own negligence in choosing or supervising the contractor.",
        "The old law gave the State immunity for sovereign functions. In <em>Kasturilal Ralia Ram Jain v State of U.P.</em> (1965) gold seized by the police was lost, and the Court refused damages because the act was treated as sovereign. That distinction was already difficult to apply. In <em>State of Rajasthan v Vidyawati</em> the State was held liable for the negligent driving of a government jeep.",
        "Later cases narrowed the immunity. In <em>N. Nagendra Rao v State of A.P.</em> the Court said that the sovereign and non-sovereign distinction is no longer a sound test for ordinary State liability. In <em>Nilabati Behera v State of Orissa</em> the Court awarded compensation for custodial death as a public-law remedy for violation of Article 21, distinct from the ordinary suit in tort. The modern position is that the State is liable for torts of its servants in the course of employment, and that Kasturilal is not the last word.",
        "Joint tortfeasors are two or more persons who cause the same damage by a common design, or whose independent acts combine to produce one injury. They are jointly and severally liable. The plaintiff may recover the whole damages from any one of them. As between themselves, contribution may be claimed. Joint liability must be distinguished from several liability for separate torts.",
        "Conclusion: the master answers for the servant’s tort in the course of employment. The State no longer escapes merely by calling the function sovereign. Joint tortfeasors are liable for the whole loss."
      ])
    ],
    "t-strict": [
      A("chapter 20-mark", "C", "20", "Distinguish strict liability and absolute liability, with cases.", [
        "How to draft: state Rylands, list its elements and exceptions, then state Mehta, and close with a comparison.",
        "Strict liability means liability without proof of negligence. The leading case is <em>Rylands v Fletcher</em> (1868). A person who brings onto his land something likely to do mischief if it escapes must keep it in at his peril. If it escapes and causes damage, he is liable even though he was careful.",
        "The elements are these. The defendant must bring or accumulate the thing. The thing must be dangerous, and its presence must be a non-natural use of the land. The thing must escape from the defendant’s land. Damage must follow. The recognised exceptions are Act of God, act of a stranger, consent of the plaintiff, default of the plaintiff, and statutory authority.",
        "Absolute liability is the Indian rule laid down in <em>M.C. Mehta v Union of India</em> (1987), the Oleum gas leak case. An enterprise engaged in a hazardous or inherently dangerous activity owes an absolute and non-delegable duty to the community. If harm results, the enterprise is liable. It cannot plead the exceptions of Rylands. The compensation may be exemplary, and may be related to the size of the enterprise.",
        "The distinction can be written in four lines. Rylands requires escape from land. Mehta does not require escape in the same way; the harm may occur inside the enterprise. Rylands admits exceptions. Mehta admits none of those exceptions. Rylands is English strict liability. Mehta is Indian absolute liability for hazardous enterprise. Later environmental cases have applied the Mehta principle.",
        "Conclusion: strict liability is liability without fault, subject to exceptions. Absolute liability is stricter. A hazardous enterprise in India cannot escape by proving care, Act of God, or the act of a stranger."
      ])
    ],
    "t-negligence": [
      A("chapter 20-mark", "C", "20", "Define negligence and explain its essentials, with cases.", [
        "How to draft: define negligence, write duty, breach, causation and damage, then add res ipsa loquitur and nervous shock in one paragraph each.",
        "Negligence is the breach of a legal duty to take care, which causes damage to the plaintiff. It is not mere carelessness in the air. There must be a duty, a breach, and damage caused by the breach.",
        "The duty is owed to those whom the defendant ought reasonably to have in contemplation. In <em>Donoghue v Stevenson</em> (1932) the manufacturer of a drink was held to owe a duty to the ultimate consumer, even without a contract. Lord Atkin’s neighbour principle is the foundation. The standard is that of the reasonable person. A skilled defendant is judged by the standard of that skill. In <em>Blyth v Birmingham Waterworks</em> negligence was described as the omission to do something which a reasonable man would do, or the doing of something which a prudent man would not do.",
        "Breach is failure to meet that standard. The court looks at the likelihood of harm, the seriousness of the harm, the cost of precautions, and the utility of the act. Causation requires that the breach was a cause of the damage, and that the damage was not too remote. In contract the test is contemplation. In tort the working test is the foreseeable kind of damage, from <em>The Wagon Mound</em>.",
        "Two additions are often asked. Res ipsa loquitur means that the thing speaks for itself. Where the accident does not ordinarily happen without negligence, and the thing was under the defendant’s control, the plaintiff need not prove the exact careless act. It is a rule of evidence, not a separate tort. Nervous shock is recoverable for a recognised psychiatric illness caused by negligence, not for ordinary grief. Foreseeability and proximity are required.",
        "Conclusion: negligence is proved by duty, breach, causation and damage. Donoghue supplies the duty. The reasonable person supplies the standard. Wagon Mound supplies remoteness."
      ])
    ],
    "t-nuisance": [
      A("chapter 20-mark", "C", "20", "Define nuisance and distinguish public nuisance from private nuisance.", [
        "How to draft: define nuisance, separate the two kinds, list the factors the court considers, and distinguish nuisance from trespass.",
        "Nuisance is an unlawful interference with a person’s use or enjoyment of land, or with a right belonging to the public. It is usually a continuing wrong, not a single blow.",
        "Private nuisance is an interference with the occupier’s use or enjoyment of land. The plaintiff must have an interest in the land. The interference may be by noise, smoke, smell, vibration, or similar discomfort. The court asks whether the interference is unreasonable. It considers the locality, the duration, the time of day, and the nature of the harm. In <em>Sturges v Bridgman</em> a confectioner’s noisy machinery was a nuisance in a residential street, even though the business had been carried on for years. Coming to the nuisance is generally no defence. A person of abnormal sensitivity cannot demand a higher standard. Malice may turn an otherwise tolerable act into a nuisance, as in <em>Christie v Davey</em>.",
        "Public nuisance is an interference with a right common to the public, such as obstruction of a highway. The ordinary remedy is a criminal or administrative proceeding. A private person can sue in tort only if he has suffered special damage beyond that suffered by the public. Without special damage, the private action fails.",
        "Nuisance must be distinguished from trespass. Trespass is a direct physical entry upon land, and it is actionable without proof of damage. Nuisance is usually an indirect interference, and the plaintiff must show unreasonable interference. Smoke drifting from a factory is nuisance. Walking onto the neighbour’s land is trespass.",
        "Conclusion: private nuisance protects the use of land. Public nuisance protects a public right, and a private plaintiff needs special damage. Reasonableness, not mere discomfort, decides the case."
      ])
    ],
    "t-trespass": [
      A("chapter 20-mark", "C", "20", "Explain trespass to the person, trespass to land, and trespass to goods.", [
        "How to draft: say that trespass is direct and often actionable without damage, then take assault, battery and false imprisonment, then land, then goods and conversion.",
        "Trespass is a direct interference with person, land or goods. In many forms it is actionable per se, which means that the plaintiff need not prove actual loss. That is injuria sine damno.",
        "Trespass to the person has three forms. Assault is an act which causes the plaintiff reasonably to fear immediate unlawful force. Mere words may not be enough, but words can explain a gesture. Battery is the actual application of unlawful force, however slight, without consent. False imprisonment is the total restraint of liberty without lawful justification. The restraint must be complete. A person who has a way out is not imprisoned. In <em>Bird v Jones</em> obstruction of one direction was not false imprisonment because another way remained open.",
        "Trespass to land is a direct entry upon land in the possession of another, without permission or lawful authority. The plaintiff sues on possession, not necessarily on ownership. Remaining on land after permission ends, or placing an object on the land, may also be trespass. The action protects possession against direct invasion.",
        "Trespass to goods is a direct interference with goods in the plaintiff’s possession. Conversion is wider. It is a dealing with goods inconsistent with the owner’s right, such as selling them, refusing to return them after demand, or using them as one’s own. An honest buyer may still be liable in conversion, because the seller had no title.",
        "Conclusion: assault, battery and false imprisonment protect the person. Trespass to land protects possession. Trespass to goods and conversion protect possession and ownership of goods. Directness is the common idea."
      ])
    ],
    "t-defamation": [
      A("Dec 2024", "C", "20", "Explain the ingredients of defamation and its defences.", [
        "How to draft: define defamation, write the three ingredients, distinguish libel and slander, then write truth, fair comment, privilege and consent.",
        "Defamation is the publication of a statement which lowers a person in the estimation of right-thinking members of society, or which causes him to be shunned. The Hindi word used in class is मानहानि. On the criminal side the offence is now in the Bharatiya Nyaya Sanhita, section 356, the old sections 499 and 500 of the Penal Code.",
        "The plaintiff must prove three things. The statement must be defamatory. It must refer to the plaintiff. It must be published to a third person. Publication to the plaintiff alone is not enough. The reference may be by name, or by description which reasonable readers understand to mean the plaintiff. Innuendo is a hidden meaning which becomes defamatory because of special facts known to the hearer.",
        "Libel is defamation in a permanent form, such as writing, a film, or a post that remains. Slander is defamation in a temporary form, such as spoken words. English law generally requires special damage for slander, with old exceptions. Indian courts have not treated that English distinction as binding in the same way. <em>Parvathi v Mannar</em> refused to import the English special-damage rule merely because England had it.",
        "The defences are the second half of the answer. Justification means that the statement is true. Fair comment means honest comment on a matter of public interest, based on true facts, and not a statement of fact disguised as comment. Privilege may be absolute, as in parliamentary or judicial proceedings, or qualified, where there is a duty to speak and the occasion is proper. Qualified privilege is lost if the defendant acted with malice. Consent is a further defence.",
        "Conclusion: defamation is proved by a defamatory statement, reference to the plaintiff, and publication. The case is then won or lost on truth, fair comment, privilege and malice."
      ])
    ],
    "t-cpa": [
      A("Dec 2024", "C", "20", "Who is a consumer under the Consumer Protection Act, 2019, and how does a complaint proceed?", [
        "How to draft: define consumer, exclude commercial purpose and contract of service, then write the three commissions and the reliefs. Use Commission, not Forum.",
        "The Consumer Protection Act, 2019, replaced the Act of 1986. A consumer is a person who buys goods, or hires or avails of a service, for consideration. The consideration may be paid, promised, or partly paid. A person who buys for resale, or for a commercial purpose, is not a consumer, subject to the statutory explanation that self-employment for livelihood is not a commercial purpose.",
        "A contract of service is different from a contract for service. A contract of service is employment. The master controls how the work is done. A person employed under a contract of service is not a consumer of the employer’s service. A contract for service is an independent professional service. The client who hires that service for consideration may be a consumer. This distinction also matters in vicarious liability.",
        "A complaint may be filed for a defect in goods, a deficiency in service, an unfair trade practice, a restrictive trade practice, overcharging, or the sale of hazardous goods. Under the 2019 Act the complaint is filed before the District Commission, the State Commission, or the National Commission, according to the value of the claim. Older papers say District Forum or State Forum. The present name is Commission. An appeal lies from the District Commission to the State Commission, and from the State Commission to the National Commission, and thereafter to the Supreme Court as the Act provides.",
        "The Commission may order removal of the defect, replacement, refund, compensation, and discontinuance of an unfair practice. The 2019 Act also provides for product liability, mediation, and action against misleading advertisements.",
        "Conclusion: a consumer buys or hires for consideration and not for commercial resale. The complaint moves through the District, State and National Commissions. The old word Forum should not be used without saying that the 2019 Act replaced it."
      ])
    ],
    "t-pigeonhole": [
      A("chapter 20-mark", "C", "20", "Explain Salmond’s pigeon-hole theory and Winfield’s theory of tortious liability.", [
        "How to draft: state Salmond, state Winfield, give one criticism of each, and say how Indian courts actually proceed.",
        "The question is whether the law of torts is a closed list of named wrongs, or a general principle of liability. Salmond took the first view. Winfield took the second.",
        "Salmond said that there is no general principle of tort liability. The law of torts is a collection of nominate torts, such as trespass, nuisance, defamation and negligence. The plaintiff must fit the facts into one of these pigeon-holes. If the facts fit none of them, there is no tort. The merit of this view is certainty. The plaintiff and the defendant know which wrong is alleged. The criticism is that the law would be frozen. A new form of harm could go without a remedy merely because no old name covered it.",
        "Winfield said that all unjustifiable harm is tortious, unless the defendant can show a justification. The named torts are only illustrations of a general principle. The merit of this view is flexibility. The criticism is uncertainty. If every harm is prima facie a tort, the defendant does not know the limits of liability.",
        "Indian courts still plead and decide named torts. At the same time, negligence has expanded, and new duties have been recognised, which is closer to Winfield. The practical answer is that the plaintiff should name the tort, but the court is not powerless merely because the harm is new.",
        "Conclusion: Salmond requires a pigeon-hole. Winfield starts from a general principle. The better examination answer states both, criticises both, and notes that negligence has been the growing point of the law."
      ])
    ],
    "t-rylands-elements": [
      A("chapter 20-mark", "C", "20", "Explain the rule in Rylands v Fletcher, its essentials and its exceptions.", [
        "How to draft: state the facts and the rule, list the essentials, list the exceptions, and add one paragraph on why Mehta later narrowed the rule in India.",
        "In <em>Rylands v Fletcher</em> (1868) the defendant built a reservoir. Water escaped through old mine shafts and flooded the plaintiff’s mine. The defendant had not been negligent. The House of Lords still held him liable.",
        "The rule is that a person who, for his own purposes, brings onto his land and keeps there anything likely to do mischief if it escapes, must keep it in at his peril. If he does not, he is answerable for all the damage which is the natural consequence of its escape. The essentials are accumulation, a dangerous thing, non-natural use of land, escape, and damage. Natural use, such as ordinary domestic water supply, may fall outside the rule.",
        "The exceptions are Act of God, act of a stranger, consent of the plaintiff, default of the plaintiff, and statutory authority. If an extraordinary natural event, or the deliberate act of a third person, causes the escape, the defendant may not be liable under this rule. The rule is therefore strict, not absolute.",
        "In India the rule was applied, but it was found insufficient for modern hazardous industry. In <em>M.C. Mehta v Union of India</em> the Supreme Court laid down absolute liability for hazardous enterprise, without the Rylands exceptions. Rylands remains the starting point for escape of a dangerous thing. Mehta is the stricter rule for hazardous activity.",
        "Conclusion: Rylands imposes liability without negligence where a dangerous thing escapes from non-natural use of land. The exceptions keep it short of absolute liability."
      ])
    ],
    "t-mehta-absolute": [
      A("chapter 20-mark", "C", "20", "Explain the principle of absolute liability laid down in M.C. Mehta v Union of India.", [
        "How to draft: state the facts, state why Rylands was not enough, state the new rule, and compare it with strict liability.",
        "In <em>M.C. Mehta v Union of India</em> (1987) oleum gas escaped from the Shriram plant in Delhi. People were harmed. The question was whether an enterprise dealing with a hazardous substance could escape liability by relying on the exceptions of <em>Rylands v Fletcher</em>.",
        "The Supreme Court held that the old rule was not suited to a modern industrial society. An enterprise which is engaged in a hazardous or inherently dangerous industry owes an absolute and non-delegable duty to the community. If harm results from the activity, the enterprise is liable to compensate. It cannot plead that it took all reasonable care. It cannot plead Act of God, act of a stranger, or the other Rylands exceptions.",
        "The Court also said that the measure of compensation must be correlated to the magnitude and capacity of the enterprise. A large enterprise must pay a larger compensation, so that the award has a deterrent effect. The duty is non-delegable. The enterprise cannot escape by saying that the work was left to a contractor.",
        "Absolute liability differs from strict liability in three ways. Strict liability under Rylands usually requires escape from land and admits exceptions. Absolute liability does not depend on those exceptions, and it is aimed at hazardous enterprise. Strict liability is the English rule. Absolute liability is the Indian rule for this class of activity. Later cases on environment and hazardous industry have followed Mehta.",
        "Conclusion: after Mehta, a hazardous enterprise is absolutely liable for harm caused by its activity. Care, and the old exceptions, are not defences."
      ])
    ],
    "t-kasturilal": [
      A("Dec 2024", "C", "20", "Comment on the statement that the old distinction between sovereign and non-sovereign functions no longer determines the liability of the State.", [
        "How to draft: state the old immunity, state Kasturilal, state the later cases, and conclude with the present position.",
        "The maxim that the King can do no wrong entered Indian law through the old Crown immunity. The State was treated as liable for non-sovereign functions, and immune for sovereign functions. The distinction was never clear. Keeping order, policing, and collecting revenue were often called sovereign.",
        "In <em>Kasturilal Ralia Ram Jain v State of U.P.</em> (1965) the plaintiff’s gold was seized by the police and lost from the malkhana. The Supreme Court held that the seizure and custody were sovereign functions, and that the State was not liable. The decision was criticised because the citizen bore a loss caused by public servants. Earlier, in <em>State of Rajasthan v Vidyawati</em>, the State had been held liable for a jeep driven by a government driver, because that function was treated as non-sovereign.",
        "The later law moved away from the distinction. In <em>N. Nagendra Rao v State of A.P.</em> the Court said that the sovereign and non-sovereign classification is not a satisfactory test for the ordinary liability of the State. The State is liable for the torts of its servants committed in the course of employment, unless a statute clearly confers immunity. In <em>Nilabati Behera v State of Orissa</em> the Court awarded compensation for death in custody as a public-law remedy for breach of Article 21. That remedy is separate from a civil suit, but it shows that the State cannot hide behind the old immunity where life and liberty are violated.",
        "The statement in the question is therefore substantially correct. Courts no longer decide State liability by asking only whether the function was sovereign. They ask whether the servant committed a tort in the course of employment, and whether a constitutional remedy is also available.",
        "Conclusion: Kasturilal states the old rule. Vidyawati, Nagendra Rao and Nilabati Behera state the modern rule. The State is generally liable for the torts of its servants."
      ])
    ],
    "t-remoteness": [
      A("chapter 20-mark", "C", "20", "Explain remoteness of damage in tort, and the change from Re Polemis to The Wagon Mound.", [
        "How to draft: say why remoteness matters, state Polemis, state Wagon Mound, add the eggshell skull rule, and mention the Indian approach.",
        "Even after duty, breach and factual causation are proved, the defendant is not liable for every consequence. The law stops where the damage is too remote. Remoteness is the legal limit of liability.",
        "In <em>Re Polemis</em> (1921) the test was directness. A plank dropped into a ship’s hold caused a spark and then a fire. The defendants were held liable for all the direct consequences of the negligent act, even though the fire was not foreseeable. Directness made the defendant liable for unexpected kinds of harm, so long as the chain was direct.",
        "In <em>Overseas Tankship v Morts Dock</em>, The Wagon Mound (1961), the Privy Council rejected directness. Furnace oil spilled on water and later caught fire. The Court held that the defendant is liable only for the kind of damage which a reasonable person could foresee. The precise manner of the damage need not be foreseen. The kind of damage must be foreseeable. Wagon Mound is the working test.",
        "The eggshell skull rule still applies. If the kind of injury was foreseeable, the defendant takes the victim as he finds him. A thin skull, or a special weakness, does not make the damage remote. Indian courts follow the foreseeability test of Wagon Mound, not the directness test of Polemis. Remoteness in tort must not be mixed with remoteness in contract. Contract uses the contemplation test of Hadley and section 73.",
        "Conclusion: Polemis asked whether the damage was direct. Wagon Mound asks whether the kind of damage was foreseeable. Foreseeability is the present rule, subject to the eggshell skull principle."
      ])
    ],
    "t-contributory": [
      A("chapter 20-mark", "C", "20", "Distinguish contributory negligence and composite negligence.", [
        "How to draft: define each, state the effect on damages, give one illustration of each, and warn against mixing the two.",
        "Contributory negligence is the plaintiff’s own failure to take reasonable care for his own safety, which contributes to the harm. It is not a separate tort by the plaintiff. It is a defence which reduces the plaintiff’s damages.",
        "At common law, contributory negligence could defeat the claim entirely. Modern law apportions the loss. The court reduces the damages in proportion to the plaintiff’s share of fault. The defendant remains liable for the rest. The plaintiff must have failed to take the care which a reasonable person would take. A child is judged by the standard of a child of that age. The burden of proving contributory negligence is on the defendant.",
        "Composite negligence is different. It arises where two or more defendants, by their negligence, cause one injury to an innocent plaintiff. The plaintiff did not contribute to the harm. The defendants are jointly and severally liable. The plaintiff may sue any one of them for the whole damages. The defendants may then claim contribution among themselves. The plaintiff’s claim is not reduced merely because more than one person was negligent.",
        "The distinction is easy to lose in an examination. Contributory negligence looks at the plaintiff’s fault and reduces the claim. Composite negligence looks at several wrongdoers and allows the innocent plaintiff to recover the whole from any one of them. If the plaintiff was also negligent, the court may still reduce the damages, but that reduction is contributory negligence, not composite negligence.",
        "Conclusion: contributory negligence apportions loss between plaintiff and defendant. Composite negligence makes several defendants liable for the whole loss of an innocent plaintiff."
      ])
    ],
    "t-nervous-shock": [
      A("Dec 2024", "B", "10", "Discuss nervous shock as a head of liability in negligence.", [
        "How to draft: define nervous shock, exclude ordinary grief, separate primary and secondary victims, and state foreseeability and proximity.",
        "Nervous shock means a recognised psychiatric illness caused by the defendant’s negligence. Ordinary sorrow, grief, or fright without a medical illness is not enough. The law does not compensate every distress.",
        "The plaintiff must show that psychiatric injury was reasonably foreseeable. A person of ordinary fortitude is the usual standard, unless the defendant knew of a special weakness. The illness must be proved. A bare statement that the plaintiff was upset does not establish the claim.",
        "Courts distinguish a primary victim from a secondary victim. A primary victim is a person who was in the zone of physical danger. A secondary victim is a person who suffered shock by seeing the accident, or its immediate aftermath, happen to another. For a secondary victim the court requires a close tie of love and affection, proximity in time and space, and perception through the plaintiff’s own senses. A person who merely hears of the accident later is usually outside the claim.",
        "The leading English development runs through <em>Dulieu v White</em>, <em>Hambrook v Stokes</em>, and <em>McLoughlin v O’Brian</em>. Indian courts apply the same ideas of foreseeability and proximity. The claim remains part of negligence. It is not a separate tort.",
        "Conclusion: nervous shock is actionable where negligence causes a recognised psychiatric illness, and where that illness was foreseeable. Grief alone is not a cause of action."
      ])
    ],
    "t-defamation-defences": [
      A("Dec 2024", "C", "20", "What are the defences to an action for defamation? Discuss with illustrations.", [
        "How to draft: state the ingredients in four lines, then give a full paragraph to truth, fair comment, absolute privilege, qualified privilege, and consent.",
        "The plaintiff must prove a defamatory statement, reference to himself, and publication to a third person. Even then the defendant may succeed on a defence. The defences are the heart of a long answer.",
        "Justification, or truth, is a complete defence in a civil action. If the statement is true in substance, the plaintiff fails, even if the defendant spoke with ill will. A small inaccuracy which does not change the sting of the statement does not destroy the defence. In criminal defamation, truth must also be for the public good. The civil and criminal rules should not be mixed.",
        "Fair comment protects honest comment on a matter of public interest. The comment must be comment, not a false statement of fact. The facts on which it rests must be true. The comment must be fair, in the sense that an honest person could hold it, and it must not be actuated by malice. Criticism of a public performance, a book, or the conduct of a public office is the usual field of this defence.",
        "Privilege may be absolute or qualified. Absolute privilege covers statements in Parliament and in judicial proceedings. No action lies, even if the statement was false and malicious. Qualified privilege covers occasions where the defendant has a duty to speak and the recipient has an interest to hear, such as a reference by an employer, or a complaint to a proper authority. Qualified privilege is defeated by malice. Consent is a defence where the plaintiff agreed to the publication.",
        "Conclusion: truth, fair comment, privilege and consent are the defences. Absolute privilege is complete. Qualified privilege lives only while there is no malice."
      ])
    ],
    "t-cpa-hierarchy": [
      A("Dec 2024", "C", "20", "Explain the machinery of consumer redress under the Consumer Protection Act, 2019.", [
        "How to draft: state the three commissions and their place in the hierarchy, mention pecuniary jurisdiction in general terms, then appeals, and add product liability and unfair contracts.",
        "The Consumer Protection Act, 2019, provides a three-tier machinery. The District Commission, the State Commission, and the National Commission. The old Act used the word Forum. The present Act uses the word Commission. A paper which still says Forum should be answered in the language of the 2019 Act.",
        "The District Commission is the first forum for claims within its pecuniary limit. The State Commission hears claims above that limit and up to its own limit, and it hears appeals from the District Commission. The National Commission hears the highest claims, and appeals from the State Commission. A further appeal lies to the Supreme Court as the Act provides. The exact rupee limits have been revised by notification. In the answer, state the hierarchy and say that jurisdiction depends on the value notified under the Act, rather than freezing an old figure.",
        "A complaint may be filed by the consumer, a recognised consumer association, the Central or State authority, or the heirs of a consumer. It may allege defect, deficiency, unfair trade practice, overcharging, or hazardous goods. The Commission may order repair, replacement, refund, compensation, and withdrawal of the goods or the practice.",
        "The 2019 Act added product liability, so that a manufacturer, seller or service provider may be liable for harm caused by a defective product or a deficient service. It also deals with unfair contracts and misleading advertisements. Mediation is available where the parties agree.",
        "Conclusion: consumer redress begins at the District Commission, moves to the State Commission, and then to the National Commission. The 2019 Act, not the 1986 Act, is the law to write."
      ])
    ],
    "t-who-may-sue": [
      A("chapter 20-mark", "C", "20", "Who may sue, and who may be sued, in tort?", [
        "How to draft: state the general rule, then take minor, corporation, State, convict, alien, and the persons who cannot be sued, each in two or three sentences.",
        "The general rule is that any person whose legal right is violated may sue in tort, and any person who commits a tort may be sued. Capacity is the exception, not the rule.",
        "A minor may sue through a next friend. A minor may also be sued for a tort, because liability in tort does not depend on capacity to contract. A corporation may sue for injury to its property or business reputation. It may be sued for torts committed by its servants in the course of employment. The State may sue, and the State may be sued, subject to the modern law of State liability. A convict is not civilly dead. He may sue for a tort. An alien friend may sue. An alien enemy’s right to sue is restricted while hostilities continue.",
        "Some persons have immunity. A foreign sovereign is generally immune, subject to the limits of international law and statute. A judicial officer is immune for acts done in the discharge of judicial duty within jurisdiction. An ambassador has diplomatic immunity. Husband and wife are no longer treated as one person. Either may sue the other, subject to the ordinary rules of tort.",
        "The old common-law rule that a personal action dies with the person has been modified by statute. Actions for injury to property generally survive. Actions for personal injury are governed by the legal representatives statutes. The examination answer should state the general survival of the estate’s claim, and not recite the old maxim as if it were still absolute.",
        "Conclusion: capacity in tort is wide. Minors, corporations, the State and convicts may sue. Immunity is exceptional, and it belongs mainly to judicial acts, foreign sovereigns and diplomats."
      ])
    ],
    "t-res-ipsa": [
      A("chapter 20-mark", "C", "20", "Explain the maxim res ipsa loquitur and its conditions.", [
        "How to draft: translate the maxim, say it is a rule of evidence, state the three conditions, give two illustrations, and state the effect on the burden of explanation.",
        "Res ipsa loquitur means that the thing speaks for itself. It applies in negligence where the accident itself is evidence of negligence. It is not a separate tort, and it does not create liability without fault. It is a rule of evidence.",
        "Three conditions are usually stated. First, the accident must be of a kind which does not ordinarily happen if proper care is taken. Second, the thing which caused the harm must have been under the control of the defendant, or of someone for whom he is responsible. Third, there must be no evidence of how the accident happened, and the plaintiff must not himself have contributed to it. If these conditions are satisfied, the plaintiff need not prove the exact negligent act.",
        "The classic illustrations are a barrel falling from an upper window, as in <em>Byrne v Boadle</em>, and a surgical swab left in the body after an operation. In such cases the event itself points to negligence. The defendant must then give an explanation consistent with care. If he does not, the court may find negligence.",
        "The maxim does not shift the legal burden of proof in every case in the same way. It allows the court to draw an inference. The defendant may rebut it by showing how the accident happened without negligence, or that the thing was not under his control. If the plaintiff knows and proves the exact cause, the maxim is not needed.",
        "Conclusion: res ipsa loquitur helps the plaintiff where the facts speak of negligence and the cause is within the defendant’s control. It is evidence, not a new head of liability."
      ])
    ],
    "t-medical-neg": [
      A("chapter 20-mark", "C", "20", "Discuss the liability of a doctor for medical negligence.", [
        "How to draft: state the duty, state the Bolam test as applied in Jacob Mathew, distinguish error of judgment from negligence, and separate civil liability from criminal rashness.",
        "A doctor owes a duty of care to the patient. The duty covers diagnosis, advice, treatment, and the obtaining of real consent. A failure of treatment is not by itself negligence. Medicine involves judgment, and not every unsuccessful operation is a tort.",
        "The civil standard is the standard of a reasonably competent practitioner in that field. In <em>Bolam v Friern Hospital</em> the Court held that a doctor is not negligent if he acts in accordance with a practice accepted as proper by a responsible body of medical opinion, even if another body takes a different view. The Supreme Court applied this approach in <em>Jacob Mathew v State of Punjab</em>. An error of judgment is not negligence, unless no reasonably competent doctor would have made it.",
        "The patient must prove duty, breach and damage. Where the accident speaks for itself, res ipsa loquitur may help, as where a swab is left inside the body. Consent matters. A doctor who treats without real consent may commit battery, even if the treatment was skilful. The information given to the patient must be sufficient for a real choice, subject to the therapeutic limits recognised by the court.",
        "Criminal liability is narrower. For a criminal charge, the negligence must be gross or reckless. A mere error which might support a civil claim does not automatically become a crime. Jacob Mathew is the case to cite for this distinction. The consumer forum may also hear a complaint of medical deficiency where the service was hired for consideration, but free hospital service raises a separate question of who is a consumer.",
        "Conclusion: a doctor is liable in tort if he falls below the standard of a reasonably competent practitioner. Error of judgment is not enough. Criminal liability requires a higher degree of rashness."
      ])
    ],
    "t-service-vs-for": [
      A("chapter 20-mark", "C", "20", "Distinguish a contract of service from a contract for service, and state why the distinction matters.", [
        "How to draft: define both, give the control test, then show the effect on vicarious liability and on the definition of consumer.",
        "A contract of service is a contract of employment. The servant works under the control of the master. The master can direct not only what work is to be done, but also how it is to be done. A contract for service is a contract with an independent contractor or professional. The hirer is concerned with the result. He does not control the manner of the work in the same way.",
        "The traditional test is control. Later cases also look at the organisation of the work, the power to appoint and dismiss, the payment of wages, and whether the worker is in business on his own account. No single test is conclusive. A hospital doctor, a driver, or a clerk may be a servant. A surgeon engaged for one operation, or a taxi owner who chooses his own method, may be an independent contractor. The label used by the parties is not decisive.",
        "The distinction matters first in vicarious liability. The master is liable for the tort of the servant committed in the course of employment. The hirer is generally not liable for the tort of an independent contractor, unless the hirer was himself negligent, or the duty was non-delegable, or the work was extra-hazardous.",
        "The distinction matters secondly under the Consumer Protection Act. A person who avails of a service under a contract of personal service is not a consumer. An employee cannot sue the employer as a consumer for the employment itself. A client who hires an independent professional for consideration may be a consumer, and may complain of deficiency in service.",
        "Conclusion: contract of service means control and employment. Contract for service means an independent result. The first creates vicarious liability and excludes the employment from consumer status. The second generally does neither."
      ])
    ]
  });
})(window);
