export interface GeneralInfoItem {
  slNo: number;
  label: string;
  value: string | null;
}

export interface DocumentItem {
  slNo: number;
  title: string;
  /** Static path under public/, e.g. "/disclosures/noc.pdf" */
  pdfPath: string | null;
}

export interface BoardResultRow {
  year: string;
  registered: string | number | null;
  passed: string | number | null;
  passPercentage: string | null;
  remarks?: string | null;
}

export interface StaffItem {
  role: string;
  details: string | null;
  /** Static path under public/, e.g. "/disclosures/teaching-staff.pdf" */
  docPath: string | null;
}

export interface InfrastructureItem {
  slNo: number;
  label: string;
  details: string | null;
}

export interface FacilityMediaItem {
  title: string;
  pdfPath: string | null;
  videoPath: string | null;
}

/**
 * Top-level school identifiers displayed in the page header
 */
export const SCHOOL_IDENTIFIERS = {
  affiliationNo: null as string | null,
  schoolCode: null as string | null,
  udiseCode: "29304100471" as string | null,
};

/**
 * Section A: General Information (Appendix IX)
 */
export const GENERAL_INFO: GeneralInfoItem[] = [
  { slNo: 1, label: "Name of the School", value: "DNYANDEEP VIDYALAYA, MANGASULI" },
  { slNo: 2, label: "Affiliation Number", value: null },
  { slNo: 3, label: "School Code", value: null },
  {
    slNo: 4,
    label: "Complete Address with PIN Code",
    value:
      "AINAPUR ROAD, A/P MANGASULI, TAL: KAGWAD, DIST: BELAGAVI, KARNATAKA - 591234",
  },
  { slNo: 5, label: "Principal Name", value: "Dr. BARKHA RASHID SAYYAD" },
  { slNo: 6, label: "Principal Qualification", value: "M.A. B.Ed. Ph.D. (NET)" },
  { slNo: 7, label: "School Email ID", value: "dnyandeepvidyalaya392@gmail.com" },
  { slNo: 8, label: "Contact Details", value: "9343827152, 8637761962, 7676876770" },
];

/**
 * Section B: Documents and Information (Appendix IX)
 * Place static PDFs in public/disclosures/ and set pdfPath to "/disclosures/<file>.pdf"
 */
export const DOCUMENTS_INFO: DocumentItem[] = [
  {
    slNo: 1,
    title: "Affiliation / Upgradation Letter and Recent Extension of Affiliation",
    pdfPath: null,
  },
  {
    slNo: 2,
    title: "Society / Trust Registration / Renewal Certificate",
    pdfPath: "/disclosures/trust-registration-certificate.pdf",
  },
  {
    slNo: 3,
    title: "No Objection Certificate (NOC)",
    pdfPath: "/disclosures/noc.pdf",
  },
  {
    slNo: 4,
    title: "Recognition Certificate under RTE Act, 2009",
    pdfPath: "/disclosures/recognition-certificate.pdf",
  },
  {
    slNo: 5,
    title: "Valid Land Certificate",
    pdfPath: null,
  },
  {
    slNo: 6,
    title: "Valid Building Safety Certificate",
    pdfPath: "/disclosures/building-safety-certificate.pdf",
  },
  {
    slNo: 7,
    title: "Valid Fire Safety Certificate",
    pdfPath: "/disclosures/fire-safety-certificate.pdf",
  },
  {
    slNo: 8,
    title: "Self-Certification / DEO Certificate Submitted by the School",
    pdfPath: "/disclosures/self-certification.pdf",
  },
  {
    slNo: 9,
    title: "Valid Water, Health and Sanitation Certificates",
    pdfPath: "/disclosures/water-sanitary-certificate.pdf",
  },
  {
    slNo: 10,
    title: "RTE Compliance",
    pdfPath: null,
  },
  {
    slNo: 11,
    title: "Society Renewal & Managing Committee (2026-27)",
    pdfPath: "/disclosures/society-renewal-certificate-original.pdf",
  },
  {
    slNo: 12,
    title: "Society Renewal & Managing Committee (2026-27) (English Translation)",
    pdfPath: "/disclosures/society-renewal-certificate.pdf",
  },
  {
    slNo: 13,
    title: "Built-Up Area Certificate (Architect)",
    pdfPath: "/disclosures/built-up-area-certificate.pdf",
  },
];

/**
 * Section C: Result and Academics (Appendix IX)
 */
export const RESULT_AND_ACADEMICS_DOCS: DocumentItem[] = [
  { slNo: 1, title: "Fee Structure of the School", pdfPath: "/disclosures/fee-structure-2026-27.pdf" },
  { slNo: 2, title: "Annual Academic Calendar", pdfPath: "/disclosures/academic-calendar-2026-27.pdf" },
  { slNo: 3, title: "List of School Management Committee (SMC)", pdfPath: "/disclosures/smc-list.pdf" },
  { slNo: 4, title: "List of Parents Teachers Association (PTA) Members", pdfPath: "/disclosures/pta-list.pdf" },
  { slNo: 5, title: "Last Three-Year Result of the Board Examination", pdfPath: null },
];

export const CLASS_X_RESULTS: BoardResultRow[] = [
  { year: "2023", registered: "NA", passed: "NA", passPercentage: "NA", remarks: null },
  { year: "2024", registered: "NA", passed: "NA", passPercentage: "NA", remarks: null },
  { year: "2025", registered: "NA", passed: "NA", passPercentage: "NA", remarks: null },
];

/**
 * Section D: Staff (Teaching) (Appendix IX)
 */
export const STAFF_DETAILS: StaffItem[] = [
  { role: "Principal", details: "Dr. BARKHA RASHID SAYYAD (M.A. B.Ed. Ph.D. (NET))", docPath: null },
  { role: "Total Number of Teachers", details: "22", docPath: "/disclosures/teaching-staff-details.pdf" },
  { role: "PGT", details: "6", docPath: "/disclosures/teaching-staff-pgt.pdf" },
  { role: "TGT", details: "7", docPath: "/disclosures/teaching-staff-tgt.pdf" },
  { role: "PRT", details: "6", docPath: null },
  { role: "NTTC", details: "3", docPath: "/disclosures/teaching-staff-nttc.pdf" },
  { role: "Teachers Section Ratio", details: "14:1", docPath: null },
  { role: "Details of Special Educator", details: "Mrs. Rupali Santosh Butale", docPath: null },
  { role: "Details of Counsellor and Wellness Teacher", details: "Mr. Chetan Maruti Chavan", docPath: null },
];

/**
 * Section E: School Infrastructure (Appendix IX)
 */
export const INFRASTRUCTURE_DETAILS: InfrastructureItem[] = [
  { slNo: 1, label: "Total Campus Area of the School (in Sq. Mtr.)", details: "6072 Sq. Mtr." },
  { slNo: 2, label: "Number and Size of Classrooms (in Sq. Mtr.)", details: "13 (8 + 3 + 2 Additional, 47 Sq. Mtr. each)" },
  {
    slNo: 3,
    label: "Number and Size of Laboratories, including Computer Labs (in Sq. Mtr.)",
    details: "6 (Lib: 117 Sq. Mtr., Com & Math: 65 Sq. Mtr., Sci: 130 Sq. Mtr.)",
  },
  { slNo: 4, label: "Number and Size of Library (in Sq. Mtr.)", details: "1 (117 Sq. Mtr.)" },
  { slNo: 5, label: "Internet Facility (Yes / No)", details: "Yes" },
  { slNo: 6, label: "Number of Girls' Toilets", details: "Urinal: 27, Toilet: 10" },
  { slNo: 7, label: "Number of Boys' Toilets", details: "Urinal: 27, Toilet: 10" },
  { slNo: 8, label: "Number of CWSN Toilets", details: "4 (Ground Floor: Girls 1, Boys 1; First Floor: Girls 1, Boys 1)" },
];

/**
 * Infrastructure inspection video & facility media (static files in public/disclosures/)
 */
export const INFRASTRUCTURE_INSPECTION_VIDEO: string | null = null;

export const FACILITY_MEDIA: FacilityMediaItem[] = [
  { title: "Library Infrastructure", pdfPath: null, videoPath: null },
  { title: "School Compound", pdfPath: null, videoPath: null },
  { title: "CWSN - Accessibility & Facilities", pdfPath: null, videoPath: null },
  { title: "Science Lab", pdfPath: null, videoPath: null },
  { title: "School Entry View & Class Rooms", pdfPath: null, videoPath: null },
  { title: "Computer Lab", pdfPath: null, videoPath: null },
];

/**
 * Transfer Certificate (TC) Sample PDF
 */
export const TC_SAMPLE_PDF: string | null = "/disclosures/tc-sample.pdf";
