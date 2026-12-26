import React from 'react';
import { Link } from 'react-router-dom';
import { SectionHeading } from '@/components/common/SectionHeading';
import { Cpu, Layers, ArrowRight, CheckCircle2 } from 'lucide-react';

export const Expertise: React.FC = () => {
  const domains = [
    {
      number: "01",
      title: "Shallow and Deep Foundation",
      points: [
        "Foundation Recommendations",
        "Foundation Optimization",
        "Bearing Capacity Analysis",
        "Settlement Analysis",
        "Axial & Lateral Pile Capacity Evaluation",
        "Combined Piled Raft Analysis"
      ]
    },
    {
      number: "02",
      title: "Geotechnical Earthquake Engineering",
      points: [
        "Liquefaction Assessment",
        "Seismic Site Evaluation"
      ]
    },
    {
      number: "03",
      title: "Retaining & Deep Excavation Systems",
      points: [
        "Deep Excavation Analysis",
        "Diaphragm Wall Design",
        "Temporary Excavation Support System Design (Sheet Pile Wall, Secant Pile Wall, Soldier Pile Wall)"
      ]
    },
    {
      number: "04",
      title: "Geosynthetics Engineering and Solutions",
      points: [
        "Reinforced Earth Walls",
        "Slope stabilization",
        "Geosynthetics Applications"
      ]
    },
    {
      number: "05",
      title: "Ground Improvement",
      points: [
        "Ground Improvement Recommendations",
        "Soil Replacement",
        "Soil Stabilization",
        "Stone Column Design",
        "Prefabricated Vertical Drain (PVD) Design"
      ]
    }
  ];

  const softwareSuite = [
    { name: "PLAXIS 2D", description: "Finite-element soil-structure interaction" },
    { name: "LPILE", description: "Lateral analysis of piles" },
    { name: "StoneC", description: "Stone-column design and analysis" },
    { name: "LIQSVS", description: "Liquefaction-potential assessment" },
    { name: "OpenGround", description: "Data management, reporting and 3D mapping" },
    { name: "gINT", description: "Borehole-data management and reporting" },
    { name: "AutoCAD", description: "Engineering drawings and geotechnical plans" }
  ];

  return (
    <div className="pt-[72px]">
      {/* Hero */}
      <section className="bg-[#062B5C] text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-tech-grid-dark opacity-30 pointer-events-none" />
        <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16 relative z-10">
          <div className="max-w-3xl space-y-4 reveal reveal-left">
            <h1 className="text-4xl sm:text-5xl font-extrabold font-display text-white leading-[1.12]">
              Geotechnical Engineering and Software
            </h1>
            <p className="text-base text-slate-300 leading-relaxed pt-2">
              Shallow and deep foundations, earthquake engineering, retaining systems, geosynthetics and ground improvement using PLAXIS 2D, LPILE, StoneC and LIQSVS.
            </p>
          </div>
        </div>
      </section>

      {/* Five Technical Domains Grid (exact PDF p. 17) */}
      <section className="py-20 bg-[#F7F8FA] border-b border-slate-200">
        <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
          <div className="reveal reveal-up">
            <SectionHeading
              title="Our Geotechnical Expertise"
              description="Investigate / Analyse / Design"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {domains.map((dom, idx) => (
              <div
                key={idx}
                style={{ '--delay': `${0.08 * (idx + 1)}s` } as React.CSSProperties}
                className="reveal reveal-up bg-white p-8 rounded-xl border border-slate-200 shadow-2xs flex flex-col justify-between hover:border-[#1268B3] transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs font-bold text-[#D71920]">
                      AREA {dom.number}
                    </span>
                    <Layers className="w-4 h-4 text-slate-400" />
                  </div>

                  <h3 className="text-xl font-bold font-display text-[#062B5C] mb-4 leading-snug">
                    {dom.title}
                  </h3>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <ul className="space-y-2">
                    {dom.points.map((pt, i) => (
                      <li key={i} className="text-xs text-[#536271] flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#1268B3] shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Software Suite (exact PDF p. 17) */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
          <div className="reveal reveal-up">
            <SectionHeading
              title="Software Expertise"
              description="Software used by our geotechnical team for modelling, data management and drawings."
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {softwareSuite.map((sw, idx) => (
              <div
                key={idx}
                style={{ '--delay': `${0.05 * ((idx % 4) + 1)}s` } as React.CSSProperties}
                className="reveal reveal-up bg-[#F7F8FA] p-6 rounded-lg border border-slate-200 hover:border-[#062B5C] transition-all"
              >
                <div className="flex items-center gap-2 mb-2">
                  <Cpu className="w-4 h-4 text-[#1268B3]" />
                  <h3 className="font-mono font-bold text-sm text-[#062B5C]">{sw.name}</h3>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{sw.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#F7F8FA]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <h2 className="text-2xl sm:text-3xl font-bold font-display text-[#062B5C]">
            Discuss a Geotechnical Design Enquiry
          </h2>
          <p className="text-sm text-[#536271] max-w-xl mx-auto">
            Contact our geotechnical team to share project details and testing requirements.
          </p>
          <div className="pt-2">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 text-xs font-bold font-mono uppercase tracking-wider text-white bg-[#062B5C] hover:bg-[#1268B3] rounded transition-colors shadow-sm"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
