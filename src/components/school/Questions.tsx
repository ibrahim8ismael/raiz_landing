import { fill, type Dictionary } from "@/content/dictionary";
import { schoolYear } from "@/content/school";

export function Questions({ t }: { t: Dictionary["questions"] }) {
  return (
    <section
      id="questions"
      className="questions"
      aria-labelledby="questions-title"
    >
      <h2 id="questions-title">{t.title}</h2>
      <dl>
        {t.items.map((item) => (
          <div key={item.q}>
            <dt>{item.q}</dt>
            <dd>{fill(item.a, { year: schoolYear })}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
