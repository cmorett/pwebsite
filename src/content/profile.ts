export type NavItem = { label: string; href: `#${string}` };

export type LinkItem = {
  label: string;
  href: string;
  external: true;
};

export type MetricItem = {
  label: string;
  value: string;
  note?: string;
};

export type ExperienceItem = {
  title: string;
  org: string;
  period: string;
  summary: string;
};

export type AchievementItem = {
  title: string;
  detail: string;
};

export type SiteContent = {
  name: string;
  tagline: string;
  bio: string;
  nav: NavItem[];
  links: LinkItem[];
  metrics: MetricItem[];
  experience: ExperienceItem[];
  achievements: AchievementItem[];
};

export const siteContent: SiteContent = {
  name: "Carlos Morett",
  tagline: "Building AI systems for water resilience, physics research, and youth-led impact.",
  bio: "I am a Mexico City-based researcher, entrepreneur, and aspiring physicist focused on translating technical work into public good. My current work spans AI-guided water infrastructure through Tlaloc and particle detector modeling at the Institute of Nuclear Sciences at UNAM.",
  nav: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Work", href: "#work" },
    { label: "Impact", href: "#impact" },
    { label: "Contact", href: "#contact" },
  ],
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/carlosmorettld/", external: true },
    { label: "GitHub", href: "https://github.com/cmorett", external: true },
    { label: "ORCID", href: "https://orcid.org/0009-0002-5722-3996", external: true },
    {
      label: "Youth Parliament for Water",
      href: "https://youthforwater.org/parliament/mexican-youth-parliament-for-water/",
      external: true,
    },
    {
      label: "UNAM Academic Profile",
      href: "https://sigi.nucleares.unam.mx/sgiicn/people/user/view/id/29066",
      external: true,
    },
    { label: "Instagram", href: "https://www.instagram.com/cmorettl", external: true },
  ],
  metrics: [
    { label: "Academic Rank", value: "Top 10%", note: "Tecnologico de Monterrey, 354 students" },
    { label: "Global Recognition", value: "#2 / ~10,000", note: "NFTE World Youth Entrepreneurship Challenge" },
    { label: "Languages", value: "Spanish, English, French", note: "Trilingual communication across research and leadership work" },
  ],
  experience: [
    {
      title: "Founder and Lead Researcher",
      org: "Tlaloc Smart Water Systems",
      period: "2024 - Present",
      summary:
        "Designing an AI-IoT framework for Mexico City's water network using differentiable graph models and optimization for real-time pump strategy decisions.",
    },
    {
      title: "Research and Lab Assistant",
      org: "Institute of Nuclear Sciences, UNAM",
      period: "2025 - Present",
      summary:
        "Developing and validating Geant4 simulations for muon and particle detection on Skipper-CCD devices, with data analysis and clustering support.",
    },
    {
      title: "President, Mexican Chapter",
      org: "World Youth Parliament for Water",
      period: "Dec 2025 - Present",
      summary:
        "Leading youth-led research and advocacy initiatives to advance evidence-based water policy and public visibility for practical solutions.",
    },
  ],
  achievements: [
    {
      title: "NFTE World Youth Entrepreneurship Challenge",
      detail: "Ranked #2 of approximately 10,000 participants after presenting Tlaloc at the United Nations in New York.",
    },
    {
      title: "Yale Model United Nations Latin America",
      detail: "Received Honorable Mention in DISEC among an advanced international field.",
    },
    {
      title: "John Locke Essay Prize",
      detail: "International finalist/shortlisted recognition for the essay 'Is atheism implausible?'",
    },
    {
      title: "Highest Impact STEAM Outreach Project",
      detail: "Campus winner at Tecnologico de Monterrey for leading education outreach in a low-income school community.",
    },
  ],
};
