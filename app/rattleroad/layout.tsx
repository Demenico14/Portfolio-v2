import type { Metadata } from "next";
import { RATTLE_ROAD_PACKAGE, RATTLE_ROAD_PLAY_LIVE, RATTLE_ROAD_PLAY_URL } from "@/lib/rattleroad";

const description =
  "Rattle Road: Hill Racing is a free cartoon physics hill-driving game across Zimbabwe. Drive minibuses, tractors and scotch carts from Rural Roads to Victoria Falls. No ads, no data collected, plays offline.";

export const metadata: Metadata = {
  title: "Rattle Road: Hill Racing — a hill-driving game across Zimbabwe",
  description,
  keywords: [
    "Rattle Road",
    "Rattle Road Hill Racing",
    "hill racing game",
    "physics driving game",
    "Zimbabwe game",
    "offline driving game Android",
    "Modern Digital Labs",
  ],
  alternates: {
    canonical: "/rattleroad",
  },
  openGraph: {
    type: "website",
    url: "https://moderndigitallabs.co.zw/rattleroad",
    title: "Rattle Road: Hill Racing",
    description,
    images: [{ url: "/rattleroad/feature-graphic.jpg", width: 1024, height: 500, alt: "Rattle Road: Hill Racing" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rattle Road: Hill Racing",
    description,
    images: ["/rattleroad/feature-graphic.jpg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "VideoGame",
  "@id": "https://moderndigitallabs.co.zw/rattleroad#game",
  name: "Rattle Road: Hill Racing",
  url: "https://moderndigitallabs.co.zw/rattleroad",
  description,
  genre: ["Racing", "Driving", "Physics"],
  gamePlatform: "Android",
  operatingSystem: "ANDROID",
  applicationCategory: "GameApplication",
  image: "https://moderndigitallabs.co.zw/rattleroad/icon.png",
  screenshot: "https://moderndigitallabs.co.zw/rattleroad/02_victoria_falls.jpg",
  identifier: RATTLE_ROAD_PACKAGE,
  ...(RATTLE_ROAD_PLAY_LIVE ? { installUrl: RATTLE_ROAD_PLAY_URL } : {}),
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  author: { "@id": "https://moderndigitallabs.co.zw/#organization" },
  publisher: { "@id": "https://moderndigitallabs.co.zw/#organization" },
};

export default function RattleRoadLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      {children}
    </>
  );
}
