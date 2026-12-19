/* Full 20-mark answers for K-1004 chapters that previously had only a short note. */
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
    "cr-general": [
      A("Dec 2024", "C", "20", "Explain the elements of crime, and distinguish common intention from common object.", [
        "How to draft: define crime, write actus reus and mens rea, mention the four stages in brief, then compare BNS section 3(5) with section 190.",
        "A crime is a public wrong, prohibited by the Sanhita or by a special statute, and punished by the State. The ordinary elements are actus reus, the guilty act or omission, and mens rea, the guilty mind. The maxim is actus non facit reum nisi mens sit rea. Some offences are of strict liability, and there the statute dispenses with mens rea.",
        "The stages of crime are intention, preparation, attempt and completion. Intention alone is not punishable. Preparation is generally not punishable, except where the Sanhita specially punishes it. Attempt and the completed offence are punishable.",
        "Common intention is in section 3(5) of the Bharatiya Nyaya Sanhita, the old section 34 of the Penal Code. When a criminal act is done by several persons in furtherance of the common intention of all, each is liable as if he had done it alone. Two persons are enough. A meeting of minds is required, though it may arise on the spot. <em>Barendra Kumar Ghosh</em> is the usual case.",
        "Common object is in section 190, the old section 149. It applies only where there is an unlawful assembly of five or more persons. Every member is liable for an offence committed in prosecution of the common object, or which the members knew to be likely. A prior plan is not essential. Membership of the assembly with the common object is enough.",
        "Conclusion: crime needs a guilty act and, unless the statute says otherwise, a guilty mind. Common intention needs two persons and a shared intention. Common object needs an unlawful assembly of five and a shared object."
      ])
    ],
    "cr-inchoate": [
      A("chapter 20-mark", "C", "20", "Explain abetment, criminal conspiracy and attempt.", [
        "How to draft: define each inchoate offence, give the ingredients, and close with the difference between preparation and attempt.",
        "An inchoate offence is a crime which stops short of the completed target offence. The Sanhita punishes three such forms: abetment, criminal conspiracy, and attempt.",
        "Abetment is dealt with from section 45. A person abets by instigating the offence, by engaging in a conspiracy to commit it and doing an act in pursuance of that conspiracy, or by intentionally aiding it. The abettor is punished according to the offence abetted, where the Sanhita so provides. Presence at the scene may, in some cases, make the abettor liable as a principal.",
        "Criminal conspiracy is an agreement between two or more persons to do an illegal act, or a legal act by illegal means. The agreement itself is the offence. Unlike abetment by conspiracy, the completed conspiracy does not always require a further overt act. There must be two conspirators. A husband and wife can conspire.",
        "Attempt is a direct movement towards the commission of the offence, after preparation has ended. Preparation is generally not punishable. Attempt is punishable, either under the specific section or under the general attempt provision. The tests used by courts are proximity, the last act, and whether the act is a step towards the crime or only a remote preparation. <em>Abhayanand Mishra</em> and <em>State of Maharashtra v Mohd. Yakub</em> are the usual authorities. An impossible attempt may still be an attempt if the accused did an act towards the offence.",
        "Conclusion: abetment is instigation, conspiracy with an act, or intentional aid. Conspiracy is the agreement. Attempt is the direct step towards the offence. Preparation alone is not enough."
      ])
    ],
    "cr-exceptions": [
      A("chapter 20-mark", "C", "20", "Discuss the general exceptions in the Bharatiya Nyaya Sanhita, with special reference to private defence.", [
        "How to draft: list the exceptions in sections 14 to 44, then write private defence as a shield, and state when it extends to causing death.",
        "The general exceptions are in sections 14 to 44. They include mistake of fact, accident, necessity, infancy, unsoundness of mind, intoxication, and private defence. If an exception applies, the act is not an offence.",
        "Mistake of fact, made in good faith, may excuse. Mistake of law does not. A child under seven is incapable of crime. Unsoundness of mind is a legal test, not a medical label. Involuntary intoxication may excuse. Voluntary intoxication generally does not.",
        "Private defence is a shield, not a sword. It is available against specified offences. The force used must not be more than necessary. The right begins when there is a reasonable apprehension of danger, and it ends when the danger ends. There is no right of private defence if there is time to seek the protection of the public authorities. There is no right against an act of a public servant acting in good faith, unless the act causes reasonable apprehension of death or grievous hurt.",
        "The right extends to causing death only in the cases listed in the Sanhita. For defence of the body, those cases include reasonable apprehension of death, grievous hurt, rape, kidnapping, or wrongful confinement in the circumstances stated in the section. For defence of property, they include robbery, house-breaking by night, and mischief by fire on a dwelling. A daytime theft of ordinary property does not justify killing.",
        "Conclusion: the general exceptions excuse acts which would otherwise be offences. Private defence is limited by necessity, proportion, and the closed lists for causing death."
      ])
    ],
    "cr-body-other": [
      A("chapter 20-mark", "C", "20", "Distinguish hurt from grievous hurt, and kidnapping from abduction.", [
        "How to draft: define each pair, give the closed list of grievous hurt, and add wrongful restraint and confinement if the question is wide.",
        "Hurt, under section 114 of the Sanhita, means bodily pain, disease or infirmity caused to any person. Grievous hurt, under section 116, is hurt of the kinds listed in the section. The list is closed. It includes emasculation, permanent loss of sight of either eye, permanent loss of hearing of either ear, loss of a member or joint, destruction or permanent impairing of the powers of a member or joint, permanent disfiguration of the head or face, fracture or dislocation of a bone or tooth, and any hurt which endangers life or which causes the sufferer to be in severe bodily pain or unable to follow ordinary pursuits for twenty days.",
        "The distinction is therefore one of degree and of the statutory list. Every grievous hurt is hurt. Every hurt is not grievous hurt. The prosecution must bring the injury within one of the listed clauses.",
        "Kidnapping from lawful guardianship is the taking or enticing of a minor out of the keeping of the lawful guardian, without the guardian’s consent. The consent of the minor is immaterial. Abduction is compelling or inducing a person to go from any place by force or by deceitful means. Abduction may be of a person of any age. Kidnapping from guardianship is complete when the minor is taken. Abduction may be a continuing offence.",
        "Wrongful restraint is preventing a person from proceeding in a direction in which he has a right to proceed. Wrongful confinement is keeping a person within limits. Restraint is partial. Confinement is total, within boundaries.",
        "Conclusion: grievous hurt is a closed list. Kidnapping from guardianship protects the guardian’s custody of a minor. Abduction is force or deceit used to make a person go from a place."
      ])
    ],
    "cr-property": [
      A("Dec 2024", "C", "20", "Define theft, and distinguish it from extortion, robbery, dacoity and cheating.", [
        "How to draft: define theft under section 303, then climb the ladder through sections 308, 309 and 310, and keep cheating on a separate track under section 318.",
        "Theft is the dishonest taking of movable property out of the possession of a person, without that person’s consent, by moving the property in order to take it. The ingredients are movable property, possession of another, dishonest intention, absence of consent, and moving. Ownership is not the test. Possession is the test. A claim of right may negative dishonesty.",
        "Extortion is intentionally putting a person in fear of injury, and thereby dishonestly inducing him to deliver property or a valuable security. In theft the offender takes. In extortion the victim delivers, because of fear. The fear need not be of instant death.",
        "Robbery is theft or extortion with violence or instant fear. Theft becomes robbery if, in order to commit the theft, the offender causes or attempts to cause death, hurt or wrongful restraint, or fear of instant death, hurt or restraint. Extortion becomes robbery if the offender is in the presence of the victim and puts him in fear of instant death, hurt or restraint, and thereby induces delivery. Dacoity is robbery committed by five or more persons conjointly.",
        "Cheating is a different track. The offender deceives a person and fraudulently or dishonestly induces him to deliver property, or intentionally induces him to do or omit something which he would not otherwise do, causing or likely to cause harm. The dishonest intention must exist at the beginning. A later breach of contract is not cheating unless the deception existed when the promise was made. <em>Hridaya Ranjan Prasad Verma</em> is the usual authority.",
        "Conclusion: theft is dishonest taking. Extortion is delivery induced by fear. Robbery adds violence or instant fear. Dacoity is robbery by five. Cheating is deception and dishonest inducement."
      ])
    ],
    "cr-state": [
      A("chapter 20-mark", "C", "20", "Explain section 152 of the Bharatiya Nyaya Sanhita, and distinguish unlawful assembly, rioting and affray.", [
        "How to draft: say that section 124A of the Penal Code is not the section to write, state section 152, then define assembly, rioting and affray.",
        "The old offence of sedition was section 124A of the Penal Code. In <em>Kedar Nath Singh v State of Bihar</em> the Supreme Court limited it to acts involving incitement to violence or public disorder. For a paper on the Bharatiya Nyaya Sanhita, that history may be mentioned, but the live offence is section 152.",
        "Section 152 punishes acts endangering the sovereignty, unity and integrity of India. The student should write the ingredients from the Sanhita, and should not paste an old sedition essay under the new number. The change is not a mere renumbering.",
        "An unlawful assembly is an assembly of five or more persons whose common object is one of the objects listed in section 189, such as resisting the law, committing mischief, or using criminal force. Rioting is the use of force or violence by an unlawful assembly, or by any member of it, in prosecution of the common object. Every member of the assembly may be liable under section 190 for an offence committed in prosecution of the common object.",
        "Affray is a fight by two or more persons in a public place, which disturbs the public peace. Affray does not require five persons, and it does not require a common object of the kind needed for an unlawful assembly. Rioting requires an unlawful assembly. Affray requires a public fight.",
        "Conclusion: section 152 is the present offence against sovereignty, unity and integrity. Unlawful assembly needs five persons and a listed object. Rioting adds force. Affray is a public fight by two or more persons."
      ])
    ],
    "cr-marriage": [
      A("chapter 20-mark", "C", "20", "Discuss bigamy under the Bharatiya Nyaya Sanhita, and the present position of adultery.", [
        "How to draft: state section 82, the exceptions, the personal-law point, then Joseph Shine and the omission of adultery from the Sanhita.",
        "Bigamy remains an offence. Section 82 of the Sanhita, the old section 494, punishes a person who, having a husband or wife living, marries again, where the second marriage is void by reason of the first. The first marriage must be valid. The second marriage must be duly performed. If the second ceremony is not a valid marriage in form, the offence may fail.",
        "The section does not apply where the first marriage has been declared void by a competent court, or where the spouse has been absent for seven years and has not been heard of as alive, provided the facts are disclosed to the person with whom the second marriage is contracted. Personal law matters. The section applies where the personal law makes the second marriage void. Conversion to another faith in order to contract a second marriage has been rejected by the Supreme Court in <em>Sarla Mudgal v Union of India</em> and <em>Lily Thomas v Union of India</em>.",
        "Adultery was section 497 of the Penal Code. In <em>Joseph Shine v Union of India</em> (2018) the Supreme Court struck it down as unconstitutional. The Court held that the section treated the wife as the property of the husband and violated equality and dignity. The Bharatiya Nyaya Sanhita does not revive that old offence.",
        "An old paper may still ask adultery. The correct answer is to state section 497, state Joseph Shine, and say that the Sanhita omitted the offence. It is wrong to write adultery as if section 497 were still in force.",
        "Conclusion: bigamy is still punishable under section 82, subject to the statutory exceptions and personal law. Adultery as an offence under section 497 is no longer law."
      ])
    ],
    "cr-mens-rea": [
      A("2022", "B", "10", "Explain mens rea and actus reus.", [
        "How to draft: state the maxim, define both elements, mention strict liability, and distinguish motive from intention.",
        "The maxim actus non facit reum nisi mens sit rea means that the act does not make a person guilty unless the mind is also guilty. A crime ordinarily requires both a forbidden act and a guilty mind.",
        "Actus reus is the external element. It may be an act, or an omission where the law imposes a duty to act. It includes the forbidden consequence and the circumstances which the section requires. Mens rea is the mental element. Depending on the section, it may be intention, knowledge, rashness or negligence. The prosecution must prove the mental element which that section requires.",
        "Some offences are of strict liability. The statute, usually for public welfare, punishes the act without requiring mens rea. Strict liability is exceptional. It should not be assumed merely because the offence is serious.",
        "Motive is not the same as intention. Motive is the reason why the person acted. Intention is the decision to bring about the forbidden result. A good motive does not excuse a crime if the required intention is present. A bad motive does not by itself create liability if the section requires a particular intention which is absent.",
        "Conclusion: actus reus is the guilty act. Mens rea is the guilty mind. Both are required unless the statute creates strict liability. Motive explains the act. It does not replace intention."
      ])
    ],
    "cr-mistake": [
      A("chapter 20-mark", "C", "20", "Distinguish mistake of fact from mistake of law, and state how far mistake is a defence.", [
        "How to draft: state the two sections on mistake of fact, give an illustration, and state firmly that mistake of law is no defence.",
        "The Sanhita excuses certain acts done by mistake of fact, if the act is done in good faith. Section 14 deals with an act done by a person who is bound by law to do it, or who, by reason of a mistake of fact and not by reason of a mistake of law, in good faith believes himself to be bound by law to do it. Section 17 deals with an act done by a person who, by reason of a mistake of fact and not of law, in good faith believes himself to be justified by law in doing it.",
        "Good faith requires due care and attention. A careless mistake is not enough. The mistake must be of fact. If a person, in good faith, takes another’s umbrella believing it to be his own, that is a mistake of fact. If he knows the facts but misunderstands the legal consequence, that is a mistake of law.",
        "Mistake of law is not a defence. Ignorance of law is no excuse. The reason is practical. If every accused could plead that he did not know the law, the law could not be enforced. The rule applies to Indian law. A mistake about a foreign law is sometimes treated differently, but that refinement is not needed in an ordinary answer.",
        "The distinction is often asked with a short illustration. A soldier who fires on a mob under the orders of a superior, in good faith believing himself bound to obey, may plead mistake of fact or legal duty, depending on the facts. A person who kills another and says that he did not know killing was an offence has no defence of mistake of law.",
        "Conclusion: mistake of fact in good faith may excuse, because it negatives mens rea. Mistake of law does not excuse."
      ])
    ],
    "cr-intoxication": [
      A("chapter 20-mark", "C", "20", "How far is drunkenness a defence under the Bharatiya Nyaya Sanhita?", [
        "How to draft: separate section 23 from section 24, state the knowledge rule for voluntary intoxication, and give one illustration.",
        "Intoxication is not a general defence. The Sanhita distinguishes involuntary intoxication from voluntary intoxication.",
        "Section 23 deals with an act of a person who, at the time of doing it, by reason of intoxication, is incapable of knowing the nature of the act, or that he is doing what is wrong or contrary to law. The intoxication must have been administered without his knowledge or against his will. If those conditions are proved, the act is not an offence. The test is similar to the test of unsoundness of mind, but the cause is intoxication forced upon the person.",
        "Section 24 deals with voluntary intoxication. If the intoxication was voluntary, the person is generally treated as having the same knowledge as if he had been sober. He cannot say that he did not know what he was doing, merely because he had drunk. If the offence requires a particular intent or knowledge, the court may consider whether the person was capable of forming that intent. Even then, voluntary drunkenness is not a complete defence.",
        "The policy is clear. A person who chooses to intoxicate himself cannot use that choice as a shield. A person who was intoxicated without his knowledge stands on a different footing, but only if the intoxication made him incapable of knowing the nature or wrongness of the act.",
        "Conclusion: involuntary intoxication may excuse if it produces incapacity. Voluntary intoxication is almost never a defence, and the law attributes to the person the knowledge of a sober person."
      ])
    ],
    "cr-pd-limits": [
      A("2022", "C", "20", "When does the right of private defence of the body extend to causing death?", [
        "How to draft: state that private defence is a shield, list the limits, then write the death list for the body and contrast the property list.",
        "The right of private defence is recognised by sections 34 to 44 of the Sanhita. It is a right to defend, not a right to punish. The harm caused must not be more than is necessary. The right begins with a reasonable apprehension of danger and ends when the danger ends. If there is time to seek the protection of the public authorities, the right is not available.",
        "The right of private defence of the body extends to causing death only in the cases enumerated in the Sanhita. Those cases include an assault which reasonably causes the apprehension of death, or of grievous hurt, or of rape, or of kidnapping or abduction, or of wrongful confinement in circumstances where the person cannot have recourse to the public authorities. The list must be learned from the bare act. A mere threat of ordinary hurt does not justify killing.",
        "The right of private defence of property extends to causing death in a narrower set of cases, including robbery, house-breaking by night, mischief by fire on a human dwelling, and theft or house-trespass in circumstances of reasonable apprehension of death or grievous hurt. Ordinary theft in the daytime does not justify causing death.",
        "Even where the case falls within the list, the force must be proportionate. If a lesser harm would have been enough, causing death is not protected. The accused must show that the apprehension was reasonable. A mere suspicion is not enough.",
        "Conclusion: private defence of the body extends to causing death only against the grave assaults listed in the Sanhita, and only when the harm is necessary and no more than necessary."
      ])
    ],
    "cr-murder-exceptions": [
      A("Dec 2024", "C", "20", "When is culpable homicide not murder? Discuss the exceptions.", [
        "How to draft: state that every murder is culpable homicide, then write the exceptions, with grave and sudden provocation in the fullest paragraph.",
        "Culpable homicide is the genus. Murder is the species. Every murder is culpable homicide. Every culpable homicide is not murder. Even where the act falls within the definition of murder, the Sanhita provides exceptions which reduce it to culpable homicide not amounting to murder.",
        "The first exception is grave and sudden provocation. The provocation must be grave, and it must be sudden. It must deprive the offender of the power of self-control. A planned killing, or a killing after time for passion to cool, is not protected. The provocation must not be sought or voluntarily provoked by the offender as an excuse. The test is objective and subjective together: the provocation must be such as would deprive a reasonable person of self-control, and it must in fact have deprived the accused.",
        "The second exception is exceeding the right of private defence, in good faith, without premeditation and without intention to do more harm than is necessary. The third is a public servant, or a person aiding him, exceeding his powers in good faith. The fourth is a sudden fight in the heat of passion upon a sudden quarrel, without premeditation and without undue advantage or cruelty. The fifth is consent of the victim, in the limited case stated in the section, where the victim is above the age stated in the Sanhita.",
        "If an exception applies, the offence is not murder. It is culpable homicide not amounting to murder, punishable under the section which corresponds to the old section 304. If no exception applies, and the act falls within murder, the punishment is that of murder.",
        "Conclusion: the exceptions do not deny that death was caused. They reduce murder to culpable homicide not amounting to murder. Grave and sudden provocation is the exception most often asked, but a full answer names all five."
      ])
    ],
    "cr-hurt-gh": [
      A("chapter 20-mark", "C", "20", "Define hurt and grievous hurt, and state the kinds of grievous hurt.", [
        "How to draft: define hurt, define grievous hurt as a closed list, recite the eight kinds, and close with the distinction.",
        "Hurt means bodily pain, disease or infirmity caused to any person. It is the wider offence. Any bodily pain caused voluntarily may be hurt, even if no bone is broken.",
        "Grievous hurt is defined by a closed list in section 116 of the Sanhita, the old section 320 of the Penal Code. The court cannot add a ninth kind merely because the injury looks serious. The injury must fall within one of the listed clauses.",
        "The kinds are these. Emasculation. Permanent privation of the sight of either eye. Permanent privation of the hearing of either ear. Privation of any member or joint. Destruction or permanent impairing of the powers of any member or joint. Permanent disfiguration of the head or face. Fracture or dislocation of a bone or tooth. Any hurt which endangers life, or which causes the sufferer to be during the space of twenty days in severe bodily pain, or unable to follow his ordinary pursuits.",
        "The distinction matters for punishment and for private defence. Grievous hurt is punished more severely than simple hurt. An assault which causes reasonable apprehension of grievous hurt may justify private defence extending to causing death, within the limits of the Sanhita.",
        "Conclusion: hurt is bodily pain, disease or infirmity. Grievous hurt is only the hurt which the section lists. The eight kinds should be written from memory."
      ])
    ],
    "cr-theft-ladder": [
      A("2022", "C", "20", "When does theft become robbery? Explain the ladder from theft to dacoity.", [
        "How to draft: define theft, then extortion, then the two gates of robbery, then dacoity, with one illustration at each step.",
        "Theft, under section 303, is dishonest moving of movable property out of a person’s possession without consent. It is complete when the property is moved with that intention. Violence is not an ingredient of theft.",
        "Extortion, under section 308, is different. The offender puts a person in fear of injury and thereby dishonestly induces him to deliver property. The victim delivers. In theft the offender takes.",
        "Theft becomes robbery when violence or instant fear is added. If, in committing theft, or in carrying away the property, the offender voluntarily causes or attempts to cause death, hurt or wrongful restraint, or fear of instant death, hurt or restraint, the theft is robbery. The fear must be instant. A threat of future harm may be extortion, but it is not robbery.",
        "Extortion becomes robbery when the offender is in the presence of the victim, puts him in fear of instant death, hurt or wrongful restraint, and thereby induces delivery. Dacoity, under section 310, is robbery committed by five or more persons conjointly. The number is essential. Four persons may commit robbery. They do not commit dacoity.",
        "Conclusion: theft takes. Extortion obtains by fear. Robbery adds violence or instant fear to theft or extortion. Dacoity is robbery by five or more. Each step adds one element."
      ])
    ],
    "cr-cheating": [
      A("chapter 20-mark", "C", "20", "Define cheating and distinguish it from a mere breach of contract.", [
        "How to draft: state section 318, write the ingredients, and use Hridaya Ranjan Prasad Verma for the intention at the beginning.",
        "Cheating is defined in section 318 of the Sanhita, the old section 415. Whoever, by deceiving any person, fraudulently or dishonestly induces the person deceived to deliver any property, or to consent that any person shall retain any property, or intentionally induces the person deceived to do or omit to do anything which he would not do or omit if he were not so deceived, and which act or omission causes or is likely to cause damage or harm to that person in body, mind, reputation or property, is said to cheat.",
        "The ingredients are deception, dishonest or fraudulent inducement, and delivery of property or an act or omission causing harm. The deception may be by words or by conduct. Dishonest concealment of facts may be deception where the section so provides.",
        "A mere breach of contract is not cheating. If a person makes a promise intending to perform it, and later fails, the remedy is civil. Cheating requires that the dishonest intention existed at the time of the promise. In <em>Hridaya Ranjan Prasad Verma v State of Bihar</em> the Supreme Court held that the distinction between a breach of contract and cheating depends on the intention of the accused at the time of the inducement. A subsequent failure to keep the promise is not enough.",
        "Cheating is also different from theft and extortion. In cheating the victim parts with property because he is deceived, not because it is taken from his possession, and not because he is put in fear.",
        "Conclusion: cheating is deception plus dishonest inducement. The dishonest intention must exist at the start. A later breach of contract, without that intention, is not cheating."
      ])
    ],
    "cr-unlawful-assembly": [
      A("Dec 2024", "B", "10", "What are the essentials of an unlawful assembly under the Bharatiya Nyaya Sanhita?", [
        "How to draft: state five persons and the common object, list the objects briefly, and add section 190.",
        "An unlawful assembly is defined in section 189 of the Sanhita, the old section 141. It is an assembly of five or more persons. Four persons cannot form an unlawful assembly.",
        "The common object of the assembly must be one of the objects listed in the section. These include overawing the government by criminal force, resisting the execution of law, committing mischief or criminal trespass, obtaining possession of property by criminal force, and compelling a person to do what he is not legally bound to do. A lawful gathering does not become unlawful merely because it is large. The common object must be one of the listed unlawful objects.",
        "The common object may be formed on the spot. It is not necessary that the members planned the object in advance. A member who joins the assembly, knowing the common object, becomes a member of it.",
        "Section 190, the old section 149, makes every member liable for an offence committed by any member in prosecution of the common object, or for an offence which the members knew to be likely to be committed in prosecution of that object. This is constructive liability. It is different from common intention under section 3(5), which can apply to two persons and requires a shared intention.",
        "Conclusion: unlawful assembly needs five or more persons and a common object of the kind listed in section 189. Section 190 then fixes liability on every member for offences committed in prosecution of that object."
      ])
    ],
    "cr-bns152": [
      A("Dec 2023", "C", "20", "Discuss the law of sedition, and the change made by section 152 of the Bharatiya Nyaya Sanhita.", [
        "How to draft: state old section 124A, state Kedar Nath, then state section 152 and warn against pasting the old essay.",
        "Section 124A of the Penal Code punished sedition. It used the words disaffection towards the government. The width of those words was challenged as a restriction on freedom of speech.",
        "In <em>Kedar Nath Singh v State of Bihar</em> (1962) the Supreme Court upheld the section, but read it down. Only acts involving incitement to violence, or intention or tendency to create public disorder, fell within sedition. Mere criticism of the government, without such incitement, was not sedition. That reading saved the section under Article 19(2).",
        "The Bharatiya Nyaya Sanhita does not retain section 124A. Section 152 punishes acts endangering the sovereignty, unity and integrity of India. The student must write the ingredients of section 152 from the Sanhita. The old essay on disaffection should not be copied under the new number. The history of Kedar Nath may be given in one paragraph, to show why the law changed.",
        "Freedom of speech remains relevant. A restriction must still be reasonable, and it must fall within Article 19(2). Section 152 is aimed at sovereignty, unity and integrity, not at every harsh criticism of the government.",
        "Conclusion: sedition under section 124A, as limited by Kedar Nath, is no longer the provision to cite. The present offence is section 152. Write that section, and use the old law only as history."
      ])
    ],
    "cr-attempt-prep": [
      A("Dec 2023", "C", "20", "Distinguish intention, preparation and attempt.", [
        "How to draft: define the three stages, say which are punishable, state the tests for attempt, and give one case.",
        "Intention is the mental decision to commit the offence. It is the first stage. Intention alone is not punishable. The law does not punish a guilty thought which has not moved into action.",
        "Preparation is the arranging of the means for committing the offence. Buying a weapon, collecting tools, or going to the place may be preparation. Preparation is generally not punishable. The reason is that preparation is still remote from the offence, and the person may yet withdraw. The Sanhita specially punishes preparation only in a few cases, such as preparation to commit dacoity.",
        "Attempt is a direct act towards the commission of the offence. It begins where preparation ends. Attempt is punishable. The courts use the proximity test, the last-act test, and the test whether the act is a step towards the crime or only a remote preparation. In <em>Abhayanand Mishra v State of Bihar</em> the accused had done acts towards obtaining a university permission by false documents, and the Court treated those acts as an attempt. In <em>State of Maharashtra v Mohd. Yakub</em> the Court looked at the proximity of the acts to the completed offence.",
        "An impossible attempt may still be punishable. Picking an empty pocket may be an attempt to steal, if the accused did an act towards the offence. Abandonment after the attempt has begun is generally no defence, unless the statute provides otherwise.",
        "Conclusion: intention is not punishable. Preparation is generally not punishable. Attempt is punishable, because it is a direct movement towards the offence."
      ])
    ],
    "cr-stages": [
      A("Dec 2024", "C", "20", "Explain the stages of crime and the liability attached to each stage.", [
        "How to draft: write intention, preparation, attempt and completion in order, and state for each whether it is punished.",
        "A crime ordinarily passes through four stages: intention, preparation, attempt, and completion. The examiner wants to know which stage attracts punishment.",
        "The first stage is intention. It is the direction of the will towards the offence. Intention is not punishable by itself. Criminal law requires an act, except where a statute punishes a conspiracy or a similar agreement.",
        "The second stage is preparation. The offender arranges the means. Preparation is generally not punishable, because it is equivocal and remote. The exceptions are the cases in which the Sanhita expressly punishes preparation, such as preparation to wage war or preparation to commit dacoity.",
        "The third stage is attempt. The offender does a direct act towards the offence, which fails or is interrupted. Attempt is punishable. The general provision, and the specific attempt sections, apply according to the offence. The line between preparation and attempt is drawn by proximity and by the nature of the act.",
        "The fourth stage is completion, or commission. The offence is complete, and the punishment is the punishment provided for that offence. Conclusion: intention and ordinary preparation are not punished. Attempt and the completed offence are punished. That is the whole of the answer, if each stage is illustrated."
      ])
    ],
    "cr-defs-shorts": [
      A("chapter 20-mark", "C", "20", "Explain the expressions dishonestly, fraudulently, injury, good faith and movable property.", [
        "How to draft: define each expression in a short paragraph, with one illustration. These definitions decide theft, cheating and many other offences.",
        "Dishonestly means doing anything with the intention of causing wrongful gain to one person, or wrongful loss to another. Wrongful gain is gain by unlawful means of property to which the person gaining is not legally entitled. Wrongful loss is the loss by unlawful means of property to which the person losing it is legally entitled. Theft and extortion use this idea.",
        "Fraudulently means doing anything with intent to defraud. Fraud involves deceit and injury. An act may be dishonest without being fraudulent, and fraudulent without being dishonest, though the two often meet. Cheating uses both words.",
        "Injury means any harm illegally caused to any person, in body, mind, reputation or property. The word is wider than bodily hurt. Extortion and cheating both use injury in this wide sense.",
        "Good faith means an act done with due care and attention. A mere honest belief, without due care, is not good faith under the Sanhita. The general exceptions of mistake and accident require good faith in this sense.",
        "Movable property means corporeal property of every description, except land and things attached to the earth or permanently fastened to anything attached to the earth. Theft is of movable property. A growing crop may become movable when severed. Conclusion: these definitions are short, but they decide whether the facts fall within the offence. Quote the idea, give one illustration, and do not invent a wider meaning."
      ])
    ],
    "cr-insanity": [
      A("chapter 20-mark", "C", "20", "Distinguish legal insanity from medical insanity.", [
        "How to draft: state section 22, state the McNaughten test, say that a medical diagnosis is not enough, and mention the burden of proof.",
        "Medical insanity is a diagnosis by a doctor that the person suffers from a mental illness. Legal insanity is a narrower idea. The criminal law asks whether, at the time of the act, the person was incapable of knowing the nature of the act, or that what he was doing was wrong or contrary to law.",
        "Section 22 of the Sanhita, the old section 84, enacts this test. Nothing is an offence which is done by a person who, at the time of doing it, by reason of unsoundness of mind, is incapable of knowing the nature of the act, or that he is doing what is either wrong or contrary to law. The unsoundness must exist at the time of the act. A history of illness before or after the act is not enough.",
        "The test comes from the McNaughten rules. It is a cognitive test. It does not excuse a person merely because he could not control an impulse, if he knew the nature and wrongness of the act. A psychiatrist’s certificate of mental illness does not by itself open section 22.",
        "The burden of proving the exception is on the accused. He must prove it on a balance of probabilities, not beyond reasonable doubt. <em>Dahyabhai Chhaganbhai Thakkar v State of Gujarat</em> is the usual authority on this burden. The prosecution must still prove the offence. The accused must prove the exception.",
        "Conclusion: medical insanity is a clinical fact. Legal insanity is incapacity, at the time of the act, to know the nature of the act or that it is wrong or contrary to law. Only the second is a defence."
      ])
    ],
    "cr-wr-riot": [
      A("Dec 2023", "C", "20", "Distinguish wrongful restraint from wrongful confinement, and rioting from affray.", [
        "How to draft: write two short comparisons, each with the ingredients and one illustration.",
        "Wrongful restraint is voluntarily obstructing a person so as to prevent him from proceeding in any direction in which he has a right to proceed. The obstruction is partial. If a person is stopped from going down one road, but may go back or take another road, the offence is wrongful restraint.",
        "Wrongful confinement is a form of wrongful restraint which keeps a person within circumscribing limits. The restraint is total. A person locked in a room, with no way out, is wrongfully confined. Every confinement includes restraint. Every restraint is not confinement. The distinction is between a blocked direction and a closed boundary.",
        "Rioting is the use of force or violence by an unlawful assembly, or by any member of it, in prosecution of the common object of the assembly. An unlawful assembly requires five or more persons and a common object of the kind listed in the Sanhita. Without an unlawful assembly, there is no rioting. Every member of the assembly may be liable if force is used in prosecution of the common object.",
        "Affray is committed when two or more persons fight in a public place and disturb the public peace. Affray does not require five persons. It does not require a common object of an unlawful assembly. It requires a public place and a disturbance of the peace. A private quarrel inside a house is not an affray. A fight by two persons in a street may be an affray, but it is not rioting.",
        "Conclusion: restraint blocks a direction. Confinement closes the limits. Rioting is force by an unlawful assembly. Affray is a public fight which disturbs the peace."
      ])
    ],
    "cr-dowry-death": [
      A("Dec 2024", "C", "20", "Explain dowry death under the Bharatiya Nyaya Sanhita, and compare it with the old section 304B.", [
        "How to draft: state the four limbs, the presumption, the meaning of soon before, and say that the Sanhita keeps the same structure under section 80.",
        "Dowry death is now section 80 of the Bharatiya Nyaya Sanhita. It carries the structure of the old section 304B of the Penal Code. The change is mainly of numbering, not of the idea of the offence.",
        "The offence has four limbs. The death of a woman must be caused by burns or bodily injury, or occur otherwise than under normal circumstances. The death must occur within seven years of marriage. It must be shown that soon before her death she was subjected to cruelty or harassment by her husband or any relative of her husband. The cruelty or harassment must be for, or in connection with, any demand for dowry. If these facts are proved, the husband or relative is deemed to have caused the death.",
        "Soon before does not mean minutes before. It means a live and proximate link between the cruelty and the death. A stale quarrel from the first year of marriage, with no later connection, is not enough. <em>Kans Raj v State of Punjab</em> and <em>Satbir Singh v State of Haryana</em> explain this link and the care required before the presumption is drawn.",
        "Once the prosecution proves the four limbs, the court may presume dowry death. The accused may rebut the presumption. The offence is distinct from murder and from abetment of suicide. Dowry death has its own ingredients and its own presumption. Cruelty under the sibling section of the Sanhita is often charged with it.",
        "Conclusion: section 80 keeps the seven-year window, unnatural death, cruelty soon before death, and the dowry demand. Write those four limbs, then the presumption, and give the old section 304B only as the corresponding provision."
      ])
    ],
    "cr-stalking": [
      A("chapter 20-mark", "C", "20", "Define stalking under the Bharatiya Nyaya Sanhita.", [
        "How to draft: state section 78, the two forms of conduct, the exceptions, and the difference from a single unwanted message.",
        "Stalking is section 78 of the Sanhita. It continues the offence which was section 354D of the Penal Code. The conduct must be read from the Sanhita, because the wording may differ in detail from the 2013 insertion.",
        "The offence has two forms. The first is following a person and contacting, or attempting to contact, that person to foster personal interaction repeatedly, despite a clear indication of disinterest. The second is monitoring the use by a person of the internet, email or any other form of electronic communication. Repetition and disinterest are essential to the first form. One unanswered message is not stalking.",
        "The section provides exceptions. Conduct is not stalking if it was pursued for the purpose of preventing or detecting crime by a person entrusted with that responsibility, or if it was pursued under any law, or if, in the particular circumstances, it was reasonable and justified. These exceptions protect lawful investigation and reasonable conduct. They do not protect private harassment.",
        "Stalking should be distinguished from voyeurism. Voyeurism is watching or capturing a private act where the person has a reasonable expectation of privacy. Stalking is following, contacting, or monitoring. The two offences may arise from connected facts, but the ingredients are different.",
        "Conclusion: stalking is repeated contact after disinterest, or electronic monitoring, subject to the statutory exceptions. It is not every failed attempt at conversation."
      ])
    ],
    "cr-child": [
      A("Dec 2024", "C", "20", "Discuss the offences against children under the Bharatiya Nyaya Sanhita.", [
        "How to draft: say that the Sanhita gathers child offences which the Penal Code had scattered, name the main offences, and state that POCSO continues beside the Sanhita.",
        "The Bharatiya Nyaya Sanhita contains several offences which protect children. They include exposing or abandoning a child under twelve by a parent or person having care of the child, concealment of birth by secret disposal of the dead body, and buying or selling a minor for prostitution or illicit intercourse. Kidnapping from lawful guardianship also protects a child, because the consent of the minor is immaterial.",
        "These offences punish the adult’s breach of care or the trafficking of the child. They do not require the same proof as a general offence against the body, though a general offence may also be committed against a child. Age is an ingredient. The student should confirm the age stated in the section from the bare act.",
        "Sexual offences against children are dealt with mainly by the Protection of Children from Sexual Offences Act, 2012. The Sanhita has not swallowed that special statute. A complete answer says so in one sentence. Where the facts are sexual, POCSO is the special law. Where the facts are abandonment, concealment of birth, or buying and selling of a child, the Sanhita sections are the starting point.",
        "The policy of these provisions is protection. A child cannot consent to being abandoned, sold, or taken from lawful guardianship. The law looks at the duty of the parent, the guardian, and the trafficker.",
        "Conclusion: the Sanhita punishes abandonment, concealment of birth, and trafficking of children, and kidnapping protects the guardian’s custody. POCSO remains the special statute for sexual offences against children."
      ])
    ],
    "cr-snatching": [
      A("chapter 20-mark", "C", "20", "Define snatching under the Bharatiya Nyaya Sanhita, and distinguish it from theft and robbery.", [
        "How to draft: state section 304, give the ingredients, and place snatching between theft and robbery.",
        "Snatching is a new named offence in section 304 of the Sanhita. It has no exact ancestor in the Penal Code. Older cases had to force a sudden grab into theft or robbery.",
        "Snatching is theft of movable property from any person, by suddenly or quickly or forcibly seizing or grabbing or taking away that property. The property must be taken from the person. The taking must be sudden, quick or forcible. The ordinary ingredients of theft, including dishonest intention and movable property, remain relevant, because snatching is a form of theft with this added manner.",
        "Theft is the wider offence. A person who quietly removes a phone from a table commits theft, not snatching, because the property is not snatched from the person. Snatching requires the sudden seizing from the person.",
        "Robbery is narrower than snatching in one respect and graver in another. Robbery requires violence or instant fear of death, hurt or wrongful restraint. A sudden grab of a chain, without hurt and without such fear, may be snatching even if it is not robbery. If the offender causes hurt or instant fear of hurt in order to take the property, the facts may become robbery. The answer should classify the facts, not stop at the first label.",
        "Conclusion: snatching is sudden or forcible taking from the person. It is more than quiet theft, and it is not yet robbery unless violence or instant fear is present."
      ])
    ]
  });
})(window);
