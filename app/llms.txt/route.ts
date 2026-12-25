import { en } from "../i18n/dictionaries/en";
import { locales } from "../i18n/locales";
import { openSourceRepos, repoUrl } from "../i18n/open-source-repos";
import { CONTACT_EMAIL, founderLinks, SITE_URL } from "../i18n/site";

export const dynamic = "force-static";

const PAGE_LABELS = {
  en: { home: "Home (English)", relent: "Relent (English)" },
  pt: { home: "Home (Portuguese)", relent: "Relent (Portuguese)" },
} as const;

type Paragraph = { lead: string; text: string };

function prose(paragraphs: readonly Paragraph[]): string[] {
  return paragraphs.flatMap((paragraph) => [`${paragraph.lead} ${paragraph.text}`, ""]);
}

function buildLlmsTxt(): string {
  const { products, relent, openSource, moat, useCases, services, agents, security, experience, testimonials, about, contact } = en;
  const providers = relent.byok.providers.map((provider) => provider.name).join(", ");

  const lines = [
    "# Klock Tecnologia",
    "",
    `> ${en.hero.title}`,
    "",
    `> ${en.meta.description}`,
    "",
    ...about.paragraphs.flatMap((paragraph) => [paragraph, ""]),
    contact.text,
    "",
    contact.signature,
    "",
    "## Why Klock",
    "",
    moat.intro,
    "",
    ...prose(moat.paragraphs),
    "## When people call us",
    "",
    useCases.intro,
    "",
    ...prose(useCases.paragraphs),
    "## Services",
    "",
    services.intro,
    "",
    ...prose(services.paragraphs),
    "## Stack and infrastructure",
    "",
    "Day to day: Laravel, PHP, CodeIgniter, Node, NestJS, React, Next, TypeScript and Rust. Infrastructure and hosting: Docker, AWS, Terraform, Laravel Cloud and Hostinger, depending on where the system already lives. Laravel in Rust is followed and tested carefully. It is not sold as production ready.",
    "",
    `## ${agents.label}`,
    "",
    agents.intro,
    "",
    ...prose(agents.paragraphs),
    agents.proofText,
    "",
    ...agents.repos.flatMap((repo) => [`[${repo.name}](${founderLinks.github}/${repo.name}): ${repo.text}`, ""]),
    "## Security",
    "",
    security.intro,
    "",
    ...prose(security.paragraphs),
    ...security.tools.repos.flatMap((repo) => [
      `[${repo.name}](${founderLinks.github}/${repo.name}): ${repo.text}`,
      "",
    ]),
    "## Cases",
    "",
    experience.intro,
    "",
    ...prose(experience.paragraphs),
    "## Testimonials",
    "",
    testimonials.intro,
    "",
    `[${testimonials.linkLabel}](${founderLinks.linkedinRecommendations})`,
    "",
    ...testimonials.items.flatMap((item) => [`"${item.quote}" (${item.attribution})`, ""]),
    "## Products",
    "",
    `[Relent](${SITE_URL}/en/relent): ${products.tagline} ${products.flow}`,
    "",
    `${relent.byok.title} ${relent.byok.text}`,
    "",
    `${relent.byok.providersLabel}: ${providers}`,
    "",
    "## Open source",
    "",
    openSource.intro,
    "",
    ...openSourceRepos.flatMap((name) => [`[${name}](${repoUrl(name)}): ${openSource.repos[name].description}`, ""]),
    "## Pages",
    "",
    ...locales.flatMap((locale) => [
      `[${PAGE_LABELS[locale].home}](${SITE_URL}/${locale})`,
      "",
      `[${PAGE_LABELS[locale].relent}](${SITE_URL}/${locale}/relent)`,
      "",
    ]),
    "## Contact",
    "",
    `Email: ${CONTACT_EMAIL}`,
    "",
    `GitHub: [${openSource.profile}](${founderLinks.github})`,
    "",
  ];
  return lines.join("\n");
}

export function GET(): Response {
  return new Response(buildLlmsTxt(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
