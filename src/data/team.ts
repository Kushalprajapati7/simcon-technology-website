export interface TeamMember {
  id: string;
  name: string;
  designation: string;
  department: string;
  qualifications?: string;
  yearsWithSimcon?: string;
  image?: string;
  section: "leadership" | "advisors" | "branch-leads" | "geotech" | "geophysical" | "material" | "field" | "corporate";
  bioSnippet?: string;
}

export const CHAIRMAN_DETAILS = {
  name: "Mr. Vinesh Maheshwari",
  qualifications: "B.Tech., MBA",
  designation: "Chairman",
  image: "/assets/leadership/vinesh-maheshwari.webp",
  quote: "Expertise Ethics Excellence for a Better Tomorrow",
  messageParagraphs: [
    "Over the past two decades, the consulting industry has become increasingly competitive, yet confidence in the quality and integrity of technical services has not grown at the same pace. At SIMCON Technology, we believe engineering decisions must be driven by facts, technical competence and ethics & not by commercial pressure.",
    "Our recommendations are based on genuine results from our own field investigations and laboratory testing, supported by qualified professionals, advanced resources and NABL-accredited facilities. We are committed to delivering technically sound, honest and reliable solutions within committed timelines.",
    "For us, credibility is earned through the accuracy of our work and the integrity with which we deliver it."
  ]
};

export const ORG_STRUCTURE = {
  totalCount: "125+",
  breakdown: [
    { title: "Consultant Engineers", count: 3 },
    { title: "Doctorates", count: 3 },
    { title: "Postgraduate Engineers", count: 17 },
    { title: "Graduate Engineers", count: 35 },
    { title: "Diploma Engineers", count: 26 },
    { title: "Skilled Technicians", count: 24 },
    { title: "Site Engineers", count: 12 }
  ]
};

export const LEADERSHIP: TeamMember[] = [
  {
    id: "vinesh-maheshwari",
    name: "Mr. Vinesh Maheshwari",
    designation: "Chairman",
    department: "Executive Leadership",
    qualifications: "B.Tech., MBA",
    image: "/assets/leadership/vinesh-maheshwari.webp",
    section: "leadership"
  },
  {
    id: "kalpana-maheshwari",
    name: "Dr. Kalpana Maheshwari",
    designation: "Managing Director",
    department: "Executive Leadership",
    qualifications: "B.E., M.E., PhD",
    image: "/assets/leadership/kalpana-maheshwari.webp",
    section: "leadership"
  },
  {
    id: "kunal-shah",
    name: "Mr. Kunal Shah",
    designation: "Branch Incharge - Gandhidham",
    department: "Branch Operations",
    image: "/assets/leadership/kunal-shah.webp",
    section: "branch-leads"
  },
  {
    id: "bhavesh-dodiya",
    name: "Mr. Bhavesh Dodiya",
    designation: "Branch Incharge - Ahmedabad",
    department: "Branch Operations",
    image: "/assets/leadership/bhavesh-dodiya.webp",
    section: "branch-leads"
  },
  {
    id: "shiv-mishra",
    name: "Mr. Shiv Mishra",
    designation: "Branch Incharge - Lucknow",
    department: "Branch Operations",
    image: "/assets/leadership/shiv-mishra.webp",
    section: "branch-leads"
  },
  {
    id: "shubham-sadh",
    name: "Mr. Shubham Sadh",
    designation: "Branch Incharge - Indore",
    department: "Branch Operations",
    image: "/assets/leadership/shubham-sadh.webp",
    section: "branch-leads"
  },
  {
    id: "komal-rajwani",
    name: "Mrs. Komal Rajwani",
    designation: "Manager - Accounts & HR",
    department: "Corporate Management",
    yearsWithSimcon: "9 Years with SIMCON",
    image: "/assets/leadership/komal-rajwani.webp",
    section: "corporate"
  },
  {
    id: "shailesh-gandhi",
    name: "Dr. Shailesh Gandhi",
    designation: "Technical Advisor - Geotech",
    department: "Technical Advisory Board",
    image: "/assets/leadership/shailesh-gandhi.webp",
    section: "advisors"
  },
  {
    id: "kannan-iyer",
    name: "Dr. Kannan Iyer",
    designation: "Technical Advisor - Geotech",
    department: "Technical Advisory Board",
    image: "/assets/leadership/kannan-iyer.webp",
    section: "advisors"
  },
  {
    id: "bharat-dhumania",
    name: "Mr. Bharat Dhumania",
    designation: "Technical Advisor - Material",
    department: "Technical Advisory Board",
    image: "/assets/leadership/bharat-dhumania.webp",
    section: "advisors"
  }
];

export const SPECIALIST_TEAM: TeamMember[] = [
  // Row 1
  {
    id: "shashank-singh",
    name: "Dr. Shashank Singh",
    designation: "Geotech Section",
    department: "Geotech Section",
    yearsWithSimcon: "1 Year with SIMCON",
    image: "/assets/team/shashank-singh.webp",
    section: "geotech"
  },
  {
    id: "deepa-jethva",
    name: "Mrs. Deepa Jethva",
    designation: "Geotech Section",
    department: "Geotech Section",
    yearsWithSimcon: "13 Years with SIMCON",
    image: "/assets/team/deepa-jethva.webp",
    section: "geotech"
  },
  {
    id: "kanti-parmar",
    name: "Mr. Kanti Parmar",
    designation: "Material Testing Section",
    department: "Material Testing Section",
    yearsWithSimcon: "11 Years with SIMCON",
    image: "/assets/team/kanti-parmar.webp",
    section: "material"
  },
  {
    id: "komal-rajwani",
    name: "Mrs. Komal Rajwani",
    designation: "Manager - Accounts & HR",
    department: "Corporate Management",
    yearsWithSimcon: "9 Years with SIMCON",
    image: "/assets/leadership/komal-rajwani.webp",
    section: "corporate"
  },
  {
    id: "hasmukh-jogani",
    name: "Mr. Hasmukh Jogani",
    designation: "Material Testing Section",
    department: "Material Testing Section",
    yearsWithSimcon: "9 Years with SIMCON",
    image: "/assets/team/hasmukh-jogani.webp",
    section: "material"
  },
  {
    id: "amit-pratap-singh",
    name: "Mr. Amit Pratap Singh",
    designation: "Field Testing Section",
    department: "Field Testing Section",
    yearsWithSimcon: "9 Years with SIMCON",
    image: "/assets/team/amit-pratap-singh.webp",
    section: "field"
  },

  // Row 2
  {
    id: "akshay-maddhasiya",
    name: "Mr. Akshay Maddhasiya",
    designation: "Material Testing Section",
    department: "Material Testing Section",
    yearsWithSimcon: "6 Years with SIMCON",
    image: "/assets/team/akshay-maddhasiya.webp",
    section: "material"
  },
  {
    id: "manu-dangar",
    name: "Mr. Manu Dangar",
    designation: "Geotech Section",
    department: "Geotech Section",
    yearsWithSimcon: "5 Years with SIMCON",
    image: "/assets/team/manu-dangar.webp",
    section: "geotech"
  },
  {
    id: "arunesh-tiwari",
    name: "Mr. Arunesh Tiwari",
    designation: "Field Testing Section",
    department: "Field Testing Section",
    yearsWithSimcon: "4 Years with SIMCON",
    image: "/assets/team/arunesh-tiwari.webp",
    section: "field"
  },
  {
    id: "utsav-patel",
    name: "Mr. Utsav Patel",
    designation: "Geophysical Section",
    department: "Geophysical Section",
    yearsWithSimcon: "3 Years with SIMCON",
    image: "/assets/team/utsav-patel.webp",
    section: "geophysical"
  },
  {
    id: "vidhi-bhavsar",
    name: "Mrs. Vidhi Bhavsar",
    designation: "Material Testing Section",
    department: "Material Testing Section",
    yearsWithSimcon: "2 Years with SIMCON",
    image: "/assets/team/vidhi-bhavsar.webp",
    section: "material"
  },
  {
    id: "ujjawal-prakash",
    name: "Dr. Ujjawal Prakash",
    designation: "Geotech Section",
    department: "Geotech Section",
    yearsWithSimcon: "1 Year with SIMCON",
    image: "/assets/team/ujjawal-prakash.webp",
    section: "geotech"
  },

  // Row 3
  {
    id: "mayank-gupta",
    name: "Mr. Mayank Gupta",
    designation: "Geotech Section",
    department: "Geotech Section",
    yearsWithSimcon: "5 Years with SIMCON",
    image: "/assets/team/mayank-gupta.webp",
    section: "geotech"
  },
  {
    id: "dinesh-prajapat-field",
    name: "Mr. Dinesh Prajapat",
    designation: "Field Testing Section",
    department: "Field Testing Section",
    yearsWithSimcon: "5 Years with SIMCON",
    image: "/assets/team/dinesh-prajapat-field.webp",
    section: "field"
  },
  {
    id: "dinesh-prajapati-geo",
    name: "Mr. Dinesh Prajapati",
    designation: "Geotech Section",
    department: "Geotech Section",
    yearsWithSimcon: "5 Years with SIMCON",
    image: "/assets/team/dinesh-prajapati-geo.webp",
    section: "geotech"
  },
  {
    id: "suryapratap-singh",
    name: "Mr. Suryapratap Singh Sisodiya",
    designation: "Field Testing Section",
    department: "Field Testing Section",
    yearsWithSimcon: "4 Years with SIMCON",
    image: "/assets/team/suryapratap-singh.webp",
    section: "field"
  },
  {
    id: "sujeet-sharma",
    name: "Mr. Sujeet Sharma",
    designation: "Material Testing Section",
    department: "Material Testing Section",
    yearsWithSimcon: "3 Years with SIMCON",
    image: "/assets/team/sujeet-sharma.webp",
    section: "material"
  },
  {
    id: "smeet-mehta",
    name: "Mr. Smeet Mehta",
    designation: "Material Testing Section",
    department: "Material Testing Section",
    yearsWithSimcon: "2 Years with SIMCON",
    image: "/assets/team/smeet-mehta.webp",
    section: "material"
  }
];
