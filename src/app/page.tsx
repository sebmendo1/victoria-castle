import { Header } from "@/components/Header";
import { Intro } from "@/components/Intro";
import { SelectedWork } from "@/components/SelectedWork";
import { Experience } from "@/components/Experience";
import { Skills } from "@/components/Skills";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <>
      <a href="#work" className="skip-link">
        Skip to work
      </a>
      <Header />
      {/* <main> spans the viewport so SelectedWork's strip can bleed full width;
          every other section wraps itself in .column. */}
      <main className="page-top pb-8">
        <div className="column">
          <Intro />
        </div>

        <SelectedWork />

        <div className="column">
          <Experience />
          <Skills />
          <Contact />
        </div>
      </main>
    </>
  );
}
