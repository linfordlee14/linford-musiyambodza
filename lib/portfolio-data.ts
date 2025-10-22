export const personalInfo = {
  name: "Linford Musiyambodza",
  professionalName: "Linford Lee",
  title: "Data Analyst, Cybersecurity Analyst & Web Developer",
  company: "Linfy Tech Solutions",
  role: "Founder & CEO",
  location: "Cape Town, South Africa",
  email: "linfordlee14@gmail.com",
  github: "https://github.com/linfordlee14",
  linkedin: "https://www.linkedin.com/in/linfordlee14",
  devpost: "https://devpost.com/linfordlee14",
  portfolio: "https://linfordlee14.github.io/linford-musiyambodza-portfolio/",
  tagline: "Transforming industries through data, security, and innovation",
  bio: "I thrive on challenges and believe that technology can transform industries and improve lives. Based in Cape Town, I specialize in data analysis, business intelligence, and cybersecurity to help businesses make smarter decisions and secure their digital presence."
};

export const skills = {
  "Data Analysis & BI": [
    "SQL",
    "Python (Pandas, NumPy, Matplotlib, Seaborn)",
    "Excel",
    "Power BI",
    "Tableau",
    "Data Visualization",
    "Business Intelligence",
    "Statistical Analysis"
  ],
  "Web Development": [
    "HTML/CSS",
    "JavaScript",
    "React.js",
    "Next.js",
    "Responsive Design",
    "Frontend Development"
  ],
  "Cybersecurity": [
    "System Security",
    "Threat Detection",
    "Data Protection",
    "Security Analysis",
    "Secure Systems Implementation"
  ],
  "Backend & Cloud": [
    "Node.js",
    "Vercel Serverless Functions",
    "Supabase (PostgreSQL)",
    "Twilio API",
    "RESTful APIs",
    "Git/GitHub",
    "Cloud Deployment"
  ]
};

export const projects = [
  {
    id: "bloodbridge",
    title: "BloodBridge Bot (ThalaLink)",
    category: "Healthcare Technology",
    featured: true,
    shortDescription: "WhatsApp-based blood donation system connecting patients with donors instantly",
    fullDescription: "An AI-powered WhatsApp bot that instantly connects Thalassemia patients with compatible blood donors, automating coordination of 6,000+ monthly blood requests. The system uses NLP for intent recognition and machine learning for donor matching and availability prediction.",
    technologies: ["Node.js", "Vercel", "Supabase", "Twilio WhatsApp API", "BERT NLP", "Random Forest ML"],
    features: [
      "Donor registration via WhatsApp commands",
      "AI-powered blood type and location matching",
      "Real-time emergency request routing",
      "Gamification with leaderboards and badges",
      "Predictive donor availability scoring using Random Forest",
      "Multilingual NLP with fine-tuned BERT model"
    ],
    impact: "Transforms chaotic manual coordination into efficient AI-powered matching, potentially saving lives through faster donor connections and addressing 6,000+ monthly blood requests",
    github: "https://github.com/thalalink-org/api",
    demo: "https://www.youtube.com/watch?v=yvqKAs9MNRY",
    image: "/images/projects/bloodbridge.jpg",
    tags: ["Healthcare", "AI/ML", "WhatsApp Bot", "Social Impact", "NLP"]
  },
  {
    id: "echo-location",
    title: "Echo Location",
    category: "Conservation Technology",
    featured: true,
    shortDescription: "AI-powered wildlife identification with conservation gamification",
    fullDescription: "Google AI Studio Multimodal Challenge submission that transforms wildlife identification into an interactive conservation quest. Users become 'Eco-Scouts' earning badges and completing real-world environmental missions powered by Google's Gemini 2.5 models.",
    collaboration: "Collaborative project with William Henry King",
    technologies: ["Google Gemini 2.5 Pro", "Google Gemini Flash", "Multimodal AI", "React", "Cloud Run"],
    features: [
      "Multimodal analysis (photos, videos, audio clips)",
      "AI-generated comprehensive conservation field reports",
      "Gamified learning with levels, badges, and achievements",
      "Real-world Field Missions for environmental action",
      "Habitat-based geolocation simulation",
      "Ecosystem collections and species identification"
    ],
    impact: "Bridges digital and real-world conservation action, making environmental education engaging and actionable for users of all ages",
    liveDemo: "https://echo-location-849419792496.us-west1.run.app/",
    image: "/images/projects/echo-location.jpg",
    tags: ["Conservation", "AI/ML", "Gamification", "Google AI Challenge", "Multimodal AI"]
  },
  {
    id: "portfolio",
    title: "Personal Portfolio Website",
    category: "Web Development",
    featured: false,
    shortDescription: "Modern portfolio showcasing data analysis and cybersecurity expertise",
    fullDescription: "Professional portfolio website built with Next.js, React, Shadcn UI, Framer Motion, and Tailwind CSS. Features smooth animations, dark mode, and responsive design.",
    technologies: ["Next.js 15", "React", "TypeScript", "Shadcn UI", "Framer Motion", "Tailwind CSS"],
    features: [
      "Responsive design for all devices",
      "Dark mode with system preference detection",
      "Smooth scroll animations",
      "Contact form integration",
      "SEO optimized",
      "Performance optimized"
    ],
    impact: "Professional online presence showcasing skills and projects to potential clients and employers",
    github: "https://github.com/linfordlee14/linford-musiyambodza-portfolio",
    liveDemo: "https://linfordlee14.github.io/linford-musiyambodza-portfolio/",
    image: "/images/projects/portfolio.jpg",
    tags: ["Web Development", "Next.js", "Portfolio", "Frontend"]
  }
];

export const experience = [
  {
    title: "Founder & CEO",
    company: "Linfy Tech Solutions",
    location: "Cape Town, South Africa",
    period: "Present",
    current: true,
    description: "IT consulting firm providing web development, cybersecurity, and data analytics services to help businesses make smarter decisions and secure their digital presence.",
    achievements: [
      "Founded and established Linfy Tech Solutions as a comprehensive IT consulting firm",
      "Delivered web development, cybersecurity, and data analytics services to multiple clients",
      "Built innovative healthcare and conservation technology solutions",
      "Participated in multiple hackathons with successful project submissions",
      "Developed AI-powered solutions for real-world challenges"
    ],
    technologies: ["Web Development", "Data Analytics", "Cybersecurity", "IT Consulting", "Business Intelligence"]
  },
  {
    title: "Data Science Programme",
    company: "ALX Africa",
    partner: "Explore AI Academy",
    location: "Remote",
    period: "Completed",
    current: false,
    description: "Intensive data science training program covering data analytics, business intelligence, visualization, and cloud computing.",
    achievements: [
      "Completed comprehensive data science curriculum",
      "Mastered SQL, Python, Power BI, and Tableau",
      "Developed expertise in data analysis and visualization",
      "Gained proficiency in cloud computing platforms",
      "Built business intelligence solutions and analytical dashboards",
      "Applied statistical analysis and data-driven decision making"
    ],
    technologies: ["SQL", "Python", "Power BI", "Tableau", "Cloud Computing", "Business Intelligence", "Data Visualization"]
  }
];

export const achievements = [
  {
    title: "DevPost Level 3",
    description: "Achieved by submitting 3+ eligible projects to separate hackathons, demonstrating consistent innovation and problem-solving abilities",
    icon: "🏆",
    date: "2025"
  },
  {
    title: "Google AI Studio Multimodal Challenge",
    description: "Participant with Echo Location project submission, showcasing expertise in multimodal AI and conservation technology",
    icon: "🤖",
    date: "2025"
  },
  {
    title: "Healthcare Innovation",
    description: "BloodBridge Bot addressing real-world blood donation coordination challenges and potentially saving lives",
    icon: "🩸",
    date: "2025"
  },
  {
    title: "ALX Africa Graduate",
    description: "Successfully completed the intensive Data Science Programme with Explore AI Academy",
    icon: "🎓",
    date: "2024-2025"
  }
];

export const services = [
  {
    title: "Data Analytics",
    description: "Transform raw data into actionable insights with advanced analytics, visualization, and business intelligence solutions.",
    icon: "📊",
    services: [
      "Data Analysis & Visualization",
      "Business Intelligence Dashboards",
      "Statistical Analysis",
      "Power BI & Tableau Solutions",
      "SQL Database Management",
      "Python Data Processing"
    ]
  },
  {
    title: "Cybersecurity",
    description: "Protect your digital assets with comprehensive security analysis, threat detection, and data protection strategies.",
    icon: "🔒",
    services: [
      "Security Analysis & Audits",
      "Threat Detection Systems",
      "Data Protection Solutions",
      "System Security Implementation",
      "Security Best Practices Consulting",
      "Incident Response Planning"
    ]
  },
  {
    title: "Web Development",
    description: "Build modern, responsive websites and web applications using cutting-edge technologies and best practices.",
    icon: "💻",
    services: [
      "Full-Stack Web Development",
      "React & Next.js Applications",
      "Responsive Design",
      "API Integration",
      "Cloud Deployment",
      "Performance Optimization"
    ]
  },
  {
    title: "IT Consulting",
    description: "Strategic technology consulting to help businesses leverage technology for growth and transformation.",
    icon: "🚀",
    services: [
      "Technology Strategy",
      "Digital Transformation",
      "System Architecture",
      "Technical Project Management",
      "Business Process Optimization",
      "Technology Training"
    ]
  }
];
