'use client'
import Link from 'next/link'
import React from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { SERVICES } from '@/lib/services'

const links = [
    { name: 'Services', href: '/services' },
    { name: 'Work', href: '/#projects' },
    { name: 'Why MDL', href: '/#why-mdl' },
    { name: 'Process', href: '/#process' },
    { name: 'FAQ', href: '/#faq' },
    { name: 'Contact', href: '/#contact' },
]

const ease = [0.22, 1, 0.36, 1] as const

/** Floating pill bar: logo tile on the left, a solid call to action and a round menu button on the right. */
export const HeroHeader = () => {
    const [open, setOpen] = React.useState(false)
    const [scrolled, setScrolled] = React.useState(false)

    React.useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 12)
        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    React.useEffect(() => {
        document.documentElement.style.overflow = open ? 'hidden' : ''
        const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
        window.addEventListener('keydown', onKey)
        return () => {
            document.documentElement.style.overflow = ''
            window.removeEventListener('keydown', onKey)
        }
    }, [open])

    const close = () => setOpen(false)

    return (
        <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-5 sm:pt-4">
            <motion.nav
                aria-label="Main"
                initial={{ y: -24, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease, delay: 0.1 }}
                className={`relative mx-auto flex max-w-[90rem] items-center justify-between rounded-full border p-1.5 text-ink backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-500 ${
                    scrolled || open
                        ? 'border-ink/[0.06] bg-white/80 shadow-[0_10px_30px_-12px_rgb(11_17_32/0.25)]'
                        : 'border-white/60 bg-white/55'
                }`}
            >
                <Link href="/" onClick={close} aria-label="Modern Digital Labs, home" className="group flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-[11px] bg-ink font-serif text-[0.78rem] font-bold tracking-[0.04em] text-white transition-transform duration-300 group-hover:rotate-[-6deg]">
                        MDL
                    </span>
                    <span className="hidden font-serif text-[0.68rem] font-semibold uppercase tracking-[0.26em] sm:inline">
                        Modern Digital Labs
                    </span>
                </Link>

                <div className="flex items-center gap-1.5">
                    <Link
                        href="/#contact"
                        onClick={close}
                        className="group inline-flex h-10 items-center gap-2 rounded-full bg-ink pl-5 pr-4 text-[0.85rem] font-medium text-white transition-colors duration-200 hover:bg-signal-deep"
                    >
                        Start a project
                        <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
                    </Link>
                    <button
                        type="button"
                        onClick={() => setOpen((o) => !o)}
                        aria-expanded={open}
                        aria-controls="site-menu"
                        aria-label={open ? 'Close menu' : 'Open menu'}
                        className="relative grid size-10 place-items-center rounded-full border border-ink/10 bg-white transition-colors hover:bg-paper"
                    >
                        <span className={`absolute h-[1.5px] w-4 bg-ink transition-transform duration-300 ${open ? 'rotate-45' : '-translate-y-[3px]'}`} />
                        <span className={`absolute h-[1.5px] w-4 bg-ink transition-transform duration-300 ${open ? '-rotate-45' : 'translate-y-[3px]'}`} />
                    </button>
                </div>
            </motion.nav>

            <AnimatePresence>
                {open && (
                    <>
                        <motion.div
                            key="scrim"
                            aria-hidden="true"
                            onClick={close}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 -z-10 bg-ink/20 backdrop-blur-sm"
                        />
                        <motion.div
                            key="menu"
                            id="site-menu"
                            initial={{ opacity: 0, y: -16, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -12, scale: 0.98 }}
                            transition={{ duration: 0.45, ease }}
                            className="relative mx-auto mt-2 max-h-[calc(100svh-6rem)] max-w-[90rem] origin-top overflow-y-auto rounded-[28px] bg-white p-6 text-ink shadow-[0_30px_60px_-20px_rgb(11_17_32/0.35)] sm:p-10"
                        >
                            <div className="grid gap-10 md:grid-cols-[1.4fr_1fr]">
                                <ul>
                                    {links.map((item, i) => (
                                        <motion.li
                                            key={item.name}
                                            initial={{ opacity: 0, y: 24 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ duration: 0.55, ease, delay: 0.05 + i * 0.045 }}
                                        >
                                            <Link
                                                href={item.href}
                                                onClick={close}
                                                className="group flex items-baseline gap-4 py-1.5 text-[clamp(2rem,5vw,3.6rem)] leading-[1.05]"
                                            >
                                                <span className="mono-label text-[11px] text-ink/40">{String(i + 1).padStart(2, '0')}</span>
                                                <span className="display transition-colors duration-300 group-hover:text-signal-deep">{item.name}</span>
                                            </Link>
                                        </motion.li>
                                    ))}
                                </ul>
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ duration: 0.5, delay: 0.3 }}
                                    className="flex flex-col justify-between gap-8 md:border-l md:border-ink/10 md:pl-10"
                                >
                                    <div>
                                        <p className="mono-label text-[11px] text-ink/50">Services</p>
                                        <ul className="mt-4 space-y-2">
                                            {SERVICES.map((s) => (
                                                <li key={s.slug}>
                                                    <Link href={`/services/${s.slug}`} onClick={close} className="text-[0.95rem] text-ink/75 transition-colors hover:text-ink">
                                                        {s.name}
                                                    </Link>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    <p className="mono-label text-[11px] text-ink/50">Harare, Zimbabwe</p>
                                </motion.div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </header>
    )
}
