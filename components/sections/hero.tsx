import Image from "next/image";
import { ArrowDown, ArrowUpRight, Mail } from "lucide-react";
import { copy, github, owner, sections } from "@/data/portfolio";
import { Brand, GithubMark } from "@/components/ui/brand";
import { MotionToggle } from "@/components/ui/motion-toggle";

export function Hero() {
  return (
    <section id="home" tabIndex={-1} aria-labelledby="name" className="hero">
      <div className="sky" aria-hidden>
        <picture>
          <source
            media="(max-width: 700px)"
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
      <nav className="heroLinks" aria-label={copy.navigation}>
        {[1, 2, 4, 5].map((i) => (
          <a key={sections[i][0]} href={"#" + sections[i][0]}>
            {sections[i][1]}
            {i === 5 && <ArrowDown size={15} aria-hidden />}
          </a>
        ))}
      </nav>
      <div className="wrap intro">
        <div className="badge">
          <span />
          {owner.availability}
        </div>
        <h1 id="name">
          {owner.name.split(" ").map((word, i) => (
            <span key={word}>{i > 0 && " "}{word}</span>
          ))}
        </h1>
        <p className="role">{owner.role}</p>
        <p className="pitch">{owner.pitch}</p>
        <div className="actions">
          <a className="btn primary" href="#projects">
            {copy.work}
            <ArrowDown size={17} />
          </a>
          <a
            className="btn"
            target="_blank"
            rel="noopener noreferrer"
            href={owner.resume}
          >
            {copy.resume}
            <ArrowUpRight size={17} />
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
