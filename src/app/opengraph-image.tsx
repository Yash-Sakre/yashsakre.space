import { profile } from "@/lib/data";
import { OG_SIZE, renderOgCard } from "@/lib/og-card";

export const alt = `${profile.name} — ${profile.role}`;
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderOgCard({
    eyebrow: "Portfolio",
    title: profile.name,
    subtitle: profile.tagline,
    footer: "yashsakre.space",
    meta: profile.location,
  });
}
