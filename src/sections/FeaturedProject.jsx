import React from 'react';
import { motion } from 'framer-motion';
import {
  ExternalLink,
  Github,
  CheckCircle2,
  Clock
} from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { projects } from '../data/portfolioData';

const LINE_TONES = {
  muted: 'text-slate-500',
  keyword: 'text-cyan-400',
  normal: 'text-slate-300',
  fn: 'text-sky-300',
  accent: 'text-emerald-400'
};

export default function FeaturedProject() {
  return (
    <section id="project" className="py-24 relative overflow-hidden bg-dark-900/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <SectionHeader
          badge="// 04. FEATURED WORK"
          title="Featured Projects"
          subtitle="Full-stack web platforms, single-agent Databricks AI tooling, and Data Science & ML notebooks spanning Python, Django, React, and Scikit-learn."
        />

        <div className="space-y-10">
          {projects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className="relative rounded-3xl glass-panel border border-cyan-500/25 overflow-hidden shadow-2xl"
            >
              {/* Top Decorative Header */}
              <div className="px-6 sm:px-10 py-5 bg-dark-900/90 border-b border-cyan-500/15 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  <span
                    className={`w-3 h-3 rounded-full animate-pulse ${
                      project.isInDevelopment ? 'bg-amber-400' : 'bg-cyan-400'
                    }`}
                  />
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-cyan-300">
                    {project.tag} &bull; {project.name}
                  </span>
                  {project.isInDevelopment && (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-amber-500/15 text-amber-300 border border-amber-500/30">
                      <Clock className="w-3 h-3" />
                      <span>{project.status}</span>
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-cyan-950/70 border border-cyan-500/25 text-cyan-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Main Card Body */}
              <div className="p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10">

                {/* Left Content Column */}
                <div className="lg:col-span-7 space-y-6">
                  <div>
                    <span className="text-xs font-mono text-slate-400 uppercase tracking-widest block mb-1">
                      {project.categoryLabel}
                    </span>
                    <h3 className="text-3xl sm:text-4xl font-display font-black text-white tracking-tight">
                      {project.name}
                    </h3>
                    <p className="text-base text-cyan-300 font-medium mt-1">
                      {project.tagline}
                    </p>
                  </div>

                  <p className="text-base text-slate-300 leading-relaxed">
                    {project.overview}
                  </p>

                  {/* Architecture & Role Note */}
                  <div className="p-4 rounded-xl bg-dark-850 border border-slate-800 text-xs text-slate-300 space-y-1.5 font-sans">
                    <div className="font-mono text-cyan-400 font-bold uppercase tracking-wider">
                      Development Focus: {project.role}
                    </div>
                    <p className="text-slate-400">
                      {project.architectureNotes}
                    </p>
                  </div>

                  {/* Highlights List */}
                  <div className="space-y-2.5 pt-2">
                    <div className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold">
                      Key Technical Deliverables:
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {project.highlights.map((highlight, hIdx) => (
                        <div key={hIdx} className="flex items-start gap-2 text-xs text-slate-300">
                          <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                          <span>{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-4 flex flex-wrap items-center gap-4">
                    {project.links.github && (
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-dark-950 font-mono text-xs font-bold shadow-glow-cyan transition-all cursor-pointer"
                      >
                        <Github className="w-4 h-4" />
                        <span>View Code Repository</span>
                      </a>
                    )}

                    {project.links.demo ? (
                      <a
                        href={project.links.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-dark-850 hover:bg-dark-800 border border-slate-700 text-slate-200 font-mono text-xs font-semibold hover:border-cyan-500/40 transition cursor-pointer"
                      >
                        <ExternalLink className="w-4 h-4 text-cyan-400" />
                        <span>Live Platform Demo</span>
                      </a>
                    ) : project.isInDevelopment && (
                      <span className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-amber-500/10 border border-amber-500/25 text-amber-300 font-mono text-xs">
                        <Clock className="w-4 h-4" />
                        <span>Currently Working On It</span>
                      </span>
                    )}
                  </div>
                </div>

                {/* Right Interactive Architecture Blueprint */}
                <div className="lg:col-span-5 flex flex-col justify-center">
                  <div className="rounded-2xl bg-dark-950 border border-slate-800 p-6 shadow-2xl relative overflow-hidden font-mono text-xs space-y-4">

                    {/* Mock Window Topbar */}
                    <div className="flex items-center justify-between pb-3 border-b border-slate-800 text-[11px] text-slate-400">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                      </div>
                      <span>{project.blueprint.windowTitle}</span>
                    </div>

                    {/* Code / Architecture Blueprint Snippet */}
                    <div className="space-y-1.5 overflow-x-auto">
                      {project.blueprint.lines.map((line, lIdx) => (
                        <div
                          key={lIdx}
                          className={`${LINE_TONES[line.tone] || 'text-slate-300'} whitespace-pre`}
                        >
                          {line.text}
                        </div>
                      ))}
                    </div>

                    {/* Architecture stats */}
                    <div className="pt-4 border-t border-slate-800 grid grid-cols-2 gap-3 text-center">
                      {project.blueprint.stats.map((stat) => (
                        <div key={stat.label} className="p-2.5 rounded-lg bg-dark-900 border border-slate-800">
                          <span className="text-[10px] text-slate-500 block">{stat.label}</span>
                          <span className="text-cyan-300 font-bold">{stat.value}</span>
                        </div>
                      ))}
                    </div>

                    {/* Status indicator */}
                    <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
                      <span
                        className={`flex items-center gap-1.5 ${
                          project.isInDevelopment ? 'text-amber-300' : 'text-emerald-400'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full animate-pulse ${
                            project.isInDevelopment ? 'bg-amber-400' : 'bg-emerald-400'
                          }`}
                        />
                        {project.blueprint.footerStatus}
                      </span>
                    </div>

                  </div>
                </div>

              </div>
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
}
