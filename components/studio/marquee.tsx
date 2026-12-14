const PHRASES = ["Let's build it properly", "Fast sites included", "Made in Harare"];

/** Tilted tangerine band of endlessly scrolling text. */
export default function Marquee() {
  const run = Array.from({ length: 4 }, () => PHRASES).flat();
  return (
    <div className="relative z-20 -my-6 overflow-hidden py-6" aria-hidden="true">
      <div className="-rotate-2 bg-tangerine py-3 sm:py-4">
        <div className="marquee-track flex w-max">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0">
              {run.map((p, i) => (
                <span
                  key={`${copy}-${i}`}
                  className="font-display flex items-center whitespace-nowrap px-4 text-[clamp(1.4rem,3.2vw,2.6rem)] uppercase leading-none text-cream"
                >
                  {p}
                  <span className="ml-8 inline-block h-2.5 w-2.5 rounded-full bg-cream" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
