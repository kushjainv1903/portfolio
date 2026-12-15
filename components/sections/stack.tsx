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
import { stack, built, copy } from "@/data/portfolio";
import { Section, Chips } from "@/components/ui/section";

type Technology = (typeof stack)[number][2][number];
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
    return <Icon aria-hidden size={28} className="text-accent" />;
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      width="28"
      height="28"
      className="fill-accent"
    >
      <path d={Icon.path} />
    </svg>
  );
}
export function Stack() {
  return (
    <Section id="stack">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {stack.map(([title, detail, items]) => (
          <article className="panel flex flex-col gap-4" key={title}>
            <h3 className="text-2xl font-semibold tracking-tight">{title}</h3>
            <p className="text-muted mb-5">{detail}</p>
            <ul className="grid grid-cols-3 mt-auto gap-1">
              {items.map((name) => (
                <li
                  key={name}
                  className="grid justify-items-center gap-2 text-center text-xs sm:text-sm"
                >
                  <TechIcon name={name} />
                  {name}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <div className="mt-8 flex items-center flex-wrap gap-4">
        <h3 className="label">{copy.built}</h3>
        <Chips items={built} />
      </div>
    </Section>
  );
}
