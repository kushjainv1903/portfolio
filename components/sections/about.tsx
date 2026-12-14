import { owner, copy } from "@/data/portfolio";
import { Portrait } from "@/components/effects/portrait";
import { Section, Chips } from "@/components/ui/section";
export function About() {
  return (
    <Section id="about">
      <div className="aboutGrid">
        <Portrait />
        <div className="space-y-6">
          <p className="text-xl md:text-2xl leading-relaxed font-medium tracking-tight">
            {owner.bio}
          </p>
          <p className="text-muted text-lg leading-relaxed">{owner.focus}</p>
          <h3 className="label mb-3">{copy.interests}</h3>
          <Chips items={owner.interests} />
          <h3 className="label mb-3">{copy.skills}</h3>
          <Chips items={owner.skills} />
        </div>
      </div>
    </Section>
  );
}
