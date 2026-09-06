import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Lenis from '@studio-freight/lenis';
import { motion } from 'framer-motion';
import { ArrowLeft, Github, BarChart2, Code2, ArrowUpRight } from 'lucide-react';
import { FadeUp, SlideIn, TiltCard, MaskReveal, ScrollProgress, CursorLabel } from '../components/Primitives';
import { FREELANCE_PROJECTS } from '../data/freelance';

const accentMap = {
  primary:   { text: 'text-primary',   border: 'border-primary/30',   bg: 'bg-primary/10',   hover: 'hover:border-primary/60',   grad: 'from-primary'   },
  secondary: { text: 'text-secondary', border: 'border-secondary/30', bg: 'bg-secondary/10', hover: 'hover:border-secondary/60', grad: 'from-secondary' },
  tertiary:  { text: 'text-tertiary',  border: 'border-tertiary/30',  bg: 'bg-tertiary/10',  hover: 'hover:border-tertiary/60',  grad: 'from-tertiary'  },
};

export default function Freelance() {
  useEffect(() => {
    document.title = 'Freelance Projects | Badrul Alam';
    window.scrollTo(0, 0);
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
    });
    const raf = (time) => { lenis.raf(time); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
    return () => {
      lenis.destroy();
      document.title = 'Badrul Alam | Senior Software QA Engineer & SDET';
    };
  }, []);

  return (
    <div className="relative min-h-screen font-sans bg-[#040d18] text-white overflow-hidden">
      <ScrollProgress />
      <CursorLabel />

      {/* ── Background layers ── */}
      <div className="fixed inset-0 pointer-events-none -z-10">
        <div className="aurora animate-float-slow"  style={{ width: 700, height: 700, background: '#adc6ff', top: '-10%',  left: '-5%',  opacity: 0.12 }} />
        <div className="aurora animate-float-slower" style={{ width: 500, height: 500, background: '#c4abff', bottom: '10%', right: '-5%', opacity: 0.10 }} />
        <div className="aurora animate-float-slow"  style={{ width: 400, height: 400, background: '#4ae176', top: '50%',   left: '40%',  opacity: 0.07 }} />
        <div className="absolute inset-0 grid-bg opacity-30" />
      </div>

      {/* ── Nav ── */}
      <header className="sticky top-0 z-50 border-b border-white/8 bg-[#040d18]/70 backdrop-blur-2xl">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link
            to="/"
            className="flex items-center gap-2 text-white/60 hover:text-white transition-colors group text-sm font-mono tracking-widest uppercase"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-300" />
            Back
          </Link>
          <span className="font-display font-bold text-sm tracking-[0.3em] text-white">BADRUL · FREELANCE</span>
          <a
            href="mailto:badrul.testops@gmail.com"
            className="hidden md:flex items-center gap-2 px-5 py-2 rounded-full border border-white/15 bg-white/5 text-xs font-bold tracking-widest uppercase hover:border-primary hover:text-primary transition-colors"
          >
            Hire Me <ArrowUpRight className="w-3 h-3" />
          </a>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 md:px-12 pb-32">

        {/* ── Hero ── */}
        <section className="pt-24 pb-20">
          <motion.p
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}
            className="text-secondary font-mono text-xs tracking-[0.4em] uppercase mb-6 flex items-center gap-3"
          >
            <span className="h-px w-8 bg-secondary" /> Freelance Automation & Scraping
          </motion.p>
          <MaskReveal
            as="h1"
            text="Projects built for real clients."
            className="font-display text-5xl md:text-7xl lg:text-8xl text-white font-bold tracking-tight leading-[1.0] block"
            stagger={0.08}
            duration={1.3}
          />
          <motion.p
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.8 }}
            className="mt-8 text-on-surface-variant text-lg md:text-xl max-w-2xl leading-relaxed"
          >
            Python · Playwright · Selenium · Scrapy · Flask. Every project below was delivered on Upwork for a paying client — real problem, real data, real outcome.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.0, duration: 0.7 }}
            className="mt-8 flex items-center gap-6 font-mono text-sm text-white/50"
          >
            <span className="flex items-center gap-2"><Code2 className="w-4 h-4 text-primary" /> {FREELANCE_PROJECTS.length} Projects</span>
            <span className="h-4 w-px bg-white/20" />
            <span className="flex items-center gap-2"><BarChart2 className="w-4 h-4 text-secondary" /> 5.0 ★ Upwork Rating</span>
          </motion.div>
        </section>

        {/* ── Project Grid ── */}
        <section className="grid md:grid-cols-2 gap-6">
          {FREELANCE_PROJECTS.map((project, i) => {
            const a = accentMap[project.accent];
            return (
              <SlideIn key={project.title} from={i % 2 === 0 ? 'left' : 'right'} distance={60} duration={0.9} delay={(i % 4) * 0.07}>
                <TiltCard className="h-full group" max={4}>
                  <div className={`relative h-full grad-border bg-surface-high/20 backdrop-blur-xl rounded-3xl p-8 flex flex-col gap-6 ${a.hover} transition-colors duration-500 overflow-hidden`}>

                    {/* Hover glow */}
                    <div className={`absolute -top-24 -right-24 w-64 h-64 rounded-full bg-gradient-to-br ${a.grad} to-transparent opacity-0 group-hover:opacity-10 blur-3xl transition-opacity duration-700 pointer-events-none`} />

                    {/* Header row */}
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex flex-col gap-1">
                        <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border ${a.border} ${a.bg} text-[10px] ${a.text} font-mono tracking-widest uppercase w-fit`}>
                          <Code2 className="w-3 h-3" /> {String(i + 1).padStart(2, '0')} · {project.platform}
                        </span>
                        <p className="text-white/40 font-mono text-[10px] tracking-widest uppercase mt-1">{project.client} · {project.period}</p>
                      </div>
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border ${a.border} ${a.bg} ${a.text} text-[11px] font-mono tracking-widest uppercase hover:scale-105 transition-transform shrink-0`}
                        >
                          <Github className="w-3.5 h-3.5" /> Code
                        </a>
                      )}
                    </div>

                    {/* Title */}
                    <h2 className="text-2xl md:text-3xl text-white font-bold font-display leading-snug">{project.title}</h2>

                    {/* Description */}
                    <p className="text-white/75 text-sm md:text-base leading-relaxed">{project.description}</p>

                    {/* Approach */}
                    <div className={`rounded-2xl border ${a.border} ${a.bg} p-5`}>
                      <p className={`${a.text} font-mono text-[10px] tracking-widest uppercase font-bold mb-2`}>Approach</p>
                      <p className="text-white/65 text-sm leading-relaxed">{project.approach}</p>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-3">
                      {project.stats.map((s) => (
                        <div key={s.label} className="flex flex-col items-center text-center bg-white/5 rounded-2xl py-4 px-2 border border-white/8">
                          <span className={`font-display text-xl font-bold ${a.text} leading-none`}>{s.value}</span>
                          <span className="text-white/45 text-[10px] font-mono tracking-widest uppercase mt-1.5 leading-snug">{s.label}</span>
                        </div>
                      ))}
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mt-auto pt-2 border-t border-white/8">
                      {project.tags.map((t) => (
                        <span key={t} className={`px-2.5 py-1 text-[10px] font-mono rounded-full border ${a.border} ${a.bg} ${a.text} font-bold`}>{t}</span>
                      ))}
                    </div>

                  </div>
                </TiltCard>
              </SlideIn>
            );
          })}
        </section>

        {/* ── CTA ── */}
        <FadeUp className="mt-24 text-center">
          <p className="text-white/40 font-mono text-xs tracking-[0.4em] uppercase mb-6">Have a scraping or automation project?</p>
          <a
            href="mailto:badrul.testops@gmail.com"
            className="inline-flex items-center gap-3 bg-gradient-to-r from-primary via-secondary to-primary bg-[length:200%_auto] hover:bg-[position:100%_0] text-background px-10 py-5 rounded-full text-sm font-bold tracking-widest uppercase transition-all duration-700 shadow-[0_10px_40px_-10px_rgba(173,198,255,0.4)]"
          >
            Let's Talk <ArrowUpRight className="w-4 h-4" />
          </a>
        </FadeUp>

      </main>

      <footer className="border-t border-white/8 py-8 text-center text-white/30 font-mono text-xs tracking-widest uppercase">
        © {new Date().getFullYear()} Badrul Alam · <Link to="/" className="hover:text-white transition-colors">Back to portfolio →</Link>
      </footer>
    </div>
  );
}
