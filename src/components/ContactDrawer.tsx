import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Check, Mail, Sparkle, X } from 'lucide-react';

interface ContactFormValues {
  name: string;
  email: string;
  inquiryType: 'Editorial / Print' | 'Web & Creative Dev' | 'Identity System' | 'Other';
  message: string;
}

interface ContactDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ContactDrawer({ isOpen, onClose }: ContactDrawerProps) {
  const [submittedData, setSubmittedData] = useState<ContactFormValues | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    defaultValues: {
      name: '',
      email: '',
      inquiryType: 'Web & Creative Dev',
      message: '',
    },
  });

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const onSubmit = async (values: ContactFormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 450));
    setSubmittedData(values);
    reset();
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => setSubmittedData(null), 300);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-drawer-title"
          data-lenis-prevent
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.25 }}
            onClick={handleClose}
            className="fixed inset-0 bg-ink/75"
          />

          {/* Brutalist Editorial Drawer */}
          <motion.aside
            initial={prefersReducedMotion ? { opacity: 0 } : { x: '100%' }}
            animate={prefersReducedMotion ? { opacity: 1 } : { x: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { x: '100%' }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { type: 'spring', stiffness: 320, damping: 34 }
            }
            className="relative z-10 w-full max-w-md bg-bg text-ink border-l-2 border-ink h-full overflow-y-auto flex flex-col justify-between p-6 sm:p-10 [contain:layout_style]"
          >
            <div>
              {/* Top Bar */}
              <div className="flex items-center justify-between pb-6 border-b border-ink/20">
                <span className="inline-flex items-center gap-2 text-xs font-body font-bold uppercase tracking-[0.14em] text-accent">
                  <Sparkle className="w-3.5 h-3.5 fill-accent" />
                  Issue Dispatch / Contact
                </span>
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Close contact drawer"
                  className="w-9 h-9 border border-ink bg-bg text-ink flex items-center justify-center hover:bg-ink hover:text-bg transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Heading */}
              <div className="mt-7 mb-8">
                <h2
                  id="contact-drawer-title"
                  className="font-heading text-3xl sm:text-4xl leading-[0.98] text-ink"
                >
                  Let&apos;s build something <span className="text-accent">unruly.</span>
                </h2>
                <p className="mt-3 text-xs sm:text-sm text-ink/75 font-body leading-relaxed">
                  Available for select Q1/Q2 commissions in editorial web direction, kinetic
                  identities, and print-to-digital zine systems.
                </p>
              </div>

              {submittedData ? (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="border-2 border-ink bg-ink text-bg p-6 space-y-4"
                >
                  <div className="inline-flex items-center gap-2 bg-accent text-bg px-2.5 py-1 text-xs font-body font-bold uppercase tracking-wider">
                    <Check className="w-3.5 h-3.5" />
                    Transmission Logged
                  </div>
                  <p className="font-heading text-2xl leading-tight text-bg">
                    Thanks, {submittedData.name}.
                  </p>
                  <p className="text-xs text-bg/80 font-body leading-relaxed">
                    Your note regarding{' '}
                    <span className="text-bg underline decoration-accent underline-offset-4">
                      {submittedData.inquiryType}
                    </span>{' '}
                    has been queued. Expect a personal reply at{' '}
                    <span className="text-bg font-semibold">{submittedData.email}</span> within 24
                    hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmittedData(null)}
                    className="mt-2 inline-flex items-center gap-1.5 bg-accent text-bg px-4 py-2 text-xs font-body font-bold uppercase tracking-wider hover:bg-bg hover:text-ink transition-colors cursor-pointer"
                  >
                    Send Another Note
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[11px] font-body font-bold uppercase tracking-[0.12em] text-ink mb-1.5"
                    >
                      01 / Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      placeholder="Ryuichi Sakamoto"
                      {...register('name', { required: 'Name is required' })}
                      className="w-full bg-bg border border-ink px-3.5 py-2.5 text-sm font-body text-ink placeholder:text-ink/35 focus:outline-none focus:border-accent focus:shadow-[3px_3px_0px_#438006] transition-colors duration-150"
                    />
                    {errors.name && (
                      <p className="mt-1 text-[11px] text-accent font-semibold">
                        {errors.name.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[11px] font-body font-bold uppercase tracking-[0.12em] text-ink mb-1.5"
                    >
                      02 / Return Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      placeholder="studio@domain.com"
                      {...register('email', {
                        required: 'Email is required',
                        pattern: {
                          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                          message: 'Enter a valid email address',
                        },
                      })}
                      className="w-full bg-bg border border-ink px-3.5 py-2.5 text-sm font-body text-ink placeholder:text-ink/35 focus:outline-none focus:border-accent focus:shadow-[3px_3px_0px_#438006] transition-colors duration-150"
                    />
                    {errors.email && (
                      <p className="mt-1 text-[11px] text-accent font-semibold">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-type"
                      className="block text-[11px] font-body font-bold uppercase tracking-[0.12em] text-ink mb-1.5"
                    >
                      03 / Discipline
                    </label>
                    <select
                      id="contact-type"
                      {...register('inquiryType')}
                      className="w-full bg-bg border border-ink px-3.5 py-2.5 text-sm font-body text-ink focus:outline-none focus:border-accent focus:shadow-[3px_3px_0px_#438006] transition-colors duration-150"
                    >
                      <option value="Web & Creative Dev">Web &amp; Creative Dev</option>
                      <option value="Editorial / Print">Editorial / Print</option>
                      <option value="Identity System">Identity System</option>
                      <option value="Other">Other Collaboration</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[11px] font-body font-bold uppercase tracking-[0.12em] text-ink mb-1.5"
                    >
                      04 / Project Brief
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      placeholder="Timeline, scope, or zine idea..."
                      {...register('message', {
                        required: 'Please share a short project note',
                        minLength: { value: 8, message: 'At least 8 characters please' },
                      })}
                      className="w-full bg-bg border border-ink px-3.5 py-2.5 text-sm font-body text-ink placeholder:text-ink/35 resize-none focus:outline-none focus:border-accent focus:shadow-[3px_3px_0px_#438006] transition-colors duration-150"
                    />
                    {errors.message && (
                      <p className="mt-1 text-[11px] text-accent font-semibold">
                        {errors.message.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-accent text-bg border border-ink py-3 px-5 font-body font-bold text-xs uppercase tracking-[0.14em] shadow-[4px_4px_0px_#202020] hover:translate-x-[1.5px] hover:translate-y-[1.5px] hover:shadow-[2px_2px_0px_#202020] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-transform duration-150 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                  >
                    {isSubmitting ? 'Dispatching...' : 'Transmit Inquiry'}
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>

            {/* Direct Channels Footer */}
            <div className="mt-10 pt-5 border-t border-ink/20 flex flex-wrap items-center justify-between gap-3 text-xs font-body text-ink/75">
              <a
                href="mailto:hello@rev.me"
                className="inline-flex items-center gap-1.5 font-semibold text-ink hover:text-accent transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                hello@rev.me
              </a>
              <div className="flex items-center gap-4">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-accent transition-colors"
                >
                  GitHub ↗
                </a>
                <a
                  href="https://are.na"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-accent transition-colors"
                >
                  Are.na ↗
                </a>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
