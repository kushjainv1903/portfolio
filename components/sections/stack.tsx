import {
  siPython,
  siC,
  siCplusplus,
  siFastapi,
  siPydantic,
  siPytest,
  siScikitlearn,
  siTensorflow,
  siKeras,
  siPandas,
  siNumpy,
  siDocker,
  siGit,
  siMysql,
  siMongodb,
  type SimpleIcon,
} from "simple-icons";
import {
  ChartLine,
  Cloud,
  Database,
  type LucideIcon,
} from "lucide-react";
import { stack, built, copy, stackIntro } from "@/data/portfolio";
import { Section } from "@/components/ui/section";

type Technology = (typeof stack)[number][number];
const icons: Record<Technology, SimpleIcon | LucideIcon> = {
  FastAPI: siFastapi,
  Pydantic: siPydantic,
  Pytest: siPytest,
  "scikit-learn": siScikitlearn,
  TensorFlow: siTensorflow,
  Keras: siKeras,
  pandas: siPandas,
  NumPy: siNumpy,
  Matplotlib: ChartLine,
  AWS: Cloud,
  Docker: siDocker,
  Git: siGit,
  SQL: Database,
  MySQL: siMysql,
  MongoDB: siMongodb,
  Python: siPython,
  C: siC,
  "C++": siCplusplus,
};

function TechIcon({ name }: { name: Technology }) {
  const Icon = icons[name];
  if (!("path" in Icon))
    return <Icon aria-hidden size={28} className="techSymbol" />;
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      width="28"
      height="28"
      style={{ color: "#" + Icon.hex }}
      className="techSymbol fill-current"
    >
      <path d={Icon.path} />
    </svg>
  );
}
export function Stack() {
  return (
    <Section id="stack">
      <p className="stackIntro">{stackIntro}</p>
      <div className="techRows">
        {stack.map((items) => (
          <div key={items[0]} className="techTrack">
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy === 1}>
                {items.map((name) => (
                  <li key={name}><TechIcon name={name} />{name}</li>
                ))}
              </ul>
            ))}
          </div>
        ))}
      </div>
      <p className="built">{copy.built} {built.join(" · ")}</p>
    </Section>
  );
}
