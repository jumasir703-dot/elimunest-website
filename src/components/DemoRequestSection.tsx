import { useEffect, useRef, useState } from 'react';
import { Check, CheckCircle2, Copy, ExternalLink, Mail, MessageSquare, Phone } from 'lucide-react';

interface DemoRequestSectionProps {
  focusTrigger: number;
}

const WHATSAPP_CONTACTS = [
  { label: '+254 704 267 824 (Main Helpline)', waNumber: '254704267824' },
  { label: '+254 723 050 006', waNumber: '254723050006' },
  { label: '+254 732 050 006', waNumber: '254732050006' },
];

export function DemoRequestSection({ focusTrigger }: DemoRequestSectionProps) {
  const schoolInputRef = useRef<HTMLInputElement>(null);

  const [schoolName, setSchoolName] = useState('');
  const [contactName, setContactName] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [learnerBand, setLearnerBand] = useState('0-450');
  const [includeCommsAddon, setIncludeCommsAddon] = useState(false);
  const [notes, setNotes] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [copiedNotice, setCopiedNotice] = useState(false);

  const [submittedRequest, setSubmittedRequest] = useState<{
    schoolName: string;
    contactName: string;
    workEmail: string;
    phone: string;
    learnerBand: string;
    includeCommsAddon: boolean;
    notes: string;
  } | null>(null);

  useEffect(() => {
    if (focusTrigger === 0) return;
    setSubmittedRequest(null);
    window.setTimeout(() => {
      schoolInputRef.current?.focus();
    }, 300);
  }, [focusTrigger]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneDigits = phone.replace(/\D/g, '');

    if (!schoolName.trim()) {
      setErrorMessage('Please enter your school name.');
      return;
    }
    if (!contactName.trim()) {
      setErrorMessage('Please enter your name and role at the school.');
      return;
    }
    if (!workEmail.trim() || !emailPattern.test(workEmail.trim())) {
      setErrorMessage('Please enter a valid email address so we can send your confirmation.');
      return;
    }
    if (!phone.trim() || phoneDigits.length < 9) {
      setErrorMessage('Please enter a valid phone number (at least 9 digits).');
      return;
    }

    setErrorMessage('');
    setSubmittedRequest({
      schoolName: schoolName.trim(),
      contactName: contactName.trim(),
      workEmail: workEmail.trim(),
      phone: phone.trim(),
      learnerBand,
      includeCommsAddon,
      notes: notes.trim(),
    });
  };

  const notificationMessage = submittedRequest
    ? [
        `New ElimuNest School Demo Request`,
        `School: ${submittedRequest.schoolName}`,
        `Contact: ${submittedRequest.contactName}`,
        `Email: ${submittedRequest.workEmail}`,
        `Phone: ${submittedRequest.phone}`,
        `Learner Capacity: ${submittedRequest.learnerBand} learners`,
        `Communication Add-on Quote: ${submittedRequest.includeCommsAddon ? 'Yes (Separate SMS add-on)' : 'No'}`,
        submittedRequest.notes ? `Notes: ${submittedRequest.notes}` : null,
      ]
        .filter(Boolean)
        .join('\n')
    : '';

  const emailHref = submittedRequest
    ? `mailto:info@elimunest.com,onboarding@elimunest.com?subject=${encodeURIComponent(
        `ElimuNest Demo Request — ${submittedRequest.schoolName}`
      )}&body=${encodeURIComponent(notificationMessage)}`
    : '#';

  const handleCopyNotification = async () => {
    if (!notificationMessage) return;
    try {
      await navigator.clipboard.writeText(notificationMessage);
      setCopiedNotice(true);
      window.setTimeout(() => setCopiedNotice(false), 2000);
    } catch {
      setCopiedNotice(false);
    }
  };

  return (
    <section
      id="request-demo"
      className="border-b border-[#DCE6F0] bg-gradient-to-br from-[#EAF3FA] via-[#EEF7F4] to-[#E3F3EC] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wide text-[#0047B3]">
              Request a Demo
            </p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#06234B]"
              style={{ textWrap: 'balance' }}
            >
              Book a customized walkthrough for your school team.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Fill in your school details, email, and phone number to prepare an instant demo
              notification directly to our WhatsApp lines and email team.
            </p>

            <div className="mt-8 space-y-4 border-t border-[#CFE2EC] pt-6 text-sm">
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#00874B]" />
                <div>
                  <p className="text-xs font-semibold text-slate-500">
                    Direct Phone &amp; WhatsApp Lines
                  </p>
                  <div className="mt-1 flex flex-col gap-1 font-mono text-sm font-medium text-[#06234B] tabular-nums">
                    <a
                      href="tel:+254704267824"
                      className="font-semibold text-[#00874B] hover:text-[#006F3D]"
                    >
                      +254 704 267 824{' '}
                      <span className="font-sans text-xs font-medium text-slate-500">
                        · Main Helpline
                      </span>
                    </a>
                    <a href="tel:+254723050006" className="hover:text-[#00874B]">
                      +254 723 050 006
                    </a>
                    <a href="tel:+254732050006" className="hover:text-[#00874B]">
                      +254 732 050 006
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#0047B3]" />
                <div>
                  <p className="text-xs font-semibold text-slate-500">Email Contacts</p>
                  <div className="mt-1 flex flex-col gap-1 text-sm font-medium text-[#06234B]">
                    <a href="mailto:info@elimunest.com" className="hover:text-[#0047B3]">
                      info@elimunest.com
                    </a>
                    <a href="mailto:onboarding@elimunest.com" className="hover:text-[#0047B3]">
                      onboarding@elimunest.com
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-xl border border-[#CFE2EC] bg-white">
              <div className="h-1.5 w-full bg-gradient-to-r from-[#0047B3] via-[#007D82] to-[#00874B]" />
              <div className="p-6 sm:p-8">
                {submittedRequest ? (
                  <div className="py-2">
                    <div className="flex items-center gap-2.5 text-[#00874B]">
                      <CheckCircle2 className="h-6 w-6 shrink-0" />
                      <h3 className="font-display text-lg font-bold text-[#06234B]">
                        Demo Request Ready — Dispatch to WhatsApp &amp; Email
                      </h3>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      Your demo request for{' '}
                      <span className="font-semibold text-[#06234B]">
                        {submittedRequest.schoolName}
                      </span>{' '}
                      (Email:{' '}
                      <span className="font-medium text-[#06234B]">
                        {submittedRequest.workEmail}
                      </span>
                      , Phone:{' '}
                      <span className="font-mono text-[#06234B] tabular-nums">
                        {submittedRequest.phone}
                      </span>
                      ) is formatted below. Click to send the notification directly to our
                      WhatsApp numbers and email addresses:
                    </p>

                    <div className="mt-5 space-y-4 rounded-xl border border-[#DCE6F0] bg-[#F4F8FA] p-4">
                      <div>
                        <p className="text-xs font-semibold text-[#06234B]">
                          Send WhatsApp Notification to Contact Numbers:
                        </p>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {WHATSAPP_CONTACTS.map((contact) => (
                            <a
                              key={contact.waNumber}
                              href={`https://wa.me/${contact.waNumber}?text=${encodeURIComponent(
                                notificationMessage
                              )}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-[#00874B] px-3.5 py-2 font-mono text-xs font-semibold text-white hover:bg-[#006F3D] transition-colors tabular-nums"
                            >
                              <MessageSquare className="h-3.5 w-3.5" />
                              <span>WhatsApp {contact.label}</span>
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          ))}
                        </div>
                      </div>

                      <div className="border-t border-[#DCE6F0] pt-3">
                        <p className="text-xs font-semibold text-[#06234B]">
                          Send Email Notification:
                        </p>
                        <div className="mt-2 flex flex-wrap items-center gap-2">
                          <a
                            href={emailHref}
                            className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#0047B3] px-4 py-2 text-xs font-semibold text-white hover:bg-[#003A94] transition-colors"
                          >
                            <Mail className="h-3.5 w-3.5" />
                            <span>Email info@elimunest.com &amp; onboarding@elimunest.com</span>
                          </a>

                          <button
                            type="button"
                            onClick={handleCopyNotification}
                            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[#DCE6F0] bg-white px-3.5 py-2 text-xs font-medium text-[#06234B] hover:bg-slate-100 cursor-pointer"
                          >
                            {copiedNotice ? (
                              <>
                                <Check className="h-3.5 w-3.5 text-[#00874B]" />
                                <span>Copied Summary</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5" />
                                <span>Copy Message</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedRequest(null);
                        setSchoolName('');
                        setContactName('');
                        setWorkEmail('');
                        setPhone('');
                        setNotes('');
                      }}
                      className="mt-5 inline-flex min-h-10 items-center rounded-lg border border-[#DCE6F0] bg-white px-4 py-2 text-sm font-medium text-[#06234B] hover:bg-[#F4F8FA] cursor-pointer"
                    >
                      Edit or Submit Another Request
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="demo-school-name"
                          className="block text-xs font-semibold text-[#06234B]"
                        >
                          School Name <span className="text-red-600">*</span>
                        </label>
                        <input
                          ref={schoolInputRef}
                          id="demo-school-name"
                          type="text"
                          required
                          value={schoolName}
                          onChange={(e) => setSchoolName(e.target.value)}
                          placeholder="e.g. Alliance Peak Academy"
                          className="mt-1.5 h-10 w-full rounded-lg border border-[#DCE6F0] bg-white px-3 text-sm text-slate-900"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="demo-contact-name"
                          className="block text-xs font-semibold text-[#06234B]"
                        >
                          Your Name &amp; Role <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="demo-contact-name"
                          type="text"
                          required
                          value={contactName}
                          onChange={(e) => setContactName(e.target.value)}
                          placeholder="e.g. Mary Wanjiku, Principal"
                          className="mt-1.5 h-10 w-full rounded-lg border border-[#DCE6F0] bg-white px-3 text-sm text-slate-900"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                      <div>
                        <label
                          htmlFor="demo-email"
                          className="block text-xs font-semibold text-[#06234B]"
                        >
                          Email Address <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="demo-email"
                          type="email"
                          required
                          value={workEmail}
                          onChange={(e) => setWorkEmail(e.target.value)}
                          placeholder="principal@school.ac.ke"
                          className="mt-1.5 h-10 w-full rounded-lg border border-[#DCE6F0] bg-white px-3 text-sm text-slate-900"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="demo-phone"
                          className="block text-xs font-semibold text-[#06234B]"
                        >
                          Phone Number <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="demo-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+254 712 345 678"
                          className="mt-1.5 h-10 w-full rounded-lg border border-[#DCE6F0] bg-white px-3 font-mono text-sm text-slate-900 tabular-nums"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="demo-learners"
                          className="block text-xs font-semibold text-[#06234B]"
                        >
                          Learner Capacity
                        </label>
                        <select
                          id="demo-learners"
                          value={learnerBand}
                          onChange={(e) => setLearnerBand(e.target.value)}
                          className="mt-1.5 h-10 w-full rounded-lg border border-[#DCE6F0] bg-white px-3 text-sm text-slate-900"
                        >
                          <option value="0-450">0–450 learners (Basic · SH 45,000/yr)</option>
                          <option value="451-700">451–700 learners (Standard · SH 60,000/yr)</option>
                          <option value="701+">701+ learners (Premium · SH 75,000/yr)</option>
                        </select>
                      </div>
                    </div>

                    <div className="rounded-lg border border-[#DCE6F0] bg-[#F4F8FA] px-3.5 py-2.5">
                      <label className="flex items-start gap-2.5 text-xs text-[#06234B] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={includeCommsAddon}
                          onChange={(e) => setIncludeCommsAddon(e.target.checked)}
                          className="mt-0.5 h-4 w-4 rounded border-[#DCE6F0] accent-[#00874B]"
                        />
                        <span>
                          <span className="font-semibold">
                            Include Communication Add-on quote (Bulk SMS &amp; parent alerts)
                          </span>{' '}
                          <span className="text-slate-600">— priced separately from annual tiers</span>
                        </span>
                      </label>
                    </div>

                    <div>
                      <label
                        htmlFor="demo-notes"
                        className="block text-xs font-semibold text-[#06234B]"
                      >
                        What would you like to see in the demo? (Optional)
                      </label>
                      <textarea
                        id="demo-notes"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="e.g. Admission, timetable, attendance, exams & grades, finance & accounting, or SMS add-on..."
                        className="mt-1.5 w-full rounded-lg border border-[#DCE6F0] bg-white p-3 text-sm text-slate-900"
                      />
                    </div>

                    {errorMessage && (
                      <p className="text-xs font-medium text-red-700" role="alert">
                        {errorMessage}
                      </p>
                    )}

                    <div className="pt-1">
                      <button
                        type="submit"
                        className="inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-gradient-to-r from-[#0047B3] to-[#00874B] px-7 py-2.5 text-sm font-semibold text-white hover:opacity-95 transition-opacity cursor-pointer sm:w-auto"
                      >
                        Submit
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
