/* Fuller K-1002 case notes. These replace the short notes for Constitution cases. */
(function (g) {
  const notes = g.LLBCaseNotes || {};
  function C(claim, about, won, holding) {
    return { claim: claim, about: about, won: won, holding: holding };
  }
  const fuller = {
    "S.R. Bommai v Union of India": C(
      "The dismissed State governments claimed that the President’s proclamations under Article 356 were unconstitutional, and that the State governments should be restored.",
      "In 1989 and later, several State governments were dismissed and President’s Rule was imposed. S.R. Bommai, the former Chief Minister of Karnataka, and other leaders challenged those proclamations. The cases were heard together.",
      "The petitioners succeeded in limiting Article 356. The Court held that a proclamation can be reviewed by the courts. On the facts, some proclamations were upheld and some were not.",
      "Federalism and secularism are basic features of the Constitution. Article 356 is not a free political power. The Court can examine whether the proclamation was made on relevant grounds. A floor test, not the Governor’s private opinion, is the proper way to test a majority."
    ),
    "S.R. Bommai": C(
      "The dismissed State governments claimed that the President’s proclamations under Article 356 were unconstitutional.",
      "Several State governments were dismissed and President’s Rule was imposed. Former Chief Ministers, including S.R. Bommai of Karnataka, challenged those proclamations.",
      "The petitioners succeeded in limiting Article 356. The Court held that a proclamation can be reviewed by the courts.",
      "Federalism and secularism are basic features. Article 356 is open to judicial review. Use the full name, S.R. Bommai v Union of India, in the answer."
    ),
    "State of W.B. v Union of India": C(
      "West Bengal claimed that Parliament could not use the Coal Bearing Areas (Acquisition and Development) Act to acquire land vested in the State.",
      "The Union enacted a law to acquire coal-bearing areas, including land belonging to the State of West Bengal. The State sued the Union in the Supreme Court.",
      "The Union won. The Court upheld Parliament’s power to acquire the land.",
      "The Indian Union is not a loose league of States. The States do not have the same sovereignty as the Union. The case is cited for the early view that the Centre is strong. Later, S.R. Bommai treated federalism as a basic feature. Write both: a strong Centre, and federalism as a basic feature."
    ),
    "Kesavananda Bharati v State of Kerala": C(
      "Kesavananda Bharati, head of a Kerala mutt, claimed that Kerala land laws, and the 24th, 25th and 29th Amendments, violated his Fundamental Rights and that Parliament could not destroy the Constitution.",
      "The mutt’s land was affected by Kerala land-reform laws. Those laws were protected by constitutional amendments. The petition became the case on how far Parliament may amend the Constitution. Thirteen judges heard it.",
      "Neither side won everything. Parliament’s power to amend was upheld. The Court also held that an amendment cannot destroy the basic structure.",
      "Parliament may amend any part of the Constitution, including Fundamental Rights, but it cannot alter the basic structure. The Preamble is part of the Constitution. Judicial review is part of the basic structure. This case overruled Golaknath on the amending power, and it is the case to cite with the 24th and 25th Amendments."
    ),
    "Kesavananda Bharati": C(
      "Kesavananda Bharati claimed that Kerala land laws and the constitutional amendments protecting them violated his rights, and that Parliament could not destroy the Constitution.",
      "The head of a Kerala mutt challenged land-reform laws and the amendments that restricted review of those laws. Thirteen judges decided the amending power.",
      "Neither side won everything. The amending power was upheld, subject to the basic structure.",
      "Parliament may amend the Constitution, but it cannot destroy the basic structure. The Preamble is part of the Constitution."
    ),
    "Kuldip Nayar / later Rajya Sabha cases": C(
      "Kuldip Nayar claimed that removing the domicile requirement for Rajya Sabha candidates violated the federal character of the Council of States.",
      "Parliament amended the Representation of the People Act so that a Rajya Sabha candidate need not be a voter of that State. Kuldip Nayar challenged the amendment.",
      "The Union won. The amendment was upheld.",
      "The Rajya Sabha is not a classic federal senate like the United States Senate. The case weakens the claim that India is purely federal. Use it sparingly, and only for that point."
    ),
    "In re Berubari Union": C(
      "The President asked the Supreme Court whether India could transfer the Berubari Union to Pakistan under the Nehru-Noon agreement without amending the Constitution.",
      "This was a Presidential reference, not a suit by a private plaintiff. India and Pakistan had agreed to divide the Berubari Union. The question was whether an ordinary law, or Article 3, was enough to cede territory.",
      "The Court advised that a constitutional amendment was required. Parliament then passed the 9th Amendment.",
      "The Preamble is a key to the minds of the makers, but it is not a source of power. Cession of Indian territory needed an amendment. Kesavananda later held that the Preamble is part of the Constitution."
    ),
    "Minerva Mills v Union of India": C(
      "The owners of Minerva Mills claimed that the 42nd Amendment clauses, which gave all Directive Principles primacy over Fundamental Rights and barred courts from reviewing amendments, were unconstitutional.",
      "Minerva Mills, a textile undertaking, was nationalised. The challenge reached the 42nd Amendment. Section 4 of that amendment had widened Article 31C. Section 55 had said an amendment could not be questioned in any court.",
      "The petitioners won. The Court struck down those two clauses.",
      "The balance between Fundamental Rights and Directive Principles is part of the basic structure. Parliament cannot give every Directive primacy over Articles 14 and 19. Judicial review of amendments cannot be excluded. The limited Article 31C protection for laws under Article 39(b) and 39(c) was left standing."
    ),
    "Indira Nehru Gandhi v Raj Narain": C(
      "Raj Narain claimed that Indira Gandhi’s election was void for corrupt practices. After the Allahabad High Court set the election aside, the 39th Amendment tried to place that election beyond the courts. The challenge then became a challenge to the amendment.",
      "Raj Narain had contested against Indira Gandhi in Rae Bareli. The High Court found her guilty of corrupt practice and voided the election. Parliament passed the 39th Amendment, including Article 329A, to protect the election of the Prime Minister. The Supreme Court heard her appeal and the validity of the amendment.",
      "The appeal succeeded in part on the election findings, but the Court struck down the amendment clauses that barred judicial review of the election.",
      "Free and fair elections, democracy, and judicial review are part of the basic structure. Parliament cannot use an amendment to decide one election and shut the courts out. This is the case immediately before the 42nd Amendment’s wider attack on judicial review."
    ),
    "Maneka Gandhi v Union of India": C(
      "Maneka Gandhi claimed that the impounding of her passport, without reasons and without a hearing, violated Articles 14, 19 and 21.",
      "The Government impounded her passport “in the public interest” and refused to give reasons. She moved the Supreme Court under Article 32.",
      "Maneka Gandhi won. The Court held that the procedure had to be fair, and the passport order could not stand on the old narrow reading of Article 21.",
      "Procedure under Article 21 must be just, fair and reasonable. A law that takes away liberty must also satisfy Articles 14 and 19. Articles 14, 19 and 21 are read together. This case rejected the narrow reading in A.K. Gopalan."
    ),
    "Ajay Hasia v Khalid Mujib": C(
      "The candidates claimed that the admission process of the Regional Engineering College, Srinagar, was arbitrary and violated Article 14. The college said it was not “State” under Article 12.",
      "Ajay Hasia and other candidates challenged admissions to a regional engineering college run by a society registered under the Societies Registration Act. The first question was whether a writ could lie against that society.",
      "The candidates’ side succeeded on the Article 12 question. The Court held that the college was “State”.",
      "A body is “other authority” under Article 12 if the Government has deep and pervasive control over it. The judgment lists the instrumentality tests: share capital, State funding, monopoly, deep and pervasive control, a public function, and a department transferred to the body. Registration as a society does not by itself take the body outside Article 12."
    ),
    "Pradeep Kumar Biswas v Indian Institute of Chemical Biology": C(
      "The employees claimed that the Council of Scientific and Industrial Research was “State” under Article 12, so they could enforce Fundamental Rights against it.",
      "Employees of a CSIR institute were removed from service. An earlier case, Sabhajit Tewary, had held that CSIR was not State. A larger bench reconsidered that question.",
      "The employees won. The larger bench held that CSIR is State under Article 12, and Sabhajit Tewary was overruled.",
      "The test is whether the body is financially, functionally and administratively dominated by the Government. Control must be deep and pervasive, not merely regulatory. This is the case to cite with Ajay Hasia."
    ),
    "Pradeep Kumar Biswas": C(
      "The employees claimed that a research institute under CSIR was “State” under Article 12.",
      "Employees challenged their removal and asked the Court to treat CSIR as State. A larger bench reconsidered the earlier ruling that CSIR was not State.",
      "The employees won. CSIR was held to be State under Article 12.",
      "A body dominated by the Government, financially, functionally and administratively, is State under Article 12."
    ),
    "Basheshar Nath v CIT": C(
      "Basheshar Nath claimed that the tax settlement and the demand based on it violated Article 14. The Revenue said he had waived the right by agreeing to the settlement.",
      "The assessee had entered into a settlement with the tax authorities. He later challenged the proceedings as a breach of equality. The Revenue argued that a Fundamental Right can be waived.",
      "The assessee’s side succeeded on the waiver point. The Revenue could not hold him to a waiver of Article 14.",
      "A Fundamental Right generally cannot be waived. Article 14 is a command to the State, not a private privilege that a person can give up. Cite this case with Article 13 when the question is waiver."
    ),
    "ADM Jabalpur v Shivkant Shukla": C(
      "The detenus claimed habeas corpus. They said that even during the Emergency they could ask a court whether their detention was lawful. The State claimed that the Presidential Order under Article 359 had closed that remedy.",
      "During the Emergency proclaimed in 1975, many persons were detained. High Courts had granted habeas corpus. The State appealed. Shivkant Shukla was one of the detenus.",
      "The State won by a majority of four to one. Justice H.R. Khanna dissented.",
      "The majority held that a detenu could not seek habeas corpus while the Article 359 order was in force. That holding is no longer good law. The 44th Amendment locked Articles 20 and 21 against suspension. In K.S. Puttaswamy the Supreme Court said ADM Jabalpur was wrong. Write the case as a warning, then write the present law."
    ),
    "E.P. Royappa v State of T.N.": C(
      "Royappa claimed that his transfer from the post of Chief Secretary, and the creation of another post, were arbitrary and violated Articles 14 and 16.",
      "E.P. Royappa was Chief Secretary of Tamil Nadu. He was shifted, and he challenged the transfer and the new arrangement as mala fide and unequal.",
      "The State won on the facts. The petition was dismissed. The lasting importance of the case is the Court’s statement of equality, not the result for Royappa.",
      "Equality is not only the old classification test. Arbitrariness is the opposite of equality. Where an act is arbitrary, it is unequal under Article 14. This is the sentence to write before Maneka Gandhi."
    ),
    "Indra Sawhney v Union of India": C(
      "The petitioners claimed that the Office Memorandum giving 27 per cent reservation to Other Backward Classes, and the earlier reservation policy, violated Articles 14 and 16.",
      "The Union Government decided to implement the Mandal Commission recommendation of 27 per cent reservation for Other Backward Classes in civil posts. Several petitions challenged that decision. A nine-judge bench heard the case.",
      "Neither side won everything. The 27 per cent reservation was upheld, with conditions.",
      "Caste can be a starting point for identifying a backward class, with other factors. Reservation under Article 16(4) is generally limited to 50 per cent. The creamy layer among Other Backward Classes must be excluded. Article 16(4) does not by itself authorise reservation in promotions. Later amendments dealt with promotion for Scheduled Castes and Scheduled Tribes."
    ),
    "Janhit Abhiyan v Union of India": C(
      "The petitioners claimed that the 103rd Amendment, which added 10 per cent reservation for economically weaker sections, violated the basic structure and the equality code.",
      "The 103rd Amendment inserted Articles 15(6) and 16(6). It allowed reservation for economically weaker sections who were not already covered by the existing reservation. Janhit Abhiyan and others challenged the amendment.",
      "The Union won by a majority of three to two. The amendment was upheld.",
      "Economic criteria can be a basis for reservation. The majority held that the 50 per cent ceiling is not a rigid basic-structure limit in this setting, and that excluding the already reserved classes from this new quota did not destroy equality. The dissent disagreed. For a 20-mark answer, write the majority holding, and mention that the case was decided by a majority."
    ),
    "State of W.B. v Anwar Ali Sarkar": C(
      "Anwar Ali Sarkar claimed that his trial under the West Bengal Special Courts Act violated Article 14, because the State could pick cases for a special court without a clear rule.",
      "Sarkar and others were tried by a special court for alleged crimes including armed robbery. The special procedure was faster and gave the accused fewer protections. The State appealed after the law was held invalid.",
      "Anwar Ali Sarkar’s side won. The Court held that the special-court provision violated Article 14.",
      "A classification must rest on a real difference, and the difference must be linked to the object of the law. A power to send any case to a special court, without a guiding rule, is arbitrary. This is the classic classification case."
    ),
    "Romesh Thappar v State of Madras": C(
      "Romesh Thappar claimed that the Madras ban on his journal, Cross Roads, violated freedom of speech and expression, and he moved the Supreme Court directly under Article 32.",
      "The Madras Government banned the entry and circulation of Cross Roads. Romesh Thappar, the printer and publisher, challenged the ban. The law then allowed a restriction in the interest of public order only in a narrower form, before the 1st Amendment.",
      "Romesh Thappar won. The ban was struck down.",
      "Freedom of circulation is part of freedom of speech. Article 32 is itself a guaranteed remedy. A restriction must fall within Article 19(2). After this case, the 1st Amendment widened Article 19(2) by adding public order."
    ),
    "Sakal Papers v Union of India": C(
      "The newspapers claimed that the law controlling the price and the number of pages of a newspaper violated freedom of the press.",
      "The Newspaper (Price and Page) Act and the order under it limited pages according to price. Sakal Papers and others challenged the law.",
      "The newspapers won. The law was struck down.",
      "Freedom of the press is part of Article 19(1)(a). The State cannot cut circulation or pages in the name of preventing unfair competition, unless the restriction fits Article 19(2). A commercial regulation that burdens speech is still a speech restriction."
    ),
    "Bennett Coleman v Union of India": C(
      "The newspaper companies claimed that the newsprint policy, which limited pages and circulation, violated Articles 19(1)(a) and 14.",
      "The Government controlled the import and supply of newsprint. The policy restricted the number of pages and prevented new editions. Bennett Coleman, publisher of The Times of India, and other papers challenged it.",
      "The newspapers won. The restrictive newsprint policy was struck down.",
      "Freedom of the press includes the right to publish and circulate. A newsprint policy that reduces pages and circulation is a restriction on Article 19(1)(a), and it must be justified under Article 19(2). The Court looked at the direct effect of the policy on speech."
    ),
    "Shreya Singhal v Union of India": C(
      "Shreya Singhal claimed that section 66A of the Information Technology Act was vague and violated freedom of speech. The petition followed arrests for online posts.",
      "Two young women were arrested for a Facebook post about a bandh in Mumbai. Shreya Singhal filed a public interest petition. Other petitions challenged section 66A, and also the blocking rules and the intermediary rules.",
      "The petitioners won on section 66A. That section was struck down. The Court upheld section 69A and the blocking rules, with safeguards, and read down the intermediary provision.",
      "Section 66A was vague and went beyond Article 19(2). It punished speech that was merely annoying or inconvenient, and it had a chilling effect. The Court also distinguished discussion, advocacy, and incitement. Incitement is the point at which speech may be restricted."
    ),
    "Maqbool Hussain v State of Bombay": C(
      "Maqbool Hussain claimed that his later criminal prosecution violated Article 20(2), because customs officers had already confiscated the gold.",
      "Maqbool Hussain arrived from abroad carrying gold. Customs authorities confiscated the gold. He was then prosecuted under the foreign-exchange law for the same facts. He pleaded double jeopardy.",
      "The State won. The prosecution was allowed to continue.",
      "Article 20(2) bars a second prosecution and punishment for the same offence. Proceedings before a customs authority are not a prosecution before a court or a judicial tribunal. Confiscation by customs did not bar the later criminal trial."
    ),
    "State of Bombay v Kathi Kalu Oghad": C(
      "The accused claimed that compelling them to give specimen handwriting, fingerprints, or impressions violated Article 20(3), the right against self-incrimination.",
      "Several appeals were heard together by an eleven-judge bench. The question was what “to be a witness against himself” means, after the earlier ruling in M.P. Sharma.",
      "The State won on this point. Giving specimen handwriting, fingerprints, or impressions was held not to be compelled testimony of that kind.",
      "Article 20(3) protects an accused against being compelled to give personal testimony. It does not bar every physical or specimen aid to investigation, such as fingerprints or specimen handwriting. The protection applies to a person accused of an offence. Selvi later held that narco-analysis and similar tests without consent are different, and are unconstitutional."
    ),
    "Selvi v State of Karnataka": C(
      "The petitioners claimed that narco-analysis, polygraph, and brain-mapping tests, conducted without consent, violated Articles 20(3) and 21.",
      "Investigating agencies had used these tests on accused persons and suspects. Selvi and others challenged the practice. The question was whether a person can be forced to undergo the test.",
      "The petitioners won. Compulsory use of these tests was held unconstitutional.",
      "Narco-analysis, polygraph, and brain-mapping without consent violate the right against self-incrimination and the right to privacy and personal liberty. A voluntary test may be taken only with safeguards, and the result is not by itself a confession that the prosecution can freely use. The Court also linked this protection to Article 21."
    ),
    "Nandini Satpathy v P.L. Dani": C(
      "Nandini Satpathy claimed that police questioning compelled her to answer, and that Article 20(3) and the right to silence protected her at the stage of interrogation.",
      "Nandini Satpathy, a former Chief Minister of Odisha, was examined by the police. She refused to answer some questions and claimed the protection against self-incrimination. The case reached the Supreme Court on the scope of that protection.",
      "The petitioner’s side succeeded in widening the protection. The Court held that the right against compelled testimony is not confined to the courtroom.",
      "Article 20(3) protects a person accused of an offence, and the protection can apply during police interrogation. The accused may remain silent. The Court also stressed the right to consult a lawyer. Cite this case with Article 20(3), and cite Kathi Kalu Oghad for the limit on specimen evidence."
    ),
    "A.K. Gopalan v State of Madras": C(
      "A.K. Gopalan claimed that his preventive detention violated Articles 19, 21 and 22, and that the Preventive Detention Act was unconstitutional.",
      "Gopalan, a communist leader, was detained under the Preventive Detention Act, 1950. He moved the Supreme Court under Article 32. The case was the first great reading of personal liberty.",
      "The State won. The Court upheld the detention, though it struck down one clause of the Act.",
      "The majority read Article 21 narrowly. “Procedure established by law” meant a procedure laid down by a valid statute, not a fair procedure in the American due-process sense. Articles 19 and 21 were kept in separate compartments. Maneka Gandhi later rejected both the narrow reading and the compartment theory."
    ),
    "Francis Coralie Mullin v UT of Delhi": C(
      "Francis Coralie Mullin, a detenu, claimed that restrictions on meeting her lawyer and her family violated Article 21.",
      "She was detained under the conservation of foreign exchange law. The detention order and the jail rules limited interviews with her lawyer and with family members. She challenged those limits.",
      "The petitioner succeeded. The Court widened Article 21 and protected the right to meet a lawyer and family, subject to reasonable prison rules.",
      "The right to life is not mere animal existence. It includes the right to live with human dignity, and the bare necessities of life. A detenu does not lose every right under Article 21. Cite this case when the question asks what “life” means."
    ),
    "Francis Coralie Mullin": C(
      "The detenu claimed that limits on meeting her lawyer and family violated Article 21.",
      "Francis Coralie Mullin was detained and challenged the restrictions on interviews.",
      "The petitioner succeeded in widening Article 21.",
      "Life under Article 21 means a dignified life, not mere animal existence."
    ),
    "K.S. Puttaswamy v Union of India": C(
      "Justice K.S. Puttaswamy claimed that privacy is a Fundamental Right, in a challenge connected with the Aadhaar scheme. The Union had argued that earlier cases left privacy outside Part III.",
      "A retired judge filed the petition. The immediate setting was Aadhaar, but a nine-judge bench was asked a prior question: is there a Fundamental Right to privacy? Earlier benches in M.P. Sharma and Kharak Singh had been read as denying that right.",
      "The petitioners won on the privacy question. The Court unanimously held that privacy is a Fundamental Right.",
      "Privacy is protected by Article 21, and it also runs through Articles 14 and 19. It includes bodily privacy, informational privacy, and decisional autonomy. Any restriction must be by law, must pursue a legitimate aim, and must be proportionate. The Court also recorded that ADM Jabalpur was wrong. The later Aadhaar judgment applied this privacy test."
    ),
    "Olga Tellis v Bombay Municipal Corpn": C(
      "The pavement dwellers claimed that eviction from pavements and slums, without a hearing, violated Article 21, because it destroyed their livelihood.",
      "Pavement and slum dwellers in Bombay challenged a decision to remove them. Olga Tellis, a journalist, and the dwellers argued that the right to life includes the right to livelihood.",
      "The dwellers won on the principle. The Court held that livelihood is part of Article 21. It did not forbid every eviction. An eviction still requires a fair procedure.",
      "The right to life includes the right to livelihood. No person can be deprived of livelihood except according to a just, fair and reasonable procedure. Cite this case with Maneka Gandhi when the question is the width of Article 21."
    ),
    "Olga Tellis v BMC": C(
      "The pavement dwellers claimed that eviction without a fair hearing violated Article 21, because it took away their livelihood.",
      "Pavement dwellers in Bombay challenged their removal by the municipal corporation.",
      "The dwellers won on the principle that livelihood is part of life. A fair procedure is still required before eviction.",
      "Article 21 includes the right to livelihood."
    ),
    "Unni Krishnan v State of A.P.": C(
      "Private educational institutions claimed that State control of admissions and fees violated their rights. In the same line of cases, the Court also considered whether children have a right to education.",
      "Private professional colleges challenged laws that regulated capitation fees and admissions. The Court examined Article 21 and the Directive Principle in Article 45.",
      "Neither side won everything. The Court struck down the commercialisation of education in the form of capitation fees, and it held that the right to education up to the age of 14 flows from Article 21.",
      "Before Article 21A, Unni Krishnan read a right to free education up to 14 years into Article 21. The later parts of the scheme on private colleges were modified by T.M.A. Pai. After the 86th Amendment, cite Article 21A for ages six to fourteen, and cite Unni Krishnan as the step before that amendment."
    ),
    "Society for Unaided Private Schools v Union of India": C(
      "Unaided private schools claimed that the Right to Education Act, which required them to admit disadvantaged children, violated their rights under Articles 19(1)(g) and 30.",
      "Section 12(1)(c) of the Act of 2009 required schools to admit children from weaker sections and disadvantaged groups to the extent of 25 per cent of Class I. Unaided schools challenged that duty.",
      "The Union won in large part. The majority upheld the 25 per cent duty for unaided non-minority schools. The Court treated minority institutions differently.",
      "The right to education can support a duty on unaided schools to admit disadvantaged children, with reimbursement by the State. Minority institutions stand on Article 30. Pramati later held that Article 21A and the Act do not apply to minority schools."
    ),
    "Pramati Educational & Cultural Trust": C(
      "The institutions claimed that applying the Right to Education Act to minority and unaided schools violated Articles 19(1)(g), 21A and 30.",
      "After the Society for Unaided Private Schools case, minority and other institutions again challenged the Act. A five-judge bench decided whether Article 21A can be applied to minority schools.",
      "The petitioners succeeded in part. The Court held that the Act cannot be applied to minority educational institutions.",
      "Article 21A does not destroy Article 30. Minority institutions, aided or unaided, are outside the Right to Education Act’s admission duty. For other unaided schools, the earlier duty was not reopened in the same way. Cite Pramati with Article 21A and Article 30."
    ),
    "PUDR v Union of India": C(
      "The People’s Union for Democratic Rights claimed that workers on Asian Games projects were paid less than the minimum wage, and that this was forced labour under Article 23.",
      "A civil-liberties group wrote to the Court about labour conditions on construction projects for the Asian Games in Delhi. The petition was treated as a public interest case. Contractors and the authorities were the respondents.",
      "The petitioners won. The Court held that paying less than the minimum wage is forced labour.",
      "Article 23 prohibits begar and forced labour, and it binds private persons as well as the State. Force includes economic compulsion. A worker who is paid less than the minimum wage is not working freely. A public-spirited body may bring the petition."
    ),
    "Bandhua Mukti Morcha v Union of India": C(
      "Bandhua Mukti Morcha claimed that workers in stone quarries in Haryana were held in bonded labour, and asked the Court to enforce Articles 21 and 23.",
      "The organisation sent a letter to the Supreme Court. The letter was treated as a writ petition. The workers could not easily approach the Court themselves.",
      "The workers’ side succeeded. The Court directed identification, release, and rehabilitation of bonded labourers.",
      "A letter can be treated as a petition under Article 32. A public-spirited person may move the Court for people who cannot sue for themselves. Bonded labour violates the right to live with dignity and the ban on forced labour. The Court can appoint commissioners to find the facts."
    ),
    "Bandhua Mukti Morcha": C(
      "The organisation claimed that quarry workers were held in bonded labour and asked the Court to enforce Articles 21 and 23.",
      "A letter to the Supreme Court described bonded labour in stone quarries. The Court treated the letter as a petition.",
      "The workers’ side succeeded. Release and rehabilitation were directed.",
      "Public interest litigation can begin with a letter. Bonded labour violates Articles 21 and 23."
    ),
    "M.C. Mehta v State of Tamil Nadu": C(
      "M.C. Mehta claimed that children were employed in hazardous match and fireworks factories at Sivakasi, in violation of Article 24.",
      "The petition described child labour in the match industry of Sivakasi. The children worked in a hazardous process. The State of Tamil Nadu and the employers were called upon to answer.",
      "The petition succeeded. The Court issued directions against hazardous child labour.",
      "Article 24 prohibits employment of a child below 14 in a factory, mine, or other hazardous work. The Court directed that children be withdrawn from hazardous work, that education be provided, and that a welfare fund be created. Cite this case with Article 24, and keep Article 23 for forced labour."
    ),
    "Commissioner, Hindu Religious Endowments v Shirur Mutt": C(
      "The Shirur Mutt claimed that the Madras law controlling Hindu religious institutions interfered with the Mutt’s freedom of religion and its right to manage its own affairs.",
      "The head of the Shirur Mutt challenged the Madras Hindu Religious and Charitable Endowments Act. The case asked what “religion” and “matters of religion” mean in Articles 25 and 26.",
      "The Mutt succeeded in part. The Court protected religious practice and the denomination’s right to manage its own affairs, while allowing the State to regulate secular administration.",
      "Religion includes practices that the community regards as part of its religion. A denomination may manage its own affairs in matters of religion under Article 26. The State may regulate secular activities connected with religion. This case is the seed of the essential-practices discussion."
    ),
    "Indian Young Lawyers Assn v State of Kerala (Sabarimala)": C(
      "The petitioners claimed that excluding women aged 10 to 50 from the Sabarimala temple violated Articles 14, 15, 17, 25 and 26.",
      "The custom, supported by a State rule, barred women of menstrual age from the temple. The Indian Young Lawyers Association and others challenged the exclusion. A five-judge bench decided the case in 2018.",
      "The petitioners won by a majority of four to one. The exclusion was held unconstitutional.",
      "The majority held that the exclusion violated the right of women to worship, and that a practice denying equality cannot be saved merely as a custom. The dissent treated the temple’s practice as a matter of religion for that denomination. A later review was referred to a larger bench. For the present paper, state the 2018 majority holding, and say that the case shows the clash between equality and a claimed religious practice."
    ),
    "Bijoe Emmanuel v State of Kerala": C(
      "The children claimed that expelling them for not singing the National Anthem violated Articles 19(1)(a) and 25.",
      "Three children of the Jehovah’s Witnesses stood respectfully while the National Anthem was sung at school, but they did not sing, because their faith forbade it. They were expelled. Their father, Bijoe Emmanuel, pursued the case.",
      "The children won. The expulsion was set aside.",
      "Article 25 protects a genuine conscientious religious practice. Standing silently was not disrespect to the Anthem. There was no law that made singing compulsory in a way that could override the right. Freedom of conscience includes the freedom not to join in a song."
    ),
    "T.M.A. Pai Foundation v State of Karnataka": C(
      "Educational institutions claimed that State control of admissions, fees, and administration violated their rights, including the rights of minority institutions under Article 30.",
      "An eleven-judge bench answered questions left open by earlier cases on private education. The questions covered minority status, the right to establish institutions, and how far the State may regulate aided and unaided colleges.",
      "Neither side won everything. The Court recognised the right to establish and administer institutions, and it allowed reasonable regulation.",
      "A minority is decided State-wise, not only nationally. Article 30 protects the right to establish and administer, but regulation to maintain standards is allowed. The State may regulate aided institutions more closely than unaided ones. Unni Krishnan’s scheme was modified. This is the hub case for Articles 19(1)(g), 29 and 30."
    ),
    "P.A. Inamdar v State of Maharashtra": C(
      "Professional colleges claimed that the State could not impose its admission quota and fee control on unaided institutions.",
      "After T.M.A. Pai, States continued to regulate admissions to unaided professional colleges. P.A. Inamdar and other institutions challenged that control. A seven-judge bench clarified Pai.",
      "The colleges succeeded in limiting State control over unaided institutions.",
      "The State cannot impose its reservation policy on unaided minority and unaided non-minority institutions as if they were aided. Admission must be fair and merit-based, through a common entrance process. Later, the 93rd Amendment and Article 15(5) changed the position for some institutions, and minority institutions were kept outside that clause. Say that the field moved after Inamdar."
    ),
    "St. Xavier’s College v State of Gujarat": C(
      "The college claimed that provisions of the Gujarat University law interfered with its right, as a minority institution, to administer itself.",
      "St. Xavier’s College, Ahmedabad, is a minority institution. It challenged sections that required university approval for staff discipline and that affected the governing body.",
      "The college won in substantial part. The Court struck down the provisions that took away real administrative control.",
      "The right to administer is not a right to maladminister. The State may set standards, but it cannot take over the administration of a minority institution. Cite this case with Article 30, and cite T.M.A. Pai as the later restatement."
    ),
    "S.P. Gupta v Union of India": C(
      "The advocates claimed that the transfer and non-appointment of judges were unconstitutional. The case also raised who has standing to bring such a petition.",
      "Several petitions, including one by S.P. Gupta, challenged circulars and decisions on High Court judges. The Court had to decide whether lawyers and public-spirited persons could maintain the petitions.",
      "The result on the judges’ transfers was mixed. The lasting holding is on standing.",
      "Any member of the public, acting bona fide, may move the Court for a public wrong, especially where the injured person cannot approach the Court. This opened public interest litigation. The case is also called the First Judges Case, on consultation in judicial appointments. For Article 32, cite the standing holding."
    ),
    "L. Chandra Kumar v Union of India": C(
      "The petitioners claimed that the constitutional clause which kept decisions of administrative tribunals away from the High Courts violated judicial review.",
      "Articles 323A and 323B had allowed tribunals, and Article 323A had excluded High Court jurisdiction. L. Chandra Kumar and others challenged that exclusion.",
      "The petitioners won. The exclusion of High Court review was struck down.",
      "Judicial review by the High Courts under Article 226 and by the Supreme Court under Article 32 is part of the basic structure. Tribunals may hear cases first, but their decisions remain subject to the High Court. Parliament cannot remove that review."
    ),
    "State of Uttaranchal v Balwant Singh Chaufal": C(
      "The State claimed that the public-interest petition about the appointment of an Advocate General was not maintainable. The wider question was how courts should control public interest litigation.",
      "A petition was filed in the High Court questioning the appointment of the Advocate General of Uttaranchal. The State appealed to the Supreme Court. The Court used the case to restate the purpose and the limits of public interest litigation.",
      "The Court laid down checks against frivolous petitions. A public-interest petition must be bona fide.",
      "Public interest litigation is meant for persons who cannot approach the Court, and for real public wrongs. Courts should verify the credentials of the petitioner, the correctness of the facts, and the public nature of the injury. Frivolous or publicity petitions should be discouraged, and costs may be imposed. Cite this case after S.P. Gupta, as the later control on PIL."
    ),
    "State of Madras v Champakam Dorairajan": C(
      "Champakam Dorairajan claimed that the Madras communal order, which reserved college seats by caste and religion, violated Articles 15 and 29(2). The State appealed after the High Court accepted her claim.",
      "The Madras Government had fixed caste and religious quotas for admission to medical and engineering colleges. Champakam Dorairajan, a Brahmin candidate, challenged the order. The State of Madras appealed to the Supreme Court.",
      "Champakam Dorairajan won. The communal order was struck down.",
      "A Fundamental Right prevails over a Directive Principle. Article 46 could not save a communal quota that violated Articles 15 and 29(2). Parliament then passed the 1st Amendment and inserted Article 15(4). This is the first step in the Fundamental Rights and Directive Principles story."
    ),
    "Rural Litigation & Entitlement Kendra / Mehta environment line": C(
      "The petitioners claimed that limestone mining in the Doon Valley, and later environmental harm in the M.C. Mehta cases, violated the right to a healthy environment.",
      "Rural Litigation and Entitlement Kendra brought the Dehradun quarrying case. Villagers and the environment were harmed by limestone mining. Later petitions by M.C. Mehta carried the same Article 21 argument into pollution and hazardous industry.",
      "The petitioners succeeded in obtaining environmental directions. Mining that destroyed the valley was restricted or closed.",
      "The right to a clean environment is part of Article 21. The Court also reads Article 48A and Article 51A(g) with that right. Cite this line for environment and Fundamental Duties, and cite the Oleum gas case separately if the question is absolute liability in tort."
    ),
    "AIIMS Students’ Union v AIIMS": C(
      "The students’ union claimed that the reservation and admission arrangement at AIIMS, including institutional preference, violated Article 14.",
      "AIIMS had given preference to its own students in later admissions. The students’ union challenged that arrangement. The case also discussed merit and reservation in a national institute.",
      "The challenge succeeded on the equality point. The Court held that the institutional reservation, in the form used, was unconstitutional.",
      "A national institute must follow Article 14. Institutional preference that abandons merit, without a valid basis, cannot stand. The Court also referred to excellence as a constitutional value. Use the case lightly, and only for equality in admissions."
    ),
    "Zee Telefilms v Union of India": C(
      "Zee claimed that the Board of Control for Cricket in India was “State” under Article 12, so its decision on telecast rights could be challenged as a breach of Fundamental Rights.",
      "Zee Telefilms lost a bid for cricket telecast rights. It argued that the cricket Board performed a public function and was State. The Board said it was an autonomous private body.",
      "The Board won on the Article 12 question. The majority held that the BCCI is not State.",
      "A body is not State merely because it regulates an important sport or performs a public function. The Ajay Hasia tests still require deep and pervasive government control. A private body may still be challenged in other ways, but Article 32 is not available unless Article 12 is satisfied."
    ),
    "Bhikaji Narain Dhakras v State of M.P.": C(
      "The transport operators claimed that a pre-Constitution law creating a State monopoly in motor transport violated Article 19(1)(g).",
      "A Central Provinces law allowed the State to take over motor transport. When the Constitution began, that law conflicted with the freedom of profession. Later, the 1st Amendment widened the State’s power to make such a law. The operators said the old law had died.",
      "The State won after the amendment. The old law was not treated as dead for the period after the amendment.",
      "A pre-Constitution law that conflicts with a Fundamental Right is eclipsed, not wiped out. It becomes unenforceable while the conflict lasts. If a later amendment removes the conflict, the law revives. This is the doctrine of eclipse. It does not apply in the same way to a post-Constitution law, which is void from the start if it violates a Fundamental Right."
    ),
    "R.M.D. Chamarbaugwala v Union of India": C(
      "The petitioner claimed that the law regulating prize competitions violated the freedom of trade and business.",
      "R.M.D. Chamarbaugwala challenged the Prize Competitions Act. The competitions in question were of a gambling character. The case also raised whether the valid part of a law can be separated from the invalid part.",
      "The challenge failed on the main point. Competitions of a gambling character were held not to be trade or business protected by Article 19(1)(g).",
      "Gambling is not a Fundamental Right to trade. The Court also applied severability: if the invalid part of a law can be separated, the valid part survives. Cite this case for severability under Article 13, and for the limit of Article 19(1)(g)."
    ),
    "I.C. Golaknath v State of Punjab": C(
      "The Golaknath family claimed that the Punjab land law, and the constitutional amendments that protected land laws, could not take away their Fundamental Rights.",
      "The family held land above the ceiling. They challenged the Punjab Security of Land Tenures Act and the 1st, 4th and 17th Amendments. An eleven-judge bench decided whether an amendment is “law” under Article 13.",
      "The petitioners won on the amending power. The Court held that Parliament cannot amend the Constitution so as to take away or abridge Fundamental Rights.",
      "Golaknath treated a constitutional amendment as “law” under Article 13. That holding was prospective. Parliament answered with the 24th Amendment, which said an amendment is not law under Article 13. Kesavananda Bharati then overruled Golaknath, but imposed the basic-structure limit. Write Golaknath, the 24th, and Kesavananda in that order."
    ),
    "M. Nagaraj v Union of India": C(
      "The petitioners claimed that the constitutional amendments on reservation in promotion for Scheduled Castes and Scheduled Tribes violated equality and the basic structure.",
      "The 77th, 81st, 82nd and 85th Amendments allowed reservation in promotion, consequential seniority, and a relaxed qualifying standard. M. Nagaraj and others challenged those amendments.",
      "The amendments were upheld, with conditions.",
      "Reservation in promotion for Scheduled Castes and Scheduled Tribes is valid only if the State shows backwardness, inadequate representation, and that efficiency is maintained. The creamy layer principle was applied in this setting. Later, Jarnail Singh modified the requirement to collect quantifiable data on backwardness. For K-1002, write Nagaraj as the case that upheld promotion reservation with conditions."
    ),
    "Chintaman Rao v State of M.P.": C(
      "The bidi manufacturers claimed that a law banning bidi work during the agricultural season violated Article 19(1)(g).",
      "The State prohibited the manufacture of bidis during the agricultural season, so that labour would be available for farming. Chintaman Rao and other manufacturers challenged the ban.",
      "The manufacturers won. The ban was struck down.",
      "A restriction on the freedom of profession must be reasonable. The object may be proper, but a total ban that goes beyond what the object requires is unconstitutional. The Court must look at the nature of the restriction, not only at the purpose."
    ),
    "Excel Wear v Union of India": C(
      "The employers claimed that a law requiring prior government permission before closing an undertaking violated Article 19(1)(g).",
      "Excel Wear and other employers challenged provisions of the Industrial Disputes Act that required approval before closure, and that could refuse permission even where the closure was genuine.",
      "The employers won. The restrictive closure provisions were struck down.",
      "The right to carry on business includes a right to close it, subject to reasonable restrictions in the interest of the general public. A restriction that makes closure practically impossible, or that ignores a genuine reason to close, is unreasonable. Later labour laws changed the statutory scheme. The constitutional point remains: the restriction must be reasonable."
    ),
    "K.T. Plantation Pvt. Ltd. v State of Karnataka": C(
      "The company claimed that a Karnataka law affecting its plantation land deprived it of property without a valid law and without proper compensation.",
      "K.T. Plantation held land under a State grant. A later Karnataka law affected that holding. After the 44th Amendment, the claim had to be argued under Article 300A, not as a Fundamental Right.",
      "The case is cited for the meaning of Article 300A. The Court explained the right. Do not invent a wider victory than that holding.",
      "Article 300A is a constitutional right, not a Fundamental Right. No person shall be deprived of property save by authority of law. The law must be a valid law. A person cannot move the Supreme Court under Article 32 for Article 300A alone. The remedy is Article 226 or an ordinary suit."
    ),
    "Vidya Devi v State of Himachal Pradesh": C(
      "Vidya Devi claimed that the State had taken her land for a road years earlier, without acquiring it under law and without paying compensation.",
      "Vidya Devi, a widow, owned land in Himachal Pradesh. The State used the land for a road in 1967 and did not complete acquisition or pay her. She later approached the Court. The State argued delay.",
      "Vidya Devi won. The Court directed the State to acquire the land by law and to pay compensation.",
      "The State cannot take property by force, or by merely using it, without authority of law. Article 300A has real force against such taking. Delay does not defeat the claim where the State itself failed to follow the law. Oral permission is not a substitute for acquisition."
    )
  };
  Object.keys(fuller).forEach(function (name) {
    notes[name] = fuller[name];
  });
  g.LLBCaseNotes = notes;
})(window);
