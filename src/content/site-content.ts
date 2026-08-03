export interface PersonalInfo {
  fullName: string;
  email: string;
  phone: string;
  linkedin: string;
  linkedinHandle: string;
}

export interface IntroContent {
  greeting: string;
  paragraphs: string[];
}

export interface FooterContent {
  locationLine: string;
  timezone: string;
  version: string;
}

export interface SelectedWorkEntry {
  title: string;
  company: string;
  heroArtifact: string;
  /** Path under /public. Leave unset to show the empty visual slot. */
  image?: string;
  imageAlt?: string;
  problem: string;
  approach: string;
  result: string;
}

export interface ExperienceEntry {
  company: string;
  title: string;
  location: string;
  dates: string;
  startDate: string;
  endDate?: string;
  featured?: boolean;
  pmmTakeaway: string;
  bullets: string[];
}

export interface CompetencyItem {
  name: string;
  evidence: string;
}

export interface CompetencyGroup {
  label: string;
  items: CompetencyItem[];
}

export interface SiteContent {
  personal: PersonalInfo;
  intro: IntroContent;
  footer: FooterContent;
  selectedWork: SelectedWorkEntry[];
  experience: ExperienceEntry[];
  competencies: CompetencyGroup[];
  toolkit: string[];
}

export const siteContent: SiteContent = {
  personal: {
    fullName: "Victoria Castle",
    email: "victoriajoycastle@gmail.com",
    phone: "630.360.1178",
    linkedin: "https://www.linkedin.com/in/victoriajcastle",
    linkedinHandle: "victoriajcastle",
  },

  intro: {
    greeting: "Hey, I'm Victoria Castle, a product marketer.",
    paragraphs: [
      "I run GTM strategy at Daltile, where my work has been around product launches, influencer campaigns, and managing 2,000+ in-store assets for national retail partners.",
      "Daltile is North America's largest ceramic tile and stone manufacturer. I work on modernizing our GTM strategy using AI-native workflows for research, content production, and campaign iteration.",
    ],
  },

  footer: {
    locationLine: "Currently in Dallas, TX",
    timezone: "America/Chicago",
    version: "1.0.0",
  },

  selectedWork: [
    {
      title: "Influencer GTM",
      company: "Daltile",
      heroArtifact: "Launch plan",
      image: "/work/daltile-influencer-gtm.jpg",
      imageAlt:
        "Modern kitchen with white square tile backsplash, black marble counters, arched window, and light wood cabinetry — Daltile product showcase",
      problem: "Retail partners needed creator-led reach on Instagram and TikTok.",
      approach: "I selected creators, managed contracts, and rolled out content by line.",
      result: "15% engagement lift and 25,000+ followers per campaign.",
    },
    {
      title: "Product line launches",
      company: "Daltile",
      heroArtifact: "GTM orchestration",
      image: "/work/daltile-product-launches.jpg",
      imageAlt:
        "Modern bathroom vanity with teal vertical tile backsplash, white vessel sink, and natural wood cabinet — Daltile product showcase",
      problem: "Multiple product lines needed coordinated retail programs each quarter.",
      approach: "I aligned 5+ teams on timing, assets, photography, and in-store execution.",
      result: "Quarterly launches shipped on schedule across national retail partners.",
    },
    {
      title: "Social & PR program",
      company: "G6 Hospitality",
      heroArtifact: "Messaging & content",
      image: "/work/g6-hospitality-social-pr.jpg",
      imageAlt:
        "Motel 6 and Studio 6 hotel exterior at dusk with illuminated windows and the red 6 logo on the facade",
      problem: "Brand and executive accounts needed consistent growth across channels.",
      approach: "I planned 30+ monthly posts and partnerships across digital and PR.",
      result: "25% YoY engagement growth and 500K+ potential customer reach.",
    },
  ],

  experience: [
    {
      company: "Daltile",
      title: "Marketing Specialist",
      location: "Dallas, TX",
      dates: "March 2024 – Present",
      startDate: "2024-03",
      featured: true,
      pmmTakeaway: "GTM execution & cross-functional launches",
      bullets: [
        "I launch product lines quarterly with 5+ cross-functional teams.",
        "I drive influencer campaigns that lift engagement 15% and reach 25K+ per run.",
        "I improve program effectiveness 20% across 10+ annual campaigns with data.",
      ],
    },
    {
      company: "G6 Hospitality",
      title: "Public Relations / Social Media Specialist",
      location: "Carrollton, TX",
      dates: "August 2022 – January 2024",
      startDate: "2022-08",
      endDate: "2024-01",
      pmmTakeaway: "Brand storytelling & audience growth",
      bullets: [
        "I grew engagement 25% YoY through 30+ monthly brand and executive posts.",
        "I built campaigns reaching 500,000+ potential customers via digital and PR.",
        "I managed crisis comms and revised agency press releases for high-visibility incidents.",
      ],
    },
    {
      company: "The Cliffs at Glassy",
      title: "Member Services and Events Coordinator",
      location: "Landrum, SC",
      dates: "May 2021 – August 2021",
      startDate: "2021-05",
      endDate: "2021-08",
      pmmTakeaway: "Event marketing & community content",
      bullets: [
        "I planned and marketed member events, dinners, and golf programs.",
        "I wrote a weekly newsletter and maintained the community events site.",
        "I photographed events for marketing and member communications.",
      ],
    },
    {
      company: "GirlSpring",
      title: "Intern",
      location: "Birmingham, AL",
      dates: "April 2021 – August 2021",
      startDate: "2021-04",
      endDate: "2021-08",
      pmmTakeaway: "Brand identity & social content",
      bullets: [
        "I managed social accounts and wrote audience-relevant blog posts.",
        "I standardized brand identity and visual guidelines across channels.",
      ],
    },
  ],

  competencies: [
    {
      label: "GTM & Launch",
      items: [
        {
          name: "Cross-functional launch execution",
          evidence: "5+ teams, quarterly product lines at Daltile",
        },
        {
          name: "Influencer & channel GTM",
          evidence: "Instagram/TikTok campaigns, 15% engagement lift",
        },
      ],
    },
    {
      label: "Messaging & Content",
      items: [
        {
          name: "Brand & executive storytelling",
          evidence: "30+ monthly posts, 25% YoY engagement at G6",
        },
        {
          name: "Corporate & agency comms",
          evidence: "2022 ESG report, Zeno press revisions, nonprofit partnerships at G6",
        },
      ],
    },
    {
      label: "Analytics & Operations",
      items: [
        {
          name: "Campaign performance tracking",
          evidence: "20% effectiveness improvement across 10+ programs",
        },
        {
          name: "Retail enablement at scale",
          evidence: "2,000+ in-store assets managed at Daltile",
        },
      ],
    },
  ],

  toolkit: [
    "Adobe Creative Suite",
    "Canva",
    "Adobe Workfront",
    "Google Analytics",
    "Hootsuite",
    "Slack",
    "Microsoft Office Suite",
  ],

};
