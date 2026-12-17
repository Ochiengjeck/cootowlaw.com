// One-off insert for 3 new Founding Partners supplied with names only (no
// bios/credentials/photos yet — the public pages fall back to a ScaleIcon
// placeholder for attorneys with no photo). Run once; re-running would insert
// duplicates, so it guards against that by checking for an existing slug first.
//
// Run with: npx tsx --env-file=.env.local scripts/add-founding-partners.ts
//
// Like update-partners.ts, this can't import src/lib/data/*.ts (those files
// import "server-only", which only resolves inside the Next.js build), so it
// talks to the db directly, mirroring createAttorney()'s logic.
import { randomUUID } from "node:crypto";
import { eq } from "drizzle-orm";
import { db } from "../src/lib/db";
import { attorneys } from "../src/lib/db/schema";

const NEW_PARTNERS = [
  { slug: "pamela-tutui", name: "Pamela Tutui", sortOrder: 6 },
  { slug: "wafula-chebukati", name: "Wafula Chebukati", sortOrder: 7 },
  { slug: "eric-ogolla", name: "Hon. Justice Eric Ogolla", sortOrder: 8 },
];

async function main() {
  console.log("Adding founding partners…");

  for (const partner of NEW_PARTNERS) {
    const existing = await db.select().from(attorneys).where(eq(attorneys.slug, partner.slug)).limit(1);
    if (existing.length > 0) {
      console.log(`  - ${partner.slug}: already exists, skipping`);
      continue;
    }

    await db.insert(attorneys).values({
      id: randomUUID(),
      slug: partner.slug,
      name: partner.name,
      title: "Founding Partner",
      tier: "partner",
      bioHtml: null,
      credentials: null,
      email: null,
      phone: null,
      officeId: null,
      photoId: null,
      sortOrder: partner.sortOrder,
      isActive: true,
    });
    console.log(`  ✓ ${partner.slug}: inserted`);
  }

  console.log("Done.");
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(() => process.exit(0));
