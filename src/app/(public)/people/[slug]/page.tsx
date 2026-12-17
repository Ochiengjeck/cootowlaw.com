import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAttorneyBySlug, getAttorneys } from "@/lib/data/attorneys";
import { Reveal } from "@/components/ui/reveal";
import { CheckIcon, MailIcon, ScaleIcon } from "@/lib/icons";
import { attorneyPhotoStyle } from "@/lib/attorney-photo-position";

const TIER_LABEL: Record<string, string> = {
  partner: "Partner",
  associate: "Associate",
  staff: "Staff",
};

export async function generateStaticParams() {
  const attorneys = await getAttorneys();
  return attorneys.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const attorney = await getAttorneyBySlug(slug);
  return { title: attorney?.name ?? "Our People" };
}

export default async function AttorneyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const attorney = await getAttorneyBySlug(slug);
  if (!attorney) notFound();

  return (
    <div className="bg-purple-700">
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <Reveal>
          <Link
            href="/people"
            className="text-xs font-semibold uppercase tracking-wider text-white/80 hover:text-gold-400"
          >
            &larr; All People
          </Link>
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-gold-400">
              {TIER_LABEL[attorney.tier]}
            </p>
            <h1 className="mt-1 font-serif text-3xl font-semibold text-white sm:text-4xl">
              {attorney.name}
            </h1>
            <p className="mt-1 text-white/80">{attorney.title}</p>
            {attorney.office && <p className="mt-1 text-sm text-white/70">{attorney.office.name}</p>}
            {attorney.email && (
              <a
                href={`mailto:${attorney.email}`}
                className="mt-3 inline-flex items-center gap-2 rounded-full border border-border bg-white px-4 py-2 text-sm text-charcoal transition-colors hover:border-purple-500 hover:text-purple-600"
              >
                <MailIcon className="h-4 w-4 text-purple-600" />
                {attorney.email}
              </a>
            )}
          </div>
        </Reveal>

        <Reveal delay={140}>
          <div className="mt-10">
            {attorney.photo ? (
              <div className="relative float-left mr-6 mb-4 aspect-[4/5] w-56 shrink-0 overflow-hidden rounded-2xl bg-muted sm:w-72 md:w-80 lg:w-96">
                <Image
                  src={attorney.photo.url}
                  alt={attorney.photo.alt || attorney.name}
                  fill
                  sizes="(min-width: 1024px) 384px, (min-width: 768px) 320px, (min-width: 640px) 288px, 224px"
                  quality={90}
                  style={attorneyPhotoStyle(attorney.slug)}
                  className="object-cover"
                />
              </div>
            ) : (
              <div className="relative float-left mr-6 mb-4 flex aspect-[4/5] w-56 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-purple-50 sm:w-72 md:w-80 lg:w-96">
                <ScaleIcon className="h-16 w-16 text-purple-300" />
              </div>
            )}
            {attorney.bioHtml && (
              <div
                id="background"
                className="rich-text on-dark"
                dangerouslySetInnerHTML={{ __html: attorney.bioHtml }}
              />
            )}
            <div className="clear-both" />
          </div>
        </Reveal>

        {attorney.credentials && (
          <Reveal delay={180}>
            <div id="credentials" className="mt-8 scroll-mt-20">
              <h2 className="font-serif text-lg font-semibold text-white">Credentials</h2>
              <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {attorney.credentials
                  .split(";")
                  .map((item) => item.trim())
                  .filter(Boolean)
                  .map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 rounded-xl border border-border bg-white px-4 py-3 text-sm leading-snug text-charcoal"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-purple-50 text-purple-600">
                        <CheckIcon className="h-3 w-3" />
                      </span>
                      {item}
                    </li>
                  ))}
              </ul>
            </div>
          </Reveal>
        )}

        {attorney.practiceAreas.length > 0 && (
          <Reveal delay={220}>
            <div id="practice-areas" className="mt-8 scroll-mt-20">
              <h2 className="font-serif text-lg font-semibold text-white">Practice Areas</h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {attorney.practiceAreas.map((pa) => (
                  <Link
                    key={pa.id}
                    href={`/practices/${pa.slug}`}
                    className="rounded-full border border-purple-500/20 bg-purple-50 px-4 py-2 text-sm text-purple-700 transition-colors hover:bg-purple-500 hover:text-white"
                  >
                    {pa.name}
                  </Link>
                ))}
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </div>
  );
}
