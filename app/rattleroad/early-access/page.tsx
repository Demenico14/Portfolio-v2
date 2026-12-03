import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { RattleRoadHeader } from "@/components/rattleroad-header";
import RattleRoadFooter from "@/components/rattleroad-footer";
import RattleRoadEarlyAccess from "@/components/rattleroad-early-access";
import { RATTLE_ROAD_TESTING_URL } from "@/lib/rattleroad";

const description =
  "Join Rattle Road: Hill Racing early access on Google Play. Anyone with an Android phone can play the game before launch, for free, and send feedback to Modern Digital Labs.";

export const metadata: Metadata = {
  title: "Rattle Road Early Access — play it before launch",
  description,
  alternates: { canonical: "/rattleroad/early-access" },
  openGraph: {
    type: "website",
    url: "https://moderndigitallabs.co.zw/rattleroad/early-access",
    title: "Rattle Road Early Access",
    description,
    images: [{ url: "/rattleroad/feature-graphic.jpg", width: 1024, height: 500, alt: "Rattle Road: Hill Racing" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rattle Road Early Access",
    description,
    images: ["/rattleroad/feature-graphic.jpg"],
  },
};

const faqs = [
  {
    q: "Who can join?",
    a: "Anyone with an Android phone and a Google account. There's no sign-up list: open the early access page on Google Play and tap \"Become a tester\".",
  },
  {
    q: "Does it cost anything?",
    a: "No. Rattle Road is free, with no ads and no in-app purchases during early access.",
  },
  {
    q: "Is it the finished game?",
    a: "Not quite. Early access builds can have bugs and rough edges, and things may change between updates. That's where your feedback helps.",
  },
  {
    q: "Will I keep my progress?",
    a: "Your coins, upgrades and best distances are saved on your phone and carry over when the game updates. They're removed only if you uninstall it.",
  },
  {
    q: "Is it on iPhone?",
    a: "Not yet. Rattle Road is Android only for now.",
  },
  {
    q: "How do I leave early access?",
    a: "Open the same Google Play early access page and choose \"Leave the program\", then reinstall from Google Play once the game is publicly released.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function RattleRoadEarlyAccessPage() {
  return (
    <div className="bg-background text-foreground overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />
      <RattleRoadHeader />

      <RattleRoadEarlyAccess standalone />

      <section className="border-t border-border py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground">Questions</h2>
          <dl className="mt-8 divide-y divide-border border-y border-border">
            {faqs.map((f) => (
              <div key={f.q} className="py-6">
                <dt className="font-serif text-base font-bold text-foreground">{f.q}</dt>
                <dd className="mt-2 text-sm text-foreground/65 leading-relaxed font-sans">{f.a}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 text-sm text-foreground/60 font-sans">
            Early access link to share:{" "}
            <a href={RATTLE_ROAD_TESTING_URL} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 break-all">
              {RATTLE_ROAD_TESTING_URL}
            </a>
          </p>
        </div>
      </section>

      <section className="py-20 border-t border-border bg-card">
        <div className="mx-auto max-w-5xl px-6 lg:px-12 flex flex-col md:flex-row items-center gap-10">
          <div
            className="relative w-full md:w-1/2 overflow-hidden rounded-2xl shadow-xl"
            style={{ aspectRatio: "1024/500" }}
          >
            <Image
              src="/rattleroad/feature-graphic.jpg"
              alt="Rattle Road: Hill Racing"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 90vw, 480px"
            />
          </div>
          <div className="md:w-1/2">
            <h2 className="font-serif text-2xl font-bold text-foreground">New to Rattle Road?</h2>
            <p className="mt-3 text-sm text-foreground/65 leading-relaxed font-sans">
              A cartoon physics hill-driving game across Zimbabwe, from Rural Roads to Victoria Falls, with six vehicles to
              upgrade and style.
            </p>
            <Link
              href="/rattleroad"
              className="mt-5 inline-flex items-center rounded-full border border-border px-5 py-2.5 text-sm font-semibold hover:bg-muted transition-colors"
            >
              See the game
            </Link>
          </div>
        </div>
      </section>

      <RattleRoadFooter />
    </div>
  );
}
