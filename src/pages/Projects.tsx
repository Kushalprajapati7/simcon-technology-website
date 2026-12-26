import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { PROJECTS, PROJECT_CATEGORIES, ProjectCategory } from '@/data/projects';
import { SEOHead } from '@/components/common/SEOHead';
import {
  Search,
  MapPin,
  ArrowRight,
  X
} from 'lucide-react';

function normalizeCategory(raw: string | null): ProjectCategory {
  if (!raw) return 'All';
  if ((PROJECT_CATEGORIES as readonly string[]).includes(raw)) {
    return raw as ProjectCategory;
  }
  const lower = raw.toLowerCase();
  if (lower.includes('railway') || lower.includes('aviation')) return 'Railway & Aviation';
  if (lower.includes('metro') || lower.includes('bullet')) return 'Metro & Bullet Train';
  if (lower.includes('structural')) return 'Structural Health Assessment';
  return 'All';
}

export const Projects: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = normalizeCategory(searchParams.get('category'));

  const [activeCategory, setActiveCategory] = useState<ProjectCategory>(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');

  const handleCategoryChange = (cat: ProjectCategory) => {
    setActiveCategory(cat);
    if (cat === 'All') {
      searchParams.delete('category');
      setSearchParams(searchParams);
    } else {
      setSearchParams({ category: cat });
    }
  };

  const filteredProjects = PROJECTS.filter((p) => {
    const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      q === '' ||
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      (p.location && p.location.toLowerCase().includes(q)) ||
      p.services.some((s) => s.toLowerCase().includes(q));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="pt-[72px] bg-white min-h-screen">
      <SEOHead
        customSeo={{
          title: "Our Projects | SIMCON Technology",
          description: "6,480+ projects completed since 2008 across metro, bullet train, railway, aviation and power plant assignments.",
          canonical: "https://www.simcon.co.in/projects",
        }}
      />

      {/* Hero */}
      <section className="relative w-full overflow-hidden bg-[#062B5C] text-white">
        <div className="absolute inset-0 bg-tech-grid-dark opacity-35 pointer-events-none z-0" />

        <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16 relative z-10 w-full py-8 sm:py-10 lg:py-12">
          <div className="max-w-5xl space-y-3.5 sm:space-y-4">
            <nav className="flex items-center gap-1.5 sm:gap-2 text-xs font-mono text-slate-300 flex-wrap" aria-label="Breadcrumb">
              <Link to="/" className="hover:text-white transition-colors">Home</Link>
              <span className="text-slate-400">&gt;</span>
              <span className="text-slate-200">Our Projects</span>
            </nav>

            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[38px] xl:text-[42px] font-extrabold font-display text-white tracking-tight leading-[1.15]">
              Our Projects
            </h1>

            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-normal max-w-3xl">
              Selected projects across structural health assessment, metro and bullet train, railway and aviation sectors.
            </p>

            {/* PDF p. 4 & p. 35 Metrics */}
            <div className="pt-1 grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-2.5 max-w-2xl">
              <div className="bg-white/10 backdrop-blur-xs p-2 sm:p-2.5 rounded-lg border border-white/15">
                <span className="text-base sm:text-lg font-bold font-display text-white block">6,480+</span>
                <span className="text-[10px] font-mono text-slate-300 uppercase tracking-wider block mt-0.5">Projects Completed</span>
              </div>
              <div className="bg-white/10 backdrop-blur-xs p-2 sm:p-2.5 rounded-lg border border-white/15">
                <span className="text-base sm:text-lg font-bold font-display text-white block">2,00,000+</span>
                <span className="text-[10px] font-mono text-slate-300 uppercase tracking-wider block mt-0.5">Running Meters</span>
              </div>
              <div className="bg-white/10 backdrop-blur-xs p-2 sm:p-2.5 rounded-lg border border-white/15">
                <span className="text-base sm:text-lg font-bold font-display text-white block">18+</span>
                <span className="text-[10px] font-mono text-slate-300 uppercase tracking-wider block mt-0.5">Years</span>
              </div>
              <div className="bg-white/10 backdrop-blur-xs p-2 sm:p-2.5 rounded-lg border border-white/15">
                <span className="text-base sm:text-lg font-bold font-display text-white block">4</span>
                <span className="text-[10px] font-mono text-slate-300 uppercase tracking-wider block mt-0.5">Offices</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search & Filter Controls */}
      <section className="py-2.5 sm:py-3.5 bg-white border-b border-slate-200 sticky top-[56px] sm:top-[64px] lg:top-[68px] xl:top-[72px] z-40 shadow-xs">
        <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16 space-y-2.5 sm:space-y-3">
          <div className="flex items-center justify-between gap-2.5 sm:gap-3">
            <div className="relative w-full max-w-md lg:max-w-lg">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search projects by title, scope or location..."
                className="w-full pl-9 pr-8 py-2 text-xs rounded-lg border border-slate-200 focus:outline-none focus:border-[#1268B3] focus:ring-1 focus:ring-[#1268B3] bg-[#F8FAFC] text-[#062B5C] transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5 cursor-pointer"
                  aria-label="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {(activeCategory !== 'All' || searchQuery) && (
              <button
                type="button"
                onClick={() => {
                  handleCategoryChange('All');
                  setSearchQuery('');
                }}
                className="text-xs font-mono font-semibold text-[#1268B3] hover:text-[#062B5C] transition-colors flex items-center gap-1.5 cursor-pointer shrink-0 px-2.5 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100"
              >
                <span>Reset Filters</span>
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-1.5 pt-2 border-t border-slate-100 overflow-x-auto no-scrollbar scroll-smooth sm:flex-wrap">
            <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider mr-1 hidden sm:inline-block shrink-0">
              Sector:
            </span>
            {PROJECT_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => handleCategoryChange(cat)}
                  className={`px-3 py-1.5 text-xs font-mono rounded-lg whitespace-nowrap transition-all cursor-pointer shrink-0 ${
                    isActive
                      ? 'bg-[#062B5C] text-white font-bold shadow-xs'
                      : 'bg-slate-100 text-[#536271] hover:bg-[#EEF5FC] hover:text-[#1268B3]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-12 sm:py-16 bg-[#F8FAFC] relative z-10 isolate">
        <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
          {filteredProjects.length === 0 ? (
            <div className="bg-white p-12 text-center rounded-2xl border border-slate-200 max-w-md mx-auto space-y-4 shadow-sm">
              <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mx-auto text-slate-400">
                <Search className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h3 className="font-display font-bold text-base text-[#062B5C]">No matching projects found</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Clear filters or adjust your search query to view the listed projects.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  handleCategoryChange('All');
                  setSearchQuery('');
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#062B5C] text-white text-xs font-mono font-bold rounded-lg hover:bg-[#1268B3] transition-colors cursor-pointer"
              >
                <span>Reset Filters</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
              {filteredProjects.map((proj) => (
                <Link
                  key={proj.id}
                  to={`/projects/${proj.slug}`}
                  className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-sm hover:shadow-lg hover:border-[#1268B3]/50 transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    <div className="relative aspect-[16/10] bg-slate-900 overflow-hidden">
                      <img
                        src={proj.featuredImage}
                        alt={proj.title}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                        decoding="async"
                      />
                      <div className="absolute top-3 left-3">
                        <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-[#062B5C] text-white border border-white/25 shadow-sm">
                          {proj.category}
                        </span>
                      </div>
                    </div>

                    <div className="p-5 sm:p-6 space-y-3">
                      <h2 className="font-display font-bold text-base text-[#062B5C] group-hover:text-[#1268B3] transition-colors leading-snug">
                        {proj.title}
                      </h2>

                      {proj.location && (
                        <div className="flex items-center gap-1.5 text-xs text-slate-500 font-mono">
                          <MapPin className="w-3.5 h-3.5 text-[#1268B3] shrink-0" />
                          <span>{proj.location}</span>
                        </div>
                      )}

                      <p className="text-xs text-[#536271] leading-relaxed">
                        {proj.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {proj.services.map((svc, i) => (
                          <span
                            key={i}
                            className="px-2 py-0.5 rounded bg-[#EEF5FC] border border-[#D9E8F7] text-[10px] font-mono font-medium text-[#062B5C]"
                          >
                            {svc}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-mono font-bold text-[#1268B3] group-hover:text-[#062B5C]">
                    <span>View Project</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-[#062B5C] py-12 sm:py-16 text-white relative overflow-hidden">
        <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16 flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2 max-w-2xl">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold font-display text-white tracking-tight">
              Need Project References for a Tender?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
              Contact our office for project details, NABL certificates and approval letters.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white hover:bg-slate-100 text-[#062B5C] font-mono font-bold text-xs uppercase tracking-wider rounded transition-colors shadow-md text-center w-full sm:w-auto"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              to="/about/accreditations"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white font-mono font-bold text-xs uppercase tracking-wider rounded border border-white/20 transition-colors text-center w-full sm:w-auto"
            >
              <span>NABL Accreditations</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
