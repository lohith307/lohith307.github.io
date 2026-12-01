/* =====================================================================
   PORTFOLIO CONTENT: edit this file to update the site.
   ===================================================================== */

window.PORTFOLIO = {

  profile: {
    name: "Lohith K Aditya",
    role: "Aspiring Product Manager",
    tagline: ["Tech roots", "Ops experience", "Product mindset"],
    intro: "Three years supporting live systems at TCS, then store operations at Blinkit. Now I bring both to product work: find where users get stuck and test the smallest fix that moves the metric.",
    location: "Bengaluru, India",
    timezone: "Asia/Kolkata",
    availability: "Open to product roles",
    photo: "images/photo.jpg",
    email: "lohithgowda523@gmail.com",
    links: {
      resume: "",          // paste your resume link (Google Drive / PDF URL)
      linkedin: "https://linkedin.com/in/lohithk21099",
      github: "https://github.com/lohith307",
      nextleap: ""         // add back once NextLeap profile is complete
    }
  },

  /* 4 quick facts on Home. link = the id of the item it should open. */
  highlights: [
    { value: "3 yrs",  label: "Engineering at TCS",        link: "exp-tcs" },
    { value: "1+ yr",  label: "Store ops at Blinkit",      link: "exp-blinkit" },
    { value: "14 wks", label: "NextLeap PM Fellowship",    link: "chatgpt-voice" },
    { value: "70%",    label: "MVP success vs 60% baseline", link: "google-photos" }
  ],

  /* Short paragraph at the top of the About page */
  about: "I started in engineering, supporting live applications where a missed alert meant a stalled business. At Blinkit I ran store operations, where every minute of delay shows up in a customer's order. Product is where reading systems and reading people meet.",

  /* ---------------- CASE STUDIES (Work page) ---------------- */
  caseStudies: [
    {
      id: "google-photos",
      title: "Google Photos: search that listens",
      context: "Graduation project · NextLeap PM Fellowship",
      summary: "Users remember the photo, but search forgets how to listen. In 1 of 3 failed searches, the user named a clear detail and still got nothing back.",
      tags: ["User research", "Discovery", "MVP testing"],
      visual: "search",
      image: "",
      stats: [
        { value: "39",    label: "Reviews and posts tagged" },
        { value: "30%",   label: "Failures from the system understanding gap" },
        { value: "13/15", label: "Say only date search works" },
        { value: "70%",   label: "MVP success vs 60% baseline" }
      ],
      method: "39-entry discovery dataset · 15-person survey · 6 interviews · 10-person MVP test",
      links: [
        { label: "AI Discovery Engine", url: "" },   // paste link
        { label: "Deployed MVP", url: "" },          // paste link
        { label: "Full case study on NextLeap", url: "" }
      ]
    },
    {
      id: "chatgpt-voice",
      title: "More voice input on the ChatGPT mobile app",
      context: "Case study · 14-week PM Fellowship",
      summary: "How do you get more people to talk to ChatGPT on their phones instead of typing? Three submitted modules, from mapping the system to choosing success metrics.",
      tags: ["Systems thinking", "Prioritisation", "Growth"],
      visual: "voice",
      image: "",
      modules: [
        { title: "Systems Thinking & Mapping", tags: "Market analysis, mapping outcomes" },
        { title: "User Research & Problem Framing", tags: "User segmentation, user research" },
        { title: "Prioritisation, Metrics & Growth", tags: "Wireframes, success metrics" }
      ],
      method: "",
      links: [
        { label: "Full case study on NextLeap", url: "" }
      ]
    }
  ],

  /* ---------------- PROJECTS (Work page) ---------------- */
  projects: [
    { name: "Shiv Sagar Voice Reservation Agent", url: "https://shiv-sagar-voice-agent-tau.vercel.app/", langs: ["Node.js", "Gemini API", "MCP"], note: "Live AI voice app" },
    { name: "Zomato Customer Voice Pulse", url: "https://github.com/lohith307/nextleap", langs: ["Python", "Groq LLM", "MCP"], note: "Review analysis pipeline" },
    { name: "Jenkins-Realworld-CICD-Project", url: "https://github.com/lohith307/Jenkins-Realworld-CICD-Project", langs: [], note: "CI/CD pipeline" },
    { name: "complete-cicd-project-microdegree", url: "https://github.com/lohith307/complete-cicd-project-microdegree", langs: ["Java", "HTML", "Dockerfile"], note: "End-to-end CI/CD" },
    { name: "AWS-cloud-projects", url: "https://github.com/lohith307/AWS-cloud-projects", langs: [], note: "Cloud" },
    { name: "lohith307.github.io", url: "https://github.com/lohith307/lohith307.github.io", langs: ["HTML", "JavaScript", "CSS"], note: "Personal site" }
  ],

  /* ---------------- EXPERIENCE (About page) ---------------- */
  experience: [
    {
      id: "exp-blinkit",
      role: "Assistant Store Manager",
      company: "Blinkit",
      period: "Jul 2025 – Oct 2026",
      place: "Bengaluru · Full-time",
      points: [
        "Diagnosed delivery handover failures affecting 3 in 10 orders and redesigned audit and handover steps around the rider journey, lifting handover rate from ~70% to ~90%.",
        "Supported scaling from ~850 to ~1,500 daily orders (76% growth) by modelling staffing against demand and resequencing picking and handover steps without dropping SLA.",
        "Audited inventory to trace fill-rate misses to upstream stocking and data-sync gaps, raising fill rate from below 99.50% to 99.70–100%, while tracking 8+ daily KPIs for leadership.",
        "Managed 20–30 associates and 70–80 delivery partners, partnering with Warehouse, IT, Fleet, and Central Ops to surface recurring app and process bugs."
      ]
    },
    {
      id: "exp-tcs",
      role: "Systems Engineer",
      company: "Tata Consultancy Services",
      period: "Dec 2021 – Dec 2024",
      place: "Bengaluru · Full-time",
      points: [
        "Triaged 15–20 daily banking production issues (300+/month) under SLA pressure, setting severity and coordinating Agile ceremonies with dev, QA, and business teams.",
        "Analysed pipeline failures across SQL, Amazon Athena, Kafka, and Sumo Logic via PagerDuty, driving root-cause fixes and writing runbooks to cut repeat diagnosis time.",
        "Built Twilio-based alerting for high-severity incidents so stakeholders received timely updates without interrupting engineers.",
        "Supported the Karnataka Treasury K2 Dashboard by writing SQL reconciliation queries (100% audit accuracy) and coordinating UAT and releases."
      ]
    }
  ],

  education: [
    {
      degree: "B.E., Information Science & Engineering",
      school: "AMC Engineering College (VTU), Bengaluru",
      period: "2021"
    }
  ],

  skills: [
    { group: "Product", items: ["User research", "Problem discovery", "Root cause analysis", "MVP scoping", "Metric definition", "Agile / Scrum", "Stakeholder management"] },
    { group: "Data", items: ["SQL", "Amazon Athena", "Advanced Excel", "Funnel analysis", "KPI tracking", "Python (scikit-learn)"] },
    { group: "Tools", items: ["Node.js & Express", "Gemini API", "Groq API", "Sarvam AI", "MCP", "Vercel", "GitHub", "PagerDuty", "Sumo Logic", "Kafka", "Twilio"] }
  ],

  accomplishments: [],

  team: [],

  contact: {
    title: "Get in touch",
    text: "Hiring for a product role, or want to talk through a problem? Write to me."
  }
};
