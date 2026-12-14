import Image from "next/image";
import {
  ArrowDown,
  ArrowUpRight,
  CalendarDays,
  FileText,
  Mail,
} from "lucide-react";
import { copy, github, owner, sections } from "@/data/portfolio";
import { Brand, GithubMark } from "@/components/ui/brand";
import { MotionToggle } from "@/components/ui/motion-toggle";

export function Hero() {
  return (
    <section id="home" tabIndex={-1} aria-labelledby="name" className="hero">
      <div className="sky" aria-hidden>
        <picture>
          <source
            media="(max-width: 560px)"
            srcSet="/images/night-mobile.webp"
          />
          <Image
            src="/images/night.webp"
            fill
            loading="eager"
            fetchPriority="high"
            alt=""
            unoptimized
          />
        </picture>
        <div className="stars" />
      </div>
      <a className="brand" href="#home" aria-label={sections[0][1]}>
        <Brand />
      </a>
      <div className="wrap intro">
        <div className="badge">
          <span />
          {owner.availability}
        </div>
        <h1 id="name">
          {owner.name}
          <span>.</span>
        </h1>
        <p className="role">{owner.role}</p>
        <p className="pitch">{owner.pitch}</p>
        <div className="actions">
          <a
            className="btn primary"
            target="_blank"
            rel="noopener noreferrer"
            href={owner.resume}
          >
            <FileText size={18} />
            {copy.resume}
            <ArrowUpRight size={17} />
          </a>
          <a className="btn" href="#book">
            <CalendarDays size={18} />
            {sections[5][1]}
          </a>
          <div className="quick">
            <a
              className="circle"
              href={github}
              aria-label={copy.github}
              title={copy.github}
            >
              <GithubMark />
            </a>
            <a
              className="circle"
              href={"mailto:" + owner.email}
              aria-label={copy.email}
              title={copy.email}
            >
              <Mail size={20} />
            </a>
          </div>
        </div>
      </div>
      <div className="heroBottom">
        <a href="#about" className="scroll">
          <ArrowDown size={17} />
          {copy.scroll}
        </a>
        <MotionToggle />
      </div>
    </section>
  );
}
