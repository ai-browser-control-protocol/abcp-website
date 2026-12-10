/**
 * "About us" page: what WebCross is, our story, how to reach us.
 * An all-white editorial page — type and whitespace carry the structure. Two
 * animated colleagues sit beside the intro; the story figure (AboutStory)
 * follows the timeline.
 */
import Image from "next/image";
import type { AboutCopy } from "@/content/about";
import { companyFor, site, type SiteRegion } from "@/content/site";
import type { Locale } from "@/content/types";
import { AboutFolk } from "./AboutFolk";
import { AboutStory } from "./AboutStory";
import "./about.css";

export function AboutChapter({
  locale,
  region,
  copy,
}: {
  locale: Locale;
  region: SiteRegion;
  copy: AboutCopy;
}) {
  const { intro, story, contact } = copy;
  const company = companyFor(locale);
  // The .cn site serves the mainland audience and shows the China mailbox;
  // the global site shows the .ai one.
  const email = region === "cn" ? site.chinaEmail : site.email;
  return (
    <article className={`chapter about-page locale-${locale}`}>
      <section className="about-section about-intro" aria-labelledby="about-intro-title">
        <div className="about-container about-intro-inner">
          <div className="about-intro-copy">
            <h1 id="about-intro-title" className="about-title">{intro.title}</h1>
            {intro.paragraphs.map((paragraph) => (
              <p className="about-body" key={paragraph}>{paragraph}</p>
            ))}
          </div>
          {/* The two colleagues stand on the intro's floor line, passing one job along. */}
          <AboutFolk />
        </div>
      </section>

      <section className="about-section about-story" aria-labelledby="about-story-title">
        <div className="about-container">
          <header className="about-section-head">
            <h2 id="about-story-title" className="about-heading">{story.title}</h2>
            <p className="about-lead">{story.lead}</p>
          </header>
          <AboutStory story={story} />
          <p className="about-story-closing">{story.closing}</p>
        </div>
      </section>

      <section className="about-section about-contact" id="contact" aria-labelledby="about-contact-title">
        <div className="about-container about-split">
          <div>
            <h2 id="about-contact-title" className="about-heading">{contact.title}</h2>
            <p className="about-lead">{contact.lead}</p>
          </div>
          <div className="about-contact-body">
            <dl className="about-contact-list">
              <div>
                <dt>{contact.emailLabel}</dt>
                <dd>
                  <a className="about-contact-email" href={`mailto:${email}`}>{email}</a>
                </dd>
              </div>
              <div>
                <dt>{contact.companyLabel}</dt>
                <dd>{company.name}</dd>
              </div>
              <div>
                <dt>{contact.addressLabel}</dt>
                <dd>
                  <address>{company.address}</address>
                </dd>
              </div>
            </dl>
            <figure className="about-wechat">
              <Image
                src="/brand/wecom-contact.jpg"
                alt={contact.wechatAlt}
                width={138}
                height={138}
                unoptimized
              />
              <figcaption>
                <strong>{contact.wechatLabel}</strong>
                {contact.wechatNote}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
    </article>
  );
}
