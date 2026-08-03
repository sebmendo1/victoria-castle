import { siteContent } from "@/content/site-content";
import { Reveal } from "@/components/Reveal";

export function Skills() {
  const { competencies, toolkit } = siteContent;

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="mt-16 border-t border-hairline pt-16"
    >
      <Reveal>
        <h2 id="skills-heading" className="section-label">
          skills
        </h2>
      </Reveal>

      <div className="mt-6 space-y-8">
        {competencies.map((group) => (
          <Reveal key={group.label}>
            <div>
              <p className="section-label">{group.label.toLowerCase()}</p>
              <ul className="mt-3 space-y-3">
                {group.items.map((item) => (
                  <li key={item.name}>
                    <p className="text-fg-muted">{item.name}</p>
                    <p className="text-fg-tertiary">{item.evidence}</p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <div className="mt-10 border-t border-hairline pt-8">
          <p className="section-label">toolkit</p>
          <ul className="mt-3 space-y-1">
            {toolkit.map((tool) => (
              <li key={tool} className="text-fg-muted">
                {tool}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
