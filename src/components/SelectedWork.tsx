import { siteContent } from "@/content/site-content";
import { Reveal } from "@/components/Reveal";
import { WorkGallery } from "@/components/WorkGallery";

export function SelectedWork() {
  const { selectedWork } = siteContent;

  return (
    <section id="work" aria-labelledby="work-heading" className="mt-16">
      {/* Heading stays in the column; the strip below is full-bleed. */}
      <div className="column">
        <div className="border-t border-hairline pt-16">
          <Reveal>
            <h2 id="work-heading" className="section-label">
              selected work
            </h2>
          </Reveal>
        </div>
      </div>

      <Reveal className="mt-6">
        <WorkGallery items={selectedWork} />
      </Reveal>
    </section>
  );
}
