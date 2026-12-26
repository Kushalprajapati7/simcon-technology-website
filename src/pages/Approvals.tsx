import React from 'react';
import { APPROVALS_EMPANELMENTS } from '@/data/certificates';
import { SectionHeading } from '@/components/common/SectionHeading';
import { FileCheck2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Approvals: React.FC = () => {
  return (
    <div className="pt-[72px]">
      {/* Hero */}
      <section className="bg-[#062B5C] text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-tech-grid-dark opacity-30 pointer-events-none" />
        <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16 relative z-10">
          <div className="max-w-3xl space-y-4 reveal reveal-left">
            <h1 className="text-4xl sm:text-5xl font-extrabold font-display text-white leading-[1.12]">
              Approvals and Empanelments
            </h1>
            <p className="text-base text-slate-300 leading-relaxed pt-2">
              Approval and empanelment letters listed in the SIMCON Technology company profile.
            </p>
          </div>
        </div>
      </section>

      {/* Empanelments List (21 organisations from PDF p. 31) */}
      <section className="py-20 bg-gradient-to-b from-[#F8FAFC] via-[#F1F6FC] to-[#EDF3FA] border-b border-slate-200">
        <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
          <div className="reveal reveal-up">
            <SectionHeading
              title="Organisations"
              description="21 organisations shown in the approvals and empanelments page of our company profile."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {APPROVALS_EMPANELMENTS.map((app, idx) => (
              <div
                key={app.id}
                style={{ '--delay': `${0.04 * ((idx % 6) + 1)}s` } as React.CSSProperties}
                className="reveal reveal-up bg-white p-6 rounded-2xl border border-slate-200/90 shadow-navy-card hover:border-[#1268B3]/60 hover:-translate-y-0.5 transition-all duration-300 flex items-start gap-4"
              >
                <span className="p-2.5 rounded-lg bg-blue-50 text-[#1268B3] shrink-0 mt-0.5">
                  <FileCheck2 className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <span className="text-[11px] font-mono text-slate-400 font-semibold block mb-1">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold font-display text-[#062B5C] leading-snug">
                    {app.agencyName}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tender Support CTA */}
      <section className="py-20 bg-[#062B5C] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-tech-grid-dark opacity-35 pointer-events-none" />
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-[#1268B3]/25 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5 relative z-10 reveal reveal-up">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-display text-white">
            Need Copies of Approval Letters for a Tender?
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto leading-relaxed">
            Contact our office for approval letters and NABL certificates required for tender submissions.
          </p>
          <div className="pt-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 text-xs font-bold font-display uppercase tracking-wider text-[#062B5C] bg-white hover:bg-slate-100 rounded-xl transition-all shadow-lg hover:shadow-xl hover:scale-102"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-4 h-4 text-[#D71920]" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
