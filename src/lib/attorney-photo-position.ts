import type { CSSProperties } from "react";

// Horizontal focal-point overrides for attorney headshots whose subject isn't
// centered in the source photo — plain object-fit:cover (which crops from the
// center) would otherwise cut the person out of frame in a narrower portrait box.
// Value is the horizontal "object-position" percentage; omitted slugs use the
// CSS default (centered), which already frames those photos correctly.
const attorneyPhotoFocalX: Record<string, number> = {
  "patrick-ochwa": 80,
  "job-weloba": 90,
  "samuel-ouma": 85,
  "augustus-wafula": 85,
  "john-mwanzia-mutambuki": 39,
  "roselyne-alwar": 73,
};

// Every attorney headshot is docked to the top: cropping boxes across the site
// are wider/shorter than these portrait photos, and a centered crop (the CSS
// default) cuts into the top of the head. Anchoring to the top keeps the whole
// head in frame and crops from the bottom (chest/shoulders) instead, which is
// always harmless.
export function attorneyPhotoStyle(slug: string): CSSProperties {
  const x = attorneyPhotoFocalX[slug] ?? 50;
  return { objectPosition: `${x}% top` };
}
