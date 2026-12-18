// Office assignment is left unset (null) for everyone except where the old site
// explicitly stated it (Patrick Ochwa, "Partner in Charge of Nairobi Office").
// Assign the rest via the admin once the firm confirms who sits in which office.
//
// Two known inconsistencies from the old site, resolved here per the agreed decisions:
// - Eva Wangui Kahiti is listed sitewide as a Partner; her old bio text still called
//   her "an associate" — that sentence is dropped below.
// - Augustus Wafula's old bio page used the URL slug "augustus-khisa" (a different
//   surname). Using "Wafula" here as used everywhere else on the site — flag for the
//   firm to confirm which surname is correct.

export type AttorneySeed = {
  slug: string;
  name: string;
  title: string;
  tier: "partner" | "associate" | "staff";
  bioHtml: string | null;
  credentials: string | null;
  email: string | null;
  officeSlug: "nairobi" | "mombasa" | null;
  sortOrder: number;
  practiceAreaSlugs: string[];
};

export const attorneysSeed: AttorneySeed[] = [
  // --- Partners ---
  {
    slug: "patrick-ochwa",
    name: "Patrick Okoth Ochwa",
    title: "Founding Partner and Partner in Charge, Nairobi Office",
    tier: "partner",
    credentials: null,
    bioHtml:
      "<p>Patrick Okoth Ochwa is a founding member of Cootow &amp; Associates and the Partner in Charge of the firm's Nairobi Office. An Advocate of the High Court of Kenya with more than three decades of practice, he combines a deep litigation background with a strong commercial, property and regulatory practice, and a long record of service to the legal profession and to the public.</p><p>He began his career in 1992 at J.W. Kagwe &amp; Company Advocates, Mombasa, rising to Senior Associate and Head of Litigation. In 1998 he co-founded Ogola &amp; Ochwa Advocates, and in 2006 he became a Founding Partner of Cootow &amp; Associates, which he led as Managing Partner and Chief Executive from 2011 to 2015, with oversight of the firm's legal operations, business and strategic direction. Since 2016 he has led the Nairobi Office.</p><h3>Areas of Practice</h3><ul><li>Litigation and dispute resolution: civil and criminal litigation before the subordinate courts, the High Court, Court of Appeal and Supreme Court, including accident compensation, debt recovery, realization of securities and insurance claims; Alternative Dispute Resolution (ADR).</li><li>Conveyancing and real estate: conversion of titles and leases, sectional titles, conveyancing under the Ardhisasa system, property leases and licences, mortgages and charges resettlement and land acquisition</li><li>Commercial and corporate: negotiation, drafting, vetting and interpretation of commercial contracts, securities and legal opinions.</li><li>Employment and labour: employment contracts, trade unions and collective bargaining.</li><li>Mining and maritime law: prospecting and mining law and maritime legislation.</li></ul><h3>Selected Experience</h3><ul><li>Base Titanium (Tiomin) Mining Project, Kwale (1999–2004). Appointed to the Kwale District Land Resettlement Committee for one of the largest mining projects undertaken in Kenya, which directly affected more than 3,000 households. He advised on surface-area acquisition, researched and implemented structured resettlement action plans (including in Ramisi, Mafisini and Vumbu), obtained letters of administration for over 200 families and resettled more than 500 squatters. Company expenditure on the programme exceeded Kshs.3.5 billion. He also authored legal opinions on the project and acted pro bono for squatters seeking compensation and title deeds in the Ramisi Settlement Scheme. Acted for Base Titanium in the acquisition of surface area/land and provided legal services and advise in the project.</li><li>Task Force on Judicial Reforms (appointed 2009). As a member of the Task Force, he helped review the initial report on judicial reform against the proposed Constitution of Kenya and Kenya's Vision 2030 objectives. The Task Force consulted the Judiciary and 65 justice-sector stakeholders, and its final report on the integrity, independence, accountability and performance of the Judiciary has become the blueprint for the judicial reforms now being implemented in Kenya.</li><li>Law Society of Kenya Development and Investment Committee (2020–2022). As Convener and Chairman, he steered the process leading to the development of Law Society of Kenya property, including a proposed modern office block on the Society's Gitanga Road land.</li><li>Maritime Law Rules and Regulations. Associate Counsel in the research and drafting of rules and regulations to implement the Merchant Shipping Act, the Marine Pollution Act and related maritime laws, drawing on comparative law worldwide. The assignment was funded by the World Bank and supervised by the Ministry of Transport.</li></ul><h3>Professional Memberships</h3><ul><li>Law Society of Kenya</li><li>East African Law Society</li><li>Kenya Maritime Law Association</li></ul><h3>Education</h3><ul><li>Certificate in Basic Alternative Dispute Resolution Techniques, California State University, Sacramento (2005)</li><li>Diploma in Law, Kenya School of Law (1990–1991)</li><li>Bachelor of Laws (Hons), University of Nairobi (1987–1990)</li></ul>",
    email: "ochwa@cootowlaw.com",
    officeSlug: "nairobi",
    sortOrder: 2,
    practiceAreaSlugs: ["conveyancing-real-estate", "litigation", "corporate-commercial-law"],
  },
  {
    slug: "samuel-ouma",
    name: "Samuel Shadrack Ouma",
    title: "Managing Partner",
    tier: "partner",
    credentials: null,
    bioHtml:
      "<p>Samuel Shadrack Ouma is the Managing Partner and a Founder Member of Cootow &amp; Associates Advocates and an Advocate of the High Court of Kenya with more than three decades of practice. A graduate of the University of Nairobi (LL.B., 1990), he was admitted to the Roll of Advocates in 1991. He brings extensive experience in litigation, family and succession matters, children's rights, banking and security documentation, property transactions and debt recovery, combining legal representation with a strong commitment to professional service and community engagement.</p><p>He heads the firm's Litigation, Criminal and Probate Division. He is a Certified Public Secretary, and a member of the Chartered Institute of Arbitrators.</p><h3>Areas of Practice</h3><ul><li>Family law and succession: child and family law, probate and administration</li><li>Children's rights: legal representation and advocacy on children's rights</li><li>Criminal law: criminal litigation</li><li>Banking and security documentation: preparation, review and enforcement of security documents</li><li>Property and debt recovery: property transactions, enforcement and realization of securities, set-offs, debt collection and consolidation of interests, and related litigation</li></ul><h3>Selected Experience</h3><ul><li>Division Leadership: Heads the firm's Litigation, Criminal and Probate Division and leads its Family Law, Succession and Children Division, handling matters concerning families and children's rights.</li><li>Banking, Security and Property Litigation: Has wide experience preparing, reviewing and enforcing security documents, and handling litigation arising from banking and property transactions, realization of securities, set-offs, debt collection and consolidation of interests.</li><li>Law Society of Kenya, Mombasa Chapter and Disciplinary Committee (2006–2009): Served as Secretary General of the Mombasa Chapter of the Law Society of Kenya and as an enforcer of discipline on the Law Society's Disciplinary Committee.</li><li>Advocates Complaints Commission (2019–2022): Served as Commissioner of the Advocates Complaints Commission.</li><li>Pro Bono and Child-Rights Advocacy: Has undertaken pro bono legal work for vulnerable children in Kwale, Kilifi, Mwingi and Tana River Districts, and is a resource person for children and family rights organizations in Africa. Has carried out child-rights training, including work with CRADLE, and participated in legal clinics and community legal-awareness initiatives.</li><li>Community and Institutional Service: Chairman of the Loreto School PTA (2005–2007) and Treasurer (2008–2009); Vice President of the Rotary Club of Mombasa (2006–2007); member of the Board of Governors of Tudor Day Secondary School and St. Lwanga Secondary School, and Chairman of the Board of Governors of Maweni Mixed Secondary School; member of the Executive Committee of Mombasa Sports Club (2008–2009 and 2010–2011), co-convenor of its membership committee and Chairman (2016–2017); and member of the Parish Church Council of St. Peter's ACK Nyali Parish and of the Management Committee of Mission to Seamen.</li></ul><h3>Professional Memberships</h3><ul><li>Law Society of Kenya</li><li>East African Law Society</li><li>Chartered Institute of Arbitrators</li><li>Certified Public Secretaries of Kenya</li><li>Nyali Country &amp; Golf Club</li><li>Mombasa Sports Club</li><li>Mission to Seafarers</li><li>CRADLE (pro bono lawyer)</li></ul><h3>Education</h3><ul><li>Certificate, Institute of Certified Public Secretaries of Kenya</li><li>Diploma in Law, Kenya School of Law</li><li>Bachelor of Laws (Hons), University of Nairobi (1990)</li></ul>",
    email: "ouma@cootowlaw.com",
    officeSlug: null,
    sortOrder: 1,
    practiceAreaSlugs: ["litigation", "asset-tracing-recoveries"],
  },
  {
    slug: "job-weloba",
    name: "Job Juma Weloba",
    title: "Founding Partner",
    tier: "partner",
    credentials: null,
    bioHtml:
      "<p>Job Juma Weloba is a Partner at Cootow &amp; Associates Advocates and an Advocate of the High Court of Kenya with more than three decades of practice. A graduate of the University of Nairobi (LL.B., 1991), he was admitted to the Roll of Advocates in 1993 and holds a Master of Business Administration specialising in Business Strategic and Project Management. He brings together legal practice, commercial insight and experience in institutional and community leadership, with particular strengths in corporate and commercial law, intellectual property, arbitration and company secretarial work.</p><p>He has served the firm in senior leadership roles, including as Managing Partner from 2016 to June 2026, and continues to contribute to its commercial and dispute-resolution practice. He is a Certified Public Secretary, Accredited Governance Auditor, Notary Public and registered patent agent, and is a practising arbitrator and a member of the Chartered Institute of Arbitrators (London).</p><h3>Areas of Practice</h3><ul><li>Corporate and commercial law: corporate law and commercial advice, including business mergers and the acquisition of business interests and shares in local and cross-border transactions</li><li>Intellectual property: patents, trademarks and copyright, including registration, litigation and protection</li><li>Arbitration and alternative dispute resolution: practising arbitrator; arbitration, mediation and other dispute-resolution processes</li><li>Company secretarial and governance: company secretarial services to a wide range of corporate bodies on a continuing basis</li><li>Administrative and management law: gained through training and practical application in public and private institutions</li><li>Election petitions: election petition law and practice</li><li>Legal research and policy: legal research and policy-related assignments</li></ul><h3>Selected Experience</h3><ul><li>Head of Division: Headed the firm's Commercial Law, Patents and Intellectual Property, and Alternative Dispute Resolution Division.</li><li>Intellectual Property Tribunal, Kenya Industrial Property Institute (appointed 2011): Appointed to the Tribunal for a three-year term, adjudicating intellectual property disputes.</li><li>Law Society of Kenya Council (2005–2007): Served on the Council of the Law Society of Kenya and contributed to the Society's strategic planning.</li><li>Research and Consultancy Assignments: Led and contributed to research and consultancy assignments, including intellectual property research in Africa commissioned by Pfizer International, and maritime-law rules and regulations research and drafting supported by the World Bank and supervised by the Ministry of Transport.</li><li>Strategic Planning: Contributed to the firm's strategic planning through analysis of its strengths, weaknesses, opportunities and threats.</li><li>Professional Accreditations: Certified Public Secretary and member of the Institute of Certified Public Secretaries of Kenya (ICPSK), Accredited Governance Auditor and Notary Public, with registration as a patent agent.</li><li>Community Leadership: Chairman of Mombasa Sports Club (2002–2004) and Chairman of the Rotary Club of Kilindini (2001).</li></ul><h3>Professional Memberships</h3><ul><li>Law Society of Kenya</li><li>East African Law Society</li><li>Chartered Institute of Arbitrators</li><li>Certified Public Secretaries of Kenya</li><li>Mombasa Sports Club</li></ul><h3>Education</h3><ul><li>Training in arbitration and alternative dispute resolution</li><li>Certificate in Company Secretarial Studies, Institute of Certified Public Secretaries of Kenya (ICPSK)</li><li>Master of Business Administration, Jomo Kenyatta University of Agriculture and Technology</li><li>Diploma in Law, Kenya School of Law</li><li>Bachelor of Laws (Hons), University of Nairobi</li></ul>",
    email: "weloba@cootowlaw.com",
    officeSlug: null,
    sortOrder: 3,
    practiceAreaSlugs: ["arbitration", "corporate-commercial-law", "intellectual-property-law"],
  },
  {
    slug: "augustus-wafula",
    name: "Augustus Khisa Wafula",
    title: "Partner and Lead Advocate",
    tier: "partner",
    credentials: null,
    bioHtml:
      "<p>Augustus Khisa Wafula is a Partner and Lead Advocate at Cootow &amp; Associates Advocates, where he heads the Litigation Department. A graduate of the University of Nairobi (LL.B., 2007), he was admitted to the Roll of Advocates in 2010. He joined the firm in 2009 as a pupil and progressed to associate and currently as a Partner since September 2017.</p><p>His practice is built on contentious work. He appears for public bodies, state corporations, commercial enterprises and private clients in courts and tribunals at every level, from the Magistrates' Courts to the Supreme Court of Kenya. Clients rely on him for close legal research, rigorous analysis of documents and precise drafting, combined with sound strategic judgement on when to litigate, when to settle and how to protect a position before a dispute arises.</p><h3>Areas of Practice</h3><ul><li>Land and Environment: disputes before the Environment and Land Court and the subordinate courts, including title, trespass, adverse possession, compulsory acquisition and wayleaves, land fraud, and environmental regulation.</li><li>Constitutional and Administrative Law: constitutional petitions, judicial review and electoral disputes.</li><li>Commercial Litigation and Arbitration: contractual and debt claims, summary judgment applications, execution and post-judgment proceedings, and court proceedings in support of or arising from arbitration.</li><li>Public Procurement: challenges before the Public Procurement Administrative Review Board and related review proceedings in the High Court.</li><li>Employment and Labour: claims and defences before the Employment and Labour Relations Court.</li><li>Appellate Practice: appeals and applications for stay before the High Court, the Court of Appeal and the Supreme Court.</li></ul><h3>Selected Experience</h3><ul><li>Brings experience in litigation across commercial, employment, environmental, procurement and electoral law and has handled some of the most landmark briefs up to the Supreme Court of Kenya.</li><li>Acted for state corporations and public bodies in land, procurement, contractual and constitutional disputes, including defence of public land against private claims.</li><li>Has conducted appeals through the Court of Appeal and the Supreme Court of Kenya in high-value commercial disputes.</li><li>Represented landowners and purchasers in contested title, trespass and fraudulent transfer claims and in challenges to adverse possession.</li><li>Advised and represented clients in contempt proceedings, execution disputes and taxation references.</li><li>Drafted and enforced pre-emptive and protective contractual arrangements designed to limit litigation exposure.</li><li>Training and Mentorship: Provides day-to-day training and mentorship to the Firm's interns and pupils in research, drafting and courtroom advocacy.</li><li>Roadtainers Limited: Previously served as a Legal Officer.</li></ul><h3>Professional Memberships</h3><ul><li>Law Society of Kenya</li><li>East African Law Society</li></ul><h3>Other Affiliations</h3><ul><li>Mombasa Sports Club</li></ul><h3>Education</h3><ul><li>Doctor of Philosophy (in progress)</li><li>Master of Laws (LL.M.), University of Nairobi</li><li>Post-Graduate Diploma in Law, Kenya School of Law</li><li>Bachelor of Laws (LL.B.), Second Class Honours (Upper Division), University of Nairobi, 2007</li></ul>",
    email: "wafula@cootowlaw.com",
    officeSlug: null,
    sortOrder: 4,
    practiceAreaSlugs: ["litigation", "arbitration"],
  },
  {
    slug: "eva-wangui-kahiti",
    name: "Eva Wangui Kahiti",
    title: "Partner and Litigation Department Lead",
    tier: "partner",
    credentials: null,
    bioHtml:
      "<p>Eva Wangui Kahiti is a Partner and Litigation Department Lead at Cootow &amp; Associates Advocates Nairobi Office. She is an Advocate of the High Court of Kenya with over 15 years of legal practice experience. A graduate of the Catholic University of Eastern Africa, she was admitted to the bar on 20th December 2011. She is a certified professional mediator keen on advancing alternative dispute resolution mechanisms.</p><p>Joined the firm as a pupil and legal assistant in 2011, progressed to Senior Associate, and became a Partner in February 2021. She advises and represents clients in contentious and non-contentious matters, with a practice encompassing election petitions, Anti-Corruption matters, commercial and civil disputes, criminal litigation, arbitration claims, medical claims, Employment and Labour Relations and family law, where she has led legal action for the protection of children's rights, in family matters and in insurance law.</p><p>She has handled some of the landmark briefs in the firm, contributing immensely to the development of Kenya's jurisprudence in her areas of practice. She also undertakes training of the firm's interns and pupils. She is a proficient case strategist and provides detailed, critically analyzed legal opinions in handling disputes and proceedings.</p><h3>Areas of Practice</h3><ul><li>Commercial law: commercial advice and legal opinions</li><li>Litigation: Election disputes, Constitutional law Petitions, Commercial law disputes, Public Procurement law claims, Anti-corruption suits, Civil and Criminal litigation suits, Employment &amp; Labour relations claims, Medical claims, Insurance Law Claims</li><li>Mediation &amp; Arbitration: represents clients in arbitration proceedings and is a certified professional mediator.</li><li>Family law and children's rights: family law matters and legal action for the protection of children's rights</li><li>Insurance law: represents clients in insurance claims</li></ul><h3>Selected Experience</h3><ul><li>Election Petitions: She has successfully represented the IEBC in defending election results ranging from Gubernatorial seats to Member of Parliament positions across various Counties in Kenya such as Migori, Kakamega, Kisii, Bungoma. Acted as Counsel for the IEBC in the appeal and successfully defended the conduct of the election in George Mbogo Ochilo Ayacko v Independent Electoral &amp; Boundaries Commission &amp; 2 others, Election Petition Appeal 18 of 2018; [2018] KECA 434 (KLR) (Kisumu, 27 July 2018), an appeal against dismissal of a gubernatorial election petition (Migori County, 2017 general election) alleging widespread electoral malpractice.</li><li>Anti-Corruption Matters: She represented a client on 26 counts of unlawful acquisition of public property. Secured judicial adoption of a negotiated plea agreement, with all charges against all accused persons withdrawn — a significant and very recent outcome in complex anti-corruption litigation.</li></ul><h3>Professional Memberships</h3><ul><li>Law Society of Kenya</li><li>East African Law Society</li><li>FIDA Kenya</li></ul><h3>Education</h3><ul><li>Postgraduate Diploma in Law, Kenya School of Law</li><li>Bachelor of Laws (Second Class Honours), Catholic University of Eastern Africa (2009)</li></ul>",
    email: "kahiti@cootowlaw.com",
    officeSlug: "nairobi",
    sortOrder: 5,
    practiceAreaSlugs: ["litigation", "arbitration", "corporate-commercial-law"],
  },
  {
    slug: "pamela-tutui",
    name: "Pamela Tutui",
    title: "Founding Partner",
    tier: "partner",
    credentials: null,
    bioHtml: null,
    email: null,
    officeSlug: null,
    sortOrder: 6,
    practiceAreaSlugs: [],
  },
  {
    slug: "wafula-chebukati",
    name: "Wafula Chebukati",
    title: "Founding Partner",
    tier: "partner",
    credentials: null,
    bioHtml: null,
    email: null,
    officeSlug: null,
    sortOrder: 7,
    practiceAreaSlugs: [],
  },
  {
    slug: "eric-ogolla",
    name: "Hon. Justice Eric Ogolla",
    title: "Founding Partner",
    tier: "partner",
    credentials: null,
    bioHtml: null,
    email: null,
    officeSlug: null,
    sortOrder: 8,
    practiceAreaSlugs: [],
  },

  // --- Associates ---
  {
    slug: "faith-sulwe",
    name: "Faith Sulwe",
    title: "Senior Associate",
    tier: "associate",
    credentials: null,
    bioHtml:
      "<p>Faith Sulwe is a Senior Associate at Cootow &amp; Associates Advocates, an Advocate of the High Court of Kenya and an accredited professional mediator. A graduate of the Nairobi University (LL.B., 2014), she was admitted to the Roll of Advocates in 2017 and holds a Master's Degree in International Maritime Law (with Distinction) from the IMO International Maritime Law Institute, Malta and currently a PhD Candidate at the Nairobi University. Her particular strengths are in maritime and shipping law, conveyancing, property, commercial transactions and marine environmental law.</p><p>She has handled some highly complex transactions, bringing strong analytical and research skills and a solution-oriented approach to each matter. She is also an adjunct trainer at the Kenya School of Law.</p><h3>Areas of Practice</h3><ul><li>Maritime and shipping law: Provides consultancy and advisory on shipping matters and marine environmental law.</li><li>Corporate and commercial law: Including commercial transactions, mergers and acquisitions, ESG Compliance.</li><li>Real estate and conveyancing: property due diligence and transactions, transfers, charges and perfection of securities and conversion of title and long-term lease to sectional titles.</li><li>Environmental law: environmental and conservation matters.</li><li>Mediation: accredited professional mediator</li></ul><h3>Selected Experience</h3><ul><li>Mergers and Acquisitions. Has successfully undertaken merger and acquisitions from due diligence to the Completion of the transaction in both energy and manufacturing industries.</li><li>Foreign Market Entry. Assisted foreign clients in establishing operations in Kenya, including representative offices for foreign banks in Nairobi.</li><li>Intellectual Property Settlement. Handled copyright matters including successfully negotiating a settlement in a copyright infringement matter.</li><li>Conveyancing: Have handled complex transactions on behalf of corporate, corporations and individual client.</li><li>Training and Mentorship. Adjunct trainer and consultant with the Continuing Professional Development, Projects and Research division of the Kenya School of Law (2022 to date), and has assisted in training trainee advocates.</li><li>Academic Recognition. Recipient of the Dr. Kofi Best African Scholar award and an ITF Seafarers' Trust fellow at the IMO-International Maritime Law Institute.</li></ul><h3>Professional Memberships</h3><ul><li>Law Society of Kenya</li><li>East African Bar Association</li><li>Federation of Women Lawyers (FIDA-Kenya)</li></ul><h3>Education</h3><ul><li>PhD in Law (ongoing), University of Nairobi</li><li>Master's Degree in International Maritime Law (with Distinction), IMO International Maritime Law Institute, Malta</li><li>Postgraduate Diploma in Law, Kenya School of Law</li><li>Bachelor of Laws (Second Class Honours, Upper Division), University of Nairobi</li></ul>",
    email: "sulwe@cootowlaw.com",
    officeSlug: null,
    sortOrder: 1,
    practiceAreaSlugs: ["corporate-commercial-law", "conveyancing-real-estate", "litigation", "arbitration"],
  },
  {
    slug: "lenin-awino",
    name: "Lenin Owuor Awino",
    title: "Senior Associate",
    tier: "associate",
    credentials: null,
    bioHtml:
      "<p>Lenin Owuor Awino is a Senior Associate at Cootow &amp; Associates Advocates, an Advocate of the High Court of Kenya. A graduate of Kenyatta University (LL.B., 2014), he was admitted to the Roll of Advocates in 2019. His particular strengths include constitutional petitions, Insurance, banking and commercial litigation, defamation, employment and labour disputes from various target sectors including financial services and manufacturing &amp; industries.</p><h3>Areas of Practice</h3><ul><li>Employment law: Provides advisory on laws governing employer-employee relationships.</li><li>Corporate and commercial law: commercial litigation involving contracts, leases charges, debentures and other commercial disputes.</li></ul><h3>Selected Experience</h3><ul><li>Employment Law. He was the lead counsel in representing a leading commercial bank against a 200 million Shillings claim in the Employment and Labour Relations Court, filed by a former employee seeking damages for alleged Constructive dismissal. He successfully had the entire claim dismissed.</li><li>Corporate and commercial law. Lead counsel in a claim where a leading commercial bank was seeking to recover sums advanced under a Shari'ah-compliant Musharakah financing facility. He successfully had judgment entered in favour of the bank for 146 million Shillings.</li></ul><h3>Professional Memberships</h3><ul><li>Law Society of Kenya</li><li>East African Bar Association</li></ul><h3>Education</h3><ul><li>Postgraduate Diploma in Law, Kenya School of Law</li><li>Bachelor of Laws (Hons), Kenyatta University</li></ul>",
    email: "lenin@cootowlaw.com",
    officeSlug: null,
    sortOrder: 2,
    practiceAreaSlugs: ["litigation", "corporate-commercial-law"],
  },
  {
    slug: "elsie-oile",
    name: "Elsie Oile",
    title: "Associate",
    tier: "associate",
    credentials:
      "LLB (Hons), University of Nairobi; Diploma in Law, Kenya School of Law; currently pursuing an LLM (Corporate & Financial Law), University of Nairobi; Certified Mediator; Level II Arbitrator training (NCIA); Advocate of the High Court of Kenya; member, LSK and East Africa Law Society",
    bioHtml: null,
    email: null,
    officeSlug: null,
    sortOrder: 3,
    practiceAreaSlugs: ["corporate-commercial-law"],
  },
  {
    slug: "clara-atsanga",
    name: "Clara Atsanga",
    title: "Associate",
    tier: "associate",
    credentials: "Advocate of the High Court of Kenya; Commissioner for Oaths",
    bioHtml:
      "<p>Clara's practice covers Employment &amp; Labour Relations Law, Litigation, Corporate Advisory, and Regulatory Compliance. She is passionate about Employment and Labour Relations Law, and is dedicated to helping clients navigate employment matters with practical and strategic legal solutions.</p>",
    email: null,
    officeSlug: null,
    sortOrder: 4,
    practiceAreaSlugs: ["litigation", "corporate-commercial-law"],
  },
  {
    slug: "valerie-mboya",
    name: "Valerie Mboya",
    title: "Associate Advocate",
    tier: "associate",
    credentials: null,
    bioHtml:
      "<p>Valerie Mboya is an Advocate of the High Court of Kenya admitted to the Bar in June 2023. She holds a Bachelor of Laws (LL.B) (Hons) from the Catholic University of Eastern Africa and a Postgraduate Diploma in Law from the Kenya School of Law.</p><p>Valerie is a legal practitioner with a broad-based practice and extensive experience in civil and commercial litigation, insurance law, employment law, family law, estate planning, procurement law, intellectual property, and admiralty and maritime law. She advises and represents corporate clients, insurers, financial institutions, public entities, and private individuals in a broad range of contentious and advisory matters. Her practice includes representation before the superior courts, subordinate courts, specialized tribunals, and other quasi-judicial bodies across Kenya.</p><p>She combines careful legal analysis with a practical understanding of her clients' commercial and personal objectives. Her approach is grounded in professionalism, integrity, responsiveness, and the pursuit of timely and effective legal solutions.</p><h3>Areas of Practice</h3><ul><li>emerging and evolving areas of law: Including ESG, climate change litigation, legal technology, data protection, and the regulatory frameworks shaping businesses and institutions.</li><li>Litigation: Insurance, employment and labour related matters, family law, estate planning, procurement law, intellectual property, and admiralty and maritime law.</li></ul><p>She is committed to continuous professional development and to delivering innovative, strategic, and practical legal solutions that respond to the evolving needs of her clients.</p><p>Beyond her legal practice, Valerie is actively engaged in the wider legal profession.</p><h3>Professional Memberships</h3><ul><li>The East Africa Law Society (EALS) where she serves in the Young Lawyers Committee</li><li>The Law Society of Kenya (LSK) where she serves as Environment and Climate Committee</li><li>The Mombasa Law Society (MLS) serving in the IT and Tech Committee</li></ul><p>Through these engagements, she contributes to initiatives relating to young lawyers' professional development, environmental and climate justice, and legal technology and innovation.</p>",
    email: null,
    officeSlug: null,
    sortOrder: 5,
    practiceAreaSlugs: ["litigation", "intellectual-property-law"],
  },
  {
    slug: "yvonne-omollo",
    name: "Yvonne A. Omollo",
    title: "Advocate, Litigation and Dispute Resolution",
    tier: "associate",
    credentials: "LLB, Moi University; Postgraduate Diploma in Law, Kenya School of Law; Advocate of the High Court of Kenya",
    bioHtml:
      "<p>Yvonne A. Omollo is an Advocate of the High Court of Kenya with extensive experience in litigation, dispute resolution and legal advisory services. She holds a Bachelor of Laws (LLB) degree from Moi University and a Postgraduate Diploma in Law from the Kenya School of Law.</p><p>Yvonne has developed substantial experience in civil and commercial litigation, with particular expertise in insurance law, debt recovery, contractual disputes, employment disputes and regulatory matters.</p><p>She has represented corporate entities, insurance companies and individual clients in complex legal disputes, consistently approaching each matter with diligence, strategic thinking and a strong appreciation of clients' commercial and legal interests.</p><p>Beyond litigation, Yvonne has experience in commercial transactions, contract negotiation and drafting, regulatory compliance and general corporate advisory. She is committed to delivering practical, commercially sound and solution-oriented legal services. She also takes an active interest in mentoring junior legal practitioners and promoting teamwork and professional development.</p>",
    email: null,
    officeSlug: null,
    sortOrder: 6,
    practiceAreaSlugs: ["litigation", "corporate-commercial-law"],
  },

  // --- Management & Support Staff ---
  { slug: "lucky-kaingu-kangwangu", name: "Lucky Kaingu Kangwangu", title: "Office Manager / Accountant", tier: "staff", credentials: null, bioHtml: null, email: null, officeSlug: null, sortOrder: 1, practiceAreaSlugs: [] },
  { slug: "john-mwanzia-mutambuki", name: "John Mwanzia Mutambuki", title: "Staff Manager", tier: "staff", credentials: null, bioHtml: null, email: null, officeSlug: null, sortOrder: 2, practiceAreaSlugs: [] },
  { slug: "beatrice-kariuki-ruguru", name: "Beatrice Kariuki Ruguru", title: "Secretary", tier: "staff", credentials: null, bioHtml: null, email: null, officeSlug: null, sortOrder: 3, practiceAreaSlugs: [] },
  { slug: "emily-shitoko", name: "Emily Shitoko", title: "Office Messenger", tier: "staff", credentials: null, bioHtml: null, email: null, officeSlug: null, sortOrder: 4, practiceAreaSlugs: [] },
  { slug: "alfred-soita", name: "Alfred Soita", title: "Senior Clerk", tier: "staff", credentials: null, bioHtml: null, email: null, officeSlug: null, sortOrder: 5, practiceAreaSlugs: [] },
  { slug: "nicholas-baraza", name: "Nicholas Baraza", title: "Nairobi Office Accounts Manager", tier: "staff", credentials: null, bioHtml: null, email: null, officeSlug: "nairobi", sortOrder: 6, practiceAreaSlugs: [] },
  { slug: "sally-chepkemboi", name: "Sally Chepkemboi", title: "Secretary", tier: "staff", credentials: null, bioHtml: null, email: null, officeSlug: null, sortOrder: 7, practiceAreaSlugs: [] },
  { slug: "evana-adema-ambeni-mukonjero", name: "Evana Adema Ambeni Mukonjero", title: "Secretary", tier: "staff", credentials: null, bioHtml: null, email: null, officeSlug: null, sortOrder: 8, practiceAreaSlugs: [] },
  { slug: "hellen-akoth-omollo", name: "Hellen Akoth Omollo", title: "Secretary", tier: "staff", credentials: null, bioHtml: null, email: null, officeSlug: null, sortOrder: 9, practiceAreaSlugs: [] },
  { slug: "irene-nakiete-kihara", name: "Irene Nakiete Kihara", title: "Receptionist", tier: "staff", credentials: null, bioHtml: null, email: null, officeSlug: null, sortOrder: 10, practiceAreaSlugs: [] },
  { slug: "maurice-ochieng-odongo", name: "Maurice Ochieng Odongo", title: "Senior Clerk", tier: "staff", credentials: null, bioHtml: null, email: null, officeSlug: null, sortOrder: 11, practiceAreaSlugs: [] },
  { slug: "nelson-mwachambi-nyiro", name: "Nelson Mwachambi Nyiro", title: "Senior Clerk", tier: "staff", credentials: null, bioHtml: null, email: null, officeSlug: null, sortOrder: 12, practiceAreaSlugs: [] },
  { slug: "roselyne-alwar", name: "Roselyne Alwar", title: "Senior Secretary", tier: "staff", credentials: null, bioHtml: null, email: null, officeSlug: "mombasa", sortOrder: 13, practiceAreaSlugs: [] },
  { slug: "ruth-ndunge-matheka", name: "Ruth Ndunge Matheka", title: "Messenger", tier: "staff", credentials: null, bioHtml: null, email: null, officeSlug: null, sortOrder: 14, practiceAreaSlugs: [] },
  { slug: "sylvia-rebecca-gombe-ndeleko", name: "Sylvia Rebecca Gombe Ndeleko", title: "Senior Secretary", tier: "staff", credentials: null, bioHtml: null, email: null, officeSlug: null, sortOrder: 15, practiceAreaSlugs: [] },
  { slug: "everline-chimau", name: "Everline Chimau", title: "Secretary", tier: "staff", credentials: null, bioHtml: null, email: null, officeSlug: "nairobi", sortOrder: 16, practiceAreaSlugs: [] },
  { slug: "kevin", name: "Kevin", title: "Clerk", tier: "staff", credentials: null, bioHtml: null, email: null, officeSlug: null, sortOrder: 17, practiceAreaSlugs: [] },
  { slug: "rose-nairobi", name: "Rose", title: "Secretary", tier: "staff", credentials: null, bioHtml: null, email: null, officeSlug: "nairobi", sortOrder: 18, practiceAreaSlugs: [] },
];
