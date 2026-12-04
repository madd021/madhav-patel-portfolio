import React, { useEffect, useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Copy,
  Check,
  Send,
  FileDown,
  Github,
  Linkedin,
  ArrowUpRight,
  MessageSquare,
  Loader2,
  CheckCircle2
} from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { personalInfo, contactFormConfig } from '../data/portfolioData';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [nextUrl, setNextUrl] = useState('');

  useEffect(() => {
    const base = import.meta.env.BASE_URL || '/';
    const cleanBase = base.endsWith('/') ? base : `${base}/`;
    setNextUrl(`${window.location.origin}${cleanBase}?sent=1#contact`);

    const params = new URLSearchParams(window.location.search);
    if (params.get('sent') === '1') {
      setIsSent(true);
      params.delete('sent');
      const query = params.toString();
      const cleaned = `${window.location.pathname}${query ? `?${query}` : ''}#contact`;
      window.history.replaceState(null, '', cleaned);
      const section = document.getElementById('contact');
      if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(personalInfo.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const validateForm = () => {
    const errors = {};
    if (formState.name.trim().length < 2) {
      errors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!EMAIL_REGEX.test(formState.email.trim())) {
      errors.email = 'Please enter a valid email address to receive your confirmation copy.';
    }
    if (formState.message.trim().length < 5) {
      errors.message = 'Please enter a message (at least 5 characters).';
    }
    return errors;
  };

  const handleFieldChange = (field, value) => {
    setFormState((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = (e) => {
    if (isSubmitting) {
      e.preventDefault();
      return;
    }

    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      e.preventDefault();
      setFieldErrors(errors);
      return;
    }

    setIsSubmitting(true);
  };

  const computedSubject =
    formState.subject.trim() || `Portfolio Inquiry from ${formState.name.trim() || 'Visitor'}`;

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-dark-900/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <SectionHeader
          badge="// 10. GET IN TOUCH"
          title="LET'S BUILD SOMETHING USEFUL."
          subtitle="Open to learning, collaboration, internships and opportunities in Python, Data Science and AI."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

          {/* Left Column: Direct Contact Info & Quick Actions */}
          <div className="lg:col-span-6 space-y-6">

            <p className="text-base text-slate-300 leading-relaxed">
              Whether you are looking for a dedicated Python/Django contributor, an enthusiastic MCA Data Science intern, or someone eager to build practical intelligent systems, I'd welcome the chance to connect.
            </p>

            {/* Contact Cards */}
            <div className="space-y-4">

              {/* Email Card */}
              <div className="p-4 rounded-xl glass-panel border border-slate-800 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] font-mono text-slate-500 uppercase">Direct Email</span>
                    <div className="text-sm font-semibold text-white truncate">{personalInfo.email}</div>
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="p-2 rounded-lg bg-dark-850 hover:bg-dark-800 border border-slate-700 text-slate-300 text-xs transition cursor-pointer"
                    title="Copy Email"
                  >
                    {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-cyan-400" />}
                  </button>
                  <a
                    href={personalInfo.socials.emailMailto}
                    aria-label="Open mail client"
                    className="p-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-dark-950 font-bold transition cursor-pointer"
                    title="Open Mail Client"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Phone Card */}
              <div className="p-4 rounded-xl glass-panel border border-slate-800 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 flex-shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] font-mono text-slate-500 uppercase">Direct Phone</span>
                    <div className="text-sm font-semibold text-white">{personalInfo.phoneDisplay}</div>
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                  <button
                    type="button"
                    onClick={handleCopyPhone}
                    aria-label="Copy phone number"
                    className="p-2 rounded-lg bg-dark-850 hover:bg-dark-800 border border-slate-700 text-slate-300 text-xs transition cursor-pointer"
                    title="Copy Phone"
                  >
                    {copiedPhone ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-cyan-400" />}
                  </button>
                  <a
                    href={personalInfo.socials.phoneTel}
                    aria-label="Call directly"
                    className="p-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-dark-950 font-bold transition cursor-pointer"
                    title="Call directly"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Location Card */}
              <div className="p-4 rounded-xl glass-panel border border-slate-800 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] font-mono text-slate-500 uppercase">Location</span>
                    <div className="text-sm font-semibold text-white">{personalInfo.location}</div>
                  </div>
                </div>
                <span className="text-xs font-mono text-slate-500 hidden sm:inline">Surat, Gujarat</span>
              </div>

            </div>

            {/* Social Buttons & Download CV */}
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={personalInfo.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-dark-850 hover:bg-dark-800 border border-slate-700 text-xs font-mono text-slate-200 transition"
              >
                <Github className="w-4 h-4 text-cyan-400" />
                <span>GitHub Profile</span>
              </a>

              <a
                href={personalInfo.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-dark-850 hover:bg-dark-800 border border-slate-700 text-xs font-mono text-slate-200 transition"
              >
                <Linkedin className="w-4 h-4 text-cyan-400" />
                <span>LinkedIn Profile</span>
              </a>

              <a
                href={personalInfo.resumePdfPath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-dark-950 font-mono text-xs font-bold shadow-glow-cyan transition cursor-pointer"
              >
                <FileDown className="w-4 h-4" />
                <span>Download CV</span>
              </a>
            </div>

          </div>

          {/* Right Column: FormSubmit Dual-Delivery Contact Form */}
          <div className="lg:col-span-6">
            <div className="p-6 sm:p-8 rounded-2xl glass-panel border border-cyan-500/20 shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-cyan-400" />
                  <h3 className="text-sm font-display font-bold text-white">Send Direct Message</h3>
                </div>
                <span className="text-[11px] font-mono text-cyan-400">
                  Sends to Madhav + Auto-Reply Copy
                </span>
              </div>

              {isSent ? (
                <div className="py-10 text-center space-y-4" role="status" aria-live="polite">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-display font-bold text-white">Message Sent Successfully!</h4>
                  <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                    Your inquiry has been submitted to <strong className="text-cyan-300">{personalInfo.email}</strong>, and an automatic confirmation copy has been sent to your email address.
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsSent(false)}
                    className="mt-2 px-4 py-2 rounded-lg bg-dark-850 hover:bg-dark-800 border border-slate-700 text-xs font-mono text-cyan-400 hover:text-cyan-300 transition cursor-pointer"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form
                  action={contactFormConfig.actionUrl}
                  method="POST"
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-4 font-sans text-xs"
                >
                  {/* FormSubmit hidden configuration fields */}
                  <input type="hidden" name="_subject" value={computedSubject} />
                  <input type="hidden" name="_template" value="table" />
                  <input
                    type="hidden"
                    name="_autoresponse"
                    value={contactFormConfig.autoResponseMessage}
                  />
                  {nextUrl && <input type="hidden" name="_next" value={nextUrl} />}
                  <input
                    type="text"
                    name="_honey"
                    style={{ display: 'none' }}
                    tabIndex={-1}
                    autoComplete="off"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-slate-400 font-mono text-[11px] mb-1.5 uppercase">
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        aria-invalid={Boolean(fieldErrors.name)}
                        value={formState.name}
                        onChange={(e) => handleFieldChange('name', e.target.value)}
                        placeholder="e.g. Alex Sharma"
                        className={`w-full px-4 py-3 rounded-xl bg-dark-900/90 border focus:outline-none text-slate-100 text-sm placeholder:text-slate-600 transition ${
                          fieldErrors.name
                            ? 'border-red-500/70 focus:border-red-400'
                            : 'border-slate-800 focus:border-cyan-400'
                        }`}
                      />
                      {fieldErrors.name && (
                        <p className="mt-1 text-[11px] text-red-400 font-mono" role="alert">
                          {fieldErrors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-slate-400 font-mono text-[11px] mb-1.5 uppercase">
                        Your Email *
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        aria-invalid={Boolean(fieldErrors.email)}
                        value={formState.email}
                        onChange={(e) => handleFieldChange('email', e.target.value)}
                        placeholder="alex@company.com"
                        className={`w-full px-4 py-3 rounded-xl bg-dark-900/90 border focus:outline-none text-slate-100 text-sm placeholder:text-slate-600 transition ${
                          fieldErrors.email
                            ? 'border-red-500/70 focus:border-red-400'
                            : 'border-slate-800 focus:border-cyan-400'
                        }`}
                      />
                      {fieldErrors.email && (
                        <p className="mt-1 text-[11px] text-red-400 font-mono" role="alert">
                          {fieldErrors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="block text-slate-400 font-mono text-[11px] mb-1.5 uppercase">
                      Subject (Optional)
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={formState.subject}
                      onChange={(e) => handleFieldChange('subject', e.target.value)}
                      placeholder="Internship / Python & Django / Data Science Collaboration"
                      className="w-full px-4 py-3 rounded-xl bg-dark-900/90 border border-slate-800 focus:border-cyan-400 focus:outline-none text-slate-100 text-sm placeholder:text-slate-600 transition"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-slate-400 font-mono text-[11px] mb-1.5 uppercase">
                      Your Message *
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      rows={4}
                      aria-invalid={Boolean(fieldErrors.message)}
                      value={formState.message}
                      onChange={(e) => handleFieldChange('message', e.target.value)}
                      placeholder="Write your message here — both Madhav and your email address will receive a confirmation..."
                      className={`w-full px-4 py-3 rounded-xl bg-dark-900/90 border focus:outline-none text-slate-100 text-sm placeholder:text-slate-600 transition ${
                        fieldErrors.message
                          ? 'border-red-500/70 focus:border-red-400'
                          : 'border-slate-800 focus:border-cyan-400'
                      }`}
                    />
                    {fieldErrors.message && (
                      <p className="mt-1 text-[11px] text-red-400 font-mono" role="alert">
                        {fieldErrors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-sky-400 hover:from-cyan-400 hover:to-sky-300 disabled:opacity-60 disabled:cursor-not-allowed text-dark-950 font-mono text-xs font-bold shadow-glow-cyan transition cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Submitting Message...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message to Madhav</span>
                      </>
                    )}
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
