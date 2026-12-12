import {getTranslations} from "next-intl/server";
import Image from "next/image";
import {localizedUrl} from "@/lib/site";

const professionalWork = [
  {
    id: "strom",
    company: "Strom Power",
    companyUrl: "https://strompower.com/",
    client: null,
    imageUrl: "/img/portfolio/strom-power.webp",
  },
  {
    id: "indra",
    company: "Indra",
    companyUrl: "https://www.indragroup.com/es/america-latina/colombia",
    client: {name: "BBVA Colombia", url: "https://www.bbva.com.co/"},
    imageUrl: "/img/portfolio/bbva.png",
  },
  {
    id: "endava",
    company: "Endava",
    companyUrl: "https://www.endava.com/",
    client: {name: "Coign", url: "https://www.coign.com/"},
    imageUrl: "/img/portfolio/coign.png",
  },
  {
    id: "sophos",
    company: "Sophos Solutions",
    companyUrl: "https://www.gft.com/co/es",
    client: {name: "Tuya S.A.", url: "https://www.tuya.com.co/"},
    imageUrl: "/img/portfolio/tuya.png",
  },
] as const;

const galleryImageSizes = "(max-width: 585px) 100vw, (max-width: 1060px) 50vw, 30vw";

export async function generateMetadata({
  params,
}: {
  params: {locale: string};
}) {
  const t = await getTranslations({locale: params.locale, namespace: "App"});
  const localizedPath = params.locale === "en" ? "/portfolio" : "/portafolio";

  return {
    title: `${t("Portfolio.title")} | ${t("Global.name")}`,
    description: t("Portfolio.seoDescription"),
    alternates: {
      canonical: localizedUrl(params.locale, localizedPath),
      languages: {
        "es-CO": localizedUrl("es", "/portafolio"),
        "en-US": localizedUrl("en", "/portfolio"),
        "x-default": localizedUrl("es", "/portafolio"),
      },
    },
  };
}

interface Item {
  imageUrl: string;
  link: string;
  category: string;
  company: string;
  description: string;
}

export default async function PortfolioPage() {
  const t = await getTranslations({namespace: "App"});
  const items = t.raw("Portfolio.items") as Item[];

  return (
    <article className="content__page content__portfolio">
      <header className="portfolio__header">
        <h1 className="portfolio__title">{t("Portfolio.title")}</h1>
      </header>

      <section aria-labelledby="personal-projects">
        <header className="portfolio__section-header">
          <h2 className="portfolio__section-title" id="personal-projects">
            {t("Portfolio.personalTitle")}
          </h2>
          <p className="portfolio__subtitle">{t("Portfolio.subtitle")}</p>
        </header>

        <div className="portfolio__gallery">
          {items.map((item, index) => (
            <article className="gallery__item" key={item.company}>
              <a
                href={item.link}
                className="gallery__link"
                target="_blank"
                rel="noreferrer"
                aria-label={`${t("Portfolio.viewProject")}: ${item.company}`}
                aria-describedby={`project-description-${index}`}
              >
                <div className="gallery__container-image">
                  <Image
                    className="gallery__image"
                    src={item.imageUrl}
                    alt=""
                    fill
                    sizes={galleryImageSizes}
                  />
                </div>

                <div className="gallery__caption">
                  <div className="gallery__project">
                    <h3 className="gallery__title">{item.company}</h3>
                    <span className="gallery__category">{item.category}</span>
                    <p className="gallery__description" id={`project-description-${index}`}>
                      {item.description}
                    </p>
                  </div>
                  <span className="gallery__icon" aria-hidden="true">
                    <i className="fa-solid fa-arrow-up-right-from-square" />
                  </span>
                </div>
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="portfolio__professional" aria-labelledby="professional-experience">
        <header className="portfolio__section-header">
          <h2 className="portfolio__section-title" id="professional-experience">
            {t("Portfolio.professional.title")}
          </h2>
          <p className="portfolio__subtitle">{t("Portfolio.professional.subtitle")}</p>
        </header>

        <div className="portfolio__gallery">
          {professionalWork.map((work) => (
            <article className="gallery__item portfolio__work" key={work.id}>
              <div className="gallery__container-image">
                <Image
                  className="gallery__image"
                  src={work.imageUrl}
                  alt={t("Portfolio.professional.screenshot", {
                    name: work.client?.name ?? work.company,
                  })}
                  fill
                  sizes={galleryImageSizes}
                />
              </div>

              <div className="portfolio__work-body">
                <h3 className="gallery__title">{work.company}</h3>
                <p className="gallery__category">
                  {work.client?.name ?? t(`Portfolio.professional.${work.id}.role`)}
                </p>
                <p className="gallery__description">
                  {t(`Portfolio.professional.${work.id}.description`)}
                </p>
                <div className="portfolio__work-links">
                  {work.client && (
                    <a href={work.client.url} target="_blank" rel="noreferrer">
                      {t("Portfolio.professional.clientSite", {client: work.client.name})}
                      <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" />
                    </a>
                  )}
                  <a href={work.companyUrl} target="_blank" rel="noreferrer">
                    {t(`Portfolio.professional.${work.id}.companySite`)}
                    <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </article>
  );
}
