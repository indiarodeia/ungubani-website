import type { Locale } from "@/lib/locale";

import * as sitePt from "./site";
import * as siteEn from "./en/site";
import * as siteFr from "./fr/site";
import * as homePt from "./home";
import * as homeEn from "./en/home";
import * as homeFr from "./fr/home";
import * as aboutPt from "./about";
import * as aboutEn from "./en/about";
import * as aboutFr from "./fr/about";
import * as contactPt from "./contact";
import * as contactEn from "./en/contact";
import * as contactFr from "./fr/contact";
import * as projectsPt from "./projects";
import * as projectsEn from "./en/projects";
import * as projectsFr from "./fr/projects";
import * as servicesPt from "./services";
import * as servicesEn from "./en/services";
import * as servicesFr from "./fr/services";
import * as lsfPt from "./lsf";
import * as lsfEn from "./en/lsf";
import * as lsfFr from "./fr/lsf";
import * as sustainabilityPt from "./sustainability";
import * as sustainabilityEn from "./en/sustainability";
import * as sustainabilityFr from "./fr/sustainability";
import * as legalPt from "./legal";
import * as legalEn from "./en/legal";
import * as legalFr from "./fr/legal";
import * as servicePagesPt from "./service-pages";
import * as servicePagesEn from "./en/service-pages";
import * as servicePagesFr from "./fr/service-pages";

export const dictionaries = {
  pt: {
    site: sitePt,
    home: homePt,
    about: aboutPt,
    contact: contactPt,
    projects: projectsPt,
    services: servicesPt,
    lsf: lsfPt,
    sustainability: sustainabilityPt,
    legal: legalPt,
    servicePages: servicePagesPt,
  },
  en: {
    site: siteEn,
    home: homeEn,
    about: aboutEn,
    contact: contactEn,
    projects: projectsEn,
    services: servicesEn,
    lsf: lsfEn,
    sustainability: sustainabilityEn,
    legal: legalEn,
    servicePages: servicePagesEn,
  },
  fr: {
    site: siteFr,
    home: homeFr,
    about: aboutFr,
    contact: contactFr,
    projects: projectsFr,
    services: servicesFr,
    lsf: lsfFr,
    sustainability: sustainabilityFr,
    legal: legalFr,
    servicePages: servicePagesFr,
  },
} satisfies Record<Locale, unknown>;

export function getDictionary(locale: Locale) {
  return dictionaries[locale];
}
