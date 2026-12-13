"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import WordReveal from "@/components/home/word-reveal";

const faqs = [
  {
    question: "How long does a website take to build?",
    answer:
      "Most websites are completed within a few days to a few weeks depending on complexity and the scope of features required.",
  },
  {
    question: "Do you provide hosting?",
    answer:
      "Yes, we provide web hosting solutions and full deployment assistance to get your site live and running reliably.",
  },
  {
    question: "Can you help with domains?",
    answer:
      "Absolutely. We assist clients with domain registration, DNS configuration, and full setup so everything works seamlessly.",
  },
  {
    question: "Do you build custom applications?",
    answer:
      "Yes, we develop custom web applications tailored to your specific business needs, from dashboards to booking systems and beyond.",
  },
  {
    question: "Will my website work on mobile devices?",
    answer:
      "Yes, every website and application we build is fully responsive and optimized for all screen sizes from day one.",
  },
  {
    question: "How is pricing determined?",
    answer:
      "Every project is unique, so pricing depends on your requirements, features, and timeline. Contact us for a custom quote tailored to your business.",
  },
];

export default function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-canvas py-24 text-ink md:py-40">
      <div className="mx-auto grid max-w-[90rem] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
        <div className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
          <WordReveal
            text="Questions, answered"
            className="text-[clamp(2.4rem,5vw,4.6rem)] font-medium leading-[0.95] tracking-[-0.045em]"
          />
          <p className="mt-5 max-w-xs leading-relaxed text-ink/60">Anything else? Ask us on WhatsApp and we will get back to you.</p>
        </div>

        <ul className="space-y-2 lg:col-span-7 lg:col-start-6">
          {faqs.map(({ question, answer }, idx) => {
            const isOpen = openIdx === idx;
            const panelId = `faq-panel-${idx}`;
            return (
              <motion.li
                key={question}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.7, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className={`rounded-[22px] transition-colors duration-300 ${isOpen ? "bg-white shadow-[0_20px_40px_-30px_rgb(11_17_32/0.35)]" : "bg-white/50 hover:bg-white/80"}`}
              >
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left md:px-7"
                  >
                    <span className="text-[1.02rem] font-semibold tracking-[-0.01em] md:text-lg">{question}</span>
                    <span
                      aria-hidden="true"
                      className={`grid size-8 shrink-0 place-items-center rounded-full border border-ink/10 text-lg leading-none transition-transform duration-300 ${isOpen ? "rotate-45 bg-ink text-white" : ""}`}
                    >
                      +
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-[60ch] px-6 pb-6 text-[0.95rem] leading-relaxed text-ink/65 md:px-7">{answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
