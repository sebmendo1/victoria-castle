import { siteContent } from "@/content/site-content";
import { Reveal } from "@/components/Reveal";

export function Experience() {
  const { experience } = siteContent;

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="mt-16 border-t border-hairline pt-16"
    >
      <Reveal>
        <h2 id="experience-heading" className="section-label">
          experience
        </h2>
      </Reveal>

      <ol className="mt-6">
        {experience.map((job, index) => (
          <Reveal
            key={`${job.company}-${job.startDate}`}
            as="li"
            className={`experience-row py-5 ${
              index > 0 ? "border-t border-hairline" : ""
            }`}
          >
            <time
              dateTime={job.startDate}
              className="self-start text-[13px] leading-5 text-fg-tertiary"
            >
              {job.dates}
            </time>
            <div className="min-w-0">
              <p className="text-fg-primary">{job.title}</p>
              <p className="text-fg-tertiary">{job.company}</p>
              <ul className="mt-3 space-y-1.5">
                {job.bullets.map((bullet) => (
                  <li
                    key={bullet.slice(0, 32)}
                    className="text-[13px] leading-5 text-fg-muted"
                  >
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
