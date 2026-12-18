import "@fontsource-variable/manrope/index.css";
import "@fontsource-variable/space-grotesk/index.css";
import "@fontsource-variable/geist-mono/index.css";
import "./globals.css";
import "./experience.css";
import "./work.css";
import "./fox.css";
import "./dashboard.css";
import { Fox } from "@/components/effects/fox";
import { Menu } from "@/components/ui/menu";
import { copy } from "@/data/portfolio";
import { Analytics } from "@vercel/analytics/next";
import { meta, person } from "@/lib/site";
export const metadata = meta;
export const viewport = { themeColor: "#07070b" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">
          {copy.skip}
        </a>
        <Menu />
        {children}
        <Fox />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(person).replace(/</g, "\\u003c"),
          }}
        />
        {process.env.VERCEL === "1" && <Analytics />}
      </body>
    </html>
  );
}
