export interface SeoMetadata {
  title: string;
  description: string;
  keywords?: string;
  canonical: string;
  ogImage?: string;
  structuredDataType?: "Organization" | "Service" | "LocalBusiness" | "Article" | "CollectionPage";
}

const BASE_URL = "https://www.simcon.co.in";

export const DEFAULT_SEO: SeoMetadata = {
  title: "SIMCON Technology | Geotechnical, Geophysical, NDT & Material Testing",
  description: "NABL-accredited geotechnical, geophysical, NDT and material testing labs in Gandhidham, Ahmedabad and Lucknow, with an office in Indore.",
  keywords: "geotechnical investigation, NABL accredited lab, soil testing, rock testing, geophysical survey, pile load test, material testing, structural health assessment",
  canonical: BASE_URL,
  ogImage: `${BASE_URL}/og-image.jpg`,
  structuredDataType: "Organization"
};

export const PAGE_SEO: Record<string, SeoMetadata> = {
  "/": {
    title: "SIMCON Technology | Geotechnical, Geophysical, NDT & Material Testing",
    description: "NABL-accredited geotechnical, geophysical, NDT and material testing labs in Gandhidham, Ahmedabad and Lucknow, with an office in Indore.",
    canonical: `${BASE_URL}/`,
    structuredDataType: "Organization"
  },
  "/about": {
    title: "About SIMCON Technology | Testing Labs Since 2008",
    description: "Company profile of SIMCON Technology Pvt. Ltd., established in 2008: vision, mission, core values, team and NABL labs in Gandhidham, Ahmedabad and Lucknow.",
    canonical: `${BASE_URL}/about`,
    structuredDataType: "Organization"
  },
  "/about/leadership": {
    title: "Our Team & Leadership | SIMCON Technology",
    description: "Meet Chairman Mr. Vinesh Maheshwari, Managing Director Dr. Kalpana Maheshwari, branch incharges, technical advisors and our team of 125+ people.",
    canonical: `${BASE_URL}/about/team`,
    structuredDataType: "Organization"
  },
  "/about/team": {
    title: "Our Team & Leadership | SIMCON Technology",
    description: "Meet Chairman Mr. Vinesh Maheshwari, Managing Director Dr. Kalpana Maheshwari, branch incharges, technical advisors and our team of 125+ people.",
    canonical: `${BASE_URL}/about/team`,
    structuredDataType: "Organization"
  },
  "/services": {
    title: "Geotechnical, Geophysical, NDT & Material Testing Services | SIMCON Technology",
    description: "Soil, rock and field geotechnical testing, geophysical surveys, NDT and construction material testing at Gandhidham, Ahmedabad, Lucknow and Indore.",
    canonical: `${BASE_URL}/services`,
    structuredDataType: "CollectionPage"
  },
  "/expertise": {
    title: "Geotechnical Engineering & Design Software | SIMCON Technology",
    description: "Shallow and deep foundations, earthquake engineering, retaining systems, geosynthetics and ground improvement using PLAXIS 2D, LPILE, StoneC and LIQSVS.",
    canonical: `${BASE_URL}/expertise`,
    structuredDataType: "Service"
  },
  "/projects": {
    title: "Our Projects | SIMCON Technology",
    description: "6,480+ projects completed since 2008 across metro, bullet train, railway, aviation and power plant assignments.",
    canonical: `${BASE_URL}/projects`,
    structuredDataType: "CollectionPage"
  },
  "/accreditations": {
    title: "NABL Accreditations & Certifications | SIMCON Technology",
    description: "ISO/IEC 17025:2017 NABL certificates and QR scope links for Gandhidham (TC-5077), Ahmedabad (TC-9050) and Lucknow (TC-13273).",
    canonical: `${BASE_URL}/accreditations`,
    structuredDataType: "LocalBusiness"
  },
  "/approvals": {
    title: "Approvals & Empanelments | SIMCON Technology",
    description: "Approval and empanelment letters held by SIMCON Technology from NHAI, AAI, GMB, MES, EIL, NHSRCL, HPCL, WAPCOS, POWERGRID, GIDC and others.",
    canonical: `${BASE_URL}/approvals`,
    structuredDataType: "Organization"
  },
  "/clients": {
    title: "Our Clients | SIMCON Technology",
    description: "Client organisations listed by SIMCON Technology across railways, highways, ports, energy, aviation, metros and construction.",
    canonical: `${BASE_URL}/clients`,
    structuredDataType: "Organization"
  },
  "/reach": {
    title: "Our Reach & Office Network | SIMCON Technology",
    description: "SIMCON offices and testing labs in Gandhidham (HQ), Ahmedabad, Lucknow and Indore, working across India.",
    canonical: `${BASE_URL}/reach`,
    structuredDataType: "LocalBusiness"
  },
  "/careers": {
    title: "Careers at SIMCON | SIMCON Technology",
    description: "Contact SIMCON Technology for roles in geotechnical, geophysical, field testing and material testing teams.",
    canonical: `${BASE_URL}/careers`,
    structuredDataType: "Organization"
  },
  "/contact": {
    title: "Contact SIMCON Technology | Gandhidham, Ahmedabad, Lucknow & Indore",
    description: "Addresses, phone numbers and emails for SIMCON offices in Gandhidham, Ahmedabad, Lucknow and Indore.",
    canonical: `${BASE_URL}/contact`,
    structuredDataType: "LocalBusiness"
  },
  "/privacy-policy": {
    title: "Privacy Policy | SIMCON Technology",
    description: "SIMCON Technology Pvt. Ltd. website privacy policy and data governance practices.",
    canonical: `${BASE_URL}/privacy-policy`
  },
  "/terms": {
    title: "Terms & Conditions | SIMCON Technology",
    description: "Terms and conditions governing the use of SIMCON Technology website and services.",
    canonical: `${BASE_URL}/terms`
  },
  "/cookie-policy": {
    title: "Cookie Policy | SIMCON Technology",
    description: "Information regarding cookie usage on the SIMCON Technology website.",
    canonical: `${BASE_URL}/cookie-policy`
  }
};
