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
  BadgeCheck,
  ChartLine,
  Cloud,
  Database,
  type LucideIcon,
} from "lucide-react";
import { stack, built, copy, certifications } from "@/data/portfolio";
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
      <h3 className="mt-12 mb-6 text-2xl font-bold">{copy.certifications}</h3>
      <ul className="grid gap-x-10 md:grid-cols-2">
        {certifications.map(([issuer, title]) => (
          <li
            key={issuer}
            className="flex items-center gap-4 border-t border-edge py-5"
          >
            <BadgeCheck
              aria-hidden
              size={25}
              className="text-accent shrink-0"
            />
            <div>
              <p className="label mb-1">{issuer}</p>
              <p className="font-semibold">{title}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-8 flex items-center flex-wrap gap-4">
        <h3 className="label">{copy.built}</h3>
        <Chips items={built} />
      </div>
    </Section>
  );
}
