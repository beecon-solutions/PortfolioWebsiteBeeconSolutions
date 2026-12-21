import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, Check, Clock, Copy, ExternalLink, Mail, MapPin, Send } from 'lucide-react';
import mascotHello from '../../assets/mascot/mascot-hello.webp';
import mascotThumbsUp from '../../assets/mascot/mascot-thumbs-up.webp';
import { COMPANY_INFO, SOCIAL_LINKS } from '../../data/siteData';
import { SocialIcon } from '../../components/SocialIcon/SocialIcon';
import { trackEvent } from '../../lib/analytics';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

type SubmitState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'submitted' }
  | { status: 'needs-email-client' }
  | { status: 'error'; message: string };

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

function validateField(field: keyof FormValues, value: string): string | undefined {
  const trimmed = value.trim();
  switch (field) {
    case 'name':
      if (!trimmed) return 'Please enter your name.';
      if (trimmed.length < 2) return 'Name must be at least 2 characters.';
      return undefined;
    case 'email':
      if (!trimmed) return 'Please enter your email address.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return 'Please enter a valid email address.';
      return undefined;
    case 'subject':
      if (!trimmed) return 'Please enter a short subject.';
      return undefined;
    case 'message':
      if (!trimmed) return 'Please share a few details about your idea or inquiry.';
      if (trimmed.length < 10) return 'Message should be at least 10 characters.';
      return undefined;
  }
}

export function Contact() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof FormValues, boolean>>>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ status: 'idle' });
  const [copied, setCopied] = useState(false);

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (touched[field]) {
      setErrors((prev) => ({ ...prev, [field]: validateField(field, value) }));
    }
    if (submitState.status !== 'idle' && submitState.status !== 'submitting') {
      setSubmitState({ status: 'idle' });
    }
  };

  const handleBlur = (field: keyof FormValues) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({ ...prev, [field]: validateField(field, values[field]) }));
  };

  const buildMailtoUrl = () => {
    const bodyLines = [
      `Name: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
      '',
      values.message.trim(),
    ];
    return `mailto:${COMPANY_INFO.contactEmail}?subject=${encodeURIComponent(
      values.subject.trim()
    )}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
  };

  const handleCopyDraft = async () => {
    const text = `To: ${COMPANY_INFO.contactEmail}\nFrom: ${values.name.trim()} <${values.email.trim()}>\nSubject: ${values.subject.trim()}\n\n${values.message.trim()}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const nextErrors: FormErrors = {
      name: validateField('name', values.name),
      email: validateField('email', values.email),
      subject: validateField('subject', values.subject),
      message: validateField('message', values.message),
    };
    setErrors(nextErrors);
    setTouched({ name: true, email: true, subject: true, message: true });

    const firstInvalid = (Object.keys(nextErrors) as Array<keyof FormValues>).find((k) =>
      Boolean(nextErrors[k])
    );
    if (firstInvalid) {
      document.getElementById(`contact-${firstInvalid}`)?.focus();
      return;
    }

    if (COMPANY_INFO.contactEndpoint) {
      setSubmitState({ status: 'submitting' });
      try {
        const res = await fetch(COMPANY_INFO.contactEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(values),
        });
        if (!res.ok) {
          throw new Error(`Server returned status ${res.status}`);
        }
        setSubmitState({ status: 'submitted' });
        trackEvent('contact_form_submit', { mode: 'endpoint' });
        setValues(INITIAL_VALUES);
        setTouched({});
      } catch {
        setSubmitState({
          status: 'error',
          message: 'Unable to send your message right now. Please try the email draft option below.',
        });
      }
      return;
    }

    trackEvent('contact_form_submit', { mode: 'email_draft' });
    setSubmitState({ status: 'needs-email-client' });
  };

  const inputBaseClass = (hasError: boolean) =>
    `w-full border-0 border-b bg-transparent px-0 py-3 text-[0.96rem] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] transition-colors focus:outline-none focus:ring-0 ${
      hasError
        ? 'border-[var(--danger)] focus:border-[var(--danger)]'
        : 'border-[var(--input-border)] focus:border-[var(--input-focus)]'
    }`;

  return (
    <section
      id="contact"
      className="relative scroll-mt-20 py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Form sits directly on PrismaticBurst; only the dark Info card keeps its card structure */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16"
        >
          {/* LEFT COLUMN: Open Minimal Form directly on background */}
          <div className="lg:col-span-7">
            <div className="max-w-lg">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="hex-clip h-3.5 w-3.5 bg-[#FFD629]" />
                <span className="hex-clip h-2.5 w-2.5 bg-[var(--accent-amber)]/65" />
                <span className="hex-clip h-2 w-2 bg-[#FFD629]/35" />
              </div>
              <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-[2.7rem]">
                Have an Idea? Let&apos;s Talk.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[0.98rem]">
                Feel free to reach out about product ideas, collaborations, or general inquiries.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-9 space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[var(--text-secondary)]"
                    >
                      Name <span className="text-[var(--accent-amber)]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={values.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      onBlur={() => handleBlur('name')}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      placeholder="Your name"
                      className={inputBaseClass(Boolean(errors.name))}
                    />
                    {errors.name ? (
                      <p id="contact-name-error" role="alert" className="mt-1.5 text-xs text-[var(--danger)]">
                        {errors.name}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[var(--text-secondary)]"
                    >
                      Email <span className="text-[var(--accent-amber)]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={values.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      onBlur={() => handleBlur('email')}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      placeholder="Enter your email"
                      className={inputBaseClass(Boolean(errors.email))}
                    />
                    {errors.email ? (
                      <p id="contact-email-error" role="alert" className="mt-1.5 text-xs text-[var(--danger)]">
                        {errors.email}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-medium text-[var(--text-secondary)]"
                  >
                    Subject <span className="text-[var(--accent-amber)]">*</span>
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    value={values.subject}
                    onChange={(e) => handleChange('subject', e.target.value)}
                    onBlur={() => handleBlur('subject')}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                    placeholder="What would you like to discuss?"
                    className={inputBaseClass(Boolean(errors.subject))}
                  />
                  {errors.subject ? (
                    <p id="contact-subject-error" role="alert" className="mt-1.5 text-xs text-[var(--danger)]">
                      {errors.subject}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[var(--text-secondary)]"
                  >
                    Message <span className="text-[var(--accent-amber)]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={values.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    onBlur={() => handleBlur('message')}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    placeholder="Tell us about your idea, problem, or collaboration opportunity..."
                    className={`${inputBaseClass(Boolean(errors.message))} resize-y`}
                  />
                  {errors.message ? (
                    <p id="contact-message-error" role="alert" className="mt-1.5 text-xs text-[var(--danger)]">
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitState.status === 'submitting'}
                    className="hex-btn inline-flex min-h-[50px] w-full items-center justify-center gap-2 bg-[var(--bg-inverse)] px-10 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] text-[var(--text-inverse)] transition-all hover:opacity-90 disabled:opacity-60 sm:w-auto cursor-pointer"
                  >
                    <Send className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                    {submitState.status === 'submitting' ? 'Sending...' : 'Send Message'}
                  </button>
                </div>

                {/* Honest Feedback States */}
                <div aria-live="polite">
                  {submitState.status === 'needs-email-client' ? (
                    <div className="mt-4 rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] p-4 text-sm text-[var(--text-primary)] backdrop-blur-md">
                      <div className="flex items-start gap-3">
                        <img
                          src={mascotThumbsUp}
                          alt="Beecon Solutions mascot giving a thumbs up"
                          width={294}
                          height={400}
                          loading="lazy"
                          decoding="async"
                          className="h-14 w-auto shrink-0 select-none object-contain"
                          draggable={false}
                        />
                        <div className="space-y-3">
                          <p className="font-medium leading-snug">
                            Your message is validated and ready. Because no email backend is
                            connected yet, send it directly using your email app or copy the draft.
                          </p>
                          <div className="flex flex-wrap gap-2.5">
                            <a
                              href={buildMailtoUrl()}
                              className="hex-btn-sm inline-flex min-h-[44px] items-center gap-1.5 bg-[#FFD629] px-5 py-2.5 text-xs font-semibold text-[#0B0B0B] transition-colors hover:bg-[#FFE05C]"
                            >
                              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                              Open Email Draft
                            </a>
                            <div className="hex-btn-sm bg-[var(--border-strong)] p-[1.5px] transition-colors hover:bg-[var(--accent)]">
                              <button
                                type="button"
                                onClick={handleCopyDraft}
                                className="hex-btn-sm inline-flex min-h-[44px] items-center gap-1.5 bg-[var(--bg-page)] px-5 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors cursor-pointer"
                              >
                                {copied ? (
                                  <>
                                    <Check className="h-3.5 w-3.5 text-[var(--success)]" aria-hidden="true" />
                                    Copied
                                  </>
                                ) : (
                                  <>
                                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                                    Copy Message
                                  </>
                                )}
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : null}

                  {submitState.status === 'submitted' ? (
                    <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-4 text-sm text-[var(--text-primary)] backdrop-blur-md">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--success)]" aria-hidden="true" />
                      <span>Thank you — your message has been sent to Beecon Solutions.</span>
                    </div>
                  ) : null}

                  {submitState.status === 'error' ? (
                    <div className="mt-4 flex flex-col gap-3 rounded-xl border border-red-500/35 bg-red-500/10 p-4 text-sm text-[var(--text-primary)] backdrop-blur-md">
                      <div className="flex items-start gap-2.5">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--danger)]" aria-hidden="true" />
                        <span>{submitState.message}</span>
                      </div>
                      <a
                        href={buildMailtoUrl()}
                        className="hex-btn-sm inline-flex min-h-[44px] w-fit items-center gap-1.5 bg-[#FFD629] px-5 py-2.5 text-xs font-semibold text-[#0B0B0B]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        Open Email Draft
                      </a>
                    </div>
                  ) : null}
                </div>
              </form>
            </div>
          </div>

          {/* RIGHT COLUMN: Standalone Dark Info Card with yellow corner accent + waving mascot */}
          <div className="lg:col-span-5">
            <div className="mx-auto w-full max-w-md lg:ml-auto lg:mr-0">
              {/* Friendly MascotHello waving right atop the Info card */}
              <div className="pointer-events-none relative z-20 -mb-5 flex justify-end pr-4 sm:pr-6">
                <img
                  src={mascotHello}
                  alt="Beecon Solutions mascot waving hello"
                  width={310}
                  height={400}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className="h-24 w-auto select-none object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.35)] sm:h-36"
                />
              </div>

              <div className="relative mx-2 sm:mx-0">
                {/* Signature golden hexagon accent pinned to Info card top-left corner */}
                <div
                  aria-hidden="true"
                  className="hex-clip absolute -left-3.5 -top-3.5 z-20 h-11 w-11 bg-[#FFD629] sm:-left-5 sm:-top-5 sm:h-12 sm:w-12"
                />
                {/* Bottom-right golden geometric accent */}
                <div
                  aria-hidden="true"
                  className="hex-clip absolute -bottom-5 -right-3 z-0 h-24 w-24 bg-[#FFD629] opacity-90 sm:-bottom-6 sm:-right-6 sm:h-28 sm:w-28"
                />

                <div className="relative z-10 overflow-hidden bg-[#0E0E0E] p-7 text-white shadow-[0_28px_70px_rgba(0,0,0,0.45)] sm:p-11">
                  <h3 className="font-display text-2xl font-semibold tracking-tight text-white">
                    Info
                  </h3>

                  <ul className="mt-8 space-y-6 text-sm text-[#D4D4D4]">
                    <li className="flex items-start gap-4">
                      <Mail className="mt-0.5 h-5 w-5 shrink-0 text-white" strokeWidth={1.6} aria-hidden="true" />
                      <div>
                        <a
                          href={`mailto:${COMPANY_INFO.contactEmail}`}
                          className="break-all font-medium text-white transition-colors hover:text-[#FFD629]"
                        >
                          {COMPANY_INFO.contactEmail}
                        </a>
                        <p className="mt-0.5 text-xs text-[#8E8E8E]">Business email</p>
                      </div>
                    </li>

                    <li className="flex items-start gap-4">
                      <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-white" strokeWidth={1.6} aria-hidden="true" />
                      <div>
                        <p className="font-medium text-white">{COMPANY_INFO.location}</p>
                        <p className="mt-0.5 text-xs text-[#8E8E8E]">{COMPANY_INFO.organisationType}</p>
                      </div>
                    </li>

                    <li className="flex items-start gap-4">
                      <Clock className="mt-0.5 h-5 w-5 shrink-0 text-white" strokeWidth={1.6} aria-hidden="true" />
                      <div>
                        <p className="font-medium text-white">Open to Collaborations</p>
                        <p className="mt-0.5 text-xs text-[#8E8E8E]">
                          Product discussions, ideas &amp; technology initiatives
                        </p>
                      </div>
                    </li>
                  </ul>

                  <div className="mt-9 flex items-center gap-3 border-t border-white/10 pt-6">
                    {SOCIAL_LINKS.map((social) => {
                      const isConfigured = Boolean(social.url);
                      return isConfigured ? (
                        <a
                          key={social.id}
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() =>
                            trackEvent('outbound_social_click', {
                              platform: social.id,
                              location: 'contact',
                            })
                          }
                          aria-label={`Beecon Solutions on ${social.label}`}
                          className="hex-clip inline-flex h-11 w-11 items-center justify-center bg-[#FFD629] text-[#0B0B0B] transition-transform hover:scale-105 hover:bg-[#FFE05C]"
                        >
                          <SocialIcon id={social.id} className="h-[18px] w-[18px]" />
                        </a>
                      ) : (
                        <span
                          key={social.id}
                          title={`${social.label} coming soon`}
                          aria-label={`${social.label} link pending`}
                          className="hex-clip inline-flex h-11 w-11 items-center justify-center bg-white/12 text-[#FFD629]"
                        >
                          <SocialIcon id={social.id} className="h-[18px] w-[18px]" />
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
