"use client";

import { useActionState, useState } from "react";
import type { SettingsFormState } from "./actions";
import type { CoreValue } from "@/lib/data/settings";
import { TextField, TextAreaField, NumberField } from "@/components/admin/form-fields";
import { RichTextField } from "@/components/admin/rich-text-field";
import { SubmitButton } from "@/components/admin/submit-button";
import { ImagePicker } from "@/components/admin/image-picker";
import {
  CogIcon,
  HomeIcon,
  DocumentIcon,
  PeopleIcon,
  BookOpenIcon,
  ChatBubbleIcon,
} from "@/lib/icons";
import type { ReactNode } from "react";

type Office = { slug: string; name: string };
type MediaItem = { id: string; url: string; alt: string };

type Props = {
  action: (state: SettingsFormState, formData: FormData) => Promise<SettingsFormState>;
  offices: Office[];
  mediaItems: MediaItem[];
  defaultValues: {
    firmName: string;
    tagline: string;
    foundedYear: number;
    aboutHtml: string;
    missionHtml: string;
    visionHtml: string | null;
    historyHtml: string | null;
    coreValues: CoreValue[];
    advocAfricaBlurb: string | null;
    staffingStats: Record<string, { associates: number; paralegals: number }> | null;
    socialLinks: Record<string, string>;
    logoId: string | null;
    homeHeroImageId: string | null;
    aboutHeroImageId: string | null;
    careersHtml: string | null;
    privacyPolicyHtml: string | null;
    termsOfServiceHtml: string | null;
    landmarkBriefsLabel: string | null;
    anniversaryHeadline: string | null;
    anniversarySubtext: string | null;
    anniversaryCaption: string | null;
    combinedExperienceText: string | null;
  };
};

function SettingsSection({
  icon,
  title,
  children,
}: {
  icon: ReactNode;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="space-y-4 rounded-2xl border border-border bg-white p-6">
      <h2 className="flex items-center gap-2.5 text-sm font-semibold uppercase tracking-wide text-purple-700">
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-purple-50 text-purple-600">
          {icon}
        </span>
        {title}
      </h2>
      {children}
    </section>
  );
}

export function SettingsForm({ action, offices, mediaItems, defaultValues }: Props) {
  const [state, formAction, pending] = useActionState(action, undefined);
  const socialLinksText = Object.entries(defaultValues.socialLinks)
    .map(([platform, url]) => `${platform}: ${url}`)
    .join("\n");

  const tabs = [
    { key: "identity", label: "Firm Identity", icon: <CogIcon className="h-4 w-4" /> },
    { key: "homepage", label: "Homepage Content", icon: <HomeIcon className="h-4 w-4" /> },
    { key: "about", label: "About Page", icon: <DocumentIcon className="h-4 w-4" /> },
    ...(offices.length > 0
      ? [{ key: "offices", label: "Offices & Staffing", icon: <PeopleIcon className="h-4 w-4" /> }]
      : []),
    { key: "other", label: "Other Pages", icon: <BookOpenIcon className="h-4 w-4" /> },
    { key: "social", label: "Social Links", icon: <ChatBubbleIcon className="h-4 w-4" /> },
  ] as const;

  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]["key"]>("identity");

  return (
    <form action={formAction} className="max-w-3xl">
      <div className="mb-6 flex flex-wrap gap-2 border-b border-border pb-4">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setActiveTab(tab.key)}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              activeTab === tab.key
                ? "bg-purple-600 text-white"
                : "bg-surface text-charcoal hover:bg-purple-50 hover:text-purple-700"
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      <div className="space-y-6">
        <div className={activeTab === "identity" ? "space-y-6" : "hidden"}>
          <SettingsSection icon={<CogIcon className="h-4 w-4" />} title="Firm identity">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <TextField
                label="Firm name"
                name="firmName"
                defaultValue={defaultValues.firmName}
                required
              />
              <NumberField
                label="Founded year"
                name="foundedYear"
                defaultValue={String(defaultValues.foundedYear)}
                required
              />
            </div>
            <TextField label="Tagline" name="tagline" defaultValue={defaultValues.tagline} required />
            <ImagePicker
              label="Logo (optional)"
              name="logoId"
              items={mediaItems}
              defaultValue={defaultValues.logoId}
            />
          </SettingsSection>
        </div>

        <div className={activeTab === "homepage" ? "space-y-6" : "hidden"}>
          <SettingsSection icon={<HomeIcon className="h-4 w-4" />} title="Homepage content">
            <TextField
              label="Landmark briefs label"
              name="landmarkBriefsLabel"
              defaultValue={defaultValues.landmarkBriefsLabel ?? ""}
              help="Shown after the case-brief count in the hero, e.g. '142+ landmark briefs'."
              placeholder="landmark briefs"
            />
            <TextField
              label="Anniversary headline"
              name="anniversaryHeadline"
              defaultValue={defaultValues.anniversaryHeadline ?? ""}
              placeholder="20 Years of Excellence"
            />
            <TextField
              label="Anniversary subtext"
              name="anniversarySubtext"
              defaultValue={defaultValues.anniversarySubtext ?? ""}
              placeholder="A Heritage of Trust. A Vision for the Future."
            />
            <TextField
              label="Anniversary caption"
              name="anniversaryCaption"
              defaultValue={defaultValues.anniversaryCaption ?? ""}
              placeholder="Cootow & Associates Advocates | 2006–2026"
            />
            <TextField
              label="Combined partner experience line"
              name="combinedExperienceText"
              defaultValue={defaultValues.combinedExperienceText ?? ""}
              placeholder="Over 10 Decades of Combined Partners' Experience"
            />
            <ImagePicker
              label="Home page hero image (optional)"
              name="homeHeroImageId"
              items={mediaItems}
              defaultValue={defaultValues.homeHeroImageId}
            />
          </SettingsSection>
        </div>

        <div className={activeTab === "about" ? "space-y-6" : "hidden"}>
          <SettingsSection icon={<DocumentIcon className="h-4 w-4" />} title="About page content">
            <RichTextField
              label="About (HTML allowed)"
              name="aboutHtml"
              defaultValue={defaultValues.aboutHtml}
            />
            <RichTextField
              label="Mission (HTML allowed)"
              name="missionHtml"
              defaultValue={defaultValues.missionHtml}
            />
            <RichTextField
              label="Vision (HTML allowed, optional)"
              name="visionHtml"
              defaultValue={defaultValues.visionHtml ?? ""}
            />
            <TextAreaField
              label="Core values (one per line, as: Title: Description)"
              name="coreValues"
              defaultValue={defaultValues.coreValues
                .map((v) => `${v.title}: ${v.description}`)
                .join("\n")}
              rows={8}
              help="Example: Accuracy: We get the detail right the first time, so your matter isn't delayed by avoidable errors."
            />
            <TextAreaField
              label="Advoc Africa network blurb (optional)"
              name="advocAfricaBlurb"
              defaultValue={defaultValues.advocAfricaBlurb ?? ""}
              rows={3}
            />
            <ImagePicker
              label="About page hero image (optional)"
              name="aboutHeroImageId"
              items={mediaItems}
              defaultValue={defaultValues.aboutHeroImageId}
            />
          </SettingsSection>
        </div>

        {offices.length > 0 && (
          <div className={activeTab === "offices" ? "space-y-6" : "hidden"}>
            <SettingsSection icon={<PeopleIcon className="h-4 w-4" />} title="Staffing per office">
              {offices.map((office) => (
                <div key={office.slug} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <NumberField
                    label={`${office.name} — Associates`}
                    name={`staffing_${office.slug}_associates`}
                    defaultValue={String(
                      defaultValues.staffingStats?.[office.slug]?.associates ?? 0,
                    )}
                  />
                  <NumberField
                    label={`${office.name} — Paralegals`}
                    name={`staffing_${office.slug}_paralegals`}
                    defaultValue={String(
                      defaultValues.staffingStats?.[office.slug]?.paralegals ?? 0,
                    )}
                  />
                </div>
              ))}
            </SettingsSection>
          </div>
        )}

        <div className={activeTab === "other" ? "space-y-6" : "hidden"}>
          <SettingsSection icon={<BookOpenIcon className="h-4 w-4" />} title="Other pages">
            <RichTextField
              label="Our History page content (HTML allowed, optional)"
              name="historyHtml"
              defaultValue={defaultValues.historyHtml ?? ""}
            />
            <RichTextField
              label="Careers page content (HTML allowed, optional — leave blank to show the 'no open vacancies' message)"
              name="careersHtml"
              defaultValue={defaultValues.careersHtml ?? ""}
            />
            <RichTextField
              label="Privacy policy (HTML allowed, optional)"
              name="privacyPolicyHtml"
              defaultValue={defaultValues.privacyPolicyHtml ?? ""}
            />
            <RichTextField
              label="Terms of Service (HTML allowed, optional)"
              name="termsOfServiceHtml"
              defaultValue={defaultValues.termsOfServiceHtml ?? ""}
            />
          </SettingsSection>
        </div>

        <div className={activeTab === "social" ? "space-y-6" : "hidden"}>
          <SettingsSection icon={<ChatBubbleIcon className="h-4 w-4" />} title="Social links">
            <TextAreaField
              label="One per line, as: platform: url"
              name="socialLinks"
              defaultValue={socialLinksText}
              rows={3}
              help="Example: linkedin: https://linkedin.com/company/cootow-associates"
            />
          </SettingsSection>
        </div>
      </div>

      {state?.error && <p className="mt-6 text-sm text-destructive">{state.error}</p>}

      <div className="sticky bottom-0 mt-6 rounded-2xl border border-border bg-white/90 p-4 backdrop-blur">
        <SubmitButton pending={pending} label="Save changes" />
      </div>
    </form>
  );
}
