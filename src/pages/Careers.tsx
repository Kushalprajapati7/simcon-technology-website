import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { WORK_CULTURE_HIGHLIGHTS } from '@/data/careers';
import { COMPANY_INFO } from '@/data/company';
import { OFFICES } from '@/data/offices';
import { SectionHeading } from '@/components/common/SectionHeading';
import { submitToGoogleScript } from '@/utils/formSubmission';
import { Send, CheckCircle2, AlertCircle, Phone, Mail, MapPin, Users } from 'lucide-react';

const TEAM_SECTIONS = [
  'Geotech Section',
  'Geophysical Section',
  'Field Testing Section',
  'Material Testing Section',
  'Accounts & HR',
];

const INITIAL_CAREERS_FORM = {
  name: '',
  email: '',
  phone: '',
  position: 'Geotech Section',
  department: 'Geotech Section',
  experience: '',
  message: '',
  botField: ''
};

export const Careers: React.FC = () => {
  const [formState, setFormState] = useState(INITIAL_CAREERS_FORM);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'submitting') return;

    setStatus('submitting');
    setErrorMessage(null);

    try {
      const result = await submitToGoogleScript('career', formState);
      if (result.ok) {
        setStatus('success');
        setFormState(INITIAL_CAREERS_FORM);
      } else {
        setErrorMessage(result.timedOut && result.error ? result.error : null);
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="pt-[72px]">
      {/* Hero */}
      <section className="bg-[#062B5C] text-white py-12 sm:py-16 lg:py-20 relative overflow-hidden border-b border-[#0A3D78]">
        <div className="absolute inset-0 bg-tech-grid-dark opacity-30 pointer-events-none" />
        <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16 relative z-10 w-full">
          <div className="max-w-4xl space-y-3.5 sm:space-y-4 reveal reveal-left">
            <nav className="flex items-center gap-1.5 sm:gap-2 text-xs font-mono text-slate-300 flex-wrap" aria-label="Breadcrumb">
              <Link to="/" className="hover:text-white transition-colors">Home</Link>
              <span className="text-slate-400">&gt;</span>
              <span className="text-slate-200">Careers</span>
            </nav>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-display text-white leading-[1.12]">
              Careers at SIMCON
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl font-normal">
              Contact SIMCON Technology for roles in geotechnical, geophysical, field testing and material testing teams.
            </p>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-16 sm:py-20 bg-gradient-to-b from-[#F8FAFC] via-[#F1F6FC] to-[#EDF3FA] border-b border-slate-200">
        <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
          <div className="reveal reveal-up">
            <SectionHeading
              title="Working at SIMCON"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WORK_CULTURE_HIGHLIGHTS.map((item, idx) => (
              <div
                key={idx}
                style={{ '--delay': `${0.08 * (idx + 1)}s` } as React.CSSProperties}
                className="reveal reveal-up bg-white p-6 sm:p-7 rounded-2xl border border-slate-200/90 shadow-navy-card hover:border-[#1268B3]/60 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-xs font-bold text-[#D71920] block mb-2">
                    0{idx + 1}
                  </span>
                  <h3 className="font-display font-bold text-base text-[#062B5C] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#536271] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Balanced 2-Column Open Application Section (no empty left side) */}
      <section className="py-16 sm:py-20 bg-[#F7F8FA]">
        <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Info Panel (Sections, Offices & Direct Contact) */}
            <div className="reveal reveal-left lg:col-span-5 space-y-6">
              <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200/90 shadow-navy-card space-y-6">
                <div className="space-y-2 border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="p-2 rounded-lg bg-blue-50 text-[#1268B3]">
                      <Users className="w-5 h-5" />
                    </span>
                    <h2 className="text-xl font-bold font-display text-[#062B5C]">
                      Our Sections
                    </h2>
                  </div>
                  <p className="text-xs sm:text-sm text-[#536271] leading-relaxed">
                    Send your details for future openings across our testing laboratories, field teams and offices.
                  </p>
                </div>

                <ul className="space-y-2.5">
                  {TEAM_SECTIONS.map((sec) => (
                    <li
                      key={sec}
                      className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg bg-[#F8FAFC] border border-slate-200/80 text-xs sm:text-sm font-medium text-[#062B5C]"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#1268B3] shrink-0" />
                      <span>{sec}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-4 border-t border-slate-100 space-y-3">
                  <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#062B5C]">
                    Office Locations
                  </h3>
                  <div className="grid grid-cols-2 gap-2.5">
                    {OFFICES.map((office) => (
                      <div
                        key={office.id}
                        className="flex items-center gap-2 text-xs text-[#536271] bg-[#F8FAFC] px-3 py-2 rounded-lg border border-slate-100"
                      >
                        <MapPin className="w-3.5 h-3.5 text-[#1268B3] shrink-0" />
                        <span className="font-medium text-[#062B5C]">{office.city}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 space-y-2.5 text-xs sm:text-sm">
                  <a
                    href={`mailto:${COMPANY_INFO.officialEmail}`}
                    className="flex items-center gap-2.5 font-mono text-[#062B5C] hover:text-[#1268B3] transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#1268B3] shrink-0" />
                    <span>{COMPANY_INFO.officialEmail}</span>
                  </a>
                  <a
                    href={`tel:${COMPANY_INFO.officialPhone.replace(/[^0-9+]/g, '')}`}
                    className="flex items-center gap-2.5 font-mono text-[#062B5C] hover:text-[#1268B3] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#1268B3] shrink-0" />
                    <span>{COMPANY_INFO.officialPhone}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Open Application Form */}
            <div className="reveal reveal-right lg:col-span-7 bg-white p-6 sm:p-8 lg:p-10 rounded-2xl border border-slate-200/90 shadow-navy-card">
              <div className="mb-6 border-b border-slate-100 pb-4">
                <h3 className="text-xl sm:text-2xl font-bold font-display text-[#062B5C]">
                  General Application Form
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Share your details and preferred section. You can also write to info@simcon.co.in.
                </p>
              </div>

              {status === 'success' ? (
                <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-6 text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                  <h4 className="font-display font-bold text-base text-emerald-900">
                    Application Received
                  </h4>
                  <p className="text-xs text-emerald-700 leading-relaxed">
                    Thank you. Your details have been submitted to SIMCON Technology.
                  </p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="text-xs font-mono font-bold text-emerald-800 underline mt-2 cursor-pointer"
                  >
                    Submit Another Application
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    value={formState.botField}
                    onChange={(e) => setFormState({ ...formState, botField: e.target.value })}
                    className="hidden"
                  />

                  {status === 'error' && (
                    <div className="p-3 bg-red-50 border border-red-200 rounded text-xs text-red-700 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>
                        {errorMessage || 'Something went wrong. Please try again or email info@simcon.co.in directly.'}
                      </span>
                    </div>
                  )}

                  <div>
                    <label htmlFor="name" className="block text-xs font-mono uppercase tracking-wider text-[#062B5C] font-semibold mb-1">
                      Full Name *
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="e.g. Ramesh Sharma"
                      className="w-full px-3.5 py-2.5 text-xs rounded border border-slate-200 focus:outline-none focus:border-[#062B5C] bg-[#F7F8FA]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="email" className="block text-xs font-mono uppercase tracking-wider text-[#062B5C] font-semibold mb-1">
                        Email Address *
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        placeholder="engineer@domain.com"
                        className="w-full px-3.5 py-2.5 text-xs rounded border border-slate-200 focus:outline-none focus:border-[#062B5C] bg-[#F7F8FA]"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-xs font-mono uppercase tracking-wider text-[#062B5C] font-semibold mb-1">
                        Phone Number *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        required
                        value={formState.phone}
                        onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full px-3.5 py-2.5 text-xs rounded border border-slate-200 focus:outline-none focus:border-[#062B5C] bg-[#F7F8FA]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="position" className="block text-xs font-mono uppercase tracking-wider text-[#062B5C] font-semibold mb-1">
                        Preferred Section *
                      </label>
                      <select
                        id="position"
                        value={formState.position}
                        onChange={(e) => {
                          const selected = e.target.value;
                          setFormState({
                            ...formState,
                            position: selected,
                            department: selected
                          });
                        }}
                        className="w-full px-3.5 py-2.5 text-xs rounded border border-slate-200 focus:outline-none focus:border-[#062B5C] bg-[#F7F8FA]"
                      >
                        {TEAM_SECTIONS.map((sec) => (
                          <option key={sec} value={sec}>{sec}</option>
                        ))}
                        <option value="General Engineering Candidacy">General Engineering Candidacy</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="experience" className="block text-xs font-mono uppercase tracking-wider text-[#062B5C] font-semibold mb-1">
                        Total Experience *
                      </label>
                      <input
                        id="experience"
                        type="text"
                        required
                        value={formState.experience}
                        onChange={(e) => setFormState({ ...formState, experience: e.target.value })}
                        placeholder="e.g. 4 Years"
                        className="w-full px-3.5 py-2.5 text-xs rounded border border-slate-200 focus:outline-none focus:border-[#062B5C] bg-[#F7F8FA]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs font-mono uppercase tracking-wider text-[#062B5C] font-semibold mb-1">
                      Background / Note
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      placeholder="Brief summary of qualification, experience and preferred office location..."
                      className="w-full px-3.5 py-2.5 text-xs rounded border border-slate-200 focus:outline-none focus:border-[#062B5C] bg-[#F7F8FA]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="w-full py-3.5 text-xs font-bold font-mono uppercase tracking-wider text-white bg-[#062B5C] hover:bg-[#1268B3] rounded transition-colors flex items-center justify-center gap-2 shadow-sm disabled:opacity-50 cursor-pointer"
                  >
                    {status === 'submitting' ? (
                      <span>Submitting Application...</span>
                    ) : (
                      <>
                        <span>Submit Application</span>
                        <Send className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
