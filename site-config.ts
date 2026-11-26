/**
 * site-config — the per-site content boundary (spec §3.2, Q9): chrome
 * components are generic STRUCTURE owned by the registry; everything a
 * visitor reads (nav links, logo, CTA, footer columns, contact) lives HERE.
 * Edit this file for site-wide content changes. Placeholder structure is
 * honest by design (D-017) — fill it with real site content, never fake data.
 */
const REGISTRY_SYNC_ITEMS = [
  "wlr-theme",
  "use-analytics",
  "bind-analytics",
  "button",
  "card",
  "hero-block",
  "wlr-header",
  "wlr-nav",
  "wlr-footer",
  "wlr-themed-footer",
] as const;
import type { WlrFooterProps } from "./components/chrome/wlr-footer";
import type { WlrHeaderProps } from "./components/chrome/wlr-header";

export interface SiteConfig {
  header: WlrHeaderProps;
  footer: WlrFooterProps & { footerVariants?: string[] };
}

export const siteConfig: SiteConfig = {
  header: {
    siteName: "Poki Cards",
    logoImageSrc: "/assets/brand/logo.png",
    nav: { links: [{"label":"Home","href":"/"},{"label":"About","href":"/about"},{"label":"Contact","href":"/contact"},{"label":"Services","href":"/services"},{"label":"E Commerce / Sales","href":"/services/e-commerce-sales"},{"label":"Service Areas","href":"/service-areas"}] },
    cta: {"label":"get a quote","href":"/contact","action":"navigate","target":"/contact","variant":"pill"},
    topBar: {"background":"#3871b0","phone":"1234 123 1234","email":"admin@pokicards.com","promoText":"Eugene · Salem · Portland · Hillsboro"},
    headerBackground: "#fff7ea",
    navAlignment: "center",
  },
  footer: {
    siteName: "Poki Cards",
    columns: [{"title":"Navigation","links":[{"label":"Home","href":"/"},{"label":"About","href":"/about"},{"label":"Contact","href":"/contact"},{"label":"Services","href":"/services"},{"label":"Services","href":"/services/e-commerce-sales"}]},{"title":"Locations","links":[{"label":"Eugene","href":"/contact"},{"label":"Salem","href":"/contact"},{"label":"Portland","href":"/contact"},{"label":"Hillsboro","href":"/contact"},{"label":"Bend","href":"/contact"},{"label":"Beaverton","href":"/contact"},{"label":"Medford","href":"/contact"},{"label":"Springfield","href":"/contact"},{"label":"Corvallis","href":"/contact"}]},{"title":"Contact","links":[{"label":"1234 123 1234","href":"tel:12341231234"}]}],
    footerVariants: [],
    backgroundColor: "#ffffff",
    logoImageSrc: "/assets/brand/logo.png",
    contact: {"phone":"1234 123 1234","serviceAreas":["Eugene","Salem","Portland","Hillsboro","Bend","Beaverton","Medford","Springfield","Corvallis"],"email":"admin@pokicards.com"},
    legal: "© 2026 Poki Cards. All rights reserved.",
  },
};
