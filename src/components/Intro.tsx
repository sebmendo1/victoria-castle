import { Fragment, type CSSProperties } from "react";
import Image from "next/image";
import { siteContent } from "@/content/site-content";
import { Reveal } from "@/components/Reveal";

/** Hold the headline back slightly so the portrait leads. */
const WORD_LEAD_IN_MS = 180;
/** Gap between consecutive words. */
const WORD_STAGGER_MS = 55;

function IntroParagraph({ text }: { text: string }) {
  const parts = text.split(/(Daltile)/g);

  return (
    <p className="text-fg-muted">
      {parts.map((part, index) =>
        part === "Daltile" ? (
          <a
            key={index}
            href="https://www.daltile.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underlined-link"
          >
            Daltile
          </a>
        ) : (
          <span key={index}>{part}</span>
        ),
      )}
    </p>
  );
}

interface GreetingToken {
  word: string;
  /** Slice of the word that carries the emphasis colour, if any. */
  emphasisRange: [number, number] | null;
}

/**
 * Walks the greeting once and records, per word, which characters fall inside
 * `emphasis`. Kept outside the component so the running offset is plain local
 * state rather than a mutation during render.
 */
function tokenizeGreeting(text: string, emphasis: string): GreetingToken[] {
  const emphasisStart = text.indexOf(emphasis);
  const emphasisEnd = emphasisStart + emphasis.length;
  const tokens: GreetingToken[] = [];
  let cursor = 0;

  for (const word of text.split(" ")) {
    const start = cursor;
    const end = start + word.length;
    cursor = end + 1;

    const overlaps =
      emphasisStart >= 0 && end > emphasisStart && start < emphasisEnd;

    tokens.push({
      word,
      emphasisRange: overlaps
        ? [
            Math.max(0, emphasisStart - start),
            Math.min(word.length, emphasisEnd - start),
          ]
        : null,
    });
  }

  return tokens;
}

/**
 * Renders the greeting as per-word spans so it can rise in one word at a time.
 * Words are laid out normally and only opacity/transform animate, so there is
 * no reflow.
 */
function GreetingWords({ text, emphasis }: { text: string; emphasis: string }) {
  return (
    <>
      {tokenizeGreeting(text, emphasis).map(({ word, emphasisRange }, index) => (
        <Fragment key={`${word}-${index}`}>
          {index > 0 ? " " : null}
          <span
            className="reveal-word"
            style={
              {
                "--word-delay": `${WORD_LEAD_IN_MS + index * WORD_STAGGER_MS}ms`,
              } as CSSProperties
            }
          >
            {emphasisRange ? (
              <>
                {word.slice(0, emphasisRange[0])}
                <span className="text-fg-primary">
                  {word.slice(emphasisRange[0], emphasisRange[1])}
                </span>
                {word.slice(emphasisRange[1])}
              </>
            ) : (
              word
            )}
          </span>
        </Fragment>
      ))}
    </>
  );
}

export function Intro() {
  const { intro, personal } = siteContent;
  const name = personal.fullName;

  return (
    <section id="top" aria-labelledby="intro-heading">
      <Reveal>
        <div className="intro-portrait mb-6">
          <Image
            src="/victoria-castle.jpg"
            alt={`Portrait of ${name}`}
            width={975}
            height={1024}
            priority
            sizes="(max-width: 576px) 75vw, 402px"
            className="h-auto w-full rounded-[32px] object-cover"
          />
        </div>
      </Reveal>

      {/* Text sits directly under the portrait. Deliberately outside <Reveal>
          so the greeting and paragraph can never stay at opacity 0 if the
          entrance observer misfires — they are always visible. */}
      <h1
        id="intro-heading"
        className="text-[15px] font-medium leading-[22px] text-fg-muted"
      >
        <GreetingWords text={intro.greeting} emphasis={name} />
      </h1>

      <div className="mt-4 space-y-3">
        {intro.paragraphs.map((paragraph) => (
          <IntroParagraph key={paragraph.slice(0, 40)} text={paragraph} />
        ))}
      </div>
    </section>
  );
}
