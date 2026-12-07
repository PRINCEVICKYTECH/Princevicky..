import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent'>('idle');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: FormErrors = {};

    if (!name.trim()) nextErrors.name = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!message.trim()) {
      nextErrors.message = 'Please share a brief note about your project.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus('submitting');
    setTimeout(() => {
      setStatus('sent');
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    }, 600);
  };

  return (
    <section
      id="contact"
      className="border-t border-[#E2ECFA] bg-white py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-widest text-[#1D4ED8] uppercase">
              Start a Conversation
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-balance text-[#0A1633] sm:text-4xl">
              Let&apos;s build something dependable together.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#425475]">
              Available for custom company websites, brand identity systems,
              event program layouts, and portrait commissions across Nigeria and
              remotely.
            </p>

            <div className="mt-8 space-y-5 border-t border-[#E6EEFA] pt-8">
              <div className="flex items-start gap-4">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EFF5FF] text-[#1D4ED8]">
                  <Mail className="h-4 w-4" />
                </span>
                <div>
                  <span className="block text-xs font-semibold text-[#5A7099]">
                    Email
                  </span>
                  <a
                    href="mailto:princevickytech.official@gmail.com"
                    className="mt-0.5 block text-sm font-semibold text-[#0A1633] hover:text-[#1D4ED8]"
                  >
                    princevickytech.official@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EFF5FF] text-[#1D4ED8]">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <span className="block text-xs font-semibold text-[#5A7099]">
                    Phone &amp; WhatsApp
                  </span>
                  <p className="mt-0.5 font-mono text-sm font-medium text-[#0A1633] tabular-nums">
                    +234 812 7486 877
                  </p>
                  <p className="font-mono text-sm font-medium text-[#0A1633] tabular-nums">
                    +234 906 0133 921
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EFF5FF] text-[#1D4ED8]">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <span className="block text-xs font-semibold text-[#5A7099]">
                    Studio Location
                  </span>
                  <p className="mt-0.5 text-sm font-semibold text-[#0A1633]">
                    Idi Ayin, Ogun State, Nigeria
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 border-t border-[#E6EEFA] pt-6">
              <a
                href="/Ezekiel_Kolawole_CV.pdf"
                download
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#C7D8F4] bg-[#F5F9FF] px-4 text-xs font-semibold whitespace-nowrap text-[#0A2066] transition-colors hover:border-[#1D4ED8] hover:bg-[#EAF2FF]"
              >
                <Download className="h-3.5 w-3.5" />
                Curriculum Vitae (PDF)
              </a>
              <a
                href="/Ezekiel_Kolawole_CV.docx"
                download
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#DCE6F7] bg-white px-4 text-xs font-semibold whitespace-nowrap text-[#3B4E73] transition-colors hover:border-[#1D4ED8] hover:text-[#0A2066]"
              >
                <Download className="h-3.5 w-3.5" />
                Curriculum Vitae (DOCX)
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-[#DCE6F7] bg-gradient-to-b from-[#F8FBFF] to-white p-7 shadow-[0_12px_32px_rgba(11,34,107,0.04)] sm:p-9"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-semibold text-[#0A1633]"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors({ ...errors, name: undefined });
                    }}
                    placeholder="Ezekiel Kolawole"
                    className="mt-2 w-full rounded-lg border border-[#CBD9F0] bg-white px-4 py-3 text-sm text-[#0A1633] placeholder:text-[#7E92B5] focus:border-[#1D4ED8] focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B91C1C]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-semibold text-[#0A1633]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) {
                        setErrors({ ...errors, email: undefined });
                      }
                    }}
                    placeholder="you@organization.com"
                    className="mt-2 w-full rounded-lg border border-[#CBD9F0] bg-white px-4 py-3 text-sm text-[#0A1633] placeholder:text-[#7E92B5] focus:border-[#1D4ED8] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B91C1C]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-semibold text-[#0A1633]"
                >
                  Project Type
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Company website, brand identity, event program..."
                  className="mt-2 w-full rounded-lg border border-[#CBD9F0] bg-white px-4 py-3 text-sm text-[#0A1633] placeholder:text-[#7E92B5] focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-semibold text-[#0A1633]"
                >
                  Project Brief
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) {
                      setErrors({ ...errors, message: undefined });
                    }
                  }}
                  placeholder="Share your timeline, goals, and what you need designed or built..."
                  className="mt-2 w-full resize-y rounded-lg border border-[#CBD9F0] bg-white px-4 py-3 text-sm text-[#0A1633] placeholder:text-[#7E92B5] focus:border-[#1D4ED8] focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B91C1C]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex min-h-[46px] items-center justify-center rounded-lg bg-gradient-to-r from-[#091E5E] via-[#13409A] to-[#2563EB] px-7 text-sm font-semibold whitespace-nowrap text-white shadow-[0_8px_22px_rgba(29,78,216,0.24)] transition-all duration-150 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === 'submitting' ? 'Sending Inquiry...' : 'Send Inquiry'}
                </button>

                {status === 'sent' && (
                  <p
                    role="status"
                    className="flex items-center gap-2 text-sm font-medium text-[#0F5132]"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#15803D]" />
                    Inquiry received—thank you for reaching out.
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
