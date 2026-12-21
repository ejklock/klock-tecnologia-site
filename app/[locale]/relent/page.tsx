import Link from "next/link";
import { notFound } from "next/navigation";

import { JsonLd } from "../../components/json-ld";
import { SectionLabel } from "../../components/section-label";
import { Prose } from "../../components/prose";
import { Slogan } from "../../components/motion";
import { getDictionary } from "../../i18n/get-dictionary";
import { isLocale } from "../../i18n/locales";
import { localizedMetadata } from "../../i18n/metadata";
import { mailto, relentSchema } from "../../i18n/site";

export async function generateMetadata({ params }: PageProps<"/[locale]/relent">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return localizedMetadata(locale, "/relent", getDictionary(locale).relent.meta);
}

export default async function RelentPage({ params }: PageProps<"/[locale]/relent">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dictionary = getDictionary(locale);
  const t = dictionary.relent;
  const waitlistHref = mailto(t.waitlistSubject);

  return (
    <>
      <JsonLd data={relentSchema(locale, t.meta.description)} />

      <section id="hero" className="page-hero">
        <div className="container page-hero__inner">
          <div className="page-hero__strip">
            <nav aria-label={t.breadcrumb} className="breadcrumb mono-label">
              <ol className="breadcrumb__list">
                <li>
                  <Link href={`/${locale}`}>Klock</Link>
                </li>
                <li>
                  <span aria-hidden="true" className="breadcrumb__separator">
                    /
                  </span>
                </li>
                <li>
                  <Link href={`/${locale}#products`}>{dictionary.nav.products}</Link>
                </li>
                <li>
                  <span aria-hidden="true" className="breadcrumb__separator">
                    /
                  </span>
                </li>
                <li aria-current="page" className="breadcrumb__current">
                  {dictionary.nav.relent}
                </li>
              </ol>
            </nav>
            <span className="status-pill status-pill--on-brand mono-label">
              <span className="status-pill__dot" aria-hidden="true" />
              {dictionary.products.status}
            </span>
          </div>
          <div className="page-hero__grid">
            <div>
              <Slogan as="h1" text={t.title} className="display-title page-hero__title page-hero__title--wide" />
              <p className="page-hero__subtitle">{t.subtitle}</p>
              <div className="page-hero__actions">
                <a href={waitlistHref} className="btn btn--primary">
                  {t.waitlist}
                  <span aria-hidden="true" className="btn__arrow">
                    →
                  </span>
                </a>
                <a href="#how" className="btn btn--secondary">
                  {t.how.label}
                </a>
              </div>
            </div>
            <div className="hero-note">
              <p className="hero-note__title mono-label">{t.panel.title}</p>
              <p className="hero-note__text">{t.panel.text}</p>
              <p className="hero-note__channel mono">{t.panel.channel}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="band band--ruled">
        <div className="container relent-problem">
          <SectionLabel index="01" asHeading>
            {t.problem.label}
          </SectionLabel>
          <p className="relent-problem__statement">
            {t.problem.lead} <span className="relent-problem__rest">{t.problem.rest}</span>
          </p>
        </div>
      </section>

      <section id="how" className="band band--alt">
        <div className="container">
          <SectionLabel index="02">{t.how.label}</SectionLabel>
          <Slogan text={t.how.title} className="section-heading section-heading--spaced" />
          <Prose paragraphs={t.how.paragraphs} />
          <p className="channels-text">
            {t.how.channels.label}: {t.how.channels.telegram}. {t.how.channels.email}. {t.how.channels.other}.
          </p>
        </div>
      </section>

      <section className="band band--alt">
        <div className="container">
          <SectionLabel index="03">{t.principles.label}</SectionLabel>
          <Slogan text={t.principles.title} className="section-heading section-heading--spaced" />
          <Prose paragraphs={t.principles.paragraphs} />
        </div>
      </section>

      <section className="band">
        <div className="container byok">
          <div>
            <SectionLabel index="04">{t.byok.label}</SectionLabel>
            <Slogan text={t.byok.title} className="section-heading" />
            <p className="byok__text">{t.byok.text}</p>
          </div>
          <p className="byok__providers">
            {t.byok.providersLabel}:{" "}
            {t.byok.providers.map((provider) => `${provider.name} (${provider.models})`).join(", ")}.
          </p>
        </div>
      </section>

      <section className="band band--brand band--closing">
        <div className="container">
          <SectionLabel index="05" onBrand>
            {t.status.label}
          </SectionLabel>
          <Slogan text={t.status.title} className="display-title status__title" />
          <p className="status__text">{t.status.text}</p>
          <a href={waitlistHref} className="btn btn--primary status__cta">
            {t.waitlist}
            <span aria-hidden="true" className="btn__arrow">
              →
            </span>
          </a>
        </div>
      </section>
    </>
  );
}
