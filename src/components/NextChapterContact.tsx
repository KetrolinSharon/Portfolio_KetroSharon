import { type FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { NEXT_CHAPTER, PROFILE } from '../data/portfolio';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface NextChapterContactProps {
  onNavigate: (sectionId: string) => void;
  onResumeClick: () => void;
}

function buildGmailComposeUrl(to: string, subject?: string, body?: string) {
  const params = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to,
  });
  if (subject) params.set('su', subject);
  if (body) params.set('body', body);
  return `https://mail.google.com/mail/?${params.toString()}`;
}

export function NextChapterContact({
  onNavigate,
  onResumeClick,
}: NextChapterContactProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [gmailDraftUrl, setGmailDraftUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const directGmailUrl = buildGmailComposeUrl(PROFILE.email);

  const handleCopyGmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError('Please complete your name, Gmail address, and message.');
      setGmailDraftUrl(null);
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      setGmailDraftUrl(null);
      return;
    }

    setError('');

    const subject = `Portfolio inquiry from ${trimmedName}`;
    const body = `Hi Ketrolin,\n\n${trimmedMessage}\n\nBest regards,\n${trimmedName}\n${trimmedEmail}`;
    setGmailDraftUrl(buildGmailComposeUrl(PROFILE.email, subject, body));
  };

  return (
    <section id="chapter-07" className="relative pt-20 pb-12 sm:pt-28 sm:pb-14">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        {/* Future Aspirations Opening */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.72, ease: EASE_OUT_EXPO }}
          className="max-w-3xl mb-14 sm:mb-16"
        >
          <p className="text-xs text-pink mb-3">
            <span className="font-mono tabular-nums">Chapter 07</span>
            <span className="mx-2 text-champagne/35" aria-hidden="true">
              ·
            </span>
            <span className="text-champagne/70">The Next Chapter</span>
          </p>
          <h2
            className="font-display font-medium text-champagne leading-[1.05] tracking-[-0.015em] text-balance"
            style={{ fontSize: 'clamp(2.35rem, 4.5vw, 3.85rem)' }}
          >
            My story is still being written.
          </h2>
          <p className="mt-5 text-[15.5px] leading-[1.72] text-champagne/78 max-w-[60ch]">
            {NEXT_CHAPTER.aspiration}
          </p>
        </motion.div>

        {/* Future Learning Goals & Target Roles */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.68, ease: EASE_OUT_EXPO }}
            className="glass-panel-soft rounded-[24px] p-7 sm:p-8"
          >
            <h3 className="font-display text-2xl text-champagne mb-1.5">
              What I Want to Explore
            </h3>
            <p className="text-xs text-pink/82 mb-5">
              Future learning directions I am excited to grow into
            </p>
            <ul className="space-y-2.5">
              {NEXT_CHAPTER.futureExplorations.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[14.5px] leading-[1.68] text-champagne/78"
                >
                  <span
                    className="mt-2.5 w-1.5 h-1.5 rounded-full bg-pink/75 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.68, delay: 0.08, ease: EASE_OUT_EXPO }}
            className="glass-panel-soft rounded-[24px] p-7 sm:p-8"
          >
            <h3 className="font-display text-2xl text-champagne mb-1.5">
              Opportunities I&apos;m Interested In
            </h3>
            <p className="text-xs text-pink/82 mb-5">
              Roles and environments where I can contribute and learn
            </p>
            <ul className="space-y-2.5">
              {NEXT_CHAPTER.opportunities.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[14.5px] leading-[1.68] text-champagne/78"
                >
                  <span
                    className="mt-2.5 w-1.5 h-1.5 rounded-full bg-rose shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Finale Contact Screen */}
        <div className="hairline-rule mb-16 sm:mb-20" aria-hidden="true" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Contact Details & Verified Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.74, ease: EASE_OUT_EXPO }}
            className="lg:col-span-6 space-y-8"
          >
            <div>
              <h3
                className="font-display font-medium text-champagne leading-[1.06] tracking-[-0.015em] text-balance"
                style={{ fontSize: 'clamp(2.25rem, 4.2vw, 3.6rem)' }}
              >
                {NEXT_CHAPTER.contactHeadline}
              </h3>
              <p className="mt-4 text-sm text-champagne/68">{PROFILE.location}</p>
            </div>

            {/* Verified Gmail + Copy */}
            <div className="space-y-3 pt-6 border-t border-pink/16">
              <p className="text-xs font-medium text-pink/88">Direct Gmail</p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={directGmailUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-base sm:text-lg font-medium text-champagne hover:text-pink transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-pink shrink-0" aria-hidden="true" />
                  <span>{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyGmail}
                  aria-label="Copy Gmail address"
                  className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium glass-button-ghost cursor-pointer whitespace-nowrap shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-pink" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-pink" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <div className="pt-1">
                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-2.5 text-sm font-medium text-champagne/78 hover:text-pink transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-pink shrink-0" aria-hidden="true" />
                  <span>{PROFILE.phone}</span>
                </a>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href={directGmailUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[44px] rounded-full px-6 py-2.5 text-sm font-semibold glass-button-primary transition-transform duration-200 hover:-translate-y-0.5"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Message on Gmail</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={onResumeClick}
                className="inline-flex items-center gap-2 min-h-[44px] rounded-full px-6 py-2.5 text-sm font-medium glass-button-ghost cursor-pointer"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download Resume</span>
              </button>
            </div>

            {/* Verified GitHub, LinkedIn & LeetCode */}
            <div className="flex flex-wrap items-center gap-6 pt-2">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-champagne/82 hover:text-pink transition-colors"
              >
                <Github className="w-4 h-4 text-pink" aria-hidden="true" />
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-champagne/82 hover:text-pink transition-colors"
              >
                <Linkedin className="w-4 h-4 text-pink" aria-hidden="true" />
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.leetcodeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-champagne/82 hover:text-pink transition-colors"
              >
                <Code2 className="w-4 h-4 text-pink" aria-hidden="true" />
                <span>LeetCode</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Contact Me Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.78, delay: 0.08, ease: EASE_OUT_EXPO }}
            className="lg:col-span-6"
          >
            <div className="glass-panel rounded-[28px] p-7 sm:p-10">
              <h4 className="font-display text-2xl sm:text-[28px] font-medium text-champagne">
                Contact Me
              </h4>
              <p className="mt-2 text-sm text-champagne/64">
                Prepares a ready-to-send Gmail draft directly to {PROFILE.email}.
              </p>

              <form onSubmit={handleSubmit} className="mt-7 space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-champagne/82 mb-2"
                    >
                      Your name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (error) setError('');
                        if (gmailDraftUrl) setGmailDraftUrl(null);
                      }}
                      placeholder="Your name"
                      autoComplete="name"
                      className="w-full min-h-[46px] rounded-xl bg-burgundy/65 border border-pink/20 px-4 py-2.5 text-sm text-champagne placeholder:text-champagne/35 focus:border-pink focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-champagne/82 mb-2"
                    >
                      Your Gmail / email address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError('');
                        if (gmailDraftUrl) setGmailDraftUrl(null);
                      }}
                      placeholder="you@gmail.com"
                      autoComplete="email"
                      className="w-full min-h-[46px] rounded-xl bg-burgundy/65 border border-pink/20 px-4 py-2.5 text-sm text-champagne placeholder:text-champagne/35 focus:border-pink focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-champagne/82 mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (error) setError('');
                      if (gmailDraftUrl) setGmailDraftUrl(null);
                    }}
                    placeholder="Share a quick note about an opportunity, project, or idea."
                    className="w-full rounded-xl bg-burgundy/65 border border-pink/20 px-4 py-3 text-sm text-champagne placeholder:text-champagne/35 focus:border-pink focus:outline-none transition-colors resize-none leading-relaxed"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs text-pink font-medium">
                    {error}
                  </p>
                )}

                {gmailDraftUrl && !error && (
                  <div
                    role="status"
                    className="rounded-xl p-3.5 bg-wine/30 border border-pink/24 flex flex-wrap items-center justify-between gap-3"
                  >
                    <span className="text-xs text-champagne/86 font-medium">
                      Your Gmail draft is ready to send.
                    </span>
                    <a
                      href={gmailDraftUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold glass-button-primary"
                    >
                      <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Open in Gmail</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[46px] rounded-full px-7 py-3 text-sm font-semibold glass-button-primary transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Prepare Gmail Draft</span>
                </button>
              </form>
            </div>
          </motion.div>
        </div>

        {/* Poetic Conclusion & Quiet Footer */}
        <footer className="mt-24 pt-10 border-t border-pink/16 text-center space-y-6">
          <p className="font-display italic text-2xl sm:text-[28px] text-champagne/88 text-balance">
            &ldquo;{NEXT_CHAPTER.closingLine}&rdquo;
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-champagne/58 pt-2">
            <p>
              © {new Date().getFullYear()} {PROFILE.fullName}
            </p>
            <button
              type="button"
              onClick={() => onNavigate('chapter-01')}
              className="inline-flex items-center gap-2 py-1.5 text-champagne/72 hover:text-pink transition-colors cursor-pointer"
            >
              <span>Return to Chapter 01</span>
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </footer>
      </div>
    </section>
  );
}
