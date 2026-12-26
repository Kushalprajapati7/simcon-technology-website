export interface CompanyStat {
  value: string;
  numericValue: number;
  label: string;
  sublabel: string;
}

export interface CoreValue {
  title: string;
  description: string;
}

export interface OfficeLocation {
  id: string;
  city: string;
  state: string;
  role: string;
  address: string;
  phone: string;
  email: string;
  nablCode?: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  capabilities: string[];
}

export const COMPANY_INFO = {
  name: "SIMCON Technology Pvt. Ltd.",
  shortName: "SIMCON",
  tagline: "Geotechnical, geophysical, NDT and material testing across India",
  subTagline: "SIMCON Technology Pvt. Ltd. carries out soil, rock, field, geophysical, NDT and construction material testing from labs in Gandhidham, Ahmedabad and Lucknow.",
  foundedYear: 2008,
  incorporatedYear: 2024,
  headquarters: "Gandhidham, Gujarat, India",
  websiteUrl: "https://www.simcon.co.in",
  officialEmail: "info@simcon.co.in",
  officialPhone: "+91 90999 81808",
  whatsappNumber: "+91 70690 42756",
  socialLinks: {
    linkedin: "https://www.linkedin.com/company/simcon-technology-pvt-ltd/",
    facebook: "https://www.facebook.com/profile.php?id=100086505309653&mibextid=ZbWKwL",
    instagram: "https://instagram.com/simcontech?igshid=ZDdkNTZiNTM="
  },
  
  stats: [
    {
      value: "18+",
      numericValue: 18,
      label: "Years of Experience",
      sublabel: "Established in 2008"
    },
    {
      value: "6,480+",
      numericValue: 6480,
      label: "Projects Completed",
      sublabel: "Completed across India since 2008"
    },
    {
      value: "125+",
      numericValue: 125,
      label: "Team Members",
      sublabel: "Engineers, doctorates, technicians and site staff"
    },
    {
      value: "2,00,000+",
      numericValue: 200000,
      label: "Running Meters",
      sublabel: "Drilling and geotechnical investigation completed"
    },
    {
      value: "581",
      numericValue: 581,
      label: "NABL Parameters",
      sublabel: "Accredited testing parameters across three laboratories"
    }
  ] as CompanyStat[],

  vision: "To emerge as the most trusted and preferred partner by delivering advanced engineering solutions that ensure safety, enhance durability and uphold integrity.",
  
  mission: "To provide innovative, precise and reliable engineering solutions that empower our clients to build with safety, durability and sustainability.",

  coreValues: [
    {
      title: "INTEGRITY",
      description: "We act with honesty, transparency, and accountability."
    },
    {
      title: "HUMANITY",
      description: "We lead with empathy, respect and care."
    },
    {
      title: "COMMITMENT",
      description: "We stay dedicated to growth and client success."
    },
    {
      title: "PROSPERITY",
      description: "We create sustainable growth and lasting value."
    },
    {
      title: "EXCELLENCE",
      description: "We strive for the best in everything we do."
    }
  ] as CoreValue[],

  directorsMessage: {
    author: "Mr. Vinesh Maheshwari",
    title: "Chairman",
    credentials: "B.Tech., MBA",
    quote: "At SIMCON Technology, we believe engineering decisions must be driven by facts, technical competence and ethics & not by commercial pressure.",
    content: [
      "Over the past two decades, the consulting industry has become increasingly competitive, yet confidence in the quality and integrity of technical services has not grown at the same pace. At SIMCON Technology, we believe engineering decisions must be driven by facts, technical competence and ethics & not by commercial pressure.",
      "Our recommendations are based on genuine results from our own field investigations and laboratory testing, supported by qualified professionals, advanced resources and NABL-accredited facilities. We are committed to delivering technically sound, honest and reliable solutions within committed timelines.",
      "For us, credibility is earned through the accuracy of our work and the integrity with which we deliver it."
    ]
  },

  workflow: [
    {
      step: "01",
      title: "INVESTIGATE",
      subtitle: "Field & Laboratory Testing",
      description: "Field testing, rock coring, geophysical surveys and laboratory testing.",
      items: ["Field Investigations", "NABL Laboratory Testing", "Geophysical Surveys", "In-situ Testing"]
    },
    {
      step: "02",
      title: "ANALYSE",
      subtitle: "Data & Modelling",
      description: "Data management and modelling with PLAXIS 2D, LPILE, StoneC and LIQSVS.",
      items: ["PLAXIS 2D Modelling", "LPILE Lateral Pile Analysis", "Liquefaction Assessment", "Geotechnical Data Management"]
    },
    {
      step: "03",
      title: "DESIGN",
      subtitle: "Engineering Solutions",
      description: "Foundation, retaining wall, geosynthetic and ground improvement recommendations.",
      items: ["Foundation Recommendations", "Ground Improvement Design", "Retaining Structures", "Technical Support"]
    }
  ],

  // Financial Growth Section is modular and toggleable via config
  financialGrowth: {
    enabled: true,
    title: "Financial Growth",
    subtitle: "FY 2013-14 to FY 2022-23: Unique Engineering Services. FY 2024 onwards: SIMCON Technology Pvt. Ltd.",
    currentTurnover: "₹18.01 Cr",
    currentFY: "FY 2025-26",
    baselineTurnover: "₹0.86 Cr",
    baselineFY: "FY 2013-14",
    multiplier: "20x+",
    evolutionYear: 2024,
    evolutionText: "Evolved into SIMCON Technology Pvt. Ltd.",
    description: "From a strong foundation to an expanding engineering enterprise, our journey reflects the trust of our clients, the commitment of our team and the value we deliver across every project."
  }
};
