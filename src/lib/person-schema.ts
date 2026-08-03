import { siteContent } from "@/content/site-content";

const SITE_URL = "https://victoriacastle.com";

export function buildPersonSchema() {
  const { personal, intro, competencies, experience } = siteContent;
  const currentRole = experience[0];

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: personal.fullName,
    jobTitle: "Product Marketing",
    email: personal.email,
    telephone: personal.phone,
    url: SITE_URL,
    image: `${SITE_URL}/victoria-castle.jpg`,
    sameAs: [personal.linkedin],
    worksFor: {
      "@type": "Organization",
      name: currentRole.company,
    },
    knowsAbout: competencies.flatMap((group) =>
      group.items.map((item) => item.name),
    ),
    description: intro.paragraphs.join(" "),
  };
}

export function buildPlainTextResume(): string {
  const c = siteContent;
  const lines: string[] = [
    c.personal.fullName,
    "Product Marketing",
    `${c.personal.email} | ${c.personal.phone} | ${c.personal.linkedin}`,
    "",
    "INTRO",
    c.intro.greeting,
    ...c.intro.paragraphs,
    "",
    "SELECTED WORK",
    ...c.selectedWork.flatMap((w) => [
      `${w.title} (${w.company})`,
      `Problem: ${w.problem}`,
      `Approach: ${w.approach}`,
      `Result: ${w.result}`,
      "",
    ]),
    "EXPERIENCE",
    ...c.experience.flatMap((job) => [
      `${job.title} — ${job.company} (${job.dates})`,
      job.location,
      ...job.bullets.map((b) => `- ${b}`),
      "",
    ]),
    "COMPETENCIES",
    ...c.competencies.flatMap((group) => [
      group.label,
      ...group.items.map((item) => `- ${item.name}: ${item.evidence}`),
      "",
    ]),
    "TOOLKIT",
    c.toolkit.join(", "),
    "",
    "AVAILABILITY",
    c.footer.availability,
  ];
  return lines.join("\n").trim();
}
