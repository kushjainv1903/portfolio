import { sections } from "@/data/portfolio";
type Id = (typeof sections)[number][0];
export function Section({
  id,
  action,
  children,
}: {
  id: Id;
  action?: React.ReactNode;
  children?: React.ReactNode;
}) {
  const index = sections.findIndex(([key]) => key === id);
  return (
    <section
      id={id}
      className="wrap blockSection"
      tabIndex={-1}
      aria-labelledby={id + "Title"}
    >
      <div className="heading">
        <span className="label" aria-hidden>
          0{index}
        </span>
        <h2 id={id + "Title"}>{sections[index][1]}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}
export function Chips({ items }: { items: readonly string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li className="chip" key={item}>
          {item}
        </li>
      ))}
    </ul>
  );
}
