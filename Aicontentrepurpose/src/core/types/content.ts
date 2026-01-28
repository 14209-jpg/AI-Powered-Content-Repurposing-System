export type Platform = "tiktok" | "facebook" | "instagram" | "x" | "linkedin";

export type OutputKind = "text" | "image" | "video";

export type GeneratedOutput = {
  id: string;
  platform: Platform;
  kind: OutputKind;
  text?: string;      // for x/linkedin/facebook captions
  mediaUrl?: string;  // for images/videos (server url)
};
