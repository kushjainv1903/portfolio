import {
  siPython,
  siJavascript,
  siKotlin,
  siReact,
  siVite,
  siTailwindcss,
  siNodedotjs,
  siExpress,
  siFastapi,
  siMongodb,
  siMongoose,
  siPydantic,
  siDocker,
  siGithubactions,
  siGit,
  siPytest,
  siAndroidstudio,
} from "simple-icons";
import { stack, built, copy } from "@/data/portfolio";
import { Section, Chips } from "@/components/ui/section";

const icons = [
  siPython,
  siJavascript,
  siKotlin,
  siReact,
  siVite,
  siTailwindcss,
  siNodedotjs,
  siExpress,
  siFastapi,
  siMongodb,
  siMongoose,
  siPydantic,
  siDocker,
  siGithubactions,
  siGit,
  siPytest,
  siAndroidstudio,
];
export function Stack() {
  return (
    <Section id="stack">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {stack.map(([title, detail, items]) => (
          <article className="panel flex flex-col gap-4" key={title}>
            <h3 className="text-2xl font-semibold tracking-tight">{title}</h3>
            <p className="text-muted mb-5">{detail}</p>
            <ul className="flex flex-wrap mt-auto gap-6">
              {items.map((name) => {
                const icon = icons.find(
                  (i) => i.title.toLowerCase() === name.toLowerCase(),
                );
                return (
                  <li
                    key={name}
                    className="grid justify-items-center gap-2 text-sm"
                  >
                    <svg
                      aria-hidden
                      viewBox="0 0 24 24"
                      width="28"
                      height="28"
                      className="fill-accent"
                    >
                      <path d={icon?.path} />
                    </svg>
                    {name}
                  </li>
                );
              })}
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
