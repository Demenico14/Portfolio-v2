/**
 * The cards that float, orbit and tile across the home page.
 * Service cards are the 3D icons in /public/services; work cards are Rattle Road screenshots.
 */

export type ShowItem = {
  id: string;
  kind: "service" | "work";
  src: string;
  alt: string;
  label: string;
  href?: string;
};

export const SERVICE_CARDS: ShowItem[] = [
  { id: "website", kind: "service", src: "/services/website.webp", alt: "3D browser window with layout blocks", label: "Websites", href: "/services/website-development" },
  { id: "web-app", kind: "service", src: "/services/web-app.webp", alt: "3D dashboard tablet with charts", label: "Web apps", href: "/services/web-applications" },
  { id: "hosting", kind: "service", src: "/services/hosting.webp", alt: "3D server stack on a cloud under a globe", label: "Hosting", href: "/services/web-hosting" },
  { id: "domains", kind: "service", src: "/services/domains.webp", alt: "3D at-sign orbited by domain tags and a padlock", label: "Domains", href: "/services/domain-registration" },
  { id: "maintenance", kind: "service", src: "/services/maintenance.webp", alt: "3D laptop with a wrench, gear and shield", label: "Support", href: "/services/maintenance-support" },
];

export const WORK_CARDS: ShowItem[] = [
  { id: "falls", kind: "work", src: "/rattleroad/02_victoria_falls.jpg", alt: "Rattle Road: driving past Victoria Falls", label: "Rattle Road" },
  { id: "zimbabwe", kind: "work", src: "/rattleroad/03_great_zimbabwe.jpg", alt: "Rattle Road: Great Zimbabwe stage", label: "Rattle Road" },
  { id: "hwange", kind: "work", src: "/rattleroad/04_hwange_elephants.jpg", alt: "Rattle Road: Hwange elephants stage", label: "Rattle Road" },
  { id: "kariba", kind: "work", src: "/rattleroad/05_kariba.jpg", alt: "Rattle Road: Kariba stage", label: "Rattle Road" },
  { id: "harare", kind: "work", src: "/rattleroad/06_harare_at_night.jpg", alt: "Rattle Road: Harare at night", label: "Rattle Road" },
  { id: "garage", kind: "work", src: "/rattleroad/07_garage_style.jpg", alt: "Rattle Road: vehicle garage", label: "Rattle Road" },
  { id: "title", kind: "work", src: "/rattleroad/01_title.jpg", alt: "Rattle Road title screen", label: "Rattle Road" },
];

/** Services and work interleaved, so any run of cards mixes both. */
export const ALL_CARDS: ShowItem[] = SERVICE_CARDS.flatMap((s, i) => (WORK_CARDS[i] ? [s, WORK_CARDS[i]] : [s])).concat(
  WORK_CARDS.slice(SERVICE_CARDS.length)
);
