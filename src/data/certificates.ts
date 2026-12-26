export interface AccreditationCertificate {
  id: string;
  code: string;
  location: string;
  standard: string;
  field: string;
  legalEntity: string;
  body: string;
  imagePath: string;
  qrCodePath: string;
  issueDate: string;
  validUntil: string;
  certificateAddress: string;
  signatories: string;
}

export const ACCREDITATIONS: AccreditationCertificate[] = [
  {
    id: "gandhidham-nabl",
    code: "TC-5077",
    location: "Gandhidham (Kachchh, Gujarat)",
    standard: "ISO/IEC 17025:2017",
    field: "TESTING",
    legalEntity: "SIMCON TECHNOLOGY PRIVATE LIMITED",
    body: "National Accreditation Board for Testing and Calibration Laboratories (NABL)",
    imagePath: "/assets/certificates/simcon-nabl-accreditation-tc-5077-gandhidham.webp",
    qrCodePath: "/assets/certificates/nabl-tc-5077-qr-code.png",
    issueDate: "21/11/2025",
    validUntil: "20/11/2029",
    certificateAddress: "Plot 52, Ward-6, Industrial, Gandhidham, Kachchh, Gujarat, India",
    signatories: "Anita Rani (Director); Chakravarthy T. Kannan (Chief Executive Officer)"
  },
  {
    id: "ahmedabad-nabl",
    code: "TC-9050",
    location: "Ahmedabad (Gujarat)",
    standard: "ISO/IEC 17025:2017",
    field: "TESTING",
    legalEntity: "SIMCON TECHNOLOGY PRIVATE LIMITED",
    body: "National Accreditation Board for Testing and Calibration Laboratories (NABL)",
    imagePath: "/assets/certificates/simcon-nabl-accreditation-tc-9050-ahmedabad.webp",
    qrCodePath: "/assets/certificates/nabl-tc-9050-qr-code.png",
    issueDate: "01/12/2024",
    validUntil: "30/11/2028",
    certificateAddress: "21, Krishna Park, R. C. Technical Road, Chanakyapuri, Gota, Ahmedabad, Gujarat, India",
    signatories: "Anuja Anand (Director); N. Venkateswaran (Chief Executive Officer)"
  },
  {
    id: "lucknow-nabl",
    code: "TC-13273",
    location: "Lucknow (Uttar Pradesh)",
    standard: "ISO/IEC 17025:2017",
    field: "TESTING",
    legalEntity: "SIMCON TECHNOLOGY PRIVATE LIMITED",
    body: "National Accreditation Board for Testing and Calibration Laboratories (NABL)",
    imagePath: "/assets/certificates/simcon-nabl-accreditation-tc-13273-lucknow.webp",
    qrCodePath: "/assets/certificates/nabl-tc-13273-qr-code.png",
    issueDate: "09/11/2025",
    validUntil: "08/11/2029",
    certificateAddress: "Khasra No. 1, Sarai Shekh, Chinhat, Lucknow, Uttar Pradesh, India",
    signatories: "Anuja Anand (Director); Chakravarthy T. Kannan (Chief Executive Officer)"
  }
];

export interface ApprovalEmpanelment {
  id: string;
  agencyName: string;
}

export const APPROVALS_EMPANELMENTS: ApprovalEmpanelment[] = [
  { id: "app-1", agencyName: "National Highways Authority of India (NHAI)" },
  { id: "app-2", agencyName: "Airports Authority of India (AAI)" },
  { id: "app-3", agencyName: "Gujarat Maritime Board (GMB)" },
  { id: "app-4", agencyName: "SYSTRA" },
  { id: "app-5", agencyName: "HQ Chief Engineer (AF), Military Engineer Services (MES), Gandhinagar" },
  { id: "app-6", agencyName: "Engineers India Limited (EIL)" },
  { id: "app-7", agencyName: "National High Speed Rail Corporation Ltd. (NHSRCL)" },
  { id: "app-8", agencyName: "Hindustan Petroleum Corporation Limited (HPCL)" },
  { id: "app-9", agencyName: "Rail Land Development Authority (RLDA), Ahmedabad" },
  { id: "app-10", agencyName: "North Central Railway, Electrical (TRD), DRM Office Prayagraj" },
  { id: "app-11", agencyName: "WAPCOS Limited" },
  { id: "app-12", agencyName: "Intercontinental Consultants and Technocrats Pvt. Ltd. (ICT)" },
  { id: "app-13", agencyName: "Power Grid Corporation of India (POWERGRID)" },
  { id: "app-14", agencyName: "DB-PINI-Louis Berger SAS (Bhopal & Indore Metro General Consultant)" },
  { id: "app-15", agencyName: "AECOM / AEON Consortium (Chennai Metro Rail Project Phase-II)" },
  { id: "app-16", agencyName: "Japan High Speed Rail Electric Engineering Co., Ltd. (Mumbai-Ahmedabad High Speed Railway Project)" },
  { id: "app-17", agencyName: "Gujarat Industrial Development Corporation (GIDC), Gandhinagar" },
  { id: "app-18", agencyName: "TUMAS India and ERKAAS India Joint Venture" },
  { id: "app-19", agencyName: "Sardar Sarovar Narmada Nigam Limited (SSNNL)" },
  { id: "app-20", agencyName: "DB / GEODATA / Louis Berger (Bhopal Metro Rail Project DRS)" },
  { id: "app-21", agencyName: "South East U.P. Power Transmission Company Limited, Lucknow" }
];
