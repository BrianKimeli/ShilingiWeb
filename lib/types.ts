export type PublicComment = {
  id: string;
  authorName: string;
  body: string;
  createdAt: string;
};

export type SponsorPlacement = "leaderboard" | "in-article" | "sponsored";

export type SponsorItem = {
  id: string;
  name: string;
  placement: SponsorPlacement;
  badge: string;
  title: string;
  description: string;
  ctaLabel: string;
  url: string;
};

export type PlatformSupportSettings = {
  supportEnabled: boolean;
  supportHeadline: string;
  supportDescription: string;
  supportUrl?: string;
  mpesaPaybill?: string;
  mpesaAccount?: string;
  mpesaTill?: string;
  minPublishWords: number;
  targetDraftWords: number;
};

export const DEFAULT_SITE_SETTINGS: PlatformSupportSettings = {
  supportEnabled: false,
  supportHeadline: "Support The Shilingi Times",
  supportDescription:
    "Independent Kenyan and East African financial reporting takes real research. Support the newsroom directly using the verified options below.",
  minPublishWords: 600,
  targetDraftWords: 950,
};

export function hasPlatformSupportOptions(settings: PlatformSupportSettings): boolean {
  return Boolean(
    settings.supportEnabled &&
      (settings.supportUrl || settings.mpesaPaybill || settings.mpesaTill)
  );
}
