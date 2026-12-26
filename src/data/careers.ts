export interface JobOpening {
  id: string;
  title: string;
  department: string;
  location: string;
  experienceRequired: string;
  qualification: string;
  description: string;
  responsibilities: string[];
}

export const WORK_CULTURE_HIGHLIGHTS = [
  {
    title: "IIT & NIT Academic Guidance",
    description: "Guided by IIT and NIT professionals across geotechnical, field and material testing teams."
  },
  {
    title: "NABL-Accredited Labs",
    description: "Work in ISO/IEC 17025:2017 accredited laboratories in Gandhidham, Ahmedabad and Lucknow."
  },
  {
    title: "Pan-India Projects",
    description: "Field and laboratory work across metro, rail, aviation, highway, port, power and industrial assignments."
  },
  {
    title: "Four Office Locations",
    description: "Teams based in Gandhidham (head office), Ahmedabad, Lucknow and Indore."
  }
];

export const CAREER_OPENINGS: JobOpening[] = [];
