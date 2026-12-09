import { ArrowUpRight, Download } from "lucide-react";
import { about, certifications, education, personalInfo } from "@/data/portfolio";

const biographyEmphasis = [
  "database design",
  "source material",
];
const headlineEmphasis = "Full-Stack Developer";

function renderHeadline(headline: string) {
  const index = headline.indexOf(headlineEmphasis);

  if (index < 0) return headline;

  return (
    <>
      {headline.slice(0, index)}
      <span className="text-brand-soft">{headlineEmphasis}</span>
      {headline.slice(index + headlineEmphasis.length)}
    </>
  );
}

function renderBiography(paragraph: string) {
  const match = biographyEmphasis
    .map((phrase) => ({ phrase, index: paragraph.indexOf(phrase) }))
    .filter(({ index }) => index >= 0)
    .sort((a, b) => a.index - b.index)[0];

  if (!match) return paragraph;

  return (
    <>
      {paragraph.slice(0, match.index)}
      <span className="text-brand-soft">{match.phrase}</span>
      {paragraph.slice(match.index + match.phrase.length)}
    </>
  );
}

const personalFacts = [
  { value: "3+ Years", label: "Engineering experience" },
  { value: "Pune, India", label: "Based in" },
  { value: "Full-Stack", label: "Engineering focus" },
] as const;

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-title" className="section-pad border-t border-white/10 bg-surface">
      <div className="site-container">
        <div className="grid gap-8 md:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] md:gap-10 lg:gap-16">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-soft">The person behind the code</p>
            <h2 id="about-title" className="heading-lg mt-3 text-balance">About me</h2>
            <p className="body-muted mt-4 max-w-[38ch] text-lg leading-8 text-zinc-200">{renderHeadline(about.headline)}</p>
          </div>
          <div className="max-w-[68ch]">
            <div className="space-y-5">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-base leading-8 text-zinc-300">
                  {renderBiography(paragraph)}
                </p>
              ))}
            </div>

            <dl className="mt-7 grid grid-cols-1 divide-y divide-white/15 border-y border-white/15 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {personalFacts.map((fact) => (
                <div key={fact.label} className="min-w-0 py-3 sm:px-4 sm:first:pl-0 sm:last:pr-0">
                  <dt className="text-base font-semibold text-white">{fact.value}</dt>
                  <dd className="mt-1 text-sm leading-5 text-zinc-400">{fact.label}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
              <a href={personalInfo.resumeUrl} download className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-brand px-4 text-sm font-semibold text-ink transition-colors hover:bg-brand-soft focus-visible:outline-offset-4">
                <Download className="h-4 w-4" aria-hidden="true" /> Download resume
              </a>
              <a href={personalInfo.social.linkedin} target="_blank" rel="noreferrer" className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-zinc-300 underline decoration-transparent underline-offset-4 transition-colors hover:text-brand-soft hover:decoration-current">
                LinkedIn <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-x-12 gap-y-8 border-t border-white/15 pt-7 md:grid-cols-[0.75fr_1.25fr]">
          <div>
            <h3 className="text-sm font-semibold text-white">Education</h3>
            <p className="mt-3 text-base font-medium text-zinc-200">{education.qualification}</p>
            <p className="mt-1 text-sm text-zinc-400">{education.institution}</p>
            <p className="mt-1 text-sm text-zinc-500">{education.period}</p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white">Certifications &amp; learning</h3>
            <ul className="mt-3 grid gap-x-8 gap-y-2 sm:grid-cols-2">
              {certifications.map((certification) => (
                <li key={certification} className="text-sm leading-6 text-zinc-400">{certification}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
