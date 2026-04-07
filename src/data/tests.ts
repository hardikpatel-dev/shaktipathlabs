export interface Test {
  id: string;
  slug: string;
  name: string;
  shortName?: string;
  category: string;
  price: number;
  mrp: number;
  parameters: number;
  reportTime: string;
  fasting: boolean;
  popular?: boolean;
  description: string;
  preparation: string[];
  whoNeeds: string[];
  includes?: string[];
}

export interface Package {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  price: number;
  mrp: number;
  parameters: number;
  testCount: number;
  reportTime: string;
  popular?: boolean;
  bestFor: string;
  description: string;
  highlights: string[];
  includesGroups: { title: string; tests: string[] }[];
}

// Icon keys map to <CategoryIcon /> component which renders react-icons
// (avoids emoji rendering inconsistencies across platforms)
export const CATEGORIES = [
  { id: "diabetes", label: "Diabetes", icon: "diabetes" },
  { id: "heart", label: "Heart & Lipids", icon: "heart" },
  { id: "thyroid", label: "Thyroid", icon: "thyroid" },
  { id: "vitamins", label: "Vitamins", icon: "vitamins" },
  { id: "liver", label: "Liver", icon: "liver" },
  { id: "kidney", label: "Kidney", icon: "kidney" },
  { id: "fever", label: "Fever Profile", icon: "fever" },
  { id: "hormone", label: "Hormones", icon: "hormone" },
  { id: "fertility", label: "Fertility", icon: "fertility" },
  { id: "allergy", label: "Allergy", icon: "allergy" },
  { id: "cancer", label: "Cancer Markers", icon: "cancer" },
  { id: "covid", label: "COVID-19", icon: "covid" },
];

export const TESTS: Test[] = [
  {
    id: "t1",
    slug: "complete-blood-count",
    name: "Complete Blood Count (CBC)",
    shortName: "CBC",
    category: "diabetes",
    price: 299,
    mrp: 450,
    parameters: 28,
    reportTime: "Same day",
    fasting: false,
    popular: true,
    description:
      "Measures red and white blood cells, hemoglobin, hematocrit and platelets to evaluate overall health and detect a wide range of disorders.",
    preparation: ["No fasting required", "Stay hydrated", "Inform technician of medication"],
    whoNeeds: ["Routine health check", "Fatigue or weakness", "Suspected infection", "Anemia screening"],
  },
  {
    id: "t2",
    slug: "hba1c",
    name: "HbA1c (Glycated Hemoglobin)",
    category: "diabetes",
    price: 449,
    mrp: 700,
    parameters: 1,
    reportTime: "Same day",
    fasting: false,
    popular: true,
    description:
      "Reflects the average blood sugar level over the past 2–3 months. Critical marker for diabetes monitoring and diagnosis.",
    preparation: ["No fasting required", "Take medications normally"],
    whoNeeds: ["Diabetics monitoring sugar control", "Pre-diabetic screening", "Family history of diabetes"],
  },
  {
    id: "t3",
    slug: "lipid-profile",
    name: "Lipid Profile",
    category: "heart",
    price: 549,
    mrp: 850,
    parameters: 8,
    reportTime: "Same day",
    fasting: true,
    popular: true,
    description:
      "Comprehensive cholesterol panel measuring HDL, LDL, triglycerides and total cholesterol to assess cardiovascular risk.",
    preparation: ["12 hours fasting required", "Only water permitted", "Avoid alcohol 24 hrs prior"],
    whoNeeds: ["Heart disease risk assessment", "High BP patients", "Smokers", "Age 35+"],
  },
  {
    id: "t4",
    slug: "thyroid-profile-total-tft",
    name: "Thyroid Profile Total (T3, T4, TSH)",
    category: "thyroid",
    price: 499,
    mrp: 800,
    parameters: 3,
    reportTime: "Same day",
    fasting: false,
    popular: true,
    description:
      "Evaluates thyroid gland function. Detects hyper- and hypothyroidism early.",
    preparation: ["No fasting required", "Test in morning preferred"],
    whoNeeds: ["Unexplained weight changes", "Fatigue", "Hair fall", "Women 30+"],
  },
  {
    id: "t5",
    slug: "vitamin-d",
    name: "Vitamin D (25-OH)",
    category: "vitamins",
    price: 999,
    mrp: 1600,
    parameters: 1,
    reportTime: "24 hours",
    fasting: false,
    popular: true,
    description:
      "Measures Vitamin D levels critical for bone health, immunity and mood regulation.",
    preparation: ["No fasting required"],
    whoNeeds: ["Bone pain", "Frequent fatigue", "Indoor lifestyle", "Post-menopausal women"],
  },
  {
    id: "t6",
    slug: "vitamin-b12",
    name: "Vitamin B12",
    category: "vitamins",
    price: 649,
    mrp: 1100,
    parameters: 1,
    reportTime: "Same day",
    fasting: false,
    description:
      "B12 is essential for nerve function and red blood cell production. Deficiency causes anemia and neurological issues.",
    preparation: ["No fasting", "Avoid B12 supplements 24 hrs prior"],
    whoNeeds: ["Vegetarians/vegans", "Tingling in hands/feet", "Memory issues"],
  },
  {
    id: "t7",
    slug: "liver-function-test",
    name: "Liver Function Test (LFT)",
    category: "liver",
    price: 549,
    mrp: 900,
    parameters: 11,
    reportTime: "Same day",
    fasting: true,
    description:
      "Comprehensive panel of enzymes and proteins to evaluate liver health.",
    preparation: ["10–12 hours fasting", "Water permitted"],
    whoNeeds: ["Alcohol consumers", "Hepatitis screening", "Jaundice symptoms"],
  },
  {
    id: "t8",
    slug: "kidney-function-test",
    name: "Kidney Function Test (KFT)",
    category: "kidney",
    price: 549,
    mrp: 900,
    parameters: 9,
    reportTime: "Same day",
    fasting: true,
    description:
      "Assesses kidney health through creatinine, urea, uric acid and electrolytes.",
    preparation: ["8 hours fasting recommended"],
    whoNeeds: ["High BP", "Diabetics", "Family history of kidney disease"],
  },
  {
    id: "t9",
    slug: "dengue-ns1",
    name: "Dengue NS1 Antigen",
    category: "fever",
    price: 599,
    mrp: 950,
    parameters: 1,
    reportTime: "Same day",
    fasting: false,
    description: "Early detection of dengue infection within first 5 days of fever onset.",
    preparation: ["No fasting required"],
    whoNeeds: ["High fever", "Joint pain", "Skin rash"],
  },
  {
    id: "t10",
    slug: "typhidot",
    name: "Typhidot (IgM/IgG)",
    category: "fever",
    price: 449,
    mrp: 700,
    parameters: 2,
    reportTime: "Same day",
    fasting: false,
    description: "Detects Salmonella typhi antibodies for typhoid diagnosis.",
    preparation: ["No fasting"],
    whoNeeds: ["Persistent fever", "Abdominal pain", "Travelers"],
  },
  {
    id: "t11",
    slug: "iron-studies",
    name: "Iron Studies (4 tests)",
    category: "vitamins",
    price: 749,
    mrp: 1200,
    parameters: 4,
    reportTime: "24 hours",
    fasting: true,
    description: "Comprehensive iron assessment including ferritin, TIBC and transferrin saturation.",
    preparation: ["Morning sample preferred", "8 hrs fasting"],
    whoNeeds: ["Anemia", "Heavy menstruation", "Chronic fatigue"],
  },
  {
    id: "t12",
    slug: "psa-total",
    name: "PSA Total (Prostate)",
    category: "cancer",
    price: 699,
    mrp: 1100,
    parameters: 1,
    reportTime: "24 hours",
    fasting: false,
    description: "Screens for prostate cancer and benign prostatic conditions in men.",
    preparation: ["Avoid sexual activity 48 hrs prior", "No cycling 24 hrs prior"],
    whoNeeds: ["Men 50+", "Family history of prostate issues"],
  },
];

export const PACKAGES: Package[] = [
  {
    id: "p1",
    slug: "shakti-essential",
    name: "Shakti Essential",
    tagline: "Annual baseline checkup",
    price: 999,
    mrp: 2400,
    parameters: 56,
    testCount: 8,
    reportTime: "24 hours",
    popular: true,
    bestFor: "Adults 25+ for annual screening",
    description:
      "Our most-loved checkup. A focused panel covering blood, sugar, thyroid and vitamins — everything you need to track yearly without overwhelm.",
    highlights: [
      "Free home sample collection",
      "Doctor consultation included",
      "Reports on app + email",
      "NABL-accredited lab",
    ],
    includesGroups: [
      { title: "Blood", tests: ["CBC (28)", "ESR"] },
      { title: "Diabetes", tests: ["HbA1c", "Fasting Glucose"] },
      { title: "Thyroid", tests: ["TSH"] },
      { title: "Vitamins", tests: ["Vitamin D", "Vitamin B12"] },
      { title: "Lipid", tests: ["Lipid Profile"] },
    ],
  },
  {
    id: "p2",
    slug: "shakti-advanced",
    name: "Shakti Advanced",
    tagline: "Full-body 360° checkup",
    price: 1899,
    mrp: 4800,
    parameters: 92,
    testCount: 14,
    reportTime: "24 hours",
    popular: true,
    bestFor: "Adults 35+ or anyone with lifestyle concerns",
    description:
      "A thorough sweep across heart, liver, kidney, hormones and inflammation. The closest thing to a hospital admission, done from your living room.",
    highlights: [
      "92 parameters across 14 tests",
      "Free home collection + doctor consult",
      "Detailed health insights report",
      "Optional follow-up call",
    ],
    includesGroups: [
      { title: "Blood & Inflammation", tests: ["CBC", "ESR", "CRP"] },
      { title: "Diabetes", tests: ["HbA1c", "Fasting & PP Glucose"] },
      { title: "Heart", tests: ["Lipid Profile", "Homocysteine"] },
      { title: "Liver", tests: ["LFT (11)"] },
      { title: "Kidney", tests: ["KFT (9)"] },
      { title: "Thyroid", tests: ["T3, T4, TSH"] },
      { title: "Vitamins", tests: ["Vitamin D", "Vitamin B12"] },
    ],
  },
  {
    id: "p3",
    slug: "shakti-women",
    name: "Shakti Women's Care",
    tagline: "Designed for women's health",
    price: 2499,
    mrp: 5800,
    parameters: 78,
    testCount: 12,
    reportTime: "48 hours",
    bestFor: "Women 25+, especially planning pregnancy or peri-menopausal",
    description:
      "Built around what actually matters for women — hormones, thyroid, anemia, bone health and reproductive wellness.",
    highlights: [
      "Hormone panel included",
      "Vitamin D + Calcium for bone health",
      "PCOS screening parameters",
      "Female phlebotomist available",
    ],
    includesGroups: [
      { title: "Hormones", tests: ["LH", "FSH", "Prolactin", "AMH"] },
      { title: "Thyroid", tests: ["Free T3, T4, TSH"] },
      { title: "Anemia", tests: ["CBC", "Iron Studies"] },
      { title: "Bone", tests: ["Vitamin D", "Calcium"] },
    ],
  },
  {
    id: "p4",
    slug: "shakti-senior",
    name: "Shakti Senior 60+",
    tagline: "Comprehensive senior care",
    price: 2999,
    mrp: 6500,
    parameters: 110,
    testCount: 18,
    reportTime: "48 hours",
    bestFor: "Adults 60+ for proactive aging",
    description:
      "A senior-focused panel that screens for the conditions that matter most after 60 — heart, kidney, bone, vision and inflammation.",
    highlights: [
      "Cardiac risk markers",
      "Bone density indicators",
      "Free doctor consultation",
      "Priority home collection",
    ],
    includesGroups: [
      { title: "Cardiac", tests: ["Lipid", "hs-CRP", "Homocysteine"] },
      { title: "Diabetes", tests: ["HbA1c", "Fasting Glucose"] },
      { title: "Liver & Kidney", tests: ["LFT", "KFT"] },
      { title: "Bone", tests: ["Vitamin D", "Calcium", "Phosphorus"] },
      { title: "Vitamins", tests: ["B12", "Folate"] },
    ],
  },
];

export const CITIES = [
  "Varanasi", "Lucknow", "Delhi NCR", "Mumbai", "Bengaluru", "Hyderabad",
  "Kolkata", "Chennai", "Pune", "Ahmedabad", "Jaipur", "Patna", "Bhopal", "Indore",
];
