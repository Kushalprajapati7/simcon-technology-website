import React, { useEffect, Suspense } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { SEOHead } from '@/components/common/SEOHead';
import { WhatsAppButton } from '@/components/common/WhatsAppButton';
import { ScrollObserver } from '@/components/common/ScrollObserver';
import { ScrollProgressBar } from '@/components/common/ScrollProgressBar';
import { ScrollToTopButton } from '@/components/common/ScrollToTopButton';
import { PageLoader } from '@/components/common/PageLoader';

export interface PageComponents {
  Home: React.ComponentType;
  About: React.ComponentType;
  Leadership: React.ComponentType;
  Team: React.ComponentType;
  Services: React.ComponentType;
  ServiceDetail: React.ComponentType;
  GeotechnicalServices: React.ComponentType;
  GeophysicalServices: React.ComponentType;
  NdtServices: React.ComponentType;
  MaterialTestingServices: React.ComponentType;
  Expertise: React.ComponentType;
  Projects: React.ComponentType;
  ProjectDetail: React.ComponentType;
  Accreditations: React.ComponentType;
  Approvals: React.ComponentType;
  Clients: React.ComponentType;
  Reach: React.ComponentType;
  Careers: React.ComponentType;
  Contact: React.ComponentType;
  Legal: React.ComponentType;
  NotFound: React.ComponentType;
}

// ScrollToTop component ensuring route changes start at top or smoothly scroll to target hash
const ScrollToTop: React.FC = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const timer = setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          const yOffset = -90; // offset for fixed navbar
          const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }, 120);
      return () => clearTimeout(timer);
    } else {
      document.documentElement.style.scrollBehavior = 'auto';
      window.scrollTo(0, 0);
      requestAnimationFrame(() => {
        document.documentElement.style.scrollBehavior = '';
      });
    }
  }, [pathname, hash]);

  return null;
};

interface AppShellProps {
  pages: PageComponents;
  isServer?: boolean;
}

export const AppShell: React.FC<AppShellProps> = ({ pages, isServer = false }) => {
  const routes = (
    <Routes>
      <Route path="/" element={<pages.Home />} />
      <Route path="/about" element={<pages.About />} />
      <Route path="/about/leadership" element={<pages.Leadership />} />
      <Route path="/about/team" element={<pages.Team />} />
      <Route path="/about/accreditations" element={<pages.Accreditations />} />
      <Route path="/about/approvals" element={<pages.Approvals />} />

      <Route path="/services" element={<pages.Services />} />
      <Route path="/services/geotechnical-services" element={<pages.GeotechnicalServices />} />
      <Route path="/services/geophysical-survey" element={<pages.GeophysicalServices />} />
      <Route path="/services/ndt-structural-integrity" element={<pages.NdtServices />} />
      <Route path="/services/material-testing-services" element={<pages.MaterialTestingServices />} />

      {/* Legacy Aliases & Direct Redirects */}
      <Route path="/services/geotechnical-investigation" element={<pages.GeotechnicalServices />} />
      <Route path="/services/material-testing" element={<pages.MaterialTestingServices />} />
      <Route path="/services/structural-health-assessment" element={<pages.NdtServices />} />

      {/* Dynamic slug fallback for any custom or external URLs */}
      <Route path="/services/:slug" element={<pages.ServiceDetail />} />

      <Route path="/expertise" element={<pages.Expertise />} />

      <Route path="/projects" element={<pages.Projects />} />
      <Route path="/projects/:slug" element={<pages.ProjectDetail />} />

      <Route path="/accreditations" element={<pages.Accreditations />} />
      <Route path="/approvals" element={<pages.Approvals />} />
      <Route path="/clients" element={<pages.Clients />} />
      <Route path="/reach" element={<pages.Reach />} />

      <Route path="/careers" element={<pages.Careers />} />
      <Route path="/insights" element={<Navigate to="/" replace />} />
      <Route path="/insights/*" element={<Navigate to="/" replace />} />

      <Route path="/contact" element={<pages.Contact />} />

      <Route path="/privacy-policy" element={<pages.Legal />} />
      <Route path="/terms" element={<pages.Legal />} />
      <Route path="/cookie-policy" element={<pages.Legal />} />

      <Route path="*" element={<pages.NotFound />} />
    </Routes>
  );

  return (
    <>
      <ScrollToTop />
      <PageLoader />
      <ScrollObserver />
      <ScrollProgressBar />
      <SEOHead />
      <div className="min-h-screen flex flex-col bg-[#F7F8FA] text-[#17212B]">
        <Header />
        <main className="flex-grow">
          {isServer ? (
            routes
          ) : (
            <Suspense fallback={<div className="min-h-screen pt-[72px] bg-[#F7F8FA]" />}>
              {routes}
            </Suspense>
          )}
        </main>
        <Footer />
        {/* Floating Actions: Aligned in one horizontal line at bottom-right */}
        <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 flex items-center gap-2 pointer-events-none">
          <ScrollToTopButton />
          <WhatsAppButton />
        </div>
      </div>
    </>
  );
};
