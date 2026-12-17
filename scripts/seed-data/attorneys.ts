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
    name: "Patrick Ochwa",
    title: "Founding Partner & Partner in Charge, Nairobi Office",
    tier: "partner",
    credentials:
      "LL.B (Hons), University of Nairobi (1987–1990); Diploma in Law, Kenya School of Law (1990–91); Advocate of the High Court of Kenya (admitted 1992); Certificate in Basic ADR Techniques, California State University, Sacramento (2005); Member, Law Society of Kenya & East African Law Society; Member, Kenya Maritime Law Association",
    bioHtml:
      "<p>Patrick Okoth Ochwa is a Founding Partner of Cootow &amp; Associates Advocates and Partner in Charge of the firm's Nairobi Office. An Advocate of the High Court of Kenya with over 30 years in practice, he began his career at J.W. Kagwe &amp; Co. Advocates in Mombasa in 1992, rising to Senior Associate and Head of Litigation. In 1998 he co-founded Ogola &amp; Ochwa Advocates before becoming a Founding Partner of Cootow &amp; Associates in 2006. He served as the firm's Managing Partner and Chief Executive Officer from 2011 to 2015, and has led the Nairobi Office since 2016.</p><p>Patrick's practice spans litigation and dispute resolution (civil, criminal, and alternative dispute resolution matters), conveyancing and real estate — including title conversion and registration under the Ardhisasa system, and mortgages — commercial and corporate contracts, employment and labour law, and mining and maritime law.</p><h3>Notable Matters &amp; Experience</h3><ul><li>Lead counsel on the Base Titanium (formerly Tiomin) mining project in Kwale (1999–2004), acting for the Kwale District Land Resettlement Committee in the resettlement of more than 500 squatter families across 3,000+ households under a programme valued at over KSh 3.5 billion, including pro bono work in the Ramisi Settlement Scheme.</li><li>Member of the Task Force on Judicial Reforms (2009).</li><li>Convener and later Chairman of the Law Society of Kenya's Development &amp; Investment Committee (2020–2022).</li><li>Contributed to drafting Kenya's Maritime Law Rules and Regulations under a World Bank-funded programme for the Ministry of Transport.</li></ul>",
    email: "ochwa@cootowlaw.com",
    officeSlug: "nairobi",
    sortOrder: 2,
    practiceAreaSlugs: ["conveyancing-real-estate", "litigation", "corporate-commercial-law"],
  },
  {
    slug: "samuel-ouma",
    name: "Samuel Ouma",
    title: "Managing Partner & Head of Litigation, Criminal and Probate Division",
    tier: "partner",
    credentials:
      "LL.B (Hons), University of Nairobi (1990); Diploma in Law, Kenya School of Law; Advocate of the High Court of Kenya (admitted 1991); Certified Public Secretary; Member, Chartered Institute of Arbitrators; Member, Law Society of Kenya & East African Law Society",
    bioHtml:
      "<p>Samuel Shadrack Ouma is the firm's Managing Partner and a Founder Member of Cootow &amp; Associates Advocates. He holds an LL.B from the University of Nairobi (1990) and was admitted to the Roll of Advocates in 1991, with over 30 years of practice. He is a Certified Public Secretary and a member of the Chartered Institute of Arbitrators.</p><p>Samuel heads the firm's Litigation, Criminal and Probate Division, and also leads its Family Law, Succession &amp; Children Division. His practice covers family law and succession (including probate and estate administration), children's rights, criminal law, banking and security documentation, and property and debt recovery.</p><h3>Notable Matters &amp; Experience</h3><ul><li>Secretary General and Disciplinary Committee member, Law Society of Kenya – Mombasa Chapter (2006–2009).</li><li>Commissioner, Advocates Complaints Commission (2019–2022).</li><li>Extensive pro bono child-rights work in Kwale, Kilifi, Mwingi, and Tana River counties, including work with The CRADLE – The Children's Foundation, for whom he continues to act as a pro bono lawyer.</li><li>Chairman, Board of Governors, Maweni Mixed Secondary School; Board of Governors member, Tudor Day Secondary School and St. Lwanga Secondary School.</li><li>Chairman of the Mombasa Sports Club (2016–2017) and Vice President of the Rotary Club of Mombasa (2006–2007).</li></ul>",
    email: "ouma@cootowlaw.com",
    officeSlug: null,
    sortOrder: 1,
    practiceAreaSlugs: ["litigation", "asset-tracing-recoveries"],
  },
  {
    slug: "job-weloba",
    name: "Job Weloba",
    title: "Founding Partner",
    tier: "partner",
    credentials:
      "LL.B (Hons), University of Nairobi (1991); Diploma in Law, Kenya School of Law; MBA (Business Strategic & Project Management), JKUAT; Advocate of the High Court of Kenya (admitted 1993); Certified Public Secretary and Notary Public; Registered Patent Agent; Member, Chartered Institute of Arbitrators (London)",
    bioHtml:
      "<p>Job Juma Weloba is a Founding Partner of Cootow &amp; Associates Advocates. He holds an LL.B from the University of Nairobi (1991) and an MBA in Business Strategic and Project Management from JKUAT, and was admitted to the Roll of Advocates in 1993. He is a Certified Public Secretary, an Accredited Governance Auditor, a Notary Public, a registered patent agent, and a practising arbitrator and member of the Chartered Institute of Arbitrators (London). He served as the firm's Managing Partner from 2016 to June 2026.</p><p>His practice covers corporate and commercial law — including mergers and cross-border share acquisitions — intellectual property (patents, trademarks, and copyright), arbitration and alternative dispute resolution, company secretarial and governance work, administrative and management law, election petitions, and legal research and policy.</p><h3>Notable Matters &amp; Experience</h3><ul><li>Headed the firm's Commercial Law, Patents &amp; IP, and ADR Division.</li><li>Appointed to the Intellectual Property Tribunal at the Kenya Industrial Property Institute (2011, three-year term).</li><li>Served on the Law Society of Kenya Council (2005–2007).</li><li>Conducted intellectual-property research in Africa commissioned by Pfizer International, and contributed to World Bank-funded research on maritime law rules and regulations.</li><li>Chairman of the Mombasa Sports Club (2002–2004) and Chairman of the Rotary Club of Kilindini (2001).</li></ul>",
    email: "weloba@cootowlaw.com",
    officeSlug: null,
    sortOrder: 3,
    practiceAreaSlugs: ["arbitration", "corporate-commercial-law", "intellectual-property-law"],
  },
  {
    slug: "augustus-wafula",
    name: "Augustus Wafula",
    title: "Partner & Lead Advocate, Head of Litigation Department",
    tier: "partner",
    credentials:
      "LL.B (Hons), Second Class Upper Division, University of Nairobi (2007); Post-Graduate Diploma in Law, Kenya School of Law; LL.M, University of Nairobi; PhD in Law, University of Nairobi (in progress); Advocate of the High Court of Kenya (admitted 2010); Member, Law Society of Kenya & East African Law Society",
    bioHtml:
      "<p>Augustus Khisa Wafula is a Partner and Lead Advocate at Cootow &amp; Associates Advocates, and Head of the firm's Litigation Department. He joined the firm in 2009 as a pupil, was admitted to the Roll of Advocates in 2010, and became a Partner in September 2017.</p><p>His practice covers land and environment disputes, constitutional and administrative law, commercial litigation and arbitration, public procurement, employment and labour law, and appellate practice from the Magistrates' Courts through to the Supreme Court. He also trains and mentors the firm's interns and pupils, and previously served as a Legal Officer at Roadtainers Limited.</p><h3>Notable Matters &amp; Experience</h3><ul><li>Authored landmark briefs before the Supreme Court of Kenya.</li><li>Acted for state corporations and public bodies in land, procurement, contractual, and constitutional disputes.</li><li>Handled Court of Appeal and Supreme Court appeals in high-value commercial disputes.</li><li>Contested title, trespass, fraudulent transfer, and adverse possession claims, together with contempt proceedings, execution disputes, and taxation references.</li></ul>",
    email: "wafula@cootowlaw.com",
    officeSlug: null,
    sortOrder: 4,
    practiceAreaSlugs: ["litigation", "arbitration"],
  },
  {
    slug: "eva-wangui-kahiti",
    name: "Eva Wangui Kahiti",
    title: "Partner & Litigation Department Lead, Nairobi Office",
    tier: "partner",
    credentials:
      "LL.B (Hons), Catholic University of Eastern Africa (2009); Postgraduate Diploma in Law, Kenya School of Law; Advocate of the High Court of Kenya (admitted 20 December 2011); Certified Professional Mediator; Member, Law Society of Kenya, East African Law Society & FIDA Kenya",
    bioHtml:
      "<p>Eva Wangui Kahiti is a Partner and Lead of the Litigation Department at the firm's Nairobi Office. A graduate of the Catholic University of Eastern Africa, she was admitted to the Roll of Advocates on 20 December 2011 and has over 15 years of practice experience. She is also a certified professional mediator.</p><p>Eva joined the firm in 2011 as a pupil and legal assistant, progressed to Senior Associate, and became a Partner in February 2021. Her practice covers commercial law and litigation — including election disputes, constitutional petitions, commercial disputes, public procurement and anti-corruption matters, civil and criminal litigation, employment and labour, medical claims, and insurance law — together with mediation and arbitration, and family law and children's rights.</p><h3>Notable Matters &amp; Experience</h3><ul><li>Represented the Independent Electoral and Boundaries Commission (IEBC) in defending election results from Gubernatorial to Member of Parliament level across Migori, Kakamega, Kisii, and Bungoma counties, including <em>George Mbogo Ochilo Ayacko v Independent Electoral &amp; Boundaries Commission &amp; 2 others</em>, Election Petition Appeal No. 18 of 2018; [2018] KECA 434 (KLR) (Kisumu, 27 July 2018).</li><li>Represented a client facing 26 counts of unlawful acquisition of public property in an anti-corruption matter, securing judicial adoption of a negotiated plea agreement under which all charges were withdrawn.</li></ul>",
    email: "kahiti@cootowlaw.com",
    officeSlug: "nairobi",
    sortOrder: 5,
    practiceAreaSlugs: ["litigation", "arbitration", "corporate-commercial-law"],
  },

  // --- Associates ---
  {
    slug: "faith-sulwe",
    name: "Faith Sulwe",
    title: "Senior Associate",
    tier: "associate",
    credentials:
      "LLB, University of Nairobi (2014); Master's in International Maritime Law, IMO-International Maritime Law Institute (Malta); currently pursuing a PhD in Law, University of Nairobi; Advocate of the High Court of Kenya (admitted 2017)",
    bioHtml:
      "<p>Faith's practice covers Maritime Law, Mergers &amp; Acquisitions, Corporate Commercial matters, Real Estate &amp; Property, Due Diligence, and Environment &amp; Conservation.</p>",
    email: null,
    officeSlug: null,
    sortOrder: 1,
    practiceAreaSlugs: ["corporate-commercial-law"],
  },
  {
    slug: "lenin-awino",
    name: "Lenin Owuor Awino",
    title: "Senior Associate, Dispute Resolution",
    tier: "associate",
    credentials: "LLB, Kenyatta University; Postgraduate Diploma in Law, Kenya School of Law",
    bioHtml:
      "<p>Lenin's practice covers dispute resolution, insurance litigation, banking and commercial litigation, defamation, and employment and labour disputes. He successfully defended a commercial bank against a KES 200 million constructive-dismissal claim at the Employment and Labour Relations Court, which was fully dismissed.</p>",
    email: null,
    officeSlug: null,
    sortOrder: 2,
    practiceAreaSlugs: ["litigation"],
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
    credentials: "Advocate of the High Court of Kenya",
    bioHtml:
      "<p>Valerie (full name Mboya Valerie Mutheu) is a results-driven legal practitioner handling matters before the superior courts, subordinate courts, specialised tribunals, and quasi-judicial bodies across Kenya. Her practice covers civil and commercial litigation, insurance law, employment law, family law, estate planning, procurement law, intellectual property, and admiralty and maritime law. Her clients include corporate clients, insurers, financial institutions, public entities, and private individuals.</p>",
    email: null,
    officeSlug: null,
    sortOrder: 5,
    practiceAreaSlugs: ["litigation"],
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
  { slug: "roselyne-alwar", name: "Roselyne Alwar", title: "Senior Secretary", tier: "staff", credentials: null, bioHtml: null, email: null, officeSlug: null, sortOrder: 13, practiceAreaSlugs: [] },
  { slug: "ruth-ndunge-matheka", name: "Ruth Ndunge Matheka", title: "Messenger", tier: "staff", credentials: null, bioHtml: null, email: null, officeSlug: null, sortOrder: 14, practiceAreaSlugs: [] },
  { slug: "sylvia-rebecca-gombe-ndeleko", name: "Sylvia Rebecca Gombe Ndeleko", title: "Senior Secretary", tier: "staff", credentials: null, bioHtml: null, email: null, officeSlug: null, sortOrder: 15, practiceAreaSlugs: [] },
  { slug: "yvonne-omollo", name: "Yvonne Omollo", title: "Staff", tier: "staff", credentials: null, bioHtml: null, email: null, officeSlug: null, sortOrder: 16, practiceAreaSlugs: [] },
];
