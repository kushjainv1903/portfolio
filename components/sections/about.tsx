import { owner, copy } from "@/data/portfolio";
import { Portrait } from "@/components/effects/portrait";
import { Section } from "@/components/ui/section";

export function About() {
  return (
    <Section id="about">
      <div className="aboutGrid">
        <Portrait />
        <div>
          <p className="aboutLead">{owner.bio}</p>
          <p className="aboutStory">{owner.focus}</p>
          <h3 className="label mb-3">{copy.interests}</h3>
          <p className="interests">{owner.interests.join("   /   ")}</p>
        </div>
      </div>
    </Section>
  );
}
