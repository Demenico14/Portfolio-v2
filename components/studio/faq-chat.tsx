"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { FAQS } from "@/lib/faqs";

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

/** FAQ as a chat: questions are bubbles you tap, answers come back from MDL. */
export default function FaqChat() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-20 bg-cream px-4 py-28 sm:px-6 sm:py-40">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1.15fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="font-body text-xs font-semibold uppercase tracking-[0.08em] text-char sm:text-sm">Frequently asked questions</p>
          <h2 className="font-display mt-8 text-[clamp(3.2rem,8vw,6.5rem)] uppercase leading-[0.86] text-char">
            Things you
            <br />
            might ask
          </h2>
        </div>

        <ul className="font-body flex flex-col gap-4">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <li key={f.question} className="flex flex-col">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${i}`}
                  className={`self-start rounded-[22px] rounded-bl-md border-2 px-5 py-3.5 text-left text-base font-medium transition-colors sm:text-lg ${
                    isOpen ? "border-tangerine bg-blush text-char" : "border-transparent bg-blush/70 text-char hover:border-tangerine/40"
                  }`}
                >
                  {f.question}
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-answer-${i}`}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="flex items-end justify-end gap-3 pt-3">
                        <motion.p
                          initial={{ scale: 0.6, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ type: "spring", stiffness: 380, damping: 22, delay: 0.08 }}
                          className="max-w-[30rem] origin-bottom-right rounded-[22px] rounded-br-md border-2 border-peach bg-[#FFF8F4] px-5 py-4 text-[0.98rem] leading-relaxed text-char/85"
                        >
                          {f.answer}
                        </motion.p>
                        <span className="font-display grid h-11 w-11 shrink-0 place-items-center rounded-full bg-tangerine text-sm text-cream" aria-hidden="true">
                          MDL
                        </span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
