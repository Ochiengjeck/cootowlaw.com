// One-off, idempotent update for 5 existing partner records (new photos + enriched
// bios/credentials/email, drawn from the firm-supplied profile docs in
// public/downloads/). Touches ONLY these 5 attorneys rows, their practice-area join
// rows, and 5 new media rows — no table truncation, unlike `npm run seed`.
//
// Run with: npx tsx --env-file=.env.local scripts/update-partners.ts
//
// Note: this runs outside the Next.js server process, so it cannot call
// next/cache's updateTag() meaningfully, and — like the existing seed.ts /
// seed-media.ts scripts — it can't import src/lib/data/*.ts either, since those
// files import the "server-only" package, which only resolves inside the Next.js
// build. Mirrors createMedia()/updateAttorney()'s logic directly via db calls
// instead, same as the existing seed scripts do.
//
// Photos are wired as local "/images/team/*.jpeg" paths (same as every other
// attorney photo via seed-media.ts), not uploaded to Vercel Blob — BLOB_READ_WRITE_TOKEN
// isn't configured in this environment, and local-path media rows are already the
// established pattern for every other attorney headshot on this site.
//
// After running this script, open /admin/attorneys and re-save each of the 5
// partners (no field changes needed) to bust the "use cache" data for
// getAttorneys()/getAttorneyBySlug().
import { randomUUID } from "node:crypto";
import { eq, inArray } from "drizzle-orm";
import { db } from "../src/lib/db";
import { attorneys, attorneyPracticeAreas, practiceAreas, offices, media } from "../src/lib/db/schema";

type Partner = {
  slug: string;
  title: string;
  email: string;
  bioHtml: string;
  credentials: string;
  practiceAreaSlugs: string[];
  officeSlug?: "nairobi";
};

const PARTNERS: Partner[] = [
  {
    slug: "patrick-ochwa",
    title: "Founding Partner & Partner in Charge, Nairobi Office",
    email: "ochwa@cootowlaw.com",
    credentials:
      "LL.B (Hons), University of Nairobi (1987–1990); Diploma in Law, Kenya School of Law (1990–91); Advocate of the High Court of Kenya (admitted 1992); Certificate in Basic ADR Techniques, California State University, Sacramento (2005); Member, Law Society of Kenya & East African Law Society; Member, Kenya Maritime Law Association",
    bioHtml:
      "<p>Patrick Okoth Ochwa is a Founding Partner of Cootow &amp; Associates Advocates and Partner in Charge of the firm's Nairobi Office. An Advocate of the High Court of Kenya with over 30 years in practice, he began his career at J.W. Kagwe &amp; Co. Advocates in Mombasa in 1992, rising to Senior Associate and Head of Litigation. In 1998 he co-founded Ogola &amp; Ochwa Advocates before becoming a Founding Partner of Cootow &amp; Associates in 2006. He served as the firm's Managing Partner and Chief Executive Officer from 2011 to 2015, and has led the Nairobi Office since 2016.</p><p>Patrick's practice spans litigation and dispute resolution (civil, criminal, and alternative dispute resolution matters), conveyancing and real estate — including title conversion and registration under the Ardhisasa system, and mortgages — commercial and corporate contracts, employment and labour law, and mining and maritime law.</p><h3>Notable Matters &amp; Experience</h3><ul><li>Lead counsel on the Base Titanium (formerly Tiomin) mining project in Kwale (1999–2004), acting for the Kwale District Land Resettlement Committee in the resettlement of more than 500 squatter families across 3,000+ households under a programme valued at over KSh 3.5 billion, including pro bono work in the Ramisi Settlement Scheme.</li><li>Member of the Task Force on Judicial Reforms (2009).</li><li>Convener and later Chairman of the Law Society of Kenya's Development &amp; Investment Committee (2020–2022).</li><li>Contributed to drafting Kenya's Maritime Law Rules and Regulations under a World Bank-funded programme for the Ministry of Transport.</li></ul>",
    practiceAreaSlugs: ["conveyancing-real-estate", "litigation", "corporate-commercial-law"],
    officeSlug: "nairobi",
  },
  {
    slug: "samuel-ouma",
    title: "Managing Partner & Head of Litigation, Criminal and Probate Division",
    email: "ouma@cootowlaw.com",
    credentials:
      "LL.B (Hons), University of Nairobi (1990); Diploma in Law, Kenya School of Law; Advocate of the High Court of Kenya (admitted 1991); Certified Public Secretary; Member, Chartered Institute of Arbitrators; Member, Law Society of Kenya & East African Law Society",
    bioHtml:
      "<p>Samuel Shadrack Ouma is the firm's Managing Partner and a Founder Member of Cootow &amp; Associates Advocates. He holds an LL.B from the University of Nairobi (1990) and was admitted to the Roll of Advocates in 1991, with over 30 years of practice. He is a Certified Public Secretary and a member of the Chartered Institute of Arbitrators.</p><p>Samuel heads the firm's Litigation, Criminal and Probate Division, and also leads its Family Law, Succession &amp; Children Division. His practice covers family law and succession (including probate and estate administration), children's rights, criminal law, banking and security documentation, and property and debt recovery.</p><h3>Notable Matters &amp; Experience</h3><ul><li>Secretary General and Disciplinary Committee member, Law Society of Kenya – Mombasa Chapter (2006–2009).</li><li>Commissioner, Advocates Complaints Commission (2019–2022).</li><li>Extensive pro bono child-rights work in Kwale, Kilifi, Mwingi, and Tana River counties, including work with The CRADLE – The Children's Foundation, for whom he continues to act as a pro bono lawyer.</li><li>Chairman, Board of Governors, Maweni Mixed Secondary School; Board of Governors member, Tudor Day Secondary School and St. Lwanga Secondary School.</li><li>Chairman of the Mombasa Sports Club (2016–2017) and Vice President of the Rotary Club of Mombasa (2006–2007).</li></ul>",
    practiceAreaSlugs: ["litigation", "asset-tracing-recoveries"],
  },
  {
    slug: "job-weloba",
    title: "Founding Partner",
    email: "weloba@cootowlaw.com",
    credentials:
      "LL.B (Hons), University of Nairobi (1991); Diploma in Law, Kenya School of Law; MBA (Business Strategic & Project Management), JKUAT; Advocate of the High Court of Kenya (admitted 1993); Certified Public Secretary and Notary Public; Registered Patent Agent; Member, Chartered Institute of Arbitrators (London)",
    bioHtml:
      "<p>Job Juma Weloba is a Founding Partner of Cootow &amp; Associates Advocates. He holds an LL.B from the University of Nairobi (1991) and an MBA in Business Strategic and Project Management from JKUAT, and was admitted to the Roll of Advocates in 1993. He is a Certified Public Secretary, an Accredited Governance Auditor, a Notary Public, a registered patent agent, and a practising arbitrator and member of the Chartered Institute of Arbitrators (London). He served as the firm's Managing Partner from 2016 to June 2026.</p><p>His practice covers corporate and commercial law — including mergers and cross-border share acquisitions — intellectual property (patents, trademarks, and copyright), arbitration and alternative dispute resolution, company secretarial and governance work, administrative and management law, election petitions, and legal research and policy.</p><h3>Notable Matters &amp; Experience</h3><ul><li>Headed the firm's Commercial Law, Patents &amp; IP, and ADR Division.</li><li>Appointed to the Intellectual Property Tribunal at the Kenya Industrial Property Institute (2011, three-year term).</li><li>Served on the Law Society of Kenya Council (2005–2007).</li><li>Conducted intellectual-property research in Africa commissioned by Pfizer International, and contributed to World Bank-funded research on maritime law rules and regulations.</li><li>Chairman of the Mombasa Sports Club (2002–2004) and Chairman of the Rotary Club of Kilindini (2001).</li></ul>",
    practiceAreaSlugs: ["arbitration", "corporate-commercial-law", "intellectual-property-law"],
  },
  {
    slug: "augustus-wafula",
    title: "Partner & Lead Advocate, Head of Litigation Department",
    email: "wafula@cootowlaw.com",
    credentials:
      "LL.B (Hons), Second Class Upper Division, University of Nairobi (2007); Post-Graduate Diploma in Law, Kenya School of Law; LL.M, University of Nairobi; PhD in Law, University of Nairobi (in progress); Advocate of the High Court of Kenya (admitted 2010); Member, Law Society of Kenya & East African Law Society",
    bioHtml:
      "<p>Augustus Khisa Wafula is a Partner and Lead Advocate at Cootow &amp; Associates Advocates, and Head of the firm's Litigation Department. He joined the firm in 2009 as a pupil, was admitted to the Roll of Advocates in 2010, and became a Partner in September 2017.</p><p>His practice covers land and environment disputes, constitutional and administrative law, commercial litigation and arbitration, public procurement, employment and labour law, and appellate practice from the Magistrates' Courts through to the Supreme Court. He also trains and mentors the firm's interns and pupils, and previously served as a Legal Officer at Roadtainers Limited.</p><h3>Notable Matters &amp; Experience</h3><ul><li>Authored landmark briefs before the Supreme Court of Kenya.</li><li>Acted for state corporations and public bodies in land, procurement, contractual, and constitutional disputes.</li><li>Handled Court of Appeal and Supreme Court appeals in high-value commercial disputes.</li><li>Contested title, trespass, fraudulent transfer, and adverse possession claims, together with contempt proceedings, execution disputes, and taxation references.</li></ul>",
    practiceAreaSlugs: ["litigation", "arbitration"],
  },
  {
    slug: "eva-wangui-kahiti",
    title: "Partner & Litigation Department Lead, Nairobi Office",
    email: "kahiti@cootowlaw.com",
    credentials:
      "LL.B (Hons), Catholic University of Eastern Africa (2009); Postgraduate Diploma in Law, Kenya School of Law; Advocate of the High Court of Kenya (admitted 20 December 2011); Certified Professional Mediator; Member, Law Society of Kenya, East African Law Society & FIDA Kenya",
    bioHtml:
      "<p>Eva Wangui Kahiti is a Partner and Lead of the Litigation Department at the firm's Nairobi Office. A graduate of the Catholic University of Eastern Africa, she was admitted to the Roll of Advocates on 20 December 2011 and has over 15 years of practice experience. She is also a certified professional mediator.</p><p>Eva joined the firm in 2011 as a pupil and legal assistant, progressed to Senior Associate, and became a Partner in February 2021. Her practice covers commercial law and litigation — including election disputes, constitutional petitions, commercial disputes, public procurement and anti-corruption matters, civil and criminal litigation, employment and labour, medical claims, and insurance law — together with mediation and arbitration, and family law and children's rights.</p><h3>Notable Matters &amp; Experience</h3><ul><li>Represented the Independent Electoral and Boundaries Commission (IEBC) in defending election results from Gubernatorial to Member of Parliament level across Migori, Kakamega, Kisii, and Bungoma counties, including <em>George Mbogo Ochilo Ayacko v Independent Electoral &amp; Boundaries Commission &amp; 2 others</em>, Election Petition Appeal No. 18 of 2018; [2018] KECA 434 (KLR) (Kisumu, 27 July 2018).</li><li>Represented a client facing 26 counts of unlawful acquisition of public property in an anti-corruption matter, securing judicial adoption of a negotiated plea agreement under which all charges were withdrawn.</li></ul>",
    practiceAreaSlugs: ["litigation", "arbitration", "corporate-commercial-law"],
    officeSlug: "nairobi",
  },
];

async function main() {
  console.log("Updating partner profiles…");

  const neededSlugs = [...new Set(PARTNERS.flatMap((p) => p.practiceAreaSlugs))];
  const practiceAreaRows = await db
    .select({ id: practiceAreas.id, slug: practiceAreas.slug })
    .from(practiceAreas)
    .where(inArray(practiceAreas.slug, neededSlugs));
  const practiceAreaIdBySlug = new Map(practiceAreaRows.map((r) => [r.slug, r.id]));

  const nairobiRows = await db.select().from(offices).where(eq(offices.slug, "nairobi")).limit(1);
  const nairobiOfficeId = nairobiRows[0]?.id ?? null;

  for (const partner of PARTNERS) {
    const existingRows = await db.select().from(attorneys).where(eq(attorneys.slug, partner.slug)).limit(1);
    const existing = existingRows[0];
    if (!existing) {
      console.error(`  ✗ ${partner.slug}: no existing attorney row found — skipping`);
      continue;
    }

    const photoId = randomUUID();
    const photoUrl = `/images/team/${partner.slug}.jpeg`;
    await db.insert(media).values({ id: photoId, url: photoUrl, alt: `${existing.name} portrait` });

    const practiceAreaIds = partner.practiceAreaSlugs
      .map((slug) => practiceAreaIdBySlug.get(slug))
      .filter((id): id is string => Boolean(id));

    await db
      .update(attorneys)
      .set({
        title: partner.title,
        bioHtml: partner.bioHtml,
        credentials: partner.credentials,
        email: partner.email,
        officeId: partner.officeSlug ? nairobiOfficeId : existing.officeId,
        photoId,
        updatedAt: new Date(),
      })
      .where(eq(attorneys.id, existing.id));

    await db.delete(attorneyPracticeAreas).where(eq(attorneyPracticeAreas.attorneyId, existing.id));
    if (practiceAreaIds.length > 0) {
      await db
        .insert(attorneyPracticeAreas)
        .values(practiceAreaIds.map((practiceAreaId) => ({ attorneyId: existing.id, practiceAreaId })));
    }

    console.log(`  ✓ ${partner.slug}: photo -> ${photoUrl}, ${practiceAreaIds.length} practice area(s) applied`);
  }

  console.log("Done.");
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(() => process.exit(0));
