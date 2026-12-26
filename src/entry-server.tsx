import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppShell, PageComponents } from './AppShell';
import {
  CANONICAL_ROUTES,
  ALIAS_ROUTES,
  SITE_URL,
  getSeoForPath,
  buildStructuredData,
  renderHeadTags,
} from './utils/seoBuilder';

// Synchronous page imports for deterministic build-time HTML pre-rendering
import { Home } from '@/pages/Home';
import { About } from '@/pages/About';
import { Leadership } from '@/pages/Leadership';
import { Team } from '@/pages/Team';
import { Services } from '@/pages/Services';
import { ServiceDetail } from '@/pages/ServiceDetail';
import { GeotechnicalServices } from '@/pages/services/GeotechnicalServices';
import { GeophysicalServices } from '@/pages/services/GeophysicalServices';
import { NdtServices } from '@/pages/services/NdtServices';
import { MaterialTestingServices } from '@/pages/services/MaterialTestingServices';
import { Expertise } from '@/pages/Expertise';
import { Projects } from '@/pages/Projects';
import { ProjectDetail } from '@/pages/ProjectDetail';
import { Accreditations } from '@/pages/Accreditations';
import { Approvals } from '@/pages/Approvals';
import { Clients } from '@/pages/Clients';
import { Reach } from '@/pages/Reach';
import { Careers } from '@/pages/Careers';
import { Contact } from '@/pages/Contact';
import { Legal } from '@/pages/Legal';
import { NotFound } from '@/pages/NotFound';

const SYNC_PAGES: PageComponents = {
  Home,
  About,
  Leadership,
  Team,
  Services,
  ServiceDetail,
  GeotechnicalServices,
  GeophysicalServices,
  NdtServices,
  MaterialTestingServices,
  Expertise,
  Projects,
  ProjectDetail,
  Accreditations,
  Approvals,
  Clients,
  Reach,
  Careers,
  Contact,
  Legal,
  NotFound,
};

export { CANONICAL_ROUTES, ALIAS_ROUTES, SITE_URL };

export function render(url: string) {
  const html = renderToString(
    <React.StrictMode>
      <StaticRouter location={url}>
        <AppShell pages={SYNC_PAGES} isServer />
      </StaticRouter>
    </React.StrictMode>
  );
  const seo = getSeoForPath(url);
  const jsonLd = buildStructuredData(url, seo);
  const headTags = renderHeadTags(seo, jsonLd);

  return { html, headTags, seo };
}
