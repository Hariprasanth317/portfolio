import { FormEvent, useState } from 'react';
import { AlertCircle, ArrowUpRight, Check, Copy, GraduationCap, Linkedin, Mail, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface FieldErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<{ type: 'idle' | 'error' | 'sent' | 'copied'; text: string }>({
    type: 'idle',
    text: '',
  });
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Fallback if clipboard API is unavailable
    }
  };

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    if (!name.trim()) next.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!subject.trim()) next.subject = 'Please enter a subject.';
    if (message.trim().length < 10) {
      next.message = 'Message should be at least 10 characters.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatus({ type: 'error', text: 'Please fix the highlighted fields above.' });
      return;
    }

    const body = encodeURIComponent(`${message.trim()}\n\n— ${name.trim()} (${email.trim()})`);
    const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject.trim())}&body=${body}`;
    window.location.href = mailtoUrl;

    setStatus({
      type: 'sent',
      text: 'Your email app should open with the message ready. Press send there to deliver it.',
    });
  };

  const handleCopyDraft = async () => {
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setStatus({ type: 'error', text: 'Please complete all fields before copying the draft.' });
      return;
    }

    const draft = `To: ${PROFILE.email}\nSubject: ${subject.trim()}\n\n${message.trim()}\n\n— ${name.trim()} (${email.trim()})`;
    try {
      await navigator.clipboard.writeText(draft);
      setStatus({
        type: 'copied',
        text: 'Message draft copied to your clipboard. You can paste it into any email app.',
      });
    } catch {
      setStatus({
        type: 'error',
        text: 'Could not access clipboard. Use Send Message to open your email app.',
      });
    }
  };

  return (
    <section id="contact" className="py-24 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <p className="text-sm font-mono text-[#60A5FA] mb-3">06. Contact</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#F2F4F8] mb-5">
              Let’s connect and build something meaningful.
            </h2>
            <p className="text-base text-[#98A2B3] leading-relaxed mb-8">
              I am interested in learning opportunities, engineering projects, internships, and professional connections in embedded systems, semiconductors, and software.
            </p>

            <div className="divide-y divide-white/10 border-y border-white/10">
              <div className="py-4 flex items-center justify-between gap-4">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center gap-3 text-sm text-[#F2F4F8] hover:text-[#60A5FA] transition-colors min-w-0"
                >
                  <Mail className="w-4 h-4 text-[#60A5FA] shrink-0" />
                  <span className="truncate">{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.email, 'email')}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1 text-xs text-[#98A2B3] hover:text-[#F2F4F8] shrink-0 cursor-pointer"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#60A5FA]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="py-4 flex items-center justify-between gap-4">
                <a
                  href={`tel:${PROFILE.phoneHref}`}
                  className="flex items-center gap-3 text-sm font-mono tabular-nums text-[#F2F4F8] hover:text-[#60A5FA] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#60A5FA] shrink-0" />
                  <span>{PROFILE.phoneDisplay}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.phoneDisplay, 'phone')}
                  aria-label="Copy phone number"
                  className="inline-flex items-center gap-1 text-xs text-[#98A2B3] hover:text-[#F2F4F8] shrink-0 cursor-pointer"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#60A5FA]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="py-4">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-4 text-sm text-[#F2F4F8] hover:text-[#60A5FA] transition-colors"
                >
                  <span className="flex items-center gap-3">
                    <Linkedin className="w-4 h-4 text-[#60A5FA] shrink-0" />
                    <span>{PROFILE.linkedinLabel}</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#98A2B3] shrink-0" />
                </a>
              </div>

              <div className="py-4 flex items-center gap-3 text-sm text-[#D0D5DD]">
                <GraduationCap className="w-4 h-4 text-[#60A5FA] shrink-0" />
                <span>{PROFILE.college}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-white/10 bg-[#12161D] p-6 sm:p-8 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-[#D0D5DD] mb-2">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Your name"
                    className={`w-full rounded-lg bg-[#0B0D11] border px-4 py-3 text-sm text-[#F2F4F8] placeholder:text-[#667085] transition-colors ${
                      errors.name ? 'border-red-500/70' : 'border-white/15 focus:border-[#3B82F6]'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-[#D0D5DD] mb-2">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="you@example.com"
                    className={`w-full rounded-lg bg-[#0B0D11] border px-4 py-3 text-sm text-[#F2F4F8] placeholder:text-[#667085] transition-colors ${
                      errors.email ? 'border-red-500/70' : 'border-white/15 focus:border-[#3B82F6]'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-xs font-medium text-[#D0D5DD] mb-2">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={subject}
                  onChange={(e) => {
                    setSubject(e.target.value);
                    if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
                  }}
                  placeholder="Internship inquiry, project collaboration..."
                  className={`w-full rounded-lg bg-[#0B0D11] border px-4 py-3 text-sm text-[#F2F4F8] placeholder:text-[#667085] transition-colors ${
                    errors.subject ? 'border-red-500/70' : 'border-white/15 focus:border-[#3B82F6]'
                  }`}
                />
                {errors.subject && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-[#D0D5DD] mb-2">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  placeholder="Share a short note about what you would like to discuss."
                  className={`w-full rounded-lg bg-[#0B0D11] border px-4 py-3 text-sm text-[#F2F4F8] placeholder:text-[#667085] resize-y transition-colors ${
                    errors.message ? 'border-red-500/70' : 'border-white/15 focus:border-[#3B82F6]'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#2563EB] hover:bg-[#3B82F6] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  Send Message
                </button>
                <button
                  type="button"
                  onClick={handleCopyDraft}
                  className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-[#D0D5DD] border border-white/15 hover:border-white/30 hover:bg-white/5 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Copy className="w-4 h-4" />
                  Copy Draft
                </button>
              </div>

              {status.type !== 'idle' && (
                <p
                  role="status"
                  aria-live="polite"
                  className={`flex items-start gap-2 text-sm pt-1 ${
                    status.type === 'error' ? 'text-red-400' : 'text-[#93C5FD]'
                  }`}
                >
                  {status.type === 'error' ? (
                    <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                  ) : (
                    <Check className="w-4 h-4 mt-0.5 shrink-0" />
                  )}
                  <span>{status.text}</span>
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
