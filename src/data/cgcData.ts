export interface NavLink {
  label: string;
  href: string;
  external?: boolean;
  action?: "apply" | "brochure";
}

export interface MegaMenuColumn {
  heading: string;
  href?: string;
  items: NavLink[];
}

export interface MainNavItem {
  id: string;
  label: string;
  href?: string;
  columns: MegaMenuColumn[];
  featured?: {
    eyebrow: string;
    title: string;
    description: string;
    ctaLabel: string;
    href: string;
  };
}

export type ProgramLevel = "UG" | "PG" | "Lateral Entry";

export interface ProgramCourse {
  name: string;
  level: ProgramLevel;
  href: string;
  duration?: string;
}

export interface ProgramCategory {
  id: string;
  title: string;
  shortTitle: string;
  href: string;
  image: string;
  imageAlt: string;
  tagline: string;
  highlights: string[];
  courses: ProgramCourse[];
}

export interface Institution {
  id: string;
  name: string;
  shortCode: string;
  focus: string;
  established: string;
  image: string;
  href: string;
}

export interface Accreditation {
  id: string;
  name: string;
  badgeText: string;
  scope: string;
  image: string;
}

export interface StudentStory {
  id: string;
  name: string;
  quote: string;
  portrait: string;
  companyLogo: string;
  companyAlt: string;
  detail?: string;
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  category: "News" | "Event";
  excerpt: string;
  image: string;
  href: string;
  featured?: boolean;
}

export interface CampusLifeItem {
  id: string;
  title: string;
  description: string;
  image: string;
}

export const CGC_CONTACT = {
  name: "Chandigarh Group of Colleges, Landran",
  shortName: "CGC LANDRAN",
  address: "Sector 112, Landran, Mohali, Punjab 140307, India",
  tollFree: "1800-200-3575",
  tollFreeTel: "tel:1800-200-3575",
  helplines: [
    { label: "+91-95921-04444", href: "tel:+91-95921-04444" },
    { label: "+91-95921-14444", href: "tel:+91-95921-14444" },
    { label: "+91-95921-24444", href: "tel:+91-95921-24444" },
  ],
  emails: {
    admissions: "admissions@cgc.edu.in",
    general: "info@cgc.edu.in",
  },
  portalUrls: {
    applyPortal: "https://admission.cgc.edu.in",
    applicantLogin: "https://admission.cgc.edu.in/#login",
    admissionsPage: "https://www.cgc.edu.in/admissions",
    virtualTour: "https://www.cgc.edu.in/virtual-tour",
    overview: "https://www.cgc.edu.in/overview",
    contactUs: "https://www.cgc.edu.in/contact-us",
  },
  copyright:
    "©2026 Shri Guru Ram Das Educational Society, VPO Landran, Mohali, SAS Nagar, Punjab – All Rights Reserved",
};

export const UTILITY_NAV: NavLink[] = [
  {
    label: "Alumni Portal",
    href: "https://alumni.mastersofterp.in/AlumniLanding/Index/CGCL",
    external: true,
  },
  {
    label: "Pay Fee Online",
    href: "https://easypay.axis.bank.in/easyPay/makePayment?mid=NTY3ODY%3D",
    external: true,
  },
  { label: "Brochure", href: "#brochure", action: "brochure" },
  {
    label: "Convocation 2K26",
    href: "https://www.cgc.edu.in/convocation-2026",
    external: true,
  },
];

export const SOCIAL_LINKS: NavLink[] = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/school/cgclandran/",
    external: true,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/cgc_landran_punjab/",
    external: true,
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/channel/UCnxLo8hcWhq9wIwScNpOW5g",
    external: true,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/ChandigarhGroupOfCollegesLandran/",
    external: true,
  },
  { label: "X (Twitter)", href: "https://twitter.com/CGCPUNJAB", external: true },
];

export const MAIN_NAVIGATION: MainNavItem[] = [
  {
    id: "about",
    label: "About Us",
    columns: [
      {
        heading: "Institutional Legacy",
        items: [
          { label: "Overview", href: "https://www.cgc.edu.in/overview", external: true },
          { label: "Leadership Team", href: "https://www.cgc.edu.in/leadershipteam", external: true },
          {
            label: "Approval & Affiliation",
            href: "https://www.cgc.edu.in/approvals-and-affiliations",
            external: true,
          },
          {
            label: "Awards & Rankings",
            href: "https://www.cgc.edu.in/awards-and-rankings",
            external: true,
          },
        ],
      },
    ],
    featured: {
      eyebrow: "Established 2001",
      title: "25 Years of an Enduring Legacy",
      description:
        "A definitive benchmark of academic rigor, NAAC A+ accreditation, and career-defining outcomes in Mohali, Punjab.",
      ctaLabel: "Read Overview",
      href: "https://www.cgc.edu.in/overview",
    },
  },
  {
    id: "programs",
    label: "Programs",
    columns: [
      {
        heading: "Engineering & Computing",
        items: [
          {
            label: "B.Tech Computer Science Engineering",
            href: "https://www.cgc.edu.in/b-tech-cse",
            external: true,
          },
          {
            label: "B.Tech AI & Machine Learning",
            href: "https://www.cgc.edu.in/b-tech-in-artificial-intelligence-and-machine-learning",
            external: true,
          },
          {
            label: "B.Tech AI & Data Science",
            href: "https://www.cgc.edu.in/b-tech-in-artificial-intelligence-and-data-science",
            external: true,
          },
          {
            label: "B.Tech Robotics & AI",
            href: "https://www.cgc.edu.in/b-tech-robotics-and-ai",
            external: true,
          },
          {
            label: "B.Tech Cyber Security / IoT",
            href: "https://www.cgc.edu.in/b-tech-cse-cyber-security",
            external: true,
          },
          {
            label: "B.Tech ECE / ME / IT",
            href: "https://www.cgc.edu.in/engineering",
            external: true,
          },
          {
            label: "B.Tech Lateral Entry (LEET)",
            href: "https://www.cgc.edu.in/b-tech-leet",
            external: true,
          },
          { label: "M.Tech Specializations", href: "https://www.cgc.edu.in/m-tech-cse", external: true },
          { label: "BCA & MCA", href: "https://www.cgc.edu.in/computer-applications", external: true },
        ],
      },
      {
        heading: "Management, Commerce & Sciences",
        items: [
          { label: "BBA", href: "https://www.cgc.edu.in/bba", external: true },
          { label: "MBA & MBA (Digital Marketing)", href: "https://www.cgc.edu.in/mba", external: true },
          { label: "B.Com (Hons.)", href: "https://www.cgc.edu.in/bachelor-of-commerce", external: true },
          {
            label: "B.Sc. & M.Sc. Biotechnology",
            href: "https://www.cgc.edu.in/biotechnology",
            external: true,
          },
          {
            label: "B.Sc. AI & Machine Learning",
            href: "https://www.cgc.edu.in/bsc-artificial-intelligence-machine-learning",
            external: true,
          },
          {
            label: "B.Sc. Graphics / Multimedia",
            href: "https://www.cgc.edu.in/bsc-graphic-web-designing",
            external: true,
          },
          {
            label: "B.Sc. (Hons.) Nutrition & Dietetics",
            href: "https://www.cgc.edu.in/b-sc-nutrition-and-dietetics",
            external: true,
          },
        ],
      },
      {
        heading: "Pharmacy & Hospitality",
        items: [
          { label: "B.Pharm & B.Pharm (LEET)", href: "https://www.cgc.edu.in/b-pharmacy", external: true },
          { label: "M.Pharm Specializations", href: "https://www.cgc.edu.in/m-pharmacy", external: true },
          {
            label: "Pharm.D & Pharm.D (PB)",
            href: "https://www.cgc.edu.in/pharm-d-doctor-of-pharmacy",
            external: true,
          },
          { label: "BHMCT (AICTE)", href: "https://www.cgc.edu.in/bsc-hmct", external: true },
          {
            label: "BTTM (Tourism & Travel)",
            href: "https://www.cgc.edu.in/bttm-bachelor-of-tourism-and-travel-management",
            external: true,
          },
          {
            label: "BMS (Airlines, Tourism & Hospitality)",
            href: "https://www.cgc.edu.in/bachelor-of-management-studies-airlines-tourism-hospitality",
            external: true,
          },
          {
            label: "B.Voc (Hospitality & Catering)",
            href: "https://www.cgc.edu.in/bachelor-of-vocation-hospitality-and-catering-management",
            external: true,
          },
        ],
      },
    ],
    featured: {
      eyebrow: "50+ Programs",
      title: "Find Your Program",
      description:
        "Filter across UG, PG and Lateral Entry curricula aligned with modern industry ecosystems.",
      ctaLabel: "Open Program Finder",
      href: "#programs",
    },
  },
  {
    id: "admissions",
    label: "Admissions",
    columns: [
      {
        heading: "Admissions 2027",
        items: [
          { label: "Admissions Overview", href: "https://www.cgc.edu.in/admissions", external: true },
          {
            label: "International Admissions",
            href: "https://www.cgc.edu.in/international-admissions",
            external: true,
          },
          { label: "How to Apply", href: "https://www.cgc.edu.in/how-to-apply", external: true },
          { label: "Find Your Program", href: "https://www.cgc.edu.in/find-your-program", external: true },
        ],
      },
      {
        heading: "Scholarships & Support",
        items: [
          { label: "Scholarship Details", href: "https://www.cgc.edu.in/scholarships", external: true },
          { label: "Financial Aid", href: "https://www.cgc.edu.in/financial-aid", external: true },
          { label: "Download Brochure", href: "#brochure", action: "brochure" },
          { label: "Campus Tour", href: "https://www.cgc.edu.in/virtual-tour", external: true },
          { label: "Contact Us", href: "https://www.cgc.edu.in/contact-us", external: true },
        ],
      },
    ],
    featured: {
      eyebrow: "Admissions Open 2027",
      title: "Merit Scholarships Available",
      description:
        "Explore merit-based tuition support, financial aid options, and direct online registration.",
      ctaLabel: "Apply Now",
      href: "#apply",
    },
  },
  {
    id: "institutions",
    label: "Institutions",
    columns: [
      {
        heading: "Constituent Colleges",
        items: [
          {
            label: "Chandigarh Engineering College",
            href: "https://www.cgc.edu.in/chandigarh-engineering-college",
            external: true,
          },
          {
            label: "Chandigarh College of Technology",
            href: "https://www.cgc.edu.in/chandigarh-college-of-technology",
            external: true,
          },
          {
            label: "CGC College of Engineering",
            href: "https://www.cgc.edu.in/cgc-college-of-engineering",
            external: true,
          },
          {
            label: "Chandigarh College of Pharmacy",
            href: "https://www.cgc.edu.in/chandigarh-college-of-pharmacy",
            external: true,
          },
          {
            label: "Chandigarh Business School of Administration",
            href: "https://www.cgc.edu.in/chandigarh-business-school-of-administration",
            external: true,
          },
          {
            label: "Chandigarh College of Hospitality",
            href: "https://www.cgc.edu.in/chandigarh-college-of-hospitality",
            external: true,
          },
          {
            label: "Chandigarh College of Hotel Management & Catering Technology",
            href: "https://www.cgc.edu.in/chandigarh-college-of-hotel-management-and-catering-technology",
            external: true,
          },
        ],
      },
    ],
    featured: {
      eyebrow: "6 Specialized Institutions",
      title: "One Integrated Campus",
      description:
        "Every institution brings dedicated laboratories, specialized faculty, and industry-backed centres of excellence.",
      ctaLabel: "Explore Institutions",
      href: "#institutions",
    },
  },
  {
    id: "campus-life",
    label: "Campus Life",
    columns: [
      {
        heading: "Explore Campus",
        items: [
          { label: "360° Campus Tour", href: "https://www.cgc.edu.in/virtual-tour", external: true },
          { label: "Photo Gallery", href: "https://www.cgc.edu.in/gallery", external: true },
        ],
      },
      {
        heading: "Student Support & Governance",
        items: [
          {
            label: "Student Grievance Redressal Committee",
            href: "https://www.cgc.edu.in/student-grievance-redressal-committee",
            external: true,
          },
          {
            label: "Internal Complaint Committee",
            href: "https://www.cgc.edu.in/internal-complaint-committee",
            external: true,
          },
          {
            label: "Anti-Ragging Committee",
            href: "https://www.cgc.edu.in/anti-ragging-committee",
            external: true,
          },
          {
            label: "College Rules & Regulations",
            href: "https://www.cgc.edu.in/college-rules-regulations",
            external: true,
          },
        ],
      },
    ],
    featured: {
      eyebrow: "More Than a Classroom",
      title: "Life at Sector 112, Landran",
      description:
        "From Parivartan cultural fest and NCC leadership to sports arenas and creative clubs.",
      ctaLabel: "Launch 360° Tour",
      href: "https://www.cgc.edu.in/virtual-tour",
    },
  },
  {
    id: "placements",
    label: "Placements",
    columns: [
      {
        heading: "Career Outcomes",
        items: [
          { label: "Placements", href: "https://www.cgc.edu.in/placements", external: true },
          {
            label: "Corporate Resource Centre",
            href: "https://www.cgc.edu.in/corporate-resource-centre",
            external: true,
          },
          { label: "360° Training", href: "https://www.cgc.edu.in/360-degree-training", external: true },
          {
            label: "Industry-Academia Interface",
            href: "https://www.cgc.edu.in/industry-academia-interface",
            external: true,
          },
          {
            label: "Placement Tracker",
            href: "https://www.cgc.edu.in/placement-tracker",
            external: true,
          },
        ],
      },
    ],
    featured: {
      eyebrow: "Career Outcomes",
      title: "₹1.14 Cr PA Highest Package",
      description:
        "10,000+ placement offers and 1,300+ recruiters powered by structured 360° pre-placement training.",
      ctaLabel: "View Placements",
      href: "https://www.cgc.edu.in/placements",
    },
  },
  {
    id: "rise",
    label: "RISE",
    columns: [
      {
        heading: "Research, Innovation & Startups",
        items: [
          { label: "Research", href: "https://www.cgc.edu.in/research", external: true },
          { label: "Innovation", href: "https://www.cgc.edu.in/innovation", external: true },
          {
            label: "Sponsored Projects",
            href: "https://www.cgc.edu.in/sponsored-projects",
            external: true,
          },
          {
            label: "Entrepreneurship",
            href: "https://www.cgc.edu.in/entrepreneurship",
            external: true,
          },
          {
            label: "Co-curricular Activities",
            href: "https://www.cgc.edu.in/co-curricular-activities",
            external: true,
          },
          {
            label: "Centre of Excellence",
            href: "https://www.cgc.edu.in/centre-of-excellence",
            external: true,
          },
        ],
      },
    ],
    featured: {
      eyebrow: "Ideas Become Impact",
      title: "3,300+ Patents Filed",
      description:
        "Backed by 186+ startups incubated and ₹25 Cr+ in funded research projects.",
      ctaLabel: "Explore RISE",
      href: "https://www.cgc.edu.in/research",
    },
  },
];

export const HERO_SLIDES = [
  {
    id: "slide-1",
    eyebrow: "Admissions Open 2027 • NAAC A+",
    caption: "Be Next. Aim Higher. Achieve More.",
    image: "/assets/campus/spaces.webp",
    mobileImage: "/assets/campus/spaces.webp",
    alt: "Chandigarh Group of Colleges, Landran aerial campus in Sector 112, Mohali",
  },
  {
    id: "slide-2",
    eyebrow: "25 Years of Academic Legacy • Est. 2001",
    caption: "Hands-on engineering, pharmacy, and management labs built for industry.",
    image: "/assets/campus/practical.webp",
    mobileImage: "/assets/campus/practical.webp",
    alt: "CGC Landran students engaging in practical technical laboratories",
  },
  {
    id: "slide-3",
    eyebrow: "Campus Culture • Parivartan & Clubs",
    caption: "50+ career-defining programs alongside vibrant student life.",
    image: "/assets/campus/events.webp",
    mobileImage: "/assets/campus/events.webp",
    alt: "Live cultural festival and student celebrations at CGC Landran",
  },
];

export const PROGRAM_CATEGORIES: ProgramCategory[] = [
  {
    id: "engineering",
    title: "Engineering",
    shortTitle: "Engineering",
    href: "https://www.cgc.edu.in/engineering",
    image: "/assets/courses/eng.webp",
    imageAlt: "Engineering students working with modern hardware and computing systems",
    tagline:
      "Industry-aligned B.Tech, Lateral Entry (LEET) and M.Tech degrees in AI, Cyber Security, Robotics, CSE, ECE & Mechanical.",
    highlights: ["NBA Accredited Programs", "11 B.Tech & LEET Tracks", "4 M.Tech Specializations"],
    courses: [
      {
        name: "B.Tech Computer Science Engineering",
        level: "UG",
        href: "https://www.cgc.edu.in/b-tech-cse",
      },
      {
        name: "B.Tech Information Technology",
        level: "UG",
        href: "https://www.cgc.edu.in/b-tech-it",
      },
      {
        name: "B.Tech Artificial Intelligence & Machine Learning",
        level: "UG",
        href: "https://www.cgc.edu.in/b-tech-in-artificial-intelligence-and-machine-learning",
      },
      {
        name: "B.Tech Artificial Intelligence and Data Science",
        level: "UG",
        href: "https://www.cgc.edu.in/b-tech-in-artificial-intelligence-and-data-science",
      },
      {
        name: "B.Tech CSE (IoT & Cyber Security incl. Blockchain)",
        level: "UG",
        href: "https://www.cgc.edu.in/b-tech-cse-iot-cyber-security-including-blockchain",
      },
      {
        name: "B.Tech CSE (Data Science)",
        level: "UG",
        href: "https://www.cgc.edu.in/b-tech-cse-data-science",
      },
      {
        name: "B.Tech CSE (Cyber Security)",
        level: "UG",
        href: "https://www.cgc.edu.in/b-tech-cse-cyber-security",
      },
      {
        name: "B.Tech Electronics & Communication Engineering",
        level: "UG",
        href: "https://www.cgc.edu.in/b-tech-electronics-and-communication-engineering",
      },
      {
        name: "B.Tech Electronic and Computer Engineering",
        level: "UG",
        href: "https://www.cgc.edu.in/b-tech-electronics-and-computer-engineering",
      },
      {
        name: "B.Tech Robotics and Artificial Intelligence",
        level: "UG",
        href: "https://www.cgc.edu.in/b-tech-robotics-and-ai",
      },
      {
        name: "B.Tech Mechanical Engineering",
        level: "UG",
        href: "https://www.cgc.edu.in/b-tech-me",
      },
      {
        name: "B.Tech Lateral Entry (CSE / IT / AI-ML / AI-DS / Cyber / Robotics / ECE / ME)",
        level: "Lateral Entry",
        href: "https://www.cgc.edu.in/b-tech-leet",
      },
      {
        name: "M.Tech Computer Science Engineering",
        level: "PG",
        href: "https://www.cgc.edu.in/m-tech-cse",
      },
      {
        name: "M.Tech Information Technology",
        level: "PG",
        href: "https://www.cgc.edu.in/m-tech-it",
      },
      {
        name: "M.Tech Electronics & Communication Engineering",
        level: "PG",
        href: "https://www.cgc.edu.in/m-tech-ece",
      },
      {
        name: "M.Tech Mechanical Engineering",
        level: "PG",
        href: "https://www.cgc.edu.in/m-tech-me",
      },
    ],
  },
  {
    id: "computer-applications",
    title: "Computer Applications",
    shortTitle: "Computer Apps",
    href: "https://www.cgc.edu.in/computer-applications",
    image: "/assets/courses/comp_app.webp",
    imageAlt: "Computer Applications student developing software at CGC Landran",
    tagline:
      "Full-stack software engineering, cloud foundations, and enterprise computing through BCA and MCA pathways.",
    highlights: ["Applied Coding Labs", "Industry Certifications", "UG, PG & LEET Options"],
    courses: [
      {
        name: "Bachelor of Computer Applications (BCA)",
        level: "UG",
        href: "https://www.cgc.edu.in/bca",
      },
      {
        name: "Bachelor of Computer Applications (BCA) LEET",
        level: "Lateral Entry",
        href: "https://www.cgc.edu.in/computer-applications",
      },
      {
        name: "Master of Computer Applications (MCA)",
        level: "PG",
        href: "https://www.cgc.edu.in/mca",
      },
    ],
  },
  {
    id: "business-management",
    title: "Business Management",
    shortTitle: "Management",
    href: "https://www.cgc.edu.in/business-management",
    image: "/assets/courses/business.webp",
    imageAlt: "Business Management students presenting strategic case studies",
    tagline:
      "Case-driven management education preparing agile leaders across finance, analytics, marketing, and digital business.",
    highlights: ["Chandigarh Business School of Administration", "Corporate Mentoring", "Live Case Studies"],
    courses: [
      {
        name: "Bachelor of Business Administration (BBA)",
        level: "UG",
        href: "https://www.cgc.edu.in/bba",
      },
      {
        name: "Master of Business Administration (MBA)",
        level: "PG",
        href: "https://www.cgc.edu.in/mba",
      },
      {
        name: "MBA (Digital Marketing)",
        level: "PG",
        href: "https://www.cgc.edu.in/mba-digital-marketing",
      },
    ],
  },
  {
    id: "pharmacy",
    title: "Pharmacy",
    shortTitle: "Pharmacy",
    href: "https://www.cgc.edu.in/pharmacy",
    image: "/assets/courses/pharma.webp",
    imageAlt: "Pharmacy student conducting pharmaceutical formulation research",
    tagline:
      "Clinical, regulatory, and formulation excellence spanning B.Pharm, Pharm.D, and specialized M.Pharm research.",
    highlights: ["NIRF Ranked Pharmacy", "NBA Accredited B.Pharm", "8 Degree Pathways"],
    courses: [
      {
        name: "Bachelor of Pharmacy (B.Pharm)",
        level: "UG",
        href: "https://www.cgc.edu.in/b-pharmacy",
      },
      {
        name: "B.Pharm (Lateral Entry)",
        level: "Lateral Entry",
        href: "https://www.cgc.edu.in/b-pharmacy-leet",
      },
      {
        name: "M.Pharm (Pharmaceutics)",
        level: "PG",
        href: "https://www.cgc.edu.in/m-pharmacy",
      },
      {
        name: "M.Pharm (Pharmacy Practice)",
        level: "PG",
        href: "https://www.cgc.edu.in/m-pharm-in-pharmacy-practice",
      },
      {
        name: "M.Pharm (Pharmacology)",
        level: "PG",
        href: "https://www.cgc.edu.in/mpharma-pharmacology",
      },
      {
        name: "M.Pharm (Regulatory Affairs)",
        level: "PG",
        href: "https://www.cgc.edu.in/m-pharm-pharmaceutical-regulatory-affairs",
      },
      {
        name: "Pharm.D (Doctor of Pharmacy)",
        level: "UG",
        href: "https://www.cgc.edu.in/pharm-d-doctor-of-pharmacy",
      },
      {
        name: "Pharm.D (Post Baccalaureate)",
        level: "PG",
        href: "https://www.cgc.edu.in/pharm-d-post-buccalureate",
      },
    ],
  },
  {
    id: "biotechnology",
    title: "Biotechnology",
    shortTitle: "Biotechnology",
    href: "https://www.cgc.edu.in/biotechnology",
    image: "/assets/courses/biotech.webp",
    imageAlt: "Biotechnology research laboratory experiment at CGC Landran",
    tagline:
      "Molecular biology, genetics, and bioprocessing training grounded in modern wet-lab instrumentation.",
    highlights: ["Sponsored Research Grants", "Modern Wet Labs", "UG & PG Research"],
    courses: [
      {
        name: "Bachelor of Science (B.Sc.) Biotechnology",
        level: "UG",
        href: "https://www.cgc.edu.in/bsc-biotechnology",
      },
      {
        name: "Master of Science (M.Sc.) Biotechnology",
        level: "PG",
        href: "https://www.cgc.edu.in/msc-biotechnology",
      },
    ],
  },
  {
    id: "bachelor-of-science",
    title: "Bachelor of Science",
    shortTitle: "B.Sc. Programs",
    href: "https://www.cgc.edu.in/bachelor-of-science",
    image: "/assets/courses/bsc.webp",
    imageAlt: "Bachelor of Science student working in digital media and AI labs",
    tagline:
      "Applied science degrees spanning Artificial Intelligence, Multimedia, Graphics & Web Designing, and Nutrition.",
    highlights: ["Creative Studio & AI Labs", "4 Specialized Tracks", "Project-Based Learning"],
    courses: [
      {
        name: "B.Sc. Artificial Intelligence & Machine Learning",
        level: "UG",
        href: "https://www.cgc.edu.in/bsc-artificial-intelligence-machine-learning",
      },
      {
        name: "B.Sc. (Graphics and Web Designing)",
        level: "UG",
        href: "https://www.cgc.edu.in/bsc-graphic-web-designing",
      },
      {
        name: "B.Sc. Multimedia",
        level: "UG",
        href: "https://www.cgc.edu.in/bsc-multimedia",
      },
      {
        name: "B.Sc. (Honors) Nutrition & Dietetics",
        level: "UG",
        href: "https://www.cgc.edu.in/b-sc-nutrition-and-dietetics",
      },
    ],
  },
  {
    id: "hotel-management",
    title: "Hotel Management",
    shortTitle: "Hospitality",
    href: "https://www.cgc.edu.in/hotel-management",
    image: "/assets/courses/hm.webp",
    imageAlt: "Hotel Management culinary and hospitality training studio at CGC Landran",
    tagline:
      "Global culinary arts, aviation, tourism, and luxury hospitality management with hands-on training kitchens.",
    highlights: ["AICTE Approved BHMCT", "International Placements", "Aviation & Tourism Tracks"],
    courses: [
      {
        name: "Bachelor in Hotel Management and Catering Technology (BHMCT) AICTE",
        level: "UG",
        href: "https://www.cgc.edu.in/bsc-hmct",
      },
      {
        name: "Bachelor of Tourism and Travel Management (BTTM)",
        level: "UG",
        href: "https://www.cgc.edu.in/bttm-bachelor-of-tourism-and-travel-management",
      },
      {
        name: "Bachelor of Management Studies (Airlines, Tourism and Hospitality)",
        level: "UG",
        href: "https://www.cgc.edu.in/bachelor-of-management-studies-airlines-tourism-hospitality",
      },
      {
        name: "B.Voc. (Hospitality & Catering Management)",
        level: "UG",
        href: "https://www.cgc.edu.in/bachelor-of-vocation-hospitality-and-catering-management",
      },
    ],
  },
  {
    id: "commerce",
    title: "Commerce",
    shortTitle: "Commerce",
    href: "https://www.cgc.edu.in/commerce",
    image: "/assets/courses/comm.webp",
    imageAlt: "Commerce honours students analyzing financial markets and accounting",
    tagline:
      "Honours-level commerce curriculum focused on corporate finance, taxation, auditing, and fintech readiness.",
    highlights: ["Honours Curriculum", "Tally & Financial Analytics", "Corporate Exposure"],
    courses: [
      {
        name: "Bachelor of Commerce (B.Com Hons.)",
        level: "UG",
        href: "https://www.cgc.edu.in/bachelor-of-commerce",
      },
    ],
  },
];

export const INSTITUTIONS: Institution[] = [
  {
    id: "cec",
    name: "Chandigarh Engineering College",
    shortCode: "CEC",
    focus: "Flagship engineering & postgraduate technical education with Centres of Excellence and NBA-accredited tracks.",
    established: "Est. 2002",
    image: "/assets/courses/eng.webp",
    href: "https://www.cgc.edu.in/chandigarh-engineering-college",
  },
  {
    id: "cct",
    name: "Chandigarh College of Technology",
    shortCode: "CCT",
    focus: "Applied computing, biotechnology, sciences, and commerce programs uniting theory with laboratory practice.",
    established: "Technology & Sciences",
    image: "/assets/courses/comp_app.webp",
    href: "https://www.cgc.edu.in/chandigarh-college-of-technology",
  },
  {
    id: "coe",
    name: "CGC College of Engineering",
    shortCode: "COE",
    focus: "Dedicated engineering innovation cultivating industry-ready computer science and core engineering talent.",
    established: "Engineering Excellence",
    image: "/assets/hero/abt3.webp",
    href: "https://www.cgc.edu.in/cgc-college-of-engineering",
  },
  {
    id: "ccp",
    name: "Chandigarh College of Pharmacy",
    shortCode: "CCP",
    focus: "Pharmaceutical research, clinical pharmacy, and drug regulatory studies recognized in national rankings.",
    established: "Pharmacy & Clinical",
    image: "/assets/courses/pharma.webp",
    href: "https://www.cgc.edu.in/chandigarh-college-of-pharmacy",
  },
  {
    id: "cbsa",
    name: "Chandigarh Business School of Administration",
    shortCode: "CBSA",
    focus: "Management leadership, digital marketing, and business administration backed by global corporate ties.",
    established: "Business & Management",
    image: "/assets/courses/business.webp",
    href: "https://www.cgc.edu.in/chandigarh-business-school-of-administration",
  },
  {
    id: "cch",
    name: "Chandigarh College of Hospitality",
    shortCode: "CCH",
    focus: "Hospitality, tourism, airlines, and culinary training preparing professionals for global service brands.",
    established: "Hospitality & Tourism",
    image: "/assets/courses/hm.webp",
    href: "https://www.cgc.edu.in/chandigarh-college-of-hospitality",
  },
];

export const ACCREDITATIONS: Accreditation[] = [
  {
    id: "naac",
    name: "NAAC A+",
    badgeText: "NAAC A+",
    scope: "Accredited with A+ Grade by NAAC (Institutional)",
    image: "/assets/awards/naac.webp",
  },
  {
    id: "nba",
    name: "NBA",
    badgeText: "NBA",
    scope: "NBA Accreditation for select eligible programs",
    image: "/assets/awards/nba.webp",
  },
  {
    id: "nirf",
    name: "NIRF",
    badgeText: "NIRF",
    scope: "Recognised in NIRF National Rankings",
    image: "/assets/awards/nirf.webp",
  },
  {
    id: "qs",
    name: "QS I-GAUGE",
    badgeText: "QS",
    scope: "QS Rating & Institutional Quality Benchmarks",
    image: "/assets/awards/qs.webp",
  },
  {
    id: "ariia",
    name: "ARIIA",
    badgeText: "ARIIA",
    scope: "Atal Ranking of Institutions on Innovation Achievements",
    image: "/assets/awards/ariia.webp",
  },
  {
    id: "iic",
    name: "MoE IIC",
    badgeText: "IIC",
    scope: "Ministry of Education Institution's Innovation Council",
    image: "/assets/awards/iic.webp",
  },
  {
    id: "ip",
    name: "IP India",
    badgeText: "IP",
    scope: "Intellectual Property & Patent Ecosystem Recognition",
    image: "/assets/awards/ip.webp",
  },
];

export const RISE_STATS = [
  { value: 3300, suffix: "+", label: "Patents Filed" },
  { value: 280, suffix: "+", label: "Patents Granted" },
  { value: 2800, suffix: "+", label: "Patents Published" },
  { value: 186, suffix: "+", label: "Start-ups" },
  { prefix: "₹", value: 25, suffix: " Cr+", label: "Funded Projects" },
];

export const PLACEMENT_HIGHLIGHTS = [
  { value: "₹1.14 Cr", unit: "PA", label: "Highest Package", primary: true },
  { value: "10,000+", unit: "", label: "Placement Offers", primary: false },
  { value: "1,300+", unit: "", label: "Recruiters", primary: false },
];

export const SALARY_TIERS = [
  { tier: "20+ LPA", companies: "30+ Companies" },
  { tier: "15+ LPA", companies: "50+ Companies" },
  { tier: "10+ LPA", companies: "100+ Companies" },
  { tier: "7+ LPA", companies: "300+ Companies" },
  { tier: "5+ LPA", companies: "500+ Companies" },
];

export const RECRUITER_LOGOS = [
  { name: "Amazon", src: "/assets/recruiters/amazon.png" },
  { name: "Deloitte", src: "/assets/recruiters/deloitte.png" },
  { name: "Google", src: "/assets/recruiters/google.png" },
  { name: "Microsoft", src: "/assets/recruiters/microsoft.png" },
  { name: "TCS", src: "/assets/recruiters/tcs.png" },
  { name: "IBM", src: "/assets/recruiters/ibm.png" },
  { name: "Goldman Sachs", src: "/assets/recruiters/goldman.png" },
  { name: "American Express", src: "/assets/recruiters/amex.png" },
  { name: "Walmart Labs", src: "/assets/recruiters/walmart.png" },
  { name: "Capgemini", src: "/assets/recruiters/capgemini.png" },
  { name: "Cognizant", src: "/assets/recruiters/cognizant.png" },
  { name: "Wipro", src: "/assets/recruiters/wipro.png" },
  { name: "Saint-Gobain", src: "/assets/recruiters/saintgobain.png" },
  { name: "Zycus", src: "/assets/recruiters/zycus.png" },
];

export const STUDENT_STORIES: StudentStory[] = [
  {
    id: "hardeep",
    name: "Hardeep Singh",
    quote:
      "I’m moving to the USA to pursue the career of my dreams. The pharmaceutical industry is full of challenges and I’m happy to share that CGC Landran has prepared me to face them all. The practical insight that I gained here will surely take me a long way.",
    portrait: "/assets/testimonials/hardeep.webp",
    companyLogo: "/assets/testimonials/docusign.jpg",
    companyAlt: "Employer badge for Hardeep Singh",
  },
  {
    id: "haya",
    name: "Haya Fatima",
    quote:
      "The time spent at CGC Landran guided me towards a brighter future. I started as a student with aspiration and concluded the journey as a professional with a well-paying job. I would not have been able to work in such a highly reputed company if it weren’t for this college. I am filled with gratitude.",
    portrait: "/assets/testimonials/haya.webp",
    companyLogo: "/assets/testimonials/deloitte.jpg",
    companyAlt: "Deloitte logo",
  },
  {
    id: "aman",
    name: "Aman",
    quote:
      "For me, CGC Landran will always live amongst the most treasured memories. It is a place where not only I made friends but also started my career. I had full support throughout the degree. The whole department made sure that all the students were fully prepared.",
    portrait: "/assets/testimonials/aman.webp",
    companyLogo: "/assets/testimonials/informatica.jpg",
    companyAlt: "Informatica logo",
  },
  {
    id: "satyam",
    name: "Satyam Kumar",
    quote:
      "The college has played a vital role in making me capable enough to be selected in these companies. I got placed in three notable companies namely ICICI Prudential Life Insurance, Edwisor Pvt. Ltd. & Practo Technologies Pvt. Ltd. The highest package of 8.9 LPA was from Practo Technologies Pvt. Ltd. I am thankful!",
    portrait: "/assets/testimonials/satyam.png",
    companyLogo: "/assets/testimonials/bigbasket.jpg",
    companyAlt: "Recruiter logo for Satyam Kumar",
    detail: "Highest offer: 8.9 LPA (Practo Technologies)",
  },
  {
    id: "shobha",
    name: "Shobha Chauhan",
    quote:
      "The credit for getting placed in a reputable organization like Lido Learning goes to CGC Landran. I was getting groomed from the day one of Computer Science Engineering Degree and the day has come when I am fully ready with all the quintessential traits.",
    portrait: "/assets/testimonials/shobha.png",
    companyLogo: "/assets/testimonials/codingninjas.jpg",
    companyAlt: "Coding Ninjas logo",
  },
  {
    id: "samakash",
    name: "Samakash Rastogi",
    quote:
      "It has been a great experience being a part of CGC! The best part about this college is that one can always look up to the professors. With the provision of advanced facilities, I have been able to develop my personality and have got placed in Deloitte US, Hyderabad as a Tax Consultant at a package of 6.75 LPA.",
    portrait: "/assets/testimonials/samakash.png",
    companyLogo: "/assets/testimonials/nokia.jpg",
    companyAlt: "Recruiter logo for Samakash Rastogi",
    detail: "Deloitte US, Hyderabad • 6.75 LPA",
  },
];

export const GLOBAL_PARTNERSHIP_STATS = [
  { value: "24+", label: "Countries" },
  { value: "65+", label: "Global Tie-Ups" },
  { value: "200+", label: "Students Abroad" },
  { value: "50+", label: "Programs (Under Global Partnerships)" },
];

export const SCHOLARSHIP_LINKS = [
  {
    label: "Scholarship Details",
    href: "https://www.cgc.edu.in/scholarships",
    note: "Merit-based waivers & entrance criteria",
  },
  {
    label: "Financial Aid",
    href: "https://www.cgc.edu.in/financial-aid",
    note: "Need-based & education loan guidance",
  },
  {
    label: "Pay Fee Online",
    href: "https://easypay.axis.bank.in/easyPay/makePayment?mid=NTY3ODY%3D",
    note: "Official Axis Bank EasyPay portal",
  },
  {
    label: "For Parents & Admissions",
    href: "https://www.cgc.edu.in/admissions",
    note: "Transparent eligibility & support",
  },
];

export const NEWS_AND_EVENTS: NewsItem[] = [
  {
    id: "parivartan-2k26",
    title: "CGC Landran Inaugurates Two-Day Techno-Cultural Fest PARIVARTAN 2K26",
    date: "05 November 2026",
    category: "Event",
    excerpt:
      "Hosted under the theme ‘Heritage to Horizons’, uniting robotics, AI showcases, drone dashes, and live concerts at CGC Landran.",
    image: "/assets/news/news_parivartan.png",
    href: "https://www.cgc.edu.in/news/cgc-landran-inaugurates-two-day-techno-cultural-fest-parivartan-2k26",
    featured: true,
  },
  {
    id: "convocation-2026",
    title: "19th Annual Convocation — Celebrating Graduates",
    date: "2026",
    category: "Event",
    excerpt:
      "Honouring graduating scholars across engineering, management, pharmacy, and sciences.",
    image: "/assets/news/evt_convocation.jpg",
    href: "https://www.cgc.edu.in/convocation-2026",
  },
  {
    id: "tamanna-afcat",
    title: "Alumna Tamanna Kumari Secures AIR 09 in AFCAT 1–2026",
    date: "08 December 2026",
    category: "News",
    excerpt:
      "B.Tech ECE alumna and NCC cadet joins the Indian Air Force Aeronautical Engineer branch.",
    image: "/assets/news/news_afcat.png",
    href: "https://www.cgc.edu.in/news/cgc-landran-alumna-tamanna-kumari-joins-indian-air-force-after-securing-air-09-in-afcat-1ndash2026",
  },
  {
    id: "sportathon",
    title: "3rd Employees' Sportathon at CGC Landran",
    date: "07 December 2026",
    category: "News",
    excerpt:
      "Annual staff athletics across cricket, volleyball, badminton, and track celebrating teamwork.",
    image: "/assets/news/news_sportathon.png",
    href: "https://www.cgc.edu.in/news/3rd-employees-sportathon-at-cgc-landran",
  },
];

export const CAMPUS_LIFE_ITEMS: CampusLifeItem[] = [
  {
    id: "events",
    title: "Events in Spotlight",
    description:
      "From electrifying performances by renowned artists to student-led cultural and tech events, the campus comes alive with music, creativity, and unforgettable moments.",
    image: "/assets/campus/events.webp",
  },
  {
    id: "clubs",
    title: "Clubs and Student Societies",
    description:
      "A diverse mix of clubs and societies gives students the freedom to explore passions, build skills, and connect with like-minded peers beyond academics.",
    image: "/assets/campus/clubs.webp",
  },
  {
    id: "flavours",
    title: "A World of Flavours",
    description:
      "Campus cafes and food courts offer the perfect break from routine, turning everyday meals into moments of connection and comfort.",
    image: "/assets/campus/foodie.webp",
  },
  {
    id: "sports",
    title: "Sports and Fitness",
    description:
      "A culture that encourages movement, discipline, and well-being, where students stay active, build resilience, and develop a strong spirit of teamwork.",
    image: "/assets/campus/sports.webp",
  },
  {
    id: "ncc",
    title: "Leadership and NCC",
    description:
      "The NCC at CGC Landran builds leadership, discipline, and a sense of national responsibility through structured training, parades, camps, and community service.",
    image: "/assets/campus/ncc.webp",
  },
  {
    id: "practical",
    title: "Practical Exposure",
    description:
      "Dynamic and vibrant campus learning enabling personal, technical, and intellectual growth through industry-aligned experiences.",
    image: "/assets/campus/practical.webp",
  },
  {
    id: "spaces",
    title: "Thoughtfully Designed Spaces",
    description:
      "Modern infrastructure paired with lush greenery offers students the perfect balance of focused learning and relaxed campus life.",
    image: "/assets/campus/spaces.webp",
  },
];

export const FOOTER_COLUMNS = {
  programs: [
    { label: "Engineering", href: "https://www.cgc.edu.in/engineering" },
    { label: "Computer Applications", href: "https://www.cgc.edu.in/computer-applications" },
    { label: "Business Management", href: "https://www.cgc.edu.in/business-management" },
    { label: "Pharmacy", href: "https://www.cgc.edu.in/pharmacy" },
    { label: "Bio-Technology", href: "https://www.cgc.edu.in/biotechnology" },
    { label: "Hotel Management", href: "https://www.cgc.edu.in/hotel-management" },
    { label: "Commerce", href: "https://www.cgc.edu.in/commerce" },
    { label: "Bachelor of Science", href: "https://www.cgc.edu.in/bachelor-of-science" },
  ],
  usefulLinks: [
    {
      label: "Student Grievance Redressal Committee",
      href: "https://www.cgc.edu.in/student-grievance-redressal-committee",
    },
    {
      label: "Internal Complaint Committee",
      href: "https://www.cgc.edu.in/internal-complaint-committee",
    },
    {
      label: "Anti-Ragging Committee",
      href: "https://www.cgc.edu.in/anti-ragging-committee",
    },
    {
      label: "College Rules & Regulations",
      href: "https://www.cgc.edu.in/college-rules-regulations",
    },
    { label: "Scholarship Details", href: "https://www.cgc.edu.in/scholarship-2026" },
    { label: "Press Release", href: "https://www.cgc.edu.in/press-release" },
    { label: "Photo Gallery", href: "https://www.cgc.edu.in/photo-gallery" },
    { label: "Privacy Policy", href: "https://www.cgc.edu.in/privacy-policy" },
    { label: "Campus Tour", href: "https://www.cgc.edu.in/virtual-tour" },
    { label: "Terms & Conditions", href: "https://www.cgc.edu.in/terms-conditions" },
    { label: "Feedback", href: "https://www.cgc.edu.in/feedback-form" },
  ],
  quickLinks: [
    { label: "Careers", href: "https://www.cgc.edu.in/careers" },
    { label: "Bank Details", href: "https://www.cgc.edu.in/bank-details" },
    {
      label: "Pay Fee Online",
      href: "https://easypay.axisbank.co.in/easyPay/makePayment?mid=NTY3ODY%3D",
    },
    { label: "Find your Program", href: "https://www.cgc.edu.in/find-your-program" },
    { label: "Examination Evaluation", href: "https://www.cgc.edu.in/examination-evaluation" },
    { label: "Download Brochure", href: "#brochure" },
    { label: "Blog", href: "https://www.cgc.edu.in/blog" },
    { label: "Alumni Affairs", href: "https://www.cgc.edu.in/alumni-association" },
    { label: "Contact Us", href: "https://www.cgc.edu.in/contact-us" },
    { label: "Library", href: "https://www.cgc.edu.in/library" },
  ],
};
