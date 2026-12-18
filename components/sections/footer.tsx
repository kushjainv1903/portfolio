import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";
import { copy, owner, sections } from "@/data/portfolio";

export function Footer() {
  return (
    <footer id="contact" tabIndex={-1} className="wrap footer" aria-label={sections[6][1]}>
      <a href={"mailto:" + owner.email} className="email">
        <Mail size={16} /> {owner.email}
      </a>
      <div className="socials">
        {Object.entries(owner.socials).map(([label, url]) => (
          <a href={url} key={label}>{label}<ArrowUpRight size={13} /></a>
        ))}
        <a href={owner.resume}>{copy.resume}<ArrowUpRight size={13} /></a>
      </div>
      <small>© 2026 {owner.name}</small>
      <a href="#home" className="circle" aria-label={copy.top}><ArrowUp size={16} /></a>
    </footer>
  );
}
