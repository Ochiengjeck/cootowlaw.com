// One-off: adds 3 new staff members (Everline Chimau, Kevin, and a second
// "Rose" in the Nairobi office — distinct from Roselyne Alwar, who is based
// in Mombasa) with their supplied photos, and updates Roselyne Alwar's office
// (Mombasa) and photo. Linet is intentionally left out pending more details.
//
// Run with: npx tsx --env-file=.env.local scripts/add-staff.ts
//
// Like update-partners.ts, this can't import src/lib/data/*.ts (those files
// import "server-only", which only resolves inside the Next.js build), so it
// talks to the db directly.
import { randomUUID } from "node:crypto";
import { eq } from "drizzle-orm";
import { db } from "../src/lib/db";
import { attorneys, offices, media } from "../src/lib/db/schema";

const NEW_STAFF = [
  { slug: "everline-chimau", name: "Everline Chimau", title: "Secretary", officeSlug: "nairobi" as const, sortOrder: 16 },
  { slug: "kevin", name: "Kevin", title: "Clerk", officeSlug: null, sortOrder: 17 },
  { slug: "rose-nairobi", name: "Rose", title: "Secretary", officeSlug: "nairobi" as const, sortOrder: 18 },
];

async function photoIdFor(slug: string, name: string) {
  const id = randomUUID();
  await db.insert(media).values({ id, url: `/images/team/${slug}.jpeg`, alt: `${name} portrait` });
  return id;
}

async function main() {
  console.log("Adding new staff + updating Roselyne Alwar…");

  const officeRows = await db.select().from(offices);
  const officeIdBySlug = new Map(officeRows.map((o) => [o.slug, o.id]));

  for (const staff of NEW_STAFF) {
    const existing = await db.select().from(attorneys).where(eq(attorneys.slug, staff.slug)).limit(1);
    if (existing.length > 0) {
      console.log(`  - ${staff.slug}: already exists, skipping insert`);
      continue;
    }

    const photoId = await photoIdFor(staff.slug, staff.name);
    await db.insert(attorneys).values({
      id: randomUUID(),
      slug: staff.slug,
      name: staff.name,
      title: staff.title,
      tier: "staff",
      bioHtml: null,
      credentials: null,
      email: null,
      phone: null,
      officeId: staff.officeSlug ? (officeIdBySlug.get(staff.officeSlug) ?? null) : null,
      photoId,
      sortOrder: staff.sortOrder,
      isActive: true,
    });
    console.log(`  ✓ ${staff.slug}: inserted with photo`);
  }

  const roselyneRows = await db.select().from(attorneys).where(eq(attorneys.slug, "roselyne-alwar")).limit(1);
  const roselyne = roselyneRows[0];
  if (roselyne) {
    const photoId = await photoIdFor("roselyne-alwar", roselyne.name);
    await db
      .update(attorneys)
      .set({ officeId: officeIdBySlug.get("mombasa") ?? null, photoId, updatedAt: new Date() })
      .where(eq(attorneys.id, roselyne.id));
    console.log("  ✓ roselyne-alwar: office set to Mombasa, photo updated");
  } else {
    console.error("  ✗ roselyne-alwar: not found — skipping");
  }

  console.log("Done.");
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(() => process.exit(0));
