import React, { lazy } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { AppShell, PageComponents } from './AppShell';

const loadHome = () => import('@/pages/Home').then((m) => ({ default: m.Home }));
const loadAbout = () => import('@/pages/About').then((m) => ({ default: m.About }));
const loadLeadership = () => import('@/pages/Leadership').then((m) => ({ default: m.Leadership }));
const loadTeam = () => import('@/pages/Team').then((m) => ({ default: m.Team }));
const loadServices = () => import('@/pages/Services').then((m) => ({ default: m.Services }));
const loadServiceDetail = () => import('@/pages/ServiceDetail').then((m) => ({ default: m.ServiceDetail }));
const loadGeotechnical = () => import('@/pages/services/GeotechnicalServices').then((m) => ({ default: m.GeotechnicalServices }));
const loadGeophysical = () => import('@/pages/services/GeophysicalServices').then((m) => ({ default: m.GeophysicalServices }));
const loadNdt = () => import('@/pages/services/NdtServices').then((m) => ({ default: m.NdtServices }));
const loadMaterial = () => import('@/pages/services/MaterialTestingServices').then((m) => ({ default: m.MaterialTestingServices }));
const loadExpertise = () => import('@/pages/Expertise').then((m) => ({ default: m.Expertise }));
const loadProjects = () => import('@/pages/Projects').then((m) => ({ default: m.Projects }));
const loadProjectDetail = () => import('@/pages/ProjectDetail').then((m) => ({ default: m.ProjectDetail }));
const loadAccreditations = () => import('@/pages/Accreditations').then((m) => ({ default: m.Accreditations }));
const loadApprovals = () => import('@/pages/Approvals').then((m) => ({ default: m.Approvals }));
const loadClients = () => import('@/pages/Clients').then((m) => ({ default: m.Clients }));
const loadReach = () => import('@/pages/Reach').then((m) => ({ default: m.Reach }));
const loadCareers = () => import('@/pages/Careers').then((m) => ({ default: m.Careers }));
const loadContact = () => import('@/pages/Contact').then((m) => ({ default: m.Contact }));
const loadLegal = () => import('@/pages/Legal').then((m) => ({ default: m.Legal }));
const loadNotFound = () => import('@/pages/NotFound').then((m) => ({ default: m.NotFound }));

const LAZY_PAGES: PageComponents = {
  Home: lazy(loadHome),
  About: lazy(loadAbout),
  Leadership: lazy(loadLeadership),
  Team: lazy(loadTeam),
  Services: lazy(loadServices),
  ServiceDetail: lazy(loadServiceDetail),
  GeotechnicalServices: lazy(loadGeotechnical),
  GeophysicalServices: lazy(loadGeophysical),
  NdtServices: lazy(loadNdt),
  MaterialTestingServices: lazy(loadMaterial),
  Expertise: lazy(loadExpertise),
  Projects: lazy(loadProjects),
  ProjectDetail: lazy(loadProjectDetail),
  Accreditations: lazy(loadAccreditations),
  Approvals: lazy(loadApprovals),
  Clients: lazy(loadClients),
  Reach: lazy(loadReach),
  Careers: lazy(loadCareers),
  Contact: lazy(loadContact),
  Legal: lazy(loadLegal),
  NotFound: lazy(loadNotFound),
};

// Preload the active route chunk before hydration so React hydrates the pre-rendered HTML seamlessly
export async function preloadRoute(pathname: string): Promise<void> {
  const path = pathname !== '/' && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
  switch (path) {
    case '/': return void (await loadHome());
    case '/about': return void (await loadAbout());
    case '/about/leadership': return void (await loadLeadership());
    case '/about/team': return void (await loadTeam());
    case '/about/accreditations':
    case '/accreditations': return void (await loadAccreditations());
    case '/about/approvals':
    case '/approvals': return void (await loadApprovals());
    case '/services': return void (await loadServices());
    case '/services/geotechnical-services':
    case '/services/geotechnical-investigation': return void (await loadGeotechnical());
    case '/services/geophysical-survey': return void (await loadGeophysical());
    case '/services/ndt-structural-integrity':
    case '/services/structural-health-assessment': return void (await loadNdt());
    case '/services/material-testing-services':
    case '/services/material-testing': return void (await loadMaterial());
    case '/expertise': return void (await loadExpertise());
    case '/projects': return void (await loadProjects());
    case '/clients': return void (await loadClients());
    case '/reach': return void (await loadReach());
    case '/careers': return void (await loadCareers());
    case '/contact': return void (await loadContact());
    case '/privacy-policy':
    case '/terms':
    case '/cookie-policy': return void (await loadLegal());
    default:
      if (path.startsWith('/services/')) return void (await loadServiceDetail());
      if (path.startsWith('/projects/')) return void (await loadProjectDetail());
      return void (await loadNotFound());
  }
}

export const App: React.FC = () => {
  return (
    <Router>
      <AppShell pages={LAZY_PAGES} />
    </Router>
  );
};

export default App;
