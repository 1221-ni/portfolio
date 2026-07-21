const en = {
  nav: {
    hero: "Home",
    resume: "Resume",
    projects: "Projects",
    contact: "Contact",
  },
  hero: {
    greeting: "Hi, I'm",
    name: "Liu Jiayin",
    role: "IoT Engineering · Class of 2027",
    tagline: "Building AI applications from the ground up — using LLMs to solve real-world problems",
    downloadResume: "Download Resume",
    contactMe: "Get in Touch",
  },
  resume: {
    title: "Resume",
    tabs: {
      work: "Experience",
      education: "Education",
      skills: "Skills",
      awards: "Awards",
    },
    jobs: [
      {
        company: "AI Motion Assessment App",
        role: "Application Lead",
        period: "Oct 2025 — May 2026",
        highlights: [
          "Led the overall architecture design of the application, deeply integrated AI coding tools into daily workflows, and independently delivered core functional modules",
          "Designed and implemented a full pipeline: video capture → cloud-based analysis → structured evaluation → voice feedback, enabling a seamless end-to-end user experience",
          "Independently implemented motion assessment algorithms in Python, including model training and on-device integration",
          "Integrated LLM and TTS cloud services with Prompt Engineering to deliver personalized, multimodal interactive feedback",
          "Managed model selection, API integration, and inference pipeline construction; delivered a fully functional production-ready version",
        ],
      },
      {
        company: "QiAnXin Technology Group",
        role: "Penetration Testing Intern",
        period: "Jun 2024 — Jul 2025",
        highlights: [
          "Studied common web vulnerabilities (OWASP Top 10) and mastered standard penetration testing methodologies and toolchains",
          "Participated in CTF competitions and AWD attack-defense drills, developing practical incident response and exploitation skills in real adversarial environments",
        ],
      },
    ],
    education: {
      school: "Zhengzhou University (211 Project)",
      faculty: "School of Cyberspace Security",
      major: "Internet of Things Engineering",
      degree: "Bachelor of Engineering",
      period: "Sep 2023 — Jun 2027",
      courses: "Python (Proficient), C/C++, SQL, Artificial Intelligence, Data Structures, Operating Systems",
    },
    skills: [
      { name: "Python", category: "language", proficiency: 85 },
      { name: "C / C++", category: "language", proficiency: 70 },
      { name: "SQL", category: "language", proficiency: 65 },
      { name: "API Integration", category: "ai", proficiency: 85 },
      { name: "Prompt Engineering", category: "ai", proficiency: 85 },
      { name: "Multimodal AI", category: "ai", proficiency: 80 },
      { name: "AI-Assisted Development", category: "tool", proficiency: 90 },
      { name: "Mobile Development", category: "tool", proficiency: 75 },
      { name: "Penetration Testing", category: "security", proficiency: 60 },
      { name: "CTF / AWD", category: "security", proficiency: 55 },
    ],
    awards: [
      "2025 China International College Student Innovation Competition — 1st Prize (College Level)",
      "19th (2026) China College Student Computer Design Competition — 2nd Prize (Henan Province)",
      "Multiple university and college-level speech competition awards",
    ],
    downloadPdf: "Download PDF Resume",
  },
  projects: {
    title: "Projects & Achievements",
    filters: {
      all: "All",
      ai: "AI Projects",
      competition: "Competitions",
    },
    items: [
      {
        title: "AI Motion Assessment App",
        category: "ai",
        description: "An intelligent motion assessment application powered by computer vision and large language models. Users record exercise videos, and the system performs cloud-based AI analysis, generates personalized feedback via Prompt Engineering, and delivers voice output through TTS. Independently delivered the full pipeline from algorithm selection to application deployment.",
        techStack: ["Python", "Android", "LLM API", "TTS", "Prompt Engineering"],
        image: "/portfolio/images/project-network.jpg",
      },
      {
        title: "National Computer Design Competition",
        category: "competition",
        description: "Awarded 2nd Prize at the 19th (2026) China College Student Computer Design Competition (Henan Province). The project demonstrated strong engineering practice and innovative thinking.",
        techStack: ["Innovation", "Engineering", "Teamwork"],
        image: "/portfolio/images/project-mechanical.jpg",
      },
    ],
  },
  contact: {
    title: "Contact",
    email: "Email",
    phone: "Phone",
    location: "Location",
    locationValue: "China",
    copyEmail: "Copy Email",
    emailCopied: "Copied!",
  },
  footer: {
    copyright: "© 2026 Liu Jiayin",
    backToTop: "Back to Top",
  },
};

export default en;
