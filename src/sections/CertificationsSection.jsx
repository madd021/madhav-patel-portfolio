import React, { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Award,
  ShieldCheck,
  ExternalLink,
  Eye,
  Calendar,
  Hash,
  Building2,
  Cpu,
  Github,
  Briefcase,
  Layers,
  Terminal,
  BookOpen,
  FileCheck2,
  Download
} from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import CertificateModal from '../components/CertificateModal';
import { certifications, industryCredentials, workshops } from '../data/portfolioData';

const CATEGORY_ORDER = [
  'All',
  'Data Science',
  'Artificial Intelligence',
  'Data Analytics',
  'Python & Programming',
  'Cloud & Databricks',
  'Workshops',
  'Other Technical Skills'
];

export default function CertificationsSection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const shouldReduceMotion = useReducedMotion();

  // Compute only categories that have real entries
  const availableCategories = useMemo(() => {
    return CATEGORY_ORDER.filter((cat) => {
      if (cat === 'All') return true;
      const inCerts = certifications.some((c) => c.categories.includes(cat));
      const inCreds = industryCredentials.some((c) => c.categories.includes(cat));
      const inWorkshops = workshops.some((w) => w.categories.includes(cat));
      return inCerts || inCreds || inWorkshops;
    });
  }, []);

  const getCategoryCount = (cat) => {
    if (cat === 'All') {
      return certifications.length + industryCredentials.length + workshops.length;
    }
    const certCount = certifications.filter((c) => c.categories.includes(cat)).length;
    const credCount = industryCredentials.filter((c) => c.categories.includes(cat)).length;
    const workshopCount = workshops.filter((w) => w.categories.includes(cat)).length;
    return certCount + credCount + workshopCount;
  };

  // Filtered datasets
  const filteredCertifications = useMemo(() => {
    if (activeCategory === 'All') return certifications;
    if (activeCategory === 'Workshops') return [];
    return certifications.filter((c) => c.categories.includes(activeCategory));
  }, [activeCategory]);

  const filteredCredentials = useMemo(() => {
    if (activeCategory === 'All') return industryCredentials;
    if (activeCategory === 'Workshops') return [];
    return industryCredentials.filter((c) => c.categories.includes(activeCategory));
  }, [activeCategory]);

  const filteredWorkshops = useMemo(() => {
    if (activeCategory === 'All') return workshops;
    return workshops.filter((w) => w.categories.includes(activeCategory));
  }, [activeCategory]);

  // Dynamic learning statistics derived strictly from verified data
  const stats = useMemo(() => {
    const uniqueIssuers = new Set(certifications.map((c) => c.issuer)).size;
    const uniqueDomains = new Set([
      ...certifications.flatMap((c) => c.categories),
      ...workshops.flatMap((w) => w.categories.filter((cat) => cat !== 'Workshops'))
    ]).size;

    return [
      {
        label: 'Completed Certifications',
        value: certifications.length,
        detail: 'Verified course certificates',
        icon: Award
      },
      {
        label: 'Issuing Organizations',
        value: uniqueIssuers,
        detail: 'Microsoft, U-Michigan & Google',
        icon: Building2
      },
      {
        label: 'Technical Domains',
        value: uniqueDomains,
        detail: 'Data, Python, Cloud, Net, AI',
        icon: Layers
      },
      {
        label: 'Workshops & Hands-on',
        value: workshops.length,
        detail: 'Single-agent AI workshop build',
        icon: Terminal
      }
    ];
  }, []);

  return (
    <section id="certifications" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* A. Section Introduction */}
        <SectionHeader
          badge="// 07. CREDENTIALS & CONTINUOUS LEARNING"
          title="Certifications & Professional Learning"
          subtitle="Learning continuously. Building consistently. Growing with technology."
        />

        <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed -mt-8 mb-10">
          I continuously strengthen my technical foundation in Data Science, Data Analytics, Python, Cloud Services, Networking, and Applied AI through verified professional courses, documented industry credentials, and hands-on technical workshops.
        </p>

        {/* E. Dynamic Learning Statistics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="p-4 sm:p-5 rounded-2xl glass-panel border border-cyan-500/15 hover:border-cyan-500/35 transition-colors"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                    {stat.label}
                  </span>
                  <Icon className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                </div>
                <div className="text-2xl sm:text-3xl font-display font-black text-white">
                  {stat.value}
                </div>
                <div className="text-[11px] font-mono text-cyan-400/90 mt-1 truncate">
                  {stat.detail}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* C. Category Filters */}
        <div
          className="flex flex-wrap items-center gap-2 mb-12"
          role="group"
          aria-label="Filter certifications and workshops by category"
        >
          {availableCategories.map((cat) => {
            const isActive = activeCategory === cat;
            const count = getCategoryCount(cat);
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(cat)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono transition-all cursor-pointer ${
                  isActive
                    ? 'bg-cyan-500 text-dark-950 font-bold shadow-glow-cyan'
                    : 'bg-dark-900/90 border border-slate-800 text-slate-400 hover:text-white hover:border-cyan-500/30'
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`px-1.5 py-0.5 rounded text-[10px] ${
                    isActive
                      ? 'bg-dark-950/20 text-dark-950 font-bold'
                      : 'bg-dark-850 text-slate-400'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* B. Completed Professional Certifications Grid */}
        {filteredCertifications.length > 0 && (
          <div className="mb-16">
            <div className="flex items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-2.5">
                <FileCheck2 className="w-5 h-5 text-cyan-400" />
                <h3 className="text-xl sm:text-2xl font-display font-bold text-white">
                  Completed Course Certifications
                </h3>
              </div>
              <span className="text-xs font-mono text-slate-400 hidden sm:inline">
                Click any card preview to inspect the official PDF
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredCertifications.map((cert, idx) => (
                <motion.article
                  key={cert.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="group rounded-2xl glass-panel glass-panel-hover glow-border-card border border-slate-800 hover:border-cyan-500/35 overflow-hidden flex flex-col justify-between shadow-xl"
                >
                  <div>
                    {/* Certificate Thumbnail Preview */}
                    <button
                      type="button"
                      onClick={() => setSelectedCertificate(cert)}
                      aria-label={`View ${cert.title} certificate PDF`}
                      className="relative w-full aspect-[16/11] bg-dark-950 overflow-hidden border-b border-slate-800/80 block text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                    >
                      {cert.thumbnailFile ? (
                        <img
                          src={cert.thumbnailFile}
                          alt={`${cert.title} certificate issued by ${cert.issuer}`}
                          loading="lazy"
                          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center text-slate-500 gap-2 p-4">
                          <Award className="w-8 h-8 text-cyan-400/60" />
                          <span className="text-xs font-mono">Certificate Preview Unavailable</span>
                        </div>
                      )}

                      {/* Subtle Dark Overlay & Hover Cue */}
                      <div className="absolute inset-0 bg-gradient-to-t from-dark-950/90 via-dark-950/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

                      {/* Top Badges */}
                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                        <span className="px-2.5 py-1 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider bg-dark-950/85 text-cyan-300 border border-cyan-500/30 backdrop-blur-md">
                          {cert.category}
                        </span>
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-semibold bg-emerald-950/90 text-emerald-300 border border-emerald-500/40 backdrop-blur-md inline-flex items-center gap-1">
                          <ShieldCheck className="w-3 h-3" /> {cert.status}
                        </span>
                      </div>

                      {/* Bottom Hover Pill */}
                      <div className="absolute bottom-3 right-3 px-3 py-1.5 rounded-lg bg-dark-950/90 border border-cyan-400/40 text-cyan-300 font-mono text-[11px] font-semibold inline-flex items-center gap-1.5 backdrop-blur-md shadow-md group-hover:bg-cyan-500 group-hover:text-dark-950 transition-colors">
                        <Eye className="w-3.5 h-3.5" />
                        <span>Inspect PDF</span>
                      </div>
                    </button>

                    {/* Card Details */}
                    <div className="p-5 sm:p-6 space-y-4">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-cyan-400 mb-1.5">
                          <span className="inline-flex items-center gap-1.5 font-semibold">
                            <Building2 className="w-3.5 h-3.5" />
                            <span>
                              {cert.issuer}
                              {cert.platform ? ` · ${cert.platform}` : ''}
                            </span>
                          </span>
                          {cert.completionDate && (
                            <span className="inline-flex items-center gap-1 text-slate-400">
                              <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                              <span>{cert.completionDate}</span>
                            </span>
                          )}
                        </div>

                        <h4 className="text-lg sm:text-xl font-display font-bold text-white group-hover:text-cyan-300 transition-colors leading-snug">
                          {cert.title}
                        </h4>
                      </div>

                      {/* Skills Learned */}
                      {cert.skills?.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {cert.skills.map((skill) => (
                            <span
                              key={skill}
                              className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-dark-850 border border-slate-700/80 text-slate-300"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Credential ID */}
                      {cert.credentialId && (
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-dark-950/70 border border-slate-800 text-[11px] font-mono text-slate-400">
                          <Hash className="w-3 h-3 text-cyan-400" />
                          <span>Credential ID:</span>
                          <span className="text-slate-200 font-semibold">{cert.credentialId}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-slate-800/80 flex flex-wrap items-center gap-3">
                    {cert.certificateFile && (
                      <button
                        type="button"
                        onClick={() => setSelectedCertificate(cert)}
                        className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-dark-950 font-mono text-xs font-bold shadow-glow-cyan transition cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>View Certificate</span>
                      </button>
                    )}

                    {cert.verificationUrl && (
                      <a
                        href={cert.verificationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-dark-850 hover:bg-dark-800 border border-slate-700 hover:border-cyan-500/40 text-slate-200 font-mono text-xs font-semibold transition"
                      >
                        <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
                        <span>Verify Credential</span>
                      </a>
                    )}
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        )}

        {/* CV-Documented Industry & Internship Records */}
        {filteredCredentials.length > 0 && (
          <div className="mb-16">
            <div className="flex items-center gap-2.5 mb-5">
              <Briefcase className="w-5 h-5 text-cyan-400" />
              <h3 className="text-lg sm:text-xl font-display font-bold text-white">
                Industry &amp; Internship Certificates (From CV)
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredCredentials.map((cred, idx) => (
                <motion.div
                  key={cred.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="p-6 rounded-2xl glass-panel border border-slate-800 hover:border-cyan-500/30 flex flex-col justify-between transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="px-2.5 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider bg-cyan-950/70 text-cyan-300 border border-cyan-500/25">
                        {cred.type}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-slate-800 text-slate-300 border border-slate-700">
                        {cred.status}
                      </span>
                    </div>

                    <h4 className="text-lg font-display font-bold text-white mb-1">
                      {cred.title}
                    </h4>
                    <p className="text-sm font-medium text-cyan-300">
                      {cred.issuer}
                    </p>
                    <p className="text-xs font-mono text-slate-400 mt-1">
                      {cred.duration}
                    </p>
                    <p className="text-xs text-slate-400 mt-3">
                      <strong className="text-slate-300">Scope:</strong> {cred.field}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono text-slate-500">
                    <span>Documented in Official CV</span>
                    {cred.certificateUrl ? (
                      <a
                        href={cred.certificateUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-dark-950 font-mono text-xs font-bold shadow-glow-cyan transition cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download</span>
                      </a>
                    ) : (
                      <span className="text-slate-400"></span>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Section 6: Workshops & Hands-on Learning Subsection */}
        {filteredWorkshops.length > 0 && (
          <div id="workshops" className="pt-10 border-t border-slate-800/80">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono tracking-widest uppercase mb-3 bg-violet-950/60 text-violet-300 border border-violet-500/30">
                  <Cpu className="w-3.5 h-3.5" />
                  <span>Hands-on Workshop Project</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-white">
                  Workshops &amp; Hands-on Learning
                </h3>
                <p className="text-sm text-slate-400 mt-2 max-w-2xl">
                  Practical engineering projects developed during technical workshops—showcasing applied AI and tool-building experience distinct from formal certifications.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              {filteredWorkshops.map((workshop, idx) => (
                <motion.article
                  key={workshop.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="rounded-3xl glass-panel glow-border-card border border-violet-500/25 overflow-hidden shadow-2xl"
                >
                  <div className="px-6 py-4 bg-dark-900/90 border-b border-violet-500/20 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-violet-400 animate-pulse" />
                      <span className="font-mono text-xs font-bold uppercase tracking-wider text-violet-300">
                        {workshop.type} &bull; Applied AI
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-400">
                      {workshop.organizer && (
                        <span className="inline-flex items-center gap-1.5 text-slate-300">
                          <BookOpen className="w-3.5 h-3.5 text-violet-400" />
                          <span>{workshop.organizer}</span>
                        </span>
                      )}
                      {workshop.participationDate && (
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-violet-400" />
                          <span>{workshop.participationDate}</span>
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    <div className="lg:col-span-8 space-y-4">
                      <h4 className="text-xl sm:text-2xl font-display font-bold text-white leading-snug">
                        {workshop.title}
                      </h4>

                      <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                        {workshop.description}
                      </p>

                      {workshop.technologies?.length > 0 && (
                        <div className="pt-1">
                          <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 block mb-2">
                            Technologies Used
                          </span>
                          <div className="flex flex-wrap gap-2">
                            {workshop.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="px-2.5 py-1 rounded-md text-xs font-mono bg-violet-950/50 border border-violet-500/25 text-violet-200"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="lg:col-span-4 flex flex-col gap-3 lg:items-end justify-center">
                      {workshop.githubUrl && (
                        <a
                          href={workshop.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full lg:w-auto inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-dark-950 font-mono text-xs font-bold shadow-glow-cyan transition"
                        >
                          <Github className="w-4 h-4" />
                          <span>View GitHub Repository</span>
                        </a>
                      )}

                      {workshop.demoUrl && (
                        <a
                          href={workshop.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full lg:w-auto inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-xl bg-dark-850 hover:bg-dark-800 border border-slate-700 hover:border-cyan-500/40 text-slate-200 font-mono text-xs font-semibold transition"
                        >
                          <ExternalLink className="w-4 h-4 text-cyan-400" />
                          <span>Live Project Demo</span>
                        </a>
                      )}

                      <span className="text-[11px] font-mono text-slate-500 text-center lg:text-right">
                        Note: Workshop hands-on project (not a certification)
                      </span>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* D. Interactive Certificate Modal Viewer */}
      <CertificateModal
        certificate={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />
    </section>
  );
}
