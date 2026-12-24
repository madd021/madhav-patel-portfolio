/**
 * PORTFOLIO DATA - SINGLE SOURCE OF TRUTH
 * Sourced accurately from Madhav Patel's CV.
 * Contains no fabricated achievements, companies, titles, or statistics.
 */

const baseUrl = import.meta.env.BASE_URL || '/';
const cleanBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;

export const personalInfo = {
  fullName: "Patel Madhav Vaibhavkumar",
  displayName: "Madhav Patel",
  initials: "MP",
  location: "Piplod, Surat, Gujarat, India",
  email: "madhav.ptl026@gmail.com",
  phone: "+91 9824762362",
  phoneDisplay: "+91 98247 62362",
  
  headline: "MCA Data Science Student | Python & Django Developer",
  aspiringTitle: "Aspiring AI & Data Science Engineer",
  tagline: "Building practical solutions at the intersection of Python, Data Science and AI.",
  shortStatement: "Building practical digital experiences while exploring Data Science, AI, RAG, and LLM-powered applications.",
  
  careerObjective: "Motivated and detail-oriented BCA graduate with knowledge of Python and Django, seeking an opportunity to utilize technical, analytical, and problem-solving skills in a professional environment. Passionate about learning new technologies and contributing effectively to organizational growth.",
  
  aboutNarrative: "I'm an MCA Data Science student with a foundation in Python and Django and a growing focus on AI, Data Science, and intelligent applications. I enjoy learning through practical projects, experimenting with technology, and turning ideas into useful digital solutions.",
  
  philosophy: {
    quote: "Learn deeply. Build practically. Keep improving.",
    alternative: "Curiosity starts the journey. Projects make it real."
  },
  
  socials: {
    github: "https://github.com/madd021",
    linkedin: "https://linkedin.com/in/madhav-patel-ds", // Professional profile
    emailMailto: "mailto:madhav.ptl026@gmail.com",
    phoneTel: "tel:+919824762362"
  },

  resumePdfPath: "https://drive.google.com/file/d/1nvu_cYML1akmsDoJSIF5v6VijJGs3U6U/view?usp=drive_link"
};

export const rotatingHeroWords = [
  "Python",
  "Django",
  "Data Science",
  "AI",
  "RAG",
  "LLMs"
];

export const currentlyExploring = [
  {
    title: "Data Science",
    tag: "Core Academic Focus",
    description: "Studying statistical modeling, exploratory data analysis, and data pipelines as part of the MCA Data Science curriculum at MIT-ADT University.",
    status: "Active Academic Study",
    icon: "Database"
  },
  {
    title: "Machine Learning",
    tag: "Predictive Foundations",
    description: "Building foundational understanding of supervised learning algorithms, regression, classification, and model evaluation metrics.",
    status: "Exploratory Phase",
    icon: "BrainCircuit"
  },
  {
    title: "Generative AI",
    tag: "Applied AI",
    description: "Experimenting with prompt design, foundation models, and integrating generative capabilities into practical web backends.",
    status: "Active Exploration",
    icon: "Sparkles"
  },
  {
    title: "RAG (Retrieval-Augmented Generation)",
    tag: "Knowledge Augmentation",
    description: "Learning the mechanics of vector embeddings, document chunking, and connecting context to language model responses.",
    status: "Hands-on Learning",
    icon: "SearchCode"
  },
  {
    title: "LLMs (Large Language Models)",
    tag: "Language Architectures",
    description: "Understanding transformer concepts, tokenization, contextual limits, and local inference workflows.",
    status: "Foundation Study",
    icon: "Cpu"
  },
  {
    title: "AI Agents",
    tag: "Autonomous Workflows",
    description: "Investigating how LLMs can utilize tools, execute tasks sequentially, and automate operational workflows.",
    status: "Emerging Interest",
    icon: "Bot"
  }
];

export const skillCategories = [
  {
    id: "programming",
    title: "PROGRAMMING",
    subtitle: "Core software engineering foundation",
    skills: [
      {
        name: "Python",
        description: "Primary programming language used for scripting, backend logic, data manipulation, and building scalable applications.",
        level: "Core Strength",
        badge: "Primary"
      }
    ]
  },
  {
    id: "web",
    title: "WEB DEVELOPMENT",
    subtitle: "Full-stack application architecture",
    skills: [
      {
        name: "Django",
        description: "High-level Python web framework used for rapid backend development, ORM database operations, and secure user management.",
        level: "Framework",
        badge: "Specialized"
      },
      {
        name: "HTML",
        description: "Standard markup language used for creating structured, semantic, and accessible web page layouts.",
        level: "Markup",
        badge: "Foundational"
      },
      {
        name: "Basic Web Development",
        description: "Fundamental client-server architecture, HTTP requests, frontend-backend integration, and responsive interface design.",
        level: "Full-Stack Basics",
        badge: "Practical"
      },
      {
        name: "Tailwind CSS",
        description: "Utility-first CSS styling for building responsive web components and modern UI layouts using AI-assisted workflows.",
        level: "Coursework & Practical",
        badge: "UI Styling",
        source: "LinkedIn Learning"
      }
    ]
  },
  {
    id: "ai",
    title: "AI & MODERN TECH",
    subtitle: "Emerging domains currently being studied",
    skills: [
      {
        name: "RAG Basics",
        description: "Exploring retrieval-augmented generation concepts, external knowledge ingestion, and vector retrieval pipelines.",
        level: "Actively Learning",
        badge: "Emerging"
      },
      {
        name: "LLM Basics",
        description: "Understanding prompting methodologies, model APIs, token contexts, and integrating LLMs into Python scripts.",
        level: "Actively Learning",
        badge: "Emerging"
      },
      {
        name: "Prompt Engineering & AI Prompting",
        description: "Structuring clear instructions, context, and iterative prompts for generative AI models including Google Gemini.",
        level: "Actively Learning",
        badge: "Generative AI",
        source: "LinkedIn Learning"
      },
      {
        name: "Custom GPTs & Chatbot Development",
        description: "Designing task-focused custom GPT assistants and conversational chatbot workflows through hands-on AI exercises.",
        level: "Actively Learning",
        badge: "Hands-On AI",
        source: "LinkedIn Learning"
      },
      {
        name: "Generative AI Tools & Decision-Making",
        description: "Applying generative AI tools to structure analytical thinking, evaluate options, and support everyday problem solving.",
        level: "Actively Learning",
        badge: "AI Workflows",
        source: "LinkedIn Learning"
      },
      {
        name: "AI-Assisted Software Development",
        description: "Using AI coding workflows and vibe coding patterns to accelerate frontend layout building and iterative prototyping.",
        level: "Actively Learning",
        badge: "AI Dev",
        source: "LinkedIn Learning"
      }
    ]
  },
  {
    id: "operations",
    title: "OPERATIONS & TOOLS",
    subtitle: "Real-world organizational and administrative competencies",
    skills: [
      {
        name: "IT Support",
        description: "Hands-on system troubleshooting, workstation setup, hardware coordination, and technical issue resolution.",
        level: "Industry Applied",
        badge: "Experience"
      },
      {
        name: "Store Management",
        description: "Handling inventory management, material tracking, stock verification, and operational coordination in industrial settings.",
        level: "Industry Applied",
        badge: "Operations"
      },
      {
        name: "Accounting Operations",
        description: "Commercial bill handling, voucher processing, transaction recording, and basic corporate accounting workflows.",
        level: "Industry Applied",
        badge: "Financial"
      },
      {
        name: "MS Office & Computer Apps",
        description: "Proficient in Excel spreadsheet modeling, Word documentation, PowerPoint presentations, and daily business tools.",
        level: "Proficient",
        badge: "Essential"
      }
    ]
  }
];

export const featuredProject = {
  id: "univo",
  name: "UNIVO",
  categoryLabel: "Full-Stack Community Platform",
  tagline: "Interactive Digital Community-Building Platform",
  tag: "Major Project",
  status: "Live & Deployed",
  isInDevelopment: false,
  techStack: ["Python", "Django", "SQLite / Database", "HTML", "CSS", "JavaScript"],
  overview: "Developed a community-building platform named UNIVO, designed to connect and engage users through an interactive digital community. Worked extensively on backend functionality and management features using Python and Django.",
  role: "Backend & Management Features Developer",
  architectureNotes: "Engineered robust Django models, custom authentication flows, community interaction endpoints, and administrative management dashboards.",
  highlights: [
    "Community-focused platform enabling collaborative user connections",
    "Django backend architecture with modular app organization",
    "Interactive user engagement and profile management features",
    "Administrative dashboard functionality for content and user oversight",
    "Relational database schema design and ORM query optimization",
    "Strengthened practical understanding of web application architecture"
  ],
  links: {
    github: "https://github.com/madd021/UNIVO_",
    isGithubPlaceholder: false,
    demo: "https://univo-9ug7.onrender.com/",
    isDemoPlaceholder: false
  },
  blueprint: {
    windowTitle: "univo_app/backend",
    lines: [
      { text: "# Django Core Architecture", tone: "muted" },
      { text: "class CommunityHub(models.Model):", tone: "keyword" },
      { text: "    title = models.CharField(max_length=200)", tone: "normal" },
      { text: "    creator = models.ForeignKey(User)", tone: "normal" },
      { text: "    created_at = models.DateTimeField()", tone: "normal" },
      { text: "    is_moderated = models.BooleanField()", tone: "normal" },
      { text: "# Interactive engagement router", tone: "muted" },
      { text: "def get_community_feed(request):", tone: "fn" },
      { text: "    return render(request, 'univo/feed.html')", tone: "accent" }
    ],
    stats: [
      { label: "Framework", value: "Django 4.x" },
      { label: "Database", value: "Relational ORM" }
    ],
    footerStatus: "Validated in Production Workflow"
  }
};

export const parthProject = {
  id: "parth-engineering-service",
  name: "Parth Engineering Service",
  categoryLabel: "Corporate Web Platform & Admin System",
  tagline: "Full-Stack Engineering Services Portal, Product Catalog & Quote Workflow",
  tag: "Active Build",
  status: "In Development",
  isInDevelopment: true,
  techStack: ["React", "Vite", "Tailwind CSS", "Express.js", "Prisma", "SQLite"],
  overview: "Currently developing a full-stack web platform for Parth Engineering Service (repository: parth)—featuring precision structural engineering service pages, authorized brand & product catalogs, quote requests, an interactive assistant, and a protected admin dashboard.",
  role: "Full-Stack Developer (Frontend SPA, REST API & Admin Dashboard)",
  architectureNotes: "Monorepo architecture combining a code-split React + React Query frontend with an Express 5 REST API, Prisma ORM, SQLite database, JWT authentication, and automated Nodemailer quote notifications.",
  highlights: [
    "Code-split React public pages (Services, Products, Brands, Projects, Gallery)",
    "Protected admin portal managing products, services, brands, team & quotes",
    "Express 5 REST API with JWT authentication & Helmet/CORS middleware",
    "Prisma ORM relational schema with SQLite persistence & seed scripts",
    "Interactive AgenticChatbot assistant & GSAP / Framer Motion animations",
    "Request-a-Quote workflow with file uploads & Nodemailer notifications"
  ],
  links: {
    github: "https://github.com/madd021/parth",
    isGithubPlaceholder: false,
    demo: "",
    isDemoPlaceholder: false
  },
  blueprint: {
    windowTitle: "parth/backend & frontend",
    lines: [
      { text: "// Express 5 + Prisma Monorepo", tone: "muted" },
      { text: "app.use('/api/products', productRoutes);", tone: "keyword" },
      { text: "app.use('/api/services', serviceRoutes);", tone: "normal" },
      { text: "app.use('/api/brands', brandRoutes);", tone: "normal" },
      { text: "app.use('/api/quotes', quoteRoutes);", tone: "normal" },
      { text: "// Lazy-loaded React SPA + Admin", tone: "muted" },
      { text: "<Route path='/products' element={<Products />} />", tone: "fn" },
      { text: "<Route path='/admin' element={<AdminLayout />} />", tone: "accent" }
    ],
    stats: [
      { label: "Frontend", value: "React + Vite" },
      { label: "Backend", value: "Express + Prisma" }
    ],
    footerStatus: "Currently Working On It · GitHub Active"
  }
};

export const timetableAssistantProject = {
  id: "mca-timetable-assistant",
  name: "MCA Timetable Intelligent Assistant",
  categoryLabel: "Single-Agent AI & Databricks App",
  tagline: "Natural-Language MCA Class Timetable Assistant powered by Databricks & Streamlit",
  tag: "AI Agent Project",
  status: "Completed",
  isInDevelopment: false,
  techStack: ["Python", "Databricks", "Foundation Model API", "Unity Catalog", "Streamlit", "SQL"],
  overview: "Built an AI-powered chatbot during a hands-on workshop that answers natural-language questions about the MCA Department's class timetable. Architected as a single tool-calling agent on Databricks with a Streamlit web interface.",
  role: "AI Agent & Tooling Developer",
  architectureNotes: "Combines a Databricks Foundation Model API client (databricks-gpt-oss-120b) with a safe SELECT-only SQL query tool over Unity Catalog, conversation follow-up memory, conflict detection, and formatted week/break views.",
  highlights: [
    "Single tool-calling AI agent answering natural-language timetable queries",
    "Safe SELECT-only SQL query tool with intent detection & guardrails",
    "Conversation memory resolving follow-up questions across turns",
    "Track filtering for Cloud Computing, Data Science & Cyber Security",
    "Lab session markers, fixed break slots & schedule conflict detection",
    "Interactive Streamlit web interface backed by Databricks Unity Catalog"
  ],
  links: {
    github: "https://github.com/madd021/MCA-Timetable-Intelligent-Assistant",
    isGithubPlaceholder: false,
    demo: "",
    isDemoPlaceholder: false
  },
  blueprint: {
    windowTitle: "MCA-Timetable-Intelligent-Assistant/src",
    lines: [
      { text: "# Single Tool-Calling Agent on Databricks", tone: "muted" },
      { text: "class MCATimetableAgent:", tone: "keyword" },
      { text: "    model = 'databricks-gpt-oss-120b'", tone: "normal" },
      { text: "    catalog = 'workspace.default.mca_timetable'", tone: "normal" },
      { text: "    def answer(self, query, memory):", tone: "fn" },
      { text: "        sql = self.sql_tool.sanitize_and_query(query)", tone: "normal" },
      { text: "        return self.formatter.render_schedule(sql)", tone: "accent" }
    ],
    stats: [
      { label: "Platform", value: "Databricks Apps" },
      { label: "Interface", value: "Streamlit UI" }
    ],
    footerStatus: "Workshop Single-Agent AI Build"
  }
};

export const evAnalysisProject = {
  id: "ev-analysis",
  name: "EV_ANALYSIS",
  categoryLabel: "Data Science & Predictive Modeling",
  tagline: "Electric Vehicle Market EDA & Linear Regression Range Prediction",
  tag: "Data Science",
  status: "Completed",
  isInDevelopment: false,
  techStack: ["Python", "Pandas", "Seaborn", "Matplotlib", "Scikit-learn", "Jupyter Notebook"],
  overview: "Conducted end-to-end data cleaning, exploratory data analysis, and supervised machine learning regression in Python on an electric vehicle dataset (final-data.csv) to analyze EV specifications and predict driving range (Range_Km).",
  role: "Data Analysis & ML Modeling",
  architectureNotes: "Cleaned invalid negative/zero battery, charging, and range entries with median imputation in Pandas, generated univariate/bivariate/pairplot and correlation heatmap visualizations, and trained an 80/20 LinearRegression pipeline evaluated with MSE, MAE, and R² score.",
  highlights: [
    "Data validation filtering negative/zero metrics + median imputation",
    "Univariate Range_Km histogram with KDE & Battery vs Range scatter plot",
    "Multivariate Seaborn pairplot & annotated numeric correlation heatmap",
    "Feature selection across Battery_Capacity_kWh, Charging_Time, Price & Warranty",
    "80/20 train-test split with Scikit-learn LinearRegression modeling",
    "Model evaluation (MSE, MAE, R² Score) & Actual vs Predicted diagnostic plot"
  ],
  links: {
    github: "https://github.com/madd021/EV_ANALYSIS",
    isGithubPlaceholder: false,
    demo: "",
    isDemoPlaceholder: false
  },
  blueprint: {
    windowTitle: "EV_ANALYSIS/Untitled.ipynb",
    lines: [
      { text: "# EV Range Prediction Pipeline", tone: "muted" },
      { text: "X = df[['Battery_Capacity_kWh', 'Charging_Time_Hours',", tone: "keyword" },
      { text: "        'Price_INR', 'Warranty_Years']]", tone: "normal" },
      { text: "y = df['Range_Km']", tone: "normal" },
      { text: "model = LinearRegression().fit(X_train, y_train)", tone: "fn" },
      { text: "y_pred = model.predict(X_test)", tone: "normal" },
      { text: "r2 = r2_score(y_test, y_pred)", tone: "accent" }
    ],
    stats: [
      { label: "EDA Stack", value: "Pandas · Seaborn" },
      { label: "ML Model", value: "LinearRegression" }
    ],
    footerStatus: "Jupyter Notebook · EDA & Regression"
  }
};

export const projects = [
  featuredProject,
  parthProject,
  timetableAssistantProject,
  evAnalysisProject
];

export const experiences = [
  {
    company: "Panchal Technical Engineering Service Private Limited",
    department: "IT / Store & Accounts Department",
    period: "2024 - Present",
    status: "Current",
    type: "Professional Experience",
    location: "Surat, Gujarat",
    summary: "Managing multi-departmental responsibilities spanning IT system coordination, warehouse inventory operations, and foundational commercial accounting processes.",
    responsibilities: [
      { title: "IT Support", desc: "Managing IT-related support tasks, hardware maintenance, and troubleshooting system issues for smooth daily operations." },
      { title: "System Coordination", desc: "Handling system coordination and ensuring seamless communication between technical and administrative units." },
      { title: "Store Operations", desc: "Handling stock-related tasks, physical inventory audits, and daily operational coordination in the store department." },
      { title: "Stock Management", desc: "Assisting in maintaining accurate technical and physical stock records and requisition processes." },
      { title: "Record Maintenance", desc: "Maintaining systematic logs, documentation archives, and technical support records." },
      { title: "Accounting Support", desc: "Hands-on experience in accounts-related operations including bill handling, invoice validation, and basic accounting ledger entries." },
      { title: "Documentation", desc: "Supporting day-to-day administrative documentation, operational reporting, and departmental coordination." }
    ]
  },
  {
    company: "ExtraBTS",
    department: "Frontend Web Development Intern",
    period: "12/12/2025 - 10/01/2026",
    durationHours: "124 Hours",
    status: "Completed",
    type: "Internship",
    location: "Industry Internship",
    summary: "Dedicated 124-hour industry internship focused on frontend web development, practical workflow coordination, and deepening Python & Django architectural understanding.",
    responsibilities: [
      { title: "Frontend Development", desc: "Executed frontend web development tasks, creating structured, user-friendly page components and responsive layouts." },
      { title: "Python & Django Learning", desc: "Deepened practical comprehension of Python programming concepts and Django framework architecture in a production-oriented context." },
      { title: "Website Assistance", desc: "Assisted in website-related development sprints, bug fixing, and operational platform activities." },
      { title: "Professional Workflow", desc: "Gained hands-on exposure to professional development lifecycles, version hygiene, and project milestone tracking." },
      { title: "Technical Coordination", desc: "Enhanced interpersonal communication and technical collaboration within a software team environment." }
    ]
  }
];

export const education = [
  {
    degree: "Master of Computer Applications (MCA) in Data Science",
    institution: "MIT-ADT University",
    subCollege: "MIT College of Management & Computer Application",
    period: "2026 - Present",
    status: "In Progress",
    highlight: "Specializing in Data Science, statistical modeling, machine learning concepts, and advanced computation.",
    isCurrent: true
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "C.K. Pithawalla College of Commerce, Computer Application & Management",
    subCollege: "Veer Narmad South Gujarat University (VNSGU)",
    period: "Graduating Year: 2026",
    scoreLabel: "CGPA",
    scoreValue: "6.06",
    status: "Completed",
    highlight: "Comprehensive foundation in computer applications, programming fundamentals, databases, and software engineering principles.",
    isCurrent: false
  },
  {
    degree: "Higher Secondary Education (12th Commerce)",
    institution: "Shardayatan English Medium School",
    subCollege: "Gujarat State Board of Education (GSEB)",
    period: "Higher Secondary Certificate",
    scoreLabel: "Percentage",
    scoreValue: "72.26%",
    status: "Completed",
    highlight: "Built analytical thinking, commerce fundamentals, and quantitative foundations.",
    isCurrent: false
  },
  {
    degree: "Secondary Education (10th)",
    institution: "Shardayatan English Medium School",
    subCollege: "Gujarat State Board of Education (GSEB)",
    period: "Secondary School Certificate",
    scoreLabel: "Percentage",
    scoreValue: "71.8%",
    status: "Completed",
    highlight: "Strong general academic background in English, mathematics, and foundational science.",
    isCurrent: false
  }
];

export const certifications = [
  {
    id: "cert-django-meta",
    title: "Django Web Framework",
    issuer: "Meta",
    platform: "Coursera",
    category: "Python & Programming",
    categories: ["Python & Programming"],
    completionDate: "Dec 3, 2026",
    skills: ["Django", "Python", "Web Development"],
    credentialId: "K9RVQ13BJPVF",
    certificateFile: `${cleanBase}certificates/django-web-framework.pdf`,
    verificationUrl: "https://coursera.org/verify/K9RVQ13BJPVF",
    type: "Certification",
    status: "Verified"
  },
  {
    id: "cert-power-bi",
    title: "Data Analysis and Visualization with Power BI",
    issuer: "Microsoft",
    platform: "Coursera",
    category: "Data Analytics",
    categories: ["Data Analytics"],
    completionDate: "Dec 2, 2026",
    skills: ["Power BI", "Data Analysis", "Data Visualization"],
    credentialId: "9GWMPSEF6LD0",
    certificateFile: `${cleanBase}certificates/data-analysis-visualization-power-bi.pdf`,
    verificationUrl: "https://coursera.org/verify/9GWMPSEF6LD0",
    type: "Certification",
    status: "Verified"
  },
  {
    id: "cert-python-data",
    title: "Understanding and Visualizing Data with Python",
    issuer: "University of Michigan",
    platform: "Coursera",
    category: "Data Science",
    categories: ["Data Science", "Python & Programming"],
    completionDate: "Nov 22, 2026",
    skills: ["Python", "Data Analysis", "Data Visualization"],
    credentialId: "N8F84T2QDQ8Q",
    certificateFile: `${cleanBase}certificates/understanding-visualizing-data-python.pdf`,
    verificationUrl: "https://coursera.org/verify/N8F84T2QDQ8Q",
    type: "Certification",
    status: "Verified"
  },
  {
    id: "cert-azure-cloud",
    title: "Introduction to Microsoft Azure Cloud Services",
    issuer: "Microsoft",
    platform: "Coursera",
    category: "Cloud & Databricks",
    categories: ["Cloud & Databricks"],
    completionDate: "Nov 20, 2026",
    skills: ["Microsoft Azure", "Cloud Services", "Cloud Computing"],
    credentialId: "KMTFKQ8CAPFK",
    certificateFile: `${cleanBase}certificates/intro-microsoft-azure-cloud-services.pdf`,
    verificationUrl: "https://coursera.org/verify/KMTFKQ8CAPFK",
    type: "Certification",
    status: "Verified"
  },
  {
    id: "cert-computer-networking",
    title: "The Bits and Bytes of Computer Networking",
    issuer: "Google",
    platform: "Coursera",
    category: "Other Technical Skills",
    categories: ["Other Technical Skills"],
    completionDate: "Nov 28, 2026",
    skills: ["Computer Networking", "Network Fundamentals"],
    credentialId: "VC7LPHLUYNAO",
    certificateFile: `${cleanBase}certificates/bits-bytes-computer-networking.pdf`,
    verificationUrl: "https://coursera.org/verify/VC7LPHLUYNAO",
    type: "Certification",
    status: "Verified"
  },
  {
    id: "cert-linkedin-build-gpts",
    title: "Hands-On AI: Build Your Own GPTs",
    issuer: "LinkedIn Learning",
    platform: "",
    category: "Artificial Intelligence",
    categories: ["Artificial Intelligence"],
    completionDate: "Dec 18, 2026",
    skills: ["AI Software Development", "Chatbot Development", "Artificial Intelligence (AI)"],
    credentialId: "1da408ab1892f54f249cdad56b54c83505399ca21ce186eb2eb9d9c4b4ce5a05",
    certificateFile: `${cleanBase}certificates/hands-on-ai-build-your-own-gpts.pdf`,
    verificationUrl: "",
    type: "Certification",
    status: "Verified"
  },
  {
    id: "cert-linkedin-prompt-engineering-ais",
    title: "Prompt Engineering: How to Talk to the AIs",
    issuer: "LinkedIn Learning",
    platform: "",
    category: "Artificial Intelligence",
    categories: ["Artificial Intelligence"],
    completionDate: "Dec 18, 2026",
    skills: ["AI Prompting", "Artificial Intelligence (AI)", "Generative AI"],
    credentialId: "d35b2ea04f9c60e998f2066efe17d14f82aa7f9a3bf7682584fc7f33c7f4f08b",
    certificateFile: `${cleanBase}certificates/prompt-engineering-how-to-talk-to-the-ais.pdf`,
    verificationUrl: "",
    type: "Certification",
    status: "Verified"
  },
  {
    id: "cert-linkedin-prompt-engineering-gemini",
    title: "Prompt Engineering with Gemini",
    issuer: "LinkedIn Learning",
    platform: "",
    category: "Artificial Intelligence",
    categories: ["Artificial Intelligence"],
    completionDate: "Dec 18, 2026",
    skills: ["Prompt Engineering", "Artificial Intelligence (AI)"],
    credentialId: "9681450f60a1a3b9bae90412180555b79d09e2f5c9e76f343892f689dae9076b",
    certificateFile: `${cleanBase}certificates/prompt-engineering-with-gemini.pdf`,
    verificationUrl: "",
    type: "Certification",
    status: "Verified"
  },
  {
    id: "cert-linkedin-decision-making-genai",
    title: "Strengthen Your Decision-Making with Generative AI",
    issuer: "LinkedIn Learning",
    platform: "",
    category: "Artificial Intelligence",
    categories: ["Artificial Intelligence"],
    completionDate: "Dec 18, 2026",
    skills: ["Generative AI Tools", "Artificial Intelligence (AI)", "Decision-Making"],
    credentialId: "827ad7f4d0052ca320cee1e4021bfe4f95c45ac1021aacb16739188c6e7ea9f5",
    certificateFile: `${cleanBase}certificates/strengthen-your-decision-making-with-generative-ai.pdf`,
    verificationUrl: "",
    type: "Certification",
    status: "Verified"
  },
  {
    id: "cert-linkedin-vibe-coding-tailwind",
    title: "Vibe Coding Common Web Patterns into Tailwind CSS",
    issuer: "LinkedIn Learning",
    platform: "",
    category: "Artificial Intelligence",
    categories: ["Artificial Intelligence", "Other Technical Skills"],
    completionDate: "Dec 18, 2026",
    skills: ["AI Software Development", "Tailwind CSS", "Artificial Intelligence (AI)"],
    credentialId: "379cf53896f12bcdcf8e56c50427f87a528ba59c31dee14b32475165c6bbddff",
    certificateFile: `${cleanBase}certificates/vibe-coding-common-web-patterns-tailwind-css.pdf`,
    verificationUrl: "",
    type: "Certification",
    status: "Verified"
  }
];

export const industryCredentials = [
  {
    id: "cred-extrabts",
    title: "Internship Certificate",
    issuer: "ExtraBTS",
    duration: "124 Hours (12/12/2025 - 10/01/2026)",
    field: "Frontend Web Development & Python/Django",
    category: "Other Technical Skills",
    categories: ["Other Technical Skills", "Python & Programming"],
    status: "CV Verified",
    type: "Industry Internship Record",
    certificateFile: "",
    certificateUrl: ""
  },
  {
    id: "cred-panchal",
    title: "Experience Certificate",
    issuer: "Panchal Technical Engineering Service Private Limited",
    duration: "July 2024 - July 2026",
    field: "IT, Store & Accounts Operations",
    category: "Other Technical Skills",
    categories: ["Other Technical Skills"],
    status: "CV Verified",
    type: "Professional Employment Record",
    certificateFile: "",
    certificateUrl: "https://drive.google.com/file/d/1hHXf3L5HWTAmt3PfB7rFv-4Y2jT4zdxx/view?usp=sharing"
  }
];

export const workshops = [
  {
    id: "workshop-mca-timetable-assistant",
    title: "MCA Timetable Intelligent Assistant — Single-Agent AI Project",
    organizer: "",
    participationDate: "October 2026",
    categories: ["Workshops", "Artificial Intelligence", "Cloud & Databricks", "Python & Programming"],
    technologies: [
      "Python",
      "Databricks",
      "Databricks Foundation Model API",
      "Unity Catalog",
      "Streamlit",
      "SQL"
    ],
    description: "Developed as a workshop-based single tool-calling AI agent on Databricks with a Streamlit web interface. Answers natural-language questions about the MCA Department's class timetable using SQL-backed intent detection, track filtering, conflict detection, and conversation memory.",
    githubUrl: "https://github.com/madd021/MCA-Timetable-Intelligent-Assistant",
    demoUrl: "",
    type: "Workshop Project"
  }
];

export const strengths = [
  {
    name: "Quick Learner",
    tagline: "Rapid Adaptability",
    description: "Demonstrated ability to absorb new tools, frameworks, and academic concepts swiftly, transitioning from web development into data science and AI."
  },
  {
    name: "Team Player",
    tagline: "Collaborative Mindset",
    description: "Thrives in cross-functional coordination across technical, operational, and commercial teams in real-world corporate environments."
  },
  {
    name: "Hardworking & Dedicated",
    tagline: "Execution Discipline",
    description: "Consistent commitment to project delivery, maintaining operational logs, and pursuing rigorous postgraduate studies alongside hands-on projects."
  },
  {
    name: "Good Communication Skills",
    tagline: "Trilingual Articulation",
    description: "Clear and effective communication in English, Gujarati, and Hindi across technical discussions and administrative coordination."
  },
  {
    name: "Problem Solving Ability",
    tagline: "Structured Thinking",
    description: "Analytical mindset that tackles backend software bugs, operational bottlenecks, and data problems with logical step-by-step resolution."
  }
];

export const whatIBring = [
  {
    title: "Curiosity",
    description: "An authentic, relentless drive to understand how complex systems and modern AI architectures work under the hood."
  },
  {
    title: "Problem Solving",
    description: "Approaching operational and coding friction with structured analysis, practical debugging, and root-cause solutions."
  },
  {
    title: "Adaptability",
    description: "Proven versatility moving fluidly between backend code, store operations, corporate accounting, and modern data science."
  },
  {
    title: "Technical Learning",
    description: "Active commitment to daily skill expansion, progressing systematically from Python web backends toward RAG and LLM systems."
  },
  {
    title: "Team Collaboration",
    description: "A respectful, dependable colleague who values transparent communication, shared goals, and empathetic teamwork."
  },
  {
    title: "Practical Mindset",
    description: "Focus on building usable, functional software rather than chasing vanity metrics or superficial complexity."
  }
];

export const journeyTimeline = [
  {
    year: "2023",
    milestone: "Commenced BCA Degree",
    institution: "C.K. Pithawalla College",
    detail: "Began formal education in computer applications, programming paradigms, and foundational algorithms."
  },
  {
    year: "2024",
    milestone: "Entered Professional Industry",
    institution: "Panchal Technical Engineering Service Pvt. Ltd.",
    detail: "Began managing real-world IT support, warehouse store operations, and corporate account coordination."
  },
  {
    year: "2025",
    milestone: "Frontend Web Development Internship",
    institution: "ExtraBTS (124 Hours)",
    detail: "Completed intensive industry internship honing frontend architecture, Python programming, and Django workflows."
  },
  {
    year: "2026",
    milestone: "Completed BCA Degree & Built UNIVO",
    institution: "Graduation (CGPA: 6.06)",
    detail: "Graduated with BCA and engineered UNIVO, an interactive Django community platform showcasing full backend architecture."
  },
  {
    year: "2026+",
    milestone: "Enrolled in MCA in Data Science",
    institution: "MIT-ADT University",
    detail: "Advanced to postgraduate specialization focusing on Data Science, statistical computation, and intelligent software."
  },
  {
    year: "NEXT",
    milestone: "AI • Data Science • Intelligent Applications",
    institution: "Aspirational Frontier",
    detail: "Deepening practical capabilities in RAG pipelines, Large Language Models, and intelligent agentic software systems.",
    isNext: true
  }
];

export const languages = [
  { name: "English", proficiency: "Professional Working Proficiency" },
  { name: "Gujarati", proficiency: "Native / Full Professional" },
  { name: "Hindi", proficiency: "Professional Working Proficiency" }
];

export const contactFormConfig = {
  actionUrl: "https://formsubmit.co/madhav.ptl026@gmail.com",
  autoResponseMessage:
    "Thank you for contacting Madhav Patel! Your message has been received along with a copy for your reference, and Madhav will reply promptly."
};
