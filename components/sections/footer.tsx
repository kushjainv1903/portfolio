import { ArrowUp, ArrowUpRight, FileText } from "lucide-react";
import { copy, owner, sections } from "@/data/portfolio";
export function Footer() {
  return (
    <footer id="contact" tabIndex={-1} className="wrap blockSection space-y-10">
      <div className="flex justify-between items-center">
        <h2>{sections[6][1]}</h2>
        <a href="#home" className="circle" aria-label={copy.top}>
          <ArrowUp />
        </a>
      </div>
      <a
        href={"mailto:" + owner.email}
        className="inline-block text-accent font-semibold text-[clamp(1.2rem,4.5vw,4rem)] tracking-tight hover:underline underline-offset-8"
      >
        {owner.email}
      </a>
      <div className="flex items-center gap-x-6 gap-y-3 flex-wrap">
        {Object.entries(owner.socials).map(([label, url]) => (
          <a
            className="flex gap-1 items-center min-h-11 hover:text-accent"
            href={url}
            key={label}
          >
            {label}
            <ArrowUpRight size={16} />
          </a>
        ))}
        <a className="btn md:ml-auto" href={owner.resume}>
          <FileText size={17} />
          {copy.resume}
        </a>
      </div>
      <p className="border-t border-edge pt-6 text-sm text-muted">
        © 2026 {owner.name}
      </p>
    </footer>
  );
}
