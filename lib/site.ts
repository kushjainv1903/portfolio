import type { Metadata } from "next";
import { owner } from "@/data/portfolio";

const host =
  process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
export const site = new URL(
  process.env.SITE_URL || (host ? "https://" + host : "http://localhost:3000"),
);
const title = owner.name + " — " + owner.role;
const description = owner.pitch;
const images = [
  { url: new URL("/share", site), width: 1200, height: 630, alt: title },
];
export const meta: Metadata = {
  metadataBase: site,
  title,
  description,
  authors: [{ name: owner.name }],
  alternates: { canonical: site },
  openGraph: {
    type: "website",
    url: site,
    siteName: owner.name,
    title,
    description,
    images,
  },
  twitter: { card: "summary_large_image", title, description, images },
};
export const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: owner.name,
  url: site.href,
  image: new URL(owner.photo, site).href,
  jobTitle: owner.role,
  description,
  email: "mailto:" + owner.email,
  sameAs: Object.values(owner.socials),
};
