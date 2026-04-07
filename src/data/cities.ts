export interface CityInfo {
  slug: string;
  name: string;
  state: string;
  hero: string;
  centres: number;
  pincode: string;
  established: string;
  highlights: string[];
  centresList: { name: string; address: string; phone: string; hours: string }[];
}

export const CITY_LIST: CityInfo[] = [
  {
    slug: "varanasi",
    name: "Varanasi",
    state: "Uttar Pradesh",
    hero: "From the ghats of the Ganga to the lanes of Lanka, we've served Varanasi for 25 years.",
    centres: 14,
    pincode: "221001–221010",
    established: "1998",
    highlights: [
      "Free home collection across all 14 centres",
      "Same-day reports for routine tests",
      "Hindi, English & Bhojpuri-speaking phlebotomists",
      "Special packages for BHU, Pandits & senior pilgrims",
    ],
    centresList: [
      { name: "Lanka Main Centre", address: "B-12/45, Lanka, near BHU Gate, Varanasi 221005", phone: "+91 542 2310000", hours: "06:00 – 22:00" },
      { name: "Sigra Branch", address: "C-23/12, Sigra, Varanasi 221010", phone: "+91 542 2231100", hours: "06:30 – 21:30" },
      { name: "Nadesar Centre", address: "D-32/8, Nadesar, Cantt, Varanasi 221002", phone: "+91 542 2501200", hours: "07:00 – 21:00" },
      { name: "Bhelupur Centre", address: "K-58/14, Bhelupur, Varanasi 221010", phone: "+91 542 2272300", hours: "06:30 – 21:30" },
      { name: "Pandeypur Centre", address: "S-12/4, Pandeypur, Varanasi 221002", phone: "+91 542 2588900", hours: "07:00 – 20:00" },
    ],
  },
  {
    slug: "lucknow",
    name: "Lucknow",
    state: "Uttar Pradesh",
    hero: "Twelve centres across Lucknow — from Hazratganj to Gomti Nagar.",
    centres: 12,
    pincode: "226001–226024",
    established: "2003",
    highlights: [
      "12 collection centres city-wide",
      "Pickup in 30 minutes guaranteed in central Lucknow",
      "Tie-ups with Medanta, KGMU & Sahara Hospital",
      "24×7 emergency sample collection",
    ],
    centresList: [
      { name: "Hazratganj Flagship", address: "5, MG Marg, Hazratganj, Lucknow 226001", phone: "+91 522 4011000", hours: "06:00 – 22:00" },
      { name: "Gomti Nagar", address: "1/12, Vipul Khand, Gomti Nagar, Lucknow 226010", phone: "+91 522 4080000", hours: "06:30 – 21:30" },
      { name: "Indira Nagar", address: "C-Block, Sector 14, Indira Nagar, Lucknow 226016", phone: "+91 522 4090900", hours: "07:00 – 21:00" },
    ],
  },
  {
    slug: "delhi-ncr",
    name: "Delhi NCR",
    state: "Delhi",
    hero: "92 collection points across Delhi, Gurugram, Noida, Faridabad and Ghaziabad.",
    centres: 92,
    pincode: "110001–201310",
    established: "2008",
    highlights: [
      "Largest network in NCR — 92 centres",
      "30-minute pickup guaranteed in central Delhi",
      "AIIMS, Apollo, Max Hospital tie-ups",
      "Multilingual phlebotomists",
    ],
    centresList: [
      { name: "Connaught Place", address: "A-12, Inner Circle, CP, New Delhi 110001", phone: "+91 11 41011000", hours: "06:00 – 22:00" },
      { name: "Gurugram Cyber Hub", address: "Tower B, Cyber Hub, Gurugram 122002", phone: "+91 124 4011000", hours: "06:00 – 22:00" },
      { name: "Noida Sector 18", address: "B-5, Sector 18, Noida 201301", phone: "+91 120 4011000", hours: "06:30 – 21:30" },
    ],
  },
  {
    slug: "mumbai",
    name: "Mumbai",
    state: "Maharashtra",
    hero: "From Colaba to Borivali — 38 collection centres across Mumbai.",
    centres: 38,
    pincode: "400001–400104",
    established: "2010",
    highlights: ["38 centres across all suburbs", "Local train station collection points", "Marathi & Gujarati phlebotomists", "Doctor on-call consultations"],
    centresList: [
      { name: "Bandra West", address: "Linking Road, Bandra West, Mumbai 400050", phone: "+91 22 26410000", hours: "06:00 – 22:00" },
      { name: "Andheri East", address: "Chakala, Andheri East, Mumbai 400099", phone: "+91 22 28210000", hours: "06:30 – 21:30" },
    ],
  },
  {
    slug: "bengaluru",
    name: "Bengaluru",
    state: "Karnataka",
    hero: "Tech-friendly diagnostics across Bengaluru — 28 centres, app-first.",
    centres: 28,
    pincode: "560001–560103",
    established: "2011",
    highlights: ["28 city centres", "App-first booking & reports", "Corporate tie-ups with major IT parks", "Kannada, English, Hindi phlebotomists"],
    centresList: [
      { name: "Koramangala", address: "5th Block, Koramangala, Bengaluru 560095", phone: "+91 80 41011000", hours: "06:00 – 22:00" },
      { name: "Indiranagar", address: "100 Feet Road, Indiranagar, Bengaluru 560038", phone: "+91 80 25210000", hours: "06:30 – 21:30" },
    ],
  },
];
