import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ExternalLink,
  Download,
  ShieldCheck,
  Award,
  Calendar,
  Hash,
  FileText,
  Image as ImageIcon
} from 'lucide-react';

/**
 * Accessible modal viewer for inspecting certificate PDFs and high-resolution previews.
 * Supports keyboard Escape dismissal, background scroll locking, and mobile-friendly PDF fallback.
 */
export default function CertificateModal({ certificate, onClose }) {
  const [viewMode, setViewMode] = useState('pdf');
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 640px)').matches : true
  );

  useEffect(() => {
    if (!certificate) return;
    const mq = window.matchMedia('(min-width: 640px)');
    const syncViewport = () => setIsDesktop(mq.matches);
    syncViewport();
    setViewMode(mq.matches ? 'pdf' : 'image');

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    mq.addEventListener('change', syncViewport);

    const origOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      mq.removeEventListener('change', syncViewport);
      document.body.style.overflow = origOverflow;
    };
  }, [certificate, onClose]);

  if (!certificate) return null;

  const issuerLabel = certificate.platform
    ? `${certificate.issuer} · via ${certificate.platform}`
    : certificate.issuer;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-labelledby="certificate-modal-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 16 }}
          transition={{ duration: 0.2 }}
          className="w-full max-w-5xl bg-dark-900 border border-cyan-500/30 rounded-2xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col"
        >
          {/* Modal Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 sm:px-6 py-4 bg-dark-850 border-b border-slate-800 flex-shrink-0">
            <div className="flex items-start sm:items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center text-cyan-400 flex-shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h3
                  id="certificate-modal-title"
                  className="font-display font-bold text-base sm:text-lg text-white truncate"
                >
                  {certificate.title}
                </h3>
                <p className="text-xs font-mono text-cyan-400 truncate">
                  {issuerLabel}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 self-end sm:self-auto">
              {certificate.thumbnailFile && certificate.certificateFile && (
                <div className="hidden sm:inline-flex rounded-lg bg-dark-900 border border-slate-700 p-0.5">
                  <button
                    type="button"
                    onClick={() => setViewMode('pdf')}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-mono transition cursor-pointer ${
                      viewMode === 'pdf'
                        ? 'bg-cyan-500/20 text-cyan-300'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <FileText className="w-3 h-3" />
                    <span>PDF</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('image')}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-mono transition cursor-pointer ${
                      viewMode === 'image'
                        ? 'bg-cyan-500/20 text-cyan-300'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <ImageIcon className="w-3 h-3" />
                    <span>Preview</span>
                  </button>
                </div>
              )}

              {certificate.verificationUrl && (
                <a
                  href={certificate.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-300 text-xs font-mono transition"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Verify</span>
                </a>
              )}

              {certificate.certificateFile && (
                <>
                  <a
                    href={certificate.certificateFile}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-mono text-slate-200 border border-slate-700 transition"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Open Tab</span>
                  </a>

                  <a
                    href={certificate.certificateFile}
                    download
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-dark-950 font-mono font-bold text-xs transition"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Download</span>
                  </a>
                </>
              )}

              <button
                type="button"
                onClick={onClose}
                aria-label="Close certificate preview"
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition ml-1 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Metadata Strip */}
          <div className="px-4 sm:px-6 py-2.5 bg-dark-950/70 border-b border-slate-800/80 flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-slate-400">
            <div className="flex flex-wrap items-center gap-4">
              {certificate.completionDate && (
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Completed: {certificate.completionDate}</span>
                </span>
              )}
              {certificate.credentialId && (
                <span className="inline-flex items-center gap-1.5">
                  <Hash className="w-3.5 h-3.5 text-cyan-400" />
                  <span>ID: {certificate.credentialId}</span>
                </span>
              )}
            </div>
            {certificate.skills?.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {certificate.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2 py-0.5 rounded bg-cyan-950/60 border border-cyan-500/20 text-[10px] text-cyan-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Viewer Body */}
          <div className="flex-1 overflow-y-auto bg-dark-950 p-3 sm:p-5 flex flex-col items-center justify-center min-h-[340px]">
            {certificate.certificateFile ? (
              isDesktop && viewMode === 'pdf' ? (
                <div className="w-full h-[65vh] rounded-xl overflow-hidden border border-slate-800 bg-slate-900">
                  <iframe
                    src={`${certificate.certificateFile}#view=FitH`}
                    title={`${certificate.title} PDF`}
                    className="w-full h-full border-0"
                  />
                </div>
              ) : (
                <div className="w-full space-y-4 flex flex-col items-center">
                  {certificate.thumbnailFile && (
                    <img
                      src={certificate.thumbnailFile}
                      alt={`${certificate.title} preview`}
                      className="max-h-[65vh] w-auto max-w-full rounded-xl border border-slate-800 shadow-xl"
                    />
                  )}
                  {!isDesktop && (
                    <div className="w-full flex flex-col gap-2">
                      <a
                        href={certificate.certificateFile}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-cyan-500 text-dark-950 font-mono font-bold text-xs"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>Open Original PDF</span>
                      </a>
                      <a
                        href={certificate.certificateFile}
                        download
                        className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-dark-850 border border-slate-700 text-slate-200 font-mono text-xs"
                      >
                        <Download className="w-4 h-4 text-cyan-400" />
                        <span>Download Certificate PDF</span>
                      </a>
                    </div>
                  )}
                </div>
              )
            ) : (
              <div className="text-center py-12 px-4 text-slate-400 font-mono text-xs">
                Original certificate PDF file has not been uploaded to the repository yet.
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
