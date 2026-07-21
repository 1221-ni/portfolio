const zh = {
  nav: {
    hero: "首页",
    resume: "履历",
    projects: "项目",
    contact: "联系",
  },
  hero: {
    greeting: "你好，我是",
    name: "刘佳音",
    role: "物联网工程 · 2027 届应届生",
    tagline: "从零搭建 AI 应用的践行者 — 善于用大模型解决真实世界的问题",
    downloadResume: "下载简历",
    contactMe: "联系我",
  },
  resume: {
    title: "完整履历",
    tabs: {
      work: "工作经历",
      education: "教育背景",
      skills: "专业技能",
      awards: "获奖荣誉",
    },
    jobs: [
      {
        company: "AI 动作评估 APP",
        role: "应用端负责人",
        period: "2025.10 — 2026.05",
        highlights: [
          "主导应用端整体架构设计，将 AI Coding 工具深度嵌入日常开发流程，独立完成核心功能模块的开发和交付",
          "设计并实现「视频捕捉 → 云端分析 → 结构化判定 → 语音反馈」全链路闭环，打通端到端用户体验",
          "使用 Python 独立完成动作评估算法的复现、模型训练与应用端集成",
          "接入大模型与 TTS 云服务，通过 Prompt Engineering 实现个性化、多模态的交互反馈",
          "负责模型选型、接口联调与推理链路的全流程搭建，已交付功能完整的可用版本",
        ],
      },
      {
        company: "奇安信科技集团股份有限公司",
        role: "渗透测试实习生",
        period: "2024.06 — 2025.07",
        highlights: [
          "系统学习 Web 安全常见漏洞原理（OWASP Top 10），掌握渗透测试标准流程与常用工具链",
          "参与 CTF 竞赛训练与 AWD 攻防实战演练，在真实对抗环境中提升应急响应与漏洞利用能力",
        ],
      },
    ],
    education: {
      school: "郑州大学（211）",
      faculty: "网络空间安全学院",
      major: "物联网工程",
      degree: "本科",
      period: "2023.09 — 2027.06",
      courses: "Python（熟练），C/C++、SQL（掌握），人工智能，数据结构，操作系统",
    },
    skills: [
      { name: "Python", category: "language", proficiency: 85 },
      { name: "C / C++", category: "language", proficiency: 70 },
      { name: "SQL", category: "language", proficiency: 65 },
      { name: "API 集成与调用", category: "ai", proficiency: 85 },
      { name: "Prompt Engineering", category: "ai", proficiency: 85 },
      { name: "多模态 AI 应用", category: "ai", proficiency: 80 },
      { name: "AI 辅助开发", category: "tool", proficiency: 90 },
      { name: "移动端开发 (Android)", category: "tool", proficiency: 75 },
      { name: "渗透测试", category: "security", proficiency: 60 },
      { name: "CTF / AWD 攻防", category: "security", proficiency: 55 },
    ],
    awards: [
      "2025 中国国际大学生创新创业大赛 院级一等奖",
      "第十九届（2026）中国大学生计算机设计大赛 河南省二等奖",
      "多次在校级与院级演讲比赛中获奖",
    ],
    downloadPdf: "下载 PDF 简历",
  },
  projects: {
    title: "项目与竞赛成果",
    filters: {
      all: "全部",
      ai: "AI 项目",
      competition: "竞赛获奖",
    },
    items: [
      {
        title: "AI 动作评估应用",
        category: "ai",
        description: "一款基于计算机视觉与大语言模型的智能运动评估 APP。用户拍摄运动视频后，系统通过云端 AI 进行动作分析，结合 Prompt Engineering 生成个性化反馈，并通过 TTS 实现语音播报。独立完成从算法选型到应用交付的全流程。",
        techStack: ["Python", "Android", "LLM API", "TTS", "Prompt Engineering"],
        image: "/portfolio/images/project-network.jpg",
      },
      {
        title: "中国大学生计算机设计大赛",
        category: "competition",
        description: "作品荣获第十九届（2026）中国大学生计算机设计大赛河南省二等奖。项目展现了扎实的工程实践能力与创新思维。",
        techStack: ["创新设计", "工程实践", "团队协作"],
        image: "/portfolio/images/project-mechanical.jpg",
      },
    ],
  },
  contact: {
    title: "联系方式",
    email: "邮箱",
    phone: "手机",
    location: "所在地",
    locationValue: "中国",
    copyEmail: "复制邮箱",
    emailCopied: "已复制！",
  },
  footer: {
    copyright: "© 2026 刘佳音",
    backToTop: "回到顶部",
  },
};

export default zh;
