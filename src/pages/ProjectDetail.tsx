import React, { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { PROJECTS } from '@/data/projects';
import { SEOHead } from '@/components/common/SEOHead';
import {
  MapPin,
  ArrowLeft,
  ArrowRight,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  Layers
} from 'lucide-react';

const getServiceLink = (serviceName: string): string => {
  const s = serviceName.toLowerCase();
  if (
    s.includes('condition') ||
    s.includes('integrity') ||
    s.includes('non destructive') ||
    s.includes('ndt') ||
    s.includes('structural health')
  ) {
    return '/services/ndt-structural-integrity';
  }
  if (s.includes('geophysical') || s.includes('seismic') || s.includes('resistivity') || s.includes('gpr')) {
    return '/services/geophysical-survey';
  }
  if (s.includes('concrete') || s.includes('material') || s.includes('steel')) {
    return '/services/material-testing-services';
  }
  return '/services/geotechnical-services';
};

export const ProjectDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = PROJECTS.find((p) => p.slug === slug);

  const allProjectPhotos = React.useMemo(() => {
    if (!project) return [];
    const list: string[] = [project.featuredImage];
    if (project.gallery) {
      project.gallery.forEach((img) => {
        if (!list.includes(img)) list.push(img);
      });
    }
    return list;
  }, [project]);

  const [activePhotoIndex, setActivePhotoIndex] = useState<number>(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number>(0);

  React.useEffect(() => {
    setActivePhotoIndex(0);
  }, [slug]);

  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  const otherProjects = PROJECTS.filter((p) => p.id !== project.id);

  const handlePrevSlide = () => {
    setActivePhotoIndex((prev) => (prev - 1 + allProjectPhotos.length) % allProjectPhotos.length);
  };

  const handleNextSlide = () => {
    setActivePhotoIndex((prev) => (prev + 1) % allProjectPhotos.length);
  };

  return (
    <div className="pt-[72px] bg-white min-h-screen">
      <SEOHead
        customSeo={{
          title: project.seoTitle || `${project.title} | SIMCON Technology`,
          description: project.seoDescription || project.description,
          canonical: `https://www.simcon.co.in/projects/${project.slug}`
        }}
      />

      {/* Header */}
      <section className="bg-[#062B5C] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-tech-grid-dark opacity-35 pointer-events-none z-0" />
        <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16 relative z-10 py-10 sm:py-14">
          <nav className="flex items-center gap-1.5 sm:gap-2 text-xs font-mono text-slate-300 flex-wrap mb-6" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span className="text-slate-400">&gt;</span>
            <Link to="/projects" className="hover:text-white transition-colors">Projects</Link>
            <span className="text-slate-400">&gt;</span>
            <span className="text-blue-200 truncate max-w-[260px] sm:max-w-md">{project.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-block px-3 py-1 rounded text-[11px] font-mono font-bold uppercase bg-blue-500/20 text-sky-200 border border-blue-400/30">
                {project.category}
              </span>

              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold font-display text-white tracking-tight leading-[1.14]">
                {project.title}
              </h1>

              {project.location && (
                <div className="flex items-center gap-2 text-sm text-sky-200 font-mono">
                  <MapPin className="w-4 h-4 shrink-0" />
                  <span>{project.location}</span>
                </div>
              )}

              <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
                {project.description}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  to="/contact#enquiry"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white hover:bg-slate-100 text-[#062B5C] font-mono font-bold text-xs uppercase tracking-wider rounded transition-colors shadow-md"
                >
                  <span>Discuss a Similar Requirement</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  to="/projects"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-white/10 hover:bg-white/20 text-white font-mono font-semibold text-xs uppercase tracking-wider rounded border border-white/20 transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>All Projects</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden border-2 border-white/20 shadow-2xl bg-slate-900">
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={allProjectPhotos[activePhotoIndex]}
                    alt={`${project.title} photo ${activePhotoIndex + 1}`}
                    className="w-full h-full object-cover"
                  />

                  {allProjectPhotos.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={handlePrevSlide}
                        className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 hover:bg-black/85 text-white flex items-center justify-center border border-white/20 cursor-pointer"
                        aria-label="Previous photo"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNextSlide}
                        className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 hover:bg-black/85 text-white flex items-center justify-center border border-white/20 cursor-pointer"
                        aria-label="Next photo"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      setLightboxIndex(activePhotoIndex);
                      setLightboxOpen(true);
                    }}
                    className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 bg-black/70 hover:bg-black/90 text-white text-[11px] font-mono rounded-lg border border-white/30 cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5 text-blue-300" />
                    <span>View Photo</span>
                  </button>
                </div>

                {allProjectPhotos.length > 1 && (
                  <div className="p-2.5 bg-slate-950/90 border-t border-white/10 flex items-center gap-2 overflow-x-auto no-scrollbar">
                    {allProjectPhotos.map((img, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setActivePhotoIndex(i)}
                        className={`relative h-12 w-20 rounded overflow-hidden border-2 transition-all cursor-pointer shrink-0 ${
                          activePhotoIndex === i ? 'border-[#1268B3] opacity-100' : 'border-white/30 opacity-60 hover:opacity-100'
                        }`}
                        aria-label={`Select photo ${i + 1}`}
                      >
                        <img src={img} alt={`Thumbnail ${i + 1}`} className="w-full h-full object-cover" loading="lazy" decoding="async" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Verified Scope & Related Projects */}
      <section className="py-12 sm:py-16 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-4">
              <h2 className="text-xl font-bold font-display text-[#062B5C]">
                Services Listed
              </h2>
              <div className="space-y-2.5">
                {project.services.map((srv, idx) => (
                  <Link
                    key={idx}
                    to={getServiceLink(srv)}
                    className="p-3 rounded-xl bg-[#F8FAFC] border border-slate-200/80 text-xs sm:text-sm font-semibold text-[#062B5C] hover:bg-[#EEF5FC] hover:border-[#1268B3]/40 hover:text-[#1268B3] transition-colors flex items-center justify-between gap-2"
                  >
                    <span className="flex items-center gap-2.5">
                      <Layers className="w-4 h-4 text-[#1268B3] shrink-0" />
                      <span>{srv}</span>
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-4">
              <h2 className="text-xl font-bold font-display text-[#062B5C]">
                Project Photos
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {allProjectPhotos.map((img, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => {
                      setLightboxIndex(i);
                      setLightboxOpen(true);
                    }}
                    className="group relative rounded-xl overflow-hidden border border-slate-200 aspect-[16/10] bg-slate-900 cursor-pointer text-left"
                  >
                    <img
                      src={img}
                      alt={`${project.title} photo ${i + 1}`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Other Projects */}
          <div className="space-y-6">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-2xl font-bold font-display text-[#062B5C]">
                Other Projects
              </h2>
              <Link to="/projects" className="text-xs font-mono font-bold text-[#1268B3] hover:text-[#062B5C] flex items-center gap-1">
                <span>View All</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {otherProjects.map((item) => (
                <Link
                  key={item.id}
                  to={`/projects/${item.slug}`}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs hover:shadow-md transition-all group"
                >
                  <div className="aspect-[16/10] bg-slate-900 overflow-hidden">
                    <img
                      src={item.featuredImage}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-5 space-y-2">
                    <span className="text-[10px] font-mono font-bold uppercase text-[#1268B3]">{item.category}</span>
                    <h3 className="font-display font-bold text-base text-[#062B5C] group-hover:text-[#1268B3] leading-snug">
                      {item.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightboxOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
            aria-label="Close photo preview"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={allProjectPhotos[lightboxIndex]}
            alt={project.title}
            className="max-h-[85vh] max-w-[92vw] object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
};
