import { siteContent } from "@/content/site-content";
import { Reveal } from "@/components/Reveal";
import { LocalTime } from "@/components/LocalTime";

export function Contact() {
  const { personal, footer } = siteContent;

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="mt-16 border-t border-hairline pb-[max(4rem,env(safe-area-inset-bottom))] pt-16"
    >
      <Reveal>
        <h2 id="contact-heading" className="section-label">
          contact
        </h2>

        <p className="mt-4 text-fg-muted">{footer.availability}</p>

        <address className="mt-6 flex flex-col gap-2 not-italic">
          <a
            href={`mailto:${personal.email}`}
            className="underlined-link tap-target text-fg-primary"
          >
            Email
          </a>
          <a
            href={`tel:${personal.phone.replace(/\./g, "")}`}
            className="underlined-link tap-target text-fg-primary"
          >
            Phone
          </a>
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="underlined-link tap-target text-fg-primary"
          >
            LinkedIn
          </a>
        </address>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-[12px] leading-4 text-fg-tertiary">
          <p>
            {footer.locationLine}
            {" · "}
            <LocalTime timezone={footer.timezone} />
          </p>
          <span className="shrink-0 rounded-full bg-badge-bg px-2 py-0.5 text-fg-muted">
            v{footer.version}
          </span>
        </div>
      </Reveal>
    </footer>
  );
}
