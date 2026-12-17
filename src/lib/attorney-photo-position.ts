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

// Vertical focal-point overrides. These 5 partner photos are tightly cropped
// portraits (close to the head, little headroom above it) in boxes that are
// wider/shorter than the source photo, so a centered crop (the CSS default,
// 50%) cuts into the top of the head. A lower percentage shifts the visible
// window up — keeping the top of the photo and cropping from the bottom
// (chest/shoulders) instead, which is harmless.
const attorneyPhotoFocalY: Record<string, number> = {
  "patrick-ochwa": 15,
  "eva-wangui-kahiti": 15,
  "samuel-ouma": 20,
  "job-weloba": 20,
  "augustus-wafula": 20,
};

export function attorneyPhotoStyle(slug: string): CSSProperties | undefined {
  const x = attorneyPhotoFocalX[slug];
  const y = attorneyPhotoFocalY[slug];
  if (x === undefined && y === undefined) return undefined;
  return { objectPosition: `${x ?? 50}% ${y ?? 50}%` };
}
