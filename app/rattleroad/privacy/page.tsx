import type { Metadata } from "next";
import { RattleRoadHeader } from "@/components/rattleroad-header";
import RattleRoadFooter from "@/components/rattleroad-footer";
import { RATTLE_ROAD_CONTACT_EMAIL } from "@/lib/rattleroad";

export const metadata: Metadata = {
  title: "Rattle Road Privacy Policy",
  description:
    "Privacy Policy for Rattle Road: Hill Racing by Modern Digital Labs. The game collects no personal information, has no ads or analytics, and makes no network connections.",
  alternates: { canonical: "/rattleroad/privacy" },
};

// Text mirrors the game's store/privacy_policy.md. Keep the two in sync.
export default function RattleRoadPrivacyPage() {
  return (
    <div className="bg-background text-foreground overflow-x-hidden">
      <RattleRoadHeader />

      <main className="mx-auto max-w-3xl px-6 lg:px-8 pt-32 pb-20 md:pt-36">
        <div className="mb-12">
          <span
            className="inline-flex items-center gap-1.5 mb-5 px-3 py-1 rounded-full text-[11px] font-sans font-semibold uppercase tracking-widest"
            style={{ background: "#F9731615", color: "#C2410C" }}
          >
            <span className="inline-block size-1.5 rounded-full" style={{ background: "#F97316" }} aria-hidden="true" />
            Rattle Road · Legal
          </span>
          <h1 className="font-serif text-3xl font-bold tracking-tight sm:text-4xl">Privacy Policy for Rattle Road</h1>
          <p className="mt-6 text-sm text-foreground/60">Last updated: 2 December 2026</p>
        </div>

        <div className="legal-prose legal-prose-rr space-y-10">
          <section>
            <p>Rattle Road (&ldquo;the game&rdquo;) is made by Modern Digital Labs (MDL).</p>
          </section>

          <section>
            <h2>What we collect</h2>
            <p>
              Nothing. The game does not ask for, collect, store on our servers, or share any personal information. It
              has no accounts, no analytics, no advertising and makes no network connections.
            </p>
          </section>

          <section>
            <h2>What stays on your device</h2>
            <p>
              Your progress (coins, upgrades, best distances, settings) is saved only on your device, in the game&apos;s
              own storage. It is removed when you uninstall the game.
            </p>
          </section>

          <section>
            <h2>Permissions</h2>
            <p>
              The game uses the vibration permission only to vibrate your phone during play. You can turn vibration off
              in the game&apos;s Options.
            </p>
          </section>

          <section>
            <h2>Children</h2>
            <p>The game does not knowingly collect any information from anyone, including children.</p>
          </section>

          <section>
            <h2>Changes</h2>
            <p>
              If the game changes (for example, if ads are added), this policy will be updated before that version is
              released, and the date above will change.
            </p>
          </section>

          <section>
            <h2>Contact</h2>
            <p>
              Questions: <a href={`mailto:${RATTLE_ROAD_CONTACT_EMAIL}`}>{RATTLE_ROAD_CONTACT_EMAIL}</a>
            </p>
          </section>
        </div>
      </main>

      <RattleRoadFooter />
    </div>
  );
}
