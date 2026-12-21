import Link from "next/link";
import { Slogan } from "../motion";

import type { Locale } from "../../i18n/locales";
import type { Dictionary } from "../../i18n/dictionaries/pt";
import { SectionLabel } from "../section-label";

type Props = { copy: Dictionary["products"]; locale: Locale };

export function Products({ copy, locale }: Props) {
  return (
    <section id="products" className="band band--alt">
      <div className="container">
        <SectionLabel index="08">{copy.label}</SectionLabel>
        <div className="section-head">
          <Slogan text={copy.title} className="section-heading" />
          <p className="section-head__intro">{copy.intro}</p>
        </div>
        <div className="product-card">
          <div className="product-card__body">
            <span className="status-pill mono-label">
              <span className="status-pill__dot" aria-hidden="true" />
              {copy.status}
            </span>
            <h3 className="product-card__name">Relent</h3>
            <p className="product-card__tagline">{copy.tagline}</p>
            <p className="product-card__text">{copy.text}</p>
            <Link href={`/${locale}/relent`} className="btn btn--dark product-card__cta">
              {copy.cta}
              <span aria-hidden="true" className="btn__arrow">
                →
              </span>
            </Link>
          </div>
          <div className="product-card__flow">
            <p className="product-card__flow-text">{copy.flow}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
