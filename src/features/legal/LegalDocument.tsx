import { headers } from "next/headers";
import { Suspense } from "react";
import type { getLegalCopy } from "@/content/legal";
import { getRequestHost, isChinaHost, site } from "@/content/site";
import type { Locale } from "@/content/types";
import "./legal.css";

const publishedLabel: Record<Locale, string> = {
  zh: "发布时间",
  en: "Published",
  ja: "公開日",
  ko: "게시일",
};

export function LegalDocument({
  locale,
  copy,
}: {
  locale: Locale;
  copy: ReturnType<typeof getLegalCopy>;
}) {
  return (
    <article className={`chapter legal-page locale-${locale}`}>
      <header className="legal-hero">
        <p className="legal-eyebrow">{copy.eyebrow}</p>
        <h1>{copy.title}</h1>
        <p className="legal-publication">
          {publishedLabel[locale]}{" "}
          <time dateTime={copy.publishedOn}>
            {new Intl.DateTimeFormat(locale, { dateStyle: "long", timeZone: "UTC" }).format(
              new Date(copy.publishedOn),
            )}
          </time>
        </p>
      </header>

      {copy.preamble ? (
        <section className="legal-preamble">
          {copy.preamble.paragraphs?.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {copy.preamble.bullets ? (
            <ul>
              {copy.preamble.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          ) : null}
        </section>
      ) : null}

      <section className="legal-summary" aria-labelledby="legal-summary-title">
        <h2 id="legal-summary-title">{copy.summaryTitle}</h2>
        <div className="legal-summary-grid">
          {copy.summary.map((item) => (
            <div className="legal-summary-item" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="legal-layout">
        <div className="legal-body">
          {copy.sections.map((section, index) => (
            <section className="legal-section" id={section.id} key={section.id}>
              <h2>
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                {section.title}
              </h2>
              {section.paragraphs?.map((paragraph) =>
                paragraph.includes("{email}") ? (
                  <Suspense key={paragraph} fallback={null}>
                    <ContactParagraph paragraph={paragraph} />
                  </Suspense>
                ) : (
                  <p key={paragraph}>{paragraph}</p>
                ),
              )}
              {section.bullets ? (
                <ul>
                  {section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                </ul>
              ) : null}
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}

async function ContactParagraph({ paragraph }: { paragraph: string }) {
  const host = getRequestHost(await headers());
  const email = isChinaHost(host) ? site.chinaEmail : site.email;
  return <p>{paragraph.replace("{email}", email)}</p>;
}
