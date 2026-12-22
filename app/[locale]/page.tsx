import { notFound } from "next/navigation";

import { Agents } from "../components/home/agents";
import { Audit } from "../components/home/audit";
import { Clients } from "../components/home/clients";
import { Experience } from "../components/home/experience";
import { Founder } from "../components/home/founder";
import { Hero } from "../components/home/hero";
import { LiveClocks } from "../components/home/live-clocks";
import { OpenSource } from "../components/home/open-source";
import { Products } from "../components/home/products";
import { Security } from "../components/home/security";
import { ContractCurve, VerbGlyphs } from "../components/home/section-visuals";
import { Testimonials } from "../components/home/testimonials";
import { Prose } from "../components/prose";
import { Slogan } from "../components/motion";
import { Situations } from "../components/home/situations";
import { SectionLabel } from "../components/section-label";
import { getDictionary } from "../i18n/get-dictionary";
import { htmlLang, isLocale } from "../i18n/locales";
import { localizedMetadata } from "../i18n/metadata";
import { CONTACT_EMAIL, mailto } from "../i18n/site";

export async function generateMetadata({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return localizedMetadata(locale, "", getDictionary(locale).meta);
}

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  const lang = htmlLang[locale];

  return (
    <>
      <Hero copy={t.hero} lang={lang} />
      <Clients copy={t.clients} />

      <section id="why-klock" className="band">
        <div className="container">
          <SectionLabel index="01">{t.moat.label}</SectionLabel>
          <div className="section-head section-head--visual">
            <div>
              <Slogan text={t.moat.title} className="section-heading" />
              <p className="section-head__intro">{t.moat.intro}</p>
            </div>
            <ContractCurve visual={t.moat.visual} />
          </div>
          <Prose paragraphs={t.moat.paragraphs} />
        </div>
      </section>

      <section id="services" className="band band--alt">
        <div className="container">
          <SectionLabel index="02">{t.services.label}</SectionLabel>
          <div className="section-head section-head--visual">
            <div>
              <Slogan text={t.services.title} className="section-heading" />
              <p className="section-head__intro">{t.services.intro}</p>
            </div>
            <VerbGlyphs visual={t.services.visual} />
          </div>
          <Prose paragraphs={t.services.paragraphs} />
        </div>
      </section>

      <Situations
        label={t.useCases.label}
        title={t.useCases.title}
        intro={t.useCases.intro}
        paragraphs={t.useCases.paragraphs}
        visual={t.useCases.visual}
      />

      <Agents copy={t.agents} />
      <Security copy={t.security} />
      <Experience copy={t.experience} />
      <Testimonials copy={t.testimonials} />
      <Products copy={t.products} locale={locale} />
      <OpenSource copy={t.openSource} />

      <section id="process" className="band band--alt">
        <div className="container">
          <SectionLabel index="10">{t.process.label}</SectionLabel>
          <Slogan text={t.process.title} className="section-heading section-heading--spaced" />
          <Prose paragraphs={t.process.paragraphs} />
          <Audit copy={t.audit} />
        </div>
      </section>

      <section id="about" className="band">
        <div className="container">
          <SectionLabel index="11">{t.about.label}</SectionLabel>
          <div className="about">
            <div>
              <Slogan text={t.about.title} className="section-heading" />
              {t.about.paragraphs.map((paragraph) => (
                <p key={paragraph} className="about__text">
                  {paragraph}
                </p>
              ))}
            </div>
            <Founder copy={t.founder} />
          </div>
        </div>
      </section>

      <section id="contact" className="band band--brand band--closing">
        <div className="container">
          <SectionLabel index="12" onBrand>
            {t.contact.label}
          </SectionLabel>
          <Slogan text={t.contact.title} className="display-title contact__title" />
          <p className="contact__text">{t.contact.text}</p>
          <p className="contact__signature">{t.contact.signature}</p>
          <a href={mailto()} className="contact__email mono">
            <span>{CONTACT_EMAIL}</span>
            <span aria-hidden="true">→</span>
          </a>
          <LiveClocks lang={lang} labels={t.contact.clocks} variant="contact" />
        </div>
      </section>
    </>
  );
}
