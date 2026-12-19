/* Constitutional amendments, 1st (1951) to 107th (2026).
   year = year of the Amendment Act. line = the sharp summary on the rail.
   detail = hover / tap note. scope "k1002" = used on the Semester 1 Constitution paper. */
(function (g) {
  const rows = [
    { n: 1, year: 1951, scope: "k1002", line: "Added 15(4), wider limits on speech, and the Ninth Schedule.", detail: "Came into force on 18 June 1951. It added Article 15(4) for socially and educationally backward classes, Scheduled Castes and Scheduled Tribes. It widened Article 19(2) with public order, friendly relations with foreign States, and incitement to an offence. It inserted Articles 31A and 31B and the Ninth Schedule so land-reform laws could be saved from Fundamental Rights challenges. This is the first amendment after the Constitution began on 26 January 1950." },
    { n: 2, year: 1952, scope: "map", line: "Dropped the old population cap on a Lok Sabha seat.", detail: "Amended Article 81 so one member could represent more than 750,000 people. A seat-number change, not a Fundamental Rights change." },
    { n: 3, year: 1954, scope: "map", line: "Moved essential commodities onto the Concurrent List.", detail: "Rewrote entry 33 of the Concurrent List: foodstuffs, cattle fodder, raw cotton and raw jute. Trade and supply of those goods could be regulated by both the Union and the States." },
    { n: 4, year: 1955, scope: "k1002", line: "Tightened the State’s power to take property and fix land ceilings.", detail: "Amended Articles 31 and 31A and the Ninth Schedule. The State’s power to acquire property, and to set ceilings on agricultural land, was widened. Compensation questions were pushed further away from court review. This sits in the old property fight that later ends with the 44th Amendment and Article 300A." },
    { n: 5, year: 1955, scope: "map", line: "Let the President set a time limit for a State’s view on reorganisation.", detail: "Amended Article 3. When Parliament proposes a new State, or a change of area, boundary or name, the President may fix and extend the time for the State legislature to reply." },
    { n: 6, year: 1956, scope: "map", line: "Adjusted Union and State taxing entries.", detail: "Amended Articles 269 and 286 and the Seventh Schedule on taxes on sale or purchase of goods. A tax amendment, not a rights amendment." },
    { n: 7, year: 1956, scope: "k1002", line: "Reorganised States on language and created Union Territories.", detail: "Came into force on 1 November 1956. Abolished the old Part A, B, C and D States. India became a Union of States and Union Territories. It also added Articles 350A and 350B on language. For K-1002 this is the map behind Article 1, “Union of States”." },
    { n: 8, year: 1960, scope: "map", line: "Extended SC, ST and Anglo-Indian reserved seats to 1970.", detail: "The Act is 1960. It amended Article 334. The reservation of seats for Scheduled Castes, Scheduled Tribes and Anglo-Indians in the Lok Sabha and Assemblies was continued to 1970." },
    { n: 9, year: 1960, scope: "map", line: "Adjusted territory after a border settlement with Pakistan.", detail: "Amended the First Schedule after the agreement on Berubari and border villages. A map change." },
    { n: 10, year: 1961, scope: "map", line: "Made Dadra and Nagar Haveli a Union Territory.", detail: "After the territory came under India from Portuguese rule, it was added to the First Schedule." },
    { n: 11, year: 1961, scope: "map", line: "Changed how the Vice-President is elected.", detail: "Articles 66 and 71: the Vice-President is elected by an electoral college of both Houses, not by a joint sitting. A vacancy in that college does not by itself void the election." },
    { n: 12, year: 1962, scope: "map", line: "Made Goa, Daman and Diu a Union Territory.", detail: "Added the territories to the First Schedule after they came under India." },
    { n: 13, year: 1962, scope: "map", line: "Gave Nagaland special protection in Article 371A.", detail: "Nagaland became a State. Article 371A protects Naga religious and social practices, customary law, and land, unless the Assembly decides otherwise." },
    { n: 14, year: 1962, scope: "map", line: "Brought Pondicherry into the Union.", detail: "Pondicherry, Karaikal, Mahe and Yanam became a Union Territory. Legislatures were provided for certain Union Territories." },
    { n: 15, year: 1963, scope: "map", line: "Raised the retirement age of High Court judges to 62.", detail: "Amended Articles 124, 217 and allied judicial articles. High Court judges retire at 62. Supreme Court judges already retired at 65." },
    { n: 16, year: 1963, scope: "k1002", line: "Added sovereignty and integrity as a ground to limit speech.", detail: "Amended Articles 19, 84 and 173. A candidate must swear to uphold the sovereignty and integrity of India. Article 19(2) gained that same ground. Remember this when you write the closed list of speech restrictions." },
    { n: 17, year: 1964, scope: "k1002", line: "Widened “estate” in Article 31A and added laws to the Ninth Schedule.", detail: "Land-reform protection was extended. More acquisition laws were placed beyond an ordinary Fundamental Rights challenge. Part of the same property story as the 1st and 4th Amendments." },
    { n: 18, year: 1966, scope: "map", line: "Allowed Article 3 to reorganise Union Territories too.", detail: "A technical change. “State” in Article 3 was clarified so a Union Territory could also be formed or altered." },
    { n: 19, year: 1966, scope: "map", line: "Ended election tribunals; High Courts hear election petitions.", detail: "Amended Article 324. Election disputes moved from special tribunals to the High Courts." },
    { n: 20, year: 1966, scope: "map", line: "Validated certain district-judge appointments.", detail: "Inserted Article 233A after a court ruling had unsettled appointments in Uttar Pradesh." },
    { n: 21, year: 1967, scope: "map", line: "Added Sindhi to the Eighth Schedule.", detail: "Sindhi became a recognised language of the Constitution." },
    { n: 22, year: 1969, scope: "map", line: "Allowed an autonomous State inside Assam.", detail: "Inserted Articles 244A and 371B for autonomous areas in Assam, the path that led to Meghalaya." },
    { n: 23, year: 1969, scope: "map", line: "Extended reserved seats to 1980; special rule for Nagaland.", detail: "Amended Articles 330, 332, 333 and 334. SC and ST seat reservation, and Anglo-Indian nomination, continued for ten more years." },
    { n: 24, year: 1971, scope: "k1002", line: "Said Parliament may amend Fundamental Rights. President must assent.", detail: "Answer to Golaknath (1967), which had treated an amendment as “law” under Article 13. The 24th inserted Article 13(4) and amended Article 368. An amendment is not void merely because it touches a Fundamental Right. The President shall give assent. Two years later Kesavananda Bharati (1973) accepted the amendment power, but not the power to destroy the basic structure. This is the step immediately before the 25th, and five years before the 42nd." },
    { n: 25, year: 1971, scope: "k1002", line: "Cut the old property-compensation rule and inserted Article 31C.", detail: "Amended Article 31. The word “compensation” was replaced by “amount”. A law giving effect to Article 39(b) or 39(c) was protected by new Article 31C. In Kesavananda the Court struck the part of 31C that barred judicial review. Keep 24th, 25th, Kesavananda, then the 42nd, in that order." },
    { n: 26, year: 1971, scope: "k1002", line: "Abolished privy purses of former rulers.", detail: "Omitted Articles 291 and 362 and inserted Article 363A. Privy purses and personal privileges of former princely rulers ended. A republic does not keep those old payments." },
    { n: 27, year: 1971, scope: "map", line: "Made Mizoram a Union Territory with a legislature.", detail: "Also made Arunachal Pradesh a Union Territory. Article 371C dealt with Manipur." },
    { n: 28, year: 1972, scope: "map", line: "Ended special service guarantees of the old ICS.", detail: "Inserted Article 312A and omitted Article 314. Service conditions of pre-Independence civil servants were brought under ordinary law." },
    { n: 29, year: 1972, scope: "map", line: "Put Kerala land-reform laws in the Ninth Schedule.", detail: "Two Kerala Acts were added to the Ninth Schedule." },
    { n: 30, year: 1972, scope: "map", line: "Changed civil appeals to the Supreme Court.", detail: "Article 133: appeal now depends on a substantial question of law, not on the money value of the suit." },
    { n: 31, year: 1973, scope: "map", line: "Raised Lok Sabha seats from 525 to 545.", detail: "Followed the 1971 census and the new north-eastern States." },
    { n: 32, year: 1973, scope: "map", line: "Added special provisions for Andhra Pradesh.", detail: "Inserted Articles 371D and 371E. Later, in P. Sambamurthy (1987), the Supreme Court struck clauses that shut out High Court review." },
    { n: 33, year: 1974, scope: "map", line: "Fixed how a legislator’s resignation is accepted.", detail: "Articles 101 and 190. The Speaker or Chairman verifies that a resignation is voluntary and genuine." },
    { n: 34, year: 1974, scope: "map", line: "Added more land-reform laws to the Ninth Schedule.", detail: "Further State land laws were placed in the Ninth Schedule." },
    { n: 35, year: 1974, scope: "map", line: "Made Sikkim an associate State.", detail: "A short-lived step. The 36th Amendment the next year made Sikkim a full State." },
    { n: 36, year: 1975, scope: "map", line: "Made Sikkim a full State.", detail: "Came into force on 26 April 1975. Inserted Article 371F. Sikkim entered the First Schedule as a State." },
    { n: 37, year: 1975, scope: "map", line: "Gave Arunachal Pradesh a legislative assembly.", detail: "Amended Articles 239A and 240." },
    { n: 38, year: 1975, scope: "k1002", line: "During the Emergency, made the President’s satisfaction final.", detail: "Came into force on 1 August 1975, during the Emergency proclaimed in June 1975. Satisfaction of the President or Governor for an ordinance or an Emergency was declared beyond court challenge. This is one of the amendments just before the 42nd. The 44th later undid much of this Emergency design." },
    { n: 39, year: 1975, scope: "k1002", line: "Tried to place the Prime Minister’s election beyond the courts.", detail: "Came after the Allahabad High Court set aside Indira Gandhi’s election. New Article 329A sought to bar that challenge. In Indira Nehru Gandhi v. Raj Narain (1975) the Supreme Court struck the clauses that destroyed judicial review and free elections, applying basic structure. This is the amendment immediately before the 42nd’s wider attack on judicial review." },
    { n: 40, year: 1976, scope: "map", line: "Vested the exclusive economic zone in the Union; more Ninth Schedule laws.", detail: "Amended Article 297. Parliament may make law for the exclusive economic zone. More laws entered the Ninth Schedule." },
    { n: 41, year: 1976, scope: "map", line: "Raised the retirement age of Public Service Commission members to 62.", detail: "Amended Article 316. The last amendment before the 42nd." },
    { n: 42, year: 1976, scope: "k1002", line: "Mini-Constitution: Socialist, Secular, Duties, and weaker courts.", detail: "Passed during the Emergency. Came into force in stages in 1977. Before it: the 24th and 25th had widened amendment power; Kesavananda (1973) had imposed basic structure; the 38th and 39th had tried to shut courts out of Emergency and election questions. What the 42nd did: added Socialist, Secular and integrity to the Preamble; added Fundamental Duties in Part IVA, Article 51A; added Directive Principles 39A, 43A and 48A; moved education, forests and some other subjects to the Concurrent List; made the President bound by Cabinet advice; expanded Article 31C from 39(b) and 39(c) to all Directives; and tried to bar courts from reviewing amendments. After it: the 43rd Amendment Act, 1977, removed several court-curbing articles; the 44th, 1978, removed the right to property from Part III, inserted Article 300A, and locked Articles 20 and 21 against Emergency suspension. Minerva Mills (1980) struck the 42nd changes that gave all Directives primacy over rights and that barred review of amendments. Write the 42nd as a large change, then say what the 43rd, the 44th and Minerva Mills took back." },
    { n: 43, year: 1977, scope: "k1002", line: "Removed several 42nd Amendment curbs on the courts.", detail: "The first repair after the Emergency. It omitted Articles 31D, 32A, 131A, 144A, 226A and 228A, which had limited judicial review. It did not restore the right to property. That came with the 44th. Sequence to remember: 42nd, then 43rd, then 44th." },
    { n: 44, year: 1978, scope: "k1002", line: "Property left Part III. Articles 20 and 21 cannot be suspended.", detail: "The main post-Emergency correction. Deleted Article 19(1)(f) and Article 31. Inserted Article 300A: no person shall be deprived of property save by authority of law. Property became a constitutional legal right, not a Fundamental Right. Replaced “internal disturbance” with “armed rebellion” as a ground of national Emergency. Required written Cabinet advice before a national Emergency. Said Articles 20 and 21 cannot be suspended under Article 359. Restored much of the High Court’s writ power under Article 226. After the 42nd, this is the amendment that puts rights back in a safer place. Do not write 19(1)(f) as a living Fundamental Right." },
    { n: 45, year: 1980, scope: "map", line: "Extended SC, ST and Anglo-Indian seats to 1990.", detail: "Amended Article 334 for another ten years." },
    { n: 46, year: 1982, scope: "map", line: "Redrew the constitutional rules on sales tax.", detail: "Amended Articles 269, 286 and 366 after court decisions on sales tax. A tax amendment." },
    { n: 47, year: 1984, scope: "map", line: "Added more land laws to the Ninth Schedule.", detail: "Further agrarian laws were protected by the Ninth Schedule." },
    { n: 48, year: 1984, scope: "map", line: "Allowed President’s Rule in Punjab to run for two years.", detail: "A special extension of Article 356 for Punjab. Later Punjab amendments kept extending that period." },
    { n: 49, year: 1984, scope: "map", line: "Applied the Sixth Schedule to Tripura tribal areas.", detail: "Enabled a Tripura Tribal Areas Autonomous District Council." },
    { n: 50, year: 1984, scope: "k1002", line: "Widened Article 33 to cover more security forces.", detail: "Article 33 lets Parliament restrict Fundamental Rights of the armed forces and forces charged with public order. The 50th extended that power to forces protecting property and communications. A small rights amendment: Parliament, not the executive alone, may make that restriction." },
    { n: 51, year: 1984, scope: "map", line: "Reserved ST seats in Meghalaya, Nagaland, Mizoram and Arunachal.", detail: "Amended Articles 330 and 332 for those north-eastern States." },
    { n: 52, year: 1985, scope: "map", line: "Added the Tenth Schedule: the anti-defection law.", detail: "A member who defects can be disqualified. This is parliamentary government, but it is not a K-1002 Fundamental Rights point. In Kihoto Hollohan (1992) the Court struck paragraph 7, which had barred court review, and upheld the rest." },
    { n: 53, year: 1986, scope: "map", line: "Added Article 371G for Mizoram.", detail: "Special protection for Mizo religious and social practices, customary law, and land." },
    { n: 54, year: 1986, scope: "map", line: "Raised judges’ salaries and allowed later increases by law.", detail: "Amended Articles 125 and 221. Future salary changes need not each be a constitutional amendment." },
    { n: 55, year: 1986, scope: "map", line: "Added Article 371H when Arunachal Pradesh became a State.", detail: "Special responsibility of the Governor for law and order." },
    { n: 56, year: 1987, scope: "map", line: "Added Article 371-I for the new State of Goa.", detail: "A transitional provision. Goa ceased to be part of the old Union Territory with Daman and Diu." },
    { n: 57, year: 1987, scope: "map", line: "Reserved ST seats in the Assemblies of four north-eastern States.", detail: "Amended Article 332 for Nagaland, Meghalaya, Mizoram and Arunachal Pradesh." },
    { n: 58, year: 1987, scope: "map", line: "Authorised an official Hindi text of the Constitution.", detail: "Inserted Article 394A. The Hindi translation, and Hindi translations of later amendments, are authoritative." },
    { n: 59, year: 1988, scope: "map", line: "Allowed a Punjab Emergency and longer President’s Rule.", detail: "Amended Articles 352 and 356 and inserted Article 359A for Punjab. The 63rd later repealed Article 359A." },
    { n: 60, year: 1988, scope: "map", line: "Raised the profession-tax ceiling to Rs 2,500.", detail: "Amended Article 276. The old ceiling was Rs 250." },
    { n: 61, year: 1988, scope: "k1002", line: "Lowered the voting age from 21 to 18.", detail: "Amended Article 326. The Act is 1988; it came into force on 28 March 1989. A democratic-republic change: more citizens can vote. Not a Fundamental Rights amendment, but it belongs on the K-1002 map of the Constitution’s character." },
    { n: 62, year: 1989, scope: "map", line: "Extended SC, ST and Anglo-Indian seats to 2000.", detail: "Amended Article 334." },
    { n: 63, year: 1989, scope: "map", line: "Repealed the special Punjab Emergency clause.", detail: "Omitted Article 359A, which the 59th had inserted." },
    { n: 64, year: 1990, scope: "map", line: "Extended President’s Rule in Punjab again.", detail: "Another Article 356 extension for Punjab." },
    { n: 65, year: 1990, scope: "k1002", line: "Made the National Commission for SCs and STs a constitutional body.", detail: "Amended Article 338. The Commission investigates safeguards for Scheduled Castes and Scheduled Tribes. The 89th later split it into two Commissions. Useful when you write Articles 15, 16 and 17 with their institutional backup." },
    { n: 66, year: 1990, scope: "map", line: "Added more land laws to the Ninth Schedule.", detail: "Further State laws entered the Ninth Schedule." },
    { n: 67, year: 1990, scope: "map", line: "Extended President’s Rule in Punjab to four years.", detail: "Another Article 356 extension." },
    { n: 68, year: 1991, scope: "map", line: "Extended President’s Rule in Punjab to five years.", detail: "The last of the Punjab Article 356 extensions in this series." },
    { n: 69, year: 1991, scope: "map", line: "Gave Delhi a legislature and a Council of Ministers.", detail: "Inserted Articles 239AA and 239AB. Delhi remains a Union Territory, with a special Assembly." },
    { n: 70, year: 1992, scope: "map", line: "Put Delhi and Puducherry in the presidential electoral college.", detail: "Amended Articles 54 and 239AA. Elected members of those Assemblies vote for the President." },
    { n: 71, year: 1992, scope: "map", line: "Added Konkani, Manipuri and Nepali to the Eighth Schedule.", detail: "Three more recognised languages." },
    { n: 72, year: 1992, scope: "map", line: "Reserved ST seats in the Tripura Assembly.", detail: "Amended Article 332." },
    { n: 73, year: 1992, scope: "map", line: "Gave constitutional status to panchayats.", detail: "Inserted Part IX and the Eleventh Schedule. Came into force on 24 April 1993. Local self-government in villages. Not a K-1002 Fundamental Rights chapter, but a later structural change." },
    { n: 74, year: 1992, scope: "map", line: "Gave constitutional status to municipalities.", detail: "Inserted Part IXA and the Twelfth Schedule. Came into force on 1 June 1993. Urban local bodies." },
    { n: 75, year: 1993, scope: "map", line: "Allowed rent-control tribunals under Article 323B.", detail: "A tribunal amendment, not a rights amendment." },
    { n: 76, year: 1994, scope: "k1002", line: "Put the Tamil Nadu 69 percent reservation law in the Ninth Schedule.", detail: "After Indra Sawhney (1992) kept a general 50 percent ceiling, Tamil Nadu’s 69 percent law was placed in the Ninth Schedule. For the reservation answer, know Indra Sawhney first, then this protective amendment. Ninth Schedule laws inserted after Kesavananda can still be tested for basic structure: I.R. Coelho (2007)." },
    { n: 77, year: 1995, scope: "k1002", line: "Allowed reservation in promotion for Scheduled Castes and Tribes.", detail: "Inserted Article 16(4A). Indra Sawhney had said reservation in promotion was not permitted. The 77th restored it for Scheduled Castes and Scheduled Tribes. Later conditions came from the 85th Amendment and from M. Nagaraj and Jarnail Singh." },
    { n: 78, year: 1995, scope: "map", line: "Added more land laws to the Ninth Schedule.", detail: "Further State laws entered the Ninth Schedule." },
    { n: 79, year: 1999, scope: "map", line: "Extended SC, ST and Anglo-Indian seats to 2010.", detail: "Amended Article 334." },
    { n: 80, year: 2000, scope: "map", line: "Changed how Union taxes are shared with the States.", detail: "Amended Articles 269 and 270 and omitted Article 272, following the Tenth Finance Commission. A federal-finance amendment." },
    { n: 81, year: 2000, scope: "k1002", line: "Allowed backlog reserved vacancies to be carried forward.", detail: "Inserted Article 16(4B). Unfilled reserved vacancies of a year may be carried forward and are not counted in the 50 percent ceiling of that later year." },
    { n: 82, year: 2000, scope: "k1002", line: "Allowed relaxation of marks for SC and ST candidates in promotion.", detail: "Amended Article 335. Qualifying marks or standards of evaluation in promotion may be relaxed for Scheduled Castes and Scheduled Tribes, consistent with efficiency of administration." },
    { n: 83, year: 2000, scope: "map", line: "Exempted Arunachal Pradesh from SC seats in panchayats.", detail: "Amended Article 243M. The State has no Scheduled Caste population of that kind." },
    { n: 84, year: 2001, scope: "map", line: "Froze Lok Sabha seat shares on the 1971 census.", detail: "Readjustment of seats among States stayed on 1971 figures, while boundaries could still be redrawn." },
    { n: 85, year: 2001, scope: "k1002", line: "Gave consequential seniority to SC and ST promotees.", detail: "Amended Article 16(4A), with effect from 17 June 1995. A Scheduled Caste or Scheduled Tribe officer promoted by reservation keeps consequential seniority. Read with the 77th." },
    { n: 86, year: 2002, scope: "k1002", line: "Made education for ages 6 to 14 a Fundamental Right.", detail: "Inserted Article 21A. Recast Article 45 toward early childhood care below the age of six. Added Fundamental Duty 51A(k): a parent or guardian shall provide education opportunities for a child between 6 and 14. The Act is 2002. Article 21A came into force on 1 April 2010, with the RTE Act 2009. Before this, Unni Krishnan (1993) had read education into Article 21. Write that order: Unni Krishnan, then the 86th, then the RTE Act." },
    { n: 87, year: 2003, scope: "map", line: "Used the 2001 census to redraw constituency boundaries.", detail: "Seat shares among States stayed frozen. Only the boundaries inside a State were readjusted on 2001 figures." },
    { n: 88, year: 2003, scope: "map", line: "Gave the Union power to tax services.", detail: "Inserted Article 268A and entry 92C. Later the GST amendment, the 101st, removed Article 268A." },
    { n: 89, year: 2003, scope: "k1002", line: "Split the SC and ST Commission into two Commissions.", detail: "Article 338 now deals with the National Commission for Scheduled Castes. New Article 338A creates the National Commission for Scheduled Tribes. The 65th had created the combined Commission." },
    { n: 90, year: 2003, scope: "map", line: "Protected representation in the Assam Assembly for Bodoland.", detail: "Amended Article 332 so both Scheduled Tribes and non-tribals in the Bodoland area keep representation." },
    { n: 91, year: 2003, scope: "map", line: "Capped the Council of Ministers at 15 percent, and tightened defection.", detail: "Articles 75 and 164. A Council of Ministers, including the Prime Minister or Chief Minister, shall not exceed 15 percent of the House. The Tenth Schedule split-exception was removed. Parliamentary structure, usually a later paper." },
    { n: 92, year: 2003, scope: "map", line: "Added Bodo, Dogri, Maithili and Santhali to the Eighth Schedule.", detail: "Four more recognised languages. The Eighth Schedule then had 22 languages." },
    { n: 93, year: 2005, scope: "k1002", line: "Allowed reservation in educational institutions, including private ones.", detail: "Inserted Article 15(5). The State may reserve seats for socially and educationally backward classes, Scheduled Castes and Scheduled Tribes in educational institutions, including private institutions, other than minority institutions under Article 30(1). This answers the admission fight that began with Champakam and the First Amendment’s Article 15(4). Minority institutions stay outside 15(5)." },
    { n: 94, year: 2006, scope: "map", line: "Reset which States must have a Tribal Welfare minister.", detail: "Amended Article 164. The proviso now names Chhattisgarh, Jharkhand, Madhya Pradesh and Odisha. Bihar, which the old proviso had named, was left out." },
    { n: 95, year: 2009, scope: "map", line: "Extended SC, ST and Anglo-Indian seats to 2020.", detail: "Amended Article 334." },
    { n: 96, year: 2011, scope: "map", line: "Renamed Oriya as Odia in the Eighth Schedule.", detail: "A change of name only." },
    { n: 97, year: 2011, scope: "k1002", line: "Added cooperatives to Article 19(1)(c) and a cooperative Part.", detail: "Article 19(1)(c) now includes the right to form cooperative societies. Article 43B and Part IXB were added. In 2021 the Supreme Court struck the Part IXB provisions that dealt with State cooperative societies, because the amendment had not been ratified by the States. The 19(1)(c) addition is the K-1002 point: the freedom of association now names cooperatives." },
    { n: 98, year: 2012, scope: "map", line: "Added Article 371J for the Hyderabad-Karnataka region.", detail: "Special development provisions for that region of Karnataka." },
    { n: 99, year: 2014, scope: "map", line: "Created the NJAC. The Supreme Court struck it down.", detail: "Inserted Articles 124A to 124C for a National Judicial Appointments Commission. In the Fourth Judges Case (2015) the Court held the amendment unconstitutional because it damaged judicial independence, a basic feature. The collegium continued. Not a K-1002 chapter, but a basic-structure example after Kesavananda and Minerva Mills." },
    { n: 100, year: 2015, scope: "map", line: "Gave effect to the land-boundary agreement with Bangladesh.", detail: "Amended the First Schedule for the exchange of enclaves. Residents of the enclaves received a path to citizenship." },
    { n: 101, year: 2016, scope: "map", line: "Introduced the Goods and Services Tax.", detail: "Inserted Articles 246A, 269A and 279A, and omitted Article 268A. GST came into force on 1 July 2017. A tax and federalism amendment, not a K-1002 rights amendment." },
    { n: 102, year: 2018, scope: "k1002", line: "Gave the Backward Classes Commission constitutional status.", detail: "Inserted Articles 338B and 342A. The National Commission for Backward Classes became a constitutional body. Article 342A, as first enacted, was read as giving the President the power to notify the central list. The 105th later restored the States’ power to identify their own backward classes." },
    { n: 103, year: 2019, scope: "k1002", line: "Added 10 percent reservation for economically weaker sections.", detail: "Inserted Articles 15(6) and 16(6). Up to 10 percent reservation for economically weaker sections other than the classes already covered by 15(4), 15(5) and 16(4). In Janhit Abhiyan (2022) the Supreme Court upheld it by majority. For the reservation answer, place it after Indra Sawhney, the 77th to 85th promotion amendments, and the 93rd." },
    { n: 104, year: 2019, scope: "map", line: "Extended SC and ST seats to 2030; ended Anglo-Indian nomination.", detail: "Amended Article 334. Came into force on 25 January 2020. Reservation of seats for Scheduled Castes and Scheduled Tribes continued. Nomination of Anglo-Indians to the Lok Sabha and Assemblies was not extended." },
    { n: 105, year: 2021, scope: "k1002", line: "Restored the States’ power to identify backward classes.", detail: "Amended Articles 338B, 342A and 366. After a Supreme Court reading of the 102nd, only the Centre’s list seemed to control. The 105th says States may prepare and maintain their own lists of socially and educationally backward classes." },
    { n: 106, year: 2023, scope: "map", line: "Reserved one-third of Lok Sabha and Assembly seats for women.", detail: "The Act is 2023. It inserted Articles 330A, 332A and 334A, and amended Article 239AA for Delhi. The reservation is for 15 years from commencement. It came into force on 16 April 2026. The 107th, in December 2026, then changed how that reservation is to be carried out by increasing seats. Not a K-1002 Fundamental Rights point." },
    { n: 107, year: 2026, scope: "map", line: "Raised seat ceilings so women’s reservation can follow delimitation.", detail: "Assent on 12 December 2026. It amends Articles 54, 55, 81, 82, 170, 330 and 332, and substitutes Article 334A. The first delimitation after commencement is to increase Lok Sabha and Assembly seats by 50 percent. The Lok Sabha ceiling becomes 850, and a State Assembly ceiling becomes 650. Jammu and Kashmir is included in the presidential electoral college. Commencement is on a date the Government notifies. This is the latest amendment. It is outside the K-1002 rights syllabus." }
  ];

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function rowHtml(r) {
    const mark = r.scope === "k1002" ? '<span class="amd-tag">K-1002</span>' : "";
    return `<li class="amd-row ${r.scope === "k1002" ? "is-k1002" : ""}" data-scope="${esc(r.scope)}" tabindex="0">
      <span class="amd-no">${r.n}</span>
      <span class="amd-year">${r.year}</span>
      <span class="amd-line">${esc(r.line)} ${mark}</span>
      <span class="amd-tip"><strong>${r.n}${ordinal(r.n)} Amendment, ${r.year}.</strong> ${esc(r.detail)}</span>
    </li>`;
  }

  function ordinal(n) {
    const v = n % 100;
    if (v >= 11 && v <= 13) return "th";
    if (n % 10 === 1) return "st";
    if (n % 10 === 2) return "nd";
    if (n % 10 === 3) return "rd";
    return "th";
  }

  function render() {
    const kCount = rows.filter((r) => r.scope === "k1002").length;
    return `<section class="amd-wrap" id="amendment-rail">
      <h2 class="section-title">Amendment timeline, 1950 to 2026</h2>
      <p class="note">The Constitution came into force on 26 January 1950. There was no amendment that day. The 1st Amendment came in 1951. Each row is one amendment, in order. On a wide screen, hover a row and the note opens beside the rail. On a phone, tap a row and the note opens under that row. Gold rows are the ones K-1002 actually uses. The others are on the rail so you can see what sits before and after the 42nd.</p>
      <p class="amd-spine"><strong>Remember this order:</strong> 1950 Constitution → 1951 1st (15(4) and Ninth Schedule) → 1971 24th and 25th (amendment power and Article 31C) → 1973 Kesavananda (basic structure) → 1975 38th and 39th (Emergency) → <strong>1976 42nd</strong> (Preamble, Duties, weaker courts) → 1977 43rd (courts partly restored) → 1978 44th (property out of Part III, Articles 20 and 21 locked) → 1980 Minerva Mills → 2002 86th (Article 21A) → 2005 93rd (Article 15(5)) → 2019 103rd (EWS).</p>
      <div class="amd-filters" role="group" aria-label="Filter amendments">
        <button type="button" class="chip on" data-amd-filter="all">All ${rows.length}</button>
        <button type="button" class="chip" data-amd-filter="k1002">K-1002 only · ${kCount}</button>
      </div>
      <div class="amd-layout">
        <ol class="amd-rail">${rows.map(rowHtml).join("")}</ol>
        <aside class="amd-detail" id="amd-detail" aria-live="polite">Hover a row to read what that amendment changed, and what came before and after it.</aside>
      </div>
    </section>`;
  }

  function bind(root) {
    const wrap = (root || document).querySelector("#amendment-rail");
    if (!wrap || wrap.dataset.bound === "1") return;
    wrap.dataset.bound = "1";
    const detail = wrap.querySelector("#amd-detail");
    function show(row) {
      if (!row || !detail) return;
      const tip = row.querySelector(".amd-tip");
      detail.innerHTML = tip ? tip.innerHTML : "";
      wrap.querySelectorAll(".amd-row.open").forEach((r) => r.classList.remove("open"));
      row.classList.add("open");
    }
    wrap.addEventListener("mouseover", (e) => {
      if (!window.matchMedia("(min-width: 980px)").matches) return;
      const row = e.target.closest(".amd-row");
      if (row) show(row);
    });
    wrap.addEventListener("focusin", (e) => {
      const row = e.target.closest(".amd-row");
      if (row) show(row);
    });
    wrap.addEventListener("click", (e) => {
      const chip = e.target.closest("[data-amd-filter]");
      if (chip) {
        const mode = chip.getAttribute("data-amd-filter");
        wrap.querySelectorAll("[data-amd-filter]").forEach((b) => b.classList.toggle("on", b === chip));
        wrap.querySelectorAll(".amd-row").forEach((row) => {
          row.hidden = mode === "k1002" && row.getAttribute("data-scope") !== "k1002";
        });
        return;
      }
      const row = e.target.closest(".amd-row");
      if (row) show(row);
    });
  }

  function searchBlob() {
    return rows.map((r) => r.n + " " + r.year + " " + r.line + " " + r.detail).join(" ");
  }

  g.LLBAmendments = { render, bind, searchBlob, rows };
})(window);
