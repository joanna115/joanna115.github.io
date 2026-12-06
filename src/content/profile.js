// ─────────────────────────────────────────────────────────────
//  All of Joanna's portfolio content lives here.
//  Edit this file to update the site — no component changes needed.
// ─────────────────────────────────────────────────────────────

// Prefixes files in /public with the site's base path (needed on GitHub Pages).
const asset = (path) => `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${path}`;

export const profile = {
  firstName: "Joanna",
  middleName: "Joseph",
  lastName: "Geara",
  title: "Business – Marketing Student",
  program: "Bachelor of Business – Marketing, Notre Dame University",
  tagline:
    "I turn client conversations into campaigns that people actually remember.",
  location: "Jbeil, Lebanon",
  phone: "+961 81 517 618",
  phoneHref: "tel:+96181517618",
  email: "joannajeara000@gmail.com",
  linkedin: "linkedin.com/in/joanna-geara",
  linkedinHref: "https://www.linkedin.com/in/joanna-geara",
  cvHref: asset("/docs/joanna-geara-cv.docx"),
  // Currently a still from her video intro — swap for a proper photo when available.
  headshot: asset("/media/joanna-headshot.jpg"),
  status: "Open to marketing internships · Summer 2027",
};

export const sections = [
  { id: "summary", num: "01", label: "Summary & Video Intro", short: "About" },
  { id: "cv", num: "02", label: "Curriculum Vitae", short: "CV" },
  { id: "skills", num: "03", label: "Skills & How I Built Them", short: "Skills" },
  { id: "cover-letter", num: "04", label: "Sample Cover Letter", short: "Letter" },
  { id: "work-based-learning", num: "05", label: "Work-Based Learning", short: "Shadowing" },
  { id: "reflection", num: "06", label: "Self-Reflection Report", short: "Reflection" },
  { id: "coursework", num: "07", label: "ENL 231 · Sample Coursework", short: "ENL 231" },
  { id: "development-plan", num: "08", label: "Professional Development Plan", short: "Plan" },
  { id: "certifications", num: "09", label: "Certifications & Languages", short: "Certs" },
  { id: "contact", num: "10", label: "Contact & References", short: "Contact" },
];

export const summary = {
  lead:
    "Business – Marketing student at Notre Dame University seeking a Marketing Internship, with hands-on experience in customer service, sales support and front-desk administration.",
  body: [
    "I am skilled in client communication, tracking and reporting sales data, and presenting products effectively. My strongest interests are marketing campaign planning, market research, competitor analysis, digital and social media marketing, content creation and brand development.",
    "My goal is to become a Luxury Marketing Assistant at a premium brand. Selling fine jewelry showed me how much presentation and trust matter, and job shadowing at a Dubai-based paid media agency showed me how campaigns are planned, budgeted and measured.",
  ],
  stats: [
    { value: "2", label: "client-facing roles" },
    { value: "3", label: "languages spoken" },
    { value: "1", label: "agency job shadow" },
    { value: "'28", label: "NDU graduating class" },
  ],
};

export const videoIntro = {
  src: asset("/media/joanna-intro.mp4"),
  poster: asset("/media/joanna-intro-poster.jpg"),
  duration: "0:36",
  title: "My 36-second video introduction",
  tags: ["Sales", "Customer service", "Communication", "Teamwork", "Digital marketing", "Content creation"],
  transcript: [
    "Hello, I'm Joanna Geara, a Business Marketing student at Notre Dame University, passionate about social media and content creation.",
    "My experience in sales and customer service has strengthened my communication, teamwork, and organizational skills.",
    "Combined with my knowledge of digital marketing and content creation, these skills align with the Social Media and Content Coordinator position at Two Media Group.",
    "I would welcome the opportunity to discuss my qualifications in an interview. Thank you for your time and consideration.",
  ],
};

export const education = [
  {
    degree: "Bachelor of Business – Marketing",
    school: "Notre Dame University",
    place: "Zouk Mosbeh, Lebanon",
    dates: "Sep 2024 – Expected Spring 2028",
    note: "Coursework in consumer behavior and market analysis.",
  },
  {
    degree: "Lebanese Baccalaureate II – Life Sciences",
    school: "Monsef International School",
    place: "Monsef, Lebanon",
    dates: "Sep 2021 – Jun 2024",
  },
];

export const experience = [
  {
    role: "Receptionist",
    company: "Fitness Gate Gym",
    dates: "Jun 2026 – Present",
    current: true,
    color: "mint",
    bullets: [
      "Welcome members and visitors and respond to phone and in-person inquiries, communicating clearly with clients and internal team members.",
      "Manage bookings and membership requests and follow up on customer inquiries, supporting client engagement and a positive customer experience.",
      "Process customer payments and maintain accurate front-desk records, completing daily tasks with attention to detail.",
      "Handle multiple tasks in a fast-paced environment while keeping a welcoming, professional atmosphere.",
    ],
  },
  {
    role: "Sales / Cashier",
    company: "Elie Saliba Jewelry",
    dates: "Apr 2025 – Jun 2025",
    color: "butter",
    bullets: [
      "Welcomed customers and provided personalized product guidance, gaining firsthand market insight into customer preferences, needs and budgets.",
      "Explained product features, answered questions and supported sales conversations and follow-up so clients could compare options and make informed decisions.",
      "Processed cash and card transactions accurately and prepared daily sales reports, tracking sales performance with data-based reporting.",
      "Arranged product displays and maintained visual merchandising standards, presenting new arrivals and best-sellers in a way that supported promotion and brand image.",
    ],
  },
];

// Skills list with an examination of how each one was developed and applied.
export const skillStories = [
  {
    skill: "Client Communication",
    color: "bubble",
    developed: "Fitness Gate Gym",
    how: "Answering phone and in-person inquiries every day taught me to listen first, then give clear and friendly answers.",
    applied: "At Elie Saliba Jewelry I used the same approach in sales conversations, and at House of Performance I watched how an agency runs a client call to understand goals.",
  },
  {
    skill: "Sales Reporting & Data",
    color: "butter",
    developed: "Elie Saliba Jewelry",
    how: "I prepared daily sales reports and tracked which products sold best.",
    applied: "I now use Excel to organize data and build simple reports. At the agency, I saw how campaign data from ads managers and Google Analytics drives decisions.",
  },
  {
    skill: "Visual Brand Presentation",
    color: "lilac",
    developed: "Elie Saliba Jewelry",
    how: "I arranged product displays and kept visual merchandising standards for new arrivals and best-sellers.",
    applied: "I bring the same eye to content creation and social media, where presentation shapes how a brand is perceived, especially for luxury brands.",
  },
  {
    skill: "Market & Customer Insight",
    color: "mint",
    developed: "Jewelry sales + NDU coursework",
    how: "Guiding customers showed me how preferences, needs and budgets drive real purchase decisions.",
    applied: "My consumer behavior and market analysis courses gave me frameworks for market research and competitor tracking.",
  },
  {
    skill: "Media Planning (Intro)",
    color: "peach",
    developed: "House of Performance job shadow",
    how: "I was taken through how a client brief becomes a basic media plan with a budget split across platforms.",
    applied: "I am building on it through the Google Analytics and Social Media Marketing certificates in my development plan, and through an internship.",
  },
  {
    skill: "Multitasking Under Pressure",
    color: "blush",
    developed: "Fitness Gate Gym",
    how: "I handle bookings, payments, calls and walk-ins at the same time without losing the warm front-desk feel.",
    applied: "Agencies work to tight client deadlines, and this experience prepared me for that pace.",
  },
];

export const technicalSkills = [
  "Microsoft Word",
  "Microsoft Excel",
  "Microsoft PowerPoint",
  "Basic Data Analysis",
  "Sales Reporting",
  "Digital Marketing Tools (basic)",
  "Social Media Platforms (basic)",
  "Content Creation",
  "Market Research",
  "Competitor Analysis",
  "Marketing Campaign Planning",
  "Point-of-Sale (POS) Systems",
];

export const professionalSkills = [
  "Verbal Communication",
  "Written Communication",
  "Customer Service",
  "Customer Engagement",
  "Sales Support",
  "Teamwork",
  "Organization",
  "Attention to Detail",
  "Multitasking in Fast-Paced Environments",
];

export const coverLetter = {
  to: "Hiring Manager",
  company: "Jean El Khoury Development",
  role: "Marketing Intern",
  paragraphs: [
    "I am applying for the position of Marketing Intern at Jean El Khoury Development, as advertised on LinkedIn. The position fits very well with my experience and career interests.",
    "My academic background in Marketing, including coursework in consumer behavior and market analysis, has prepared me well for this role. Through my studies, I have gained hands-on experience in market research, competitor tracking and digital content creation. I am comfortable using Microsoft Office (Word, Excel, PowerPoint) and basic data analysis tools to prepare reports and performance presentations.",
    "Alongside my studies, I have worked in client-facing roles. At Elie Saliba Jewelry, I guided customers, prepared daily sales reports and arranged product displays that supported the brand's image. At Fitness Gate Gym, I manage bookings, follow up on client inquiries and keep accurate records in a fast-paced environment. Most recently, I job shadowed the founder of House of Performance, a Dubai-based paid media agency, where I saw how a client brief becomes a media plan. This experience has prepared me to support your team with marketing campaigns, promotional events and client outreach, as described in the job description.",
    "I am pursuing a degree in Marketing and am fluent in English, Arabic and French. I have strong communication skills and a keen eye for visual brand presentation and social media management.",
    "My enclosed resume provides more details on my qualifications. I would be happy to come in for an interview to discuss my skills and interests further. Thank you for your time and consideration.",
  ],
  signoff: "Sincerely,",
};

export const shadowing = {
  company: "House of Performance (HoP)",
  companyNote: "A Dubai-based paid media agency serving brands across the MENA region.",
  date: "Friday, 27 November 2026",
  duration: "One day · 4–6 hours",
  departments: "Media Planning & Client Servicing",
  host: "Mr. Bacel Alhashem",
  hostTitle: "Founder & Managing Partner",
  tools: ["Meta Ads Manager", "TikTok Ads Manager", "Google Analytics", "Microsoft Excel", "Claude (AI assistant)"],
  log: [
    { activity: "Client call", learned: "How an agency communicates with clients and understands their goals and objectives." },
    { activity: "Building a basic media plan from a client brief", learned: "How to structure a media plan and split a budget across digital platforms." },
    { activity: "Campaign setup", learned: "The steps involved in setting up an advertising campaign." },
    { activity: "Checking campaigns on Meta & TikTok Ads Manager", learned: "How to read campaign results in the ads managers." },
    { activity: "Analysing website data on Google Analytics", learned: "How website traffic and visitor behaviour are tracked." },
    { activity: "Use of Excel and AI tools in daily work", learned: "How technology and AI support reporting, analysis and planning." },
    { activity: "Managing and delegating tasks to staff", learned: "How a manager delegates work and gives clear direction to a team." },
  ],
  interview: [
    { q: "What matters most for someone starting out?", a: "Basic marketing knowledge is enough to enter the field. What matters most is confidence and communication; most operational skills are taught on the job." },
    { q: "What do employers look for in young job seekers?", a: "Great English, critical and logical thinking, quick thinking and adaptability." },
    { q: "How has technology changed the career?", a: "AI has transformed the work: content creation, automated reports and strategy, optimization of social ads, and finding gaps that people usually miss." },
    { q: "What internships should I look for?", a: "Paid media internships, where you learn media planning and client management." },
  ],
  supervisorQuote:
    "Joanna showed high awareness and eagerness to learn. She has excellent communication skills, which is what any employer looks for in a new hire. She would make an excellent intern at House of Performance.",
};

export const reflection = {
  title: "How Work Shaped My Path into Marketing",
  intro:
    "Before I started working, marketing was a subject I enjoyed in class. My jobs, my day of job shadowing and the conversations I had with professionals have turned it into a career I can picture clearly. This reflection explains how each experience developed my skills, added to my body of work experience, and shaped the decisions I am making about my future.",
  parts: [
    {
      heading: "Learning the customer at Elie Saliba Jewelry",
      text: [
        "My first real exposure to marketing came from behind a jewelry counter. As a sales associate and cashier, I welcomed customers, helped them compare pieces and explained product features. Every conversation showed me something about consumer behavior: how budget, occasion and personal taste shape a buying decision, and how much trust matters when a product is expensive and emotional.",
        "I also prepared daily sales reports, which showed me that good selling is backed by data. I could see which pieces sold best and which displays drew attention. Arranging displays and keeping visual merchandising standards taught me that presentation is part of the product. It was the first time I connected what I was learning in my marketing courses with what actually happens in a store.",
      ],
    },
    {
      heading: "Building communication at Fitness Gate Gym",
      text: [
        "As a receptionist, I am the first person members and visitors meet. I answer calls and in-person inquiries, manage bookings and memberships, process payments and keep the front-desk records accurate. The pace is fast, and I have learned to handle several tasks at once while staying warm and professional.",
        "This role strengthened the skill every professional I have spoken to calls the most important: communication. Following up with members taught me that keeping a client is as important as winning one, which is the logic behind client servicing in an agency.",
      ],
    },
    {
      heading: "Observing communication at Moulin D'Or",
      text: [
        "For my ENL 231 workplace observation, I spent about an hour with two classmates at the Moulin D'Or branch in Zouk Mosbeh, a bakery that has grown into a full food store with a butchery, dairy section and restaurant. We counted 33 employees, each with a clear role, from oven workers and bread servers to cashiers, waiters and a floor supervisor.",
        "What stood out to me was how much the store depends on communication and teamwork between sections, and how employees rotate between tasks: the cashier on one visit was the bread server on the next. It showed me that adaptability is a real workplace skill, and that good customer service is something a whole team delivers together. Our report received a grade of 95.",
      ],
    },
    {
      heading: "Seeing an agency from the inside: job shadowing at House of Performance",
      text: [
        "On 27 November 2026, I spent a day shadowing Mr. Bacel Alhashem, Founder and Managing Partner of House of Performance, a Dubai-based paid media agency. I observed a client call, the setup of an advertising campaign, and how the team checks performance on Meta Ads Manager, TikTok Ads Manager and Google Analytics. I was also taken through how the agency builds a basic media plan from a client brief, deciding how a budget is split across platforms to deliver business results.",
        "My informational interview with Mr. Alhashem was just as valuable. He studied Finance at LAU and spent eight years at Publicis in Dubai before founding his own agency, which showed me that a marketing career can grow from many starting points. He told me that confidence and communication matter more than technical knowledge at the start, that employers look for strong English, logical thinking and adaptability, and that AI is changing how content, reporting and ad optimization are done.",
      ],
    },
    {
      heading: "How these experiences shaped my career choices",
      text: [
        "Together, these experiences confirmed that I chose the right major. Retail taught me the customer, reception taught me communication, the observation taught me how teams work together, and the job shadow showed me how brands are marketed and measured behind the scenes. Working with fine jewelry, where presentation, storytelling and trust drive every sale, is what drew me to luxury marketing, and my long-term goal is to become a Luxury Marketing Assistant at a premium brand within a year of graduating.",
        "Based on this, I have made clear decisions. I will complete free certificates in Google Analytics and Social Media Marketing, look for an internship in high-end retail, boutique marketing, event planning or paid media, where House of Performance has welcomed me to apply, and build a portfolio of mock social media posts, mood boards and campaign ideas for luxury brands. I will also keep in touch with Mr. Alhashem and keep growing my network on LinkedIn.",
      ],
    },
  ],
  conclusion:
    "My work-based learning has given me more than experience on a CV. It has given me direction. I now know what kind of marketer I want to become, which skills I already bring, and which I still need to build. I am ready to take the next step as a marketing intern.",
};

export const enl231 = {
  course: "ENL 231",
  intro:
    "In ENL 231, I learned how to present myself professionally by writing a clear CV, preparing a video résumé and practicing for a job interview. I also learned how to connect my skills and experience to a job description and explain why I would be a good fit. These activities helped me feel more confident when applying for jobs.",
  builtHere: [
    { label: "My CV", href: "#cv" },
    { label: "Video résumé", href: "#intro" },
    { label: "Cover letter", href: "#cover-letter" },
    { label: "Professional development plan", href: "#development-plan" },
  ],
  observation: {
    assignment: "Assignment 2.16",
    title: "Observing Communication in the Workplace",
    place: "Moulin D'Or · Zouk Mosbeh branch",
    date: "15 October 2026 · about 60 minutes",
    team: "Group work with Marc Bourgi and Mikael Khalife",
    grade: "95",
    facts: [
      { k: "Employees observed", v: "33" },
      { k: "Industry", v: "Bakery & food retail" },
      { k: "Main customers", v: "Locals & NDU students" },
    ],
    skills: ["Communication", "Teamwork", "Time management", "Organization", "Attention to detail", "Leadership", "Technical skills"],
    insights: [
      "Employees rotate between sections (the cashier one visit was the bread server the next), building adaptability and confidence.",
      "Staff from different departments coordinate constantly so customers can buy everything in one place.",
      "The floor supervisor tracks performance and supports the team across sections.",
    ],
    pages: [
      { src: asset("/media/coursework/observation-1.jpg"), alt: "Observation form page 1: overview and company details" },
      { src: asset("/media/coursework/observation-2.jpg"), alt: "Observation form page 2: tasks and skills observed" },
      { src: asset("/media/coursework/observation-3.jpg"), alt: "Observation form page 3: equipment, devices and workplace safety" },
      { src: asset("/media/coursework/observation-4.jpg"), alt: "Observation form page 4: working hours, employee interaction and customers" },
      { src: asset("/media/coursework/observation-5.jpg"), alt: "Observation form page 5: dress code, workplace energy and grade" },
    ],
  },
  bigFive: {
    title: "Big Five Personality Test",
    source: "bigfive-test.com",
    traits: [
      { name: "Extraversion", score: 82, note: "Energized by people and conversation" },
      { name: "Neuroticism", score: 79, note: "How strongly I react to stress and emotion" },
      { name: "Conscientiousness", score: 74, note: "Organized, dependable and goal-driven" },
      { name: "Agreeableness", score: 69, note: "Cooperative, warm and considerate" },
      { name: "Openness to Experience", score: 68, note: "Curious and open to new ideas" },
    ],
    max: 120,
    takeaway:
      "My highest score is Extraversion, which fits the client-facing work I enjoy most: sales, customer service and marketing.",
  },
  learningStyle: {
    title: "My learning style: Kinesthetic",
    image: asset("/media/coursework/kinesthetic-learner.jpg"),
    alt: "Poster titled 'I am a Kinesthetic Learner' showing Joanna at a desk surrounded by sticky notes about how she learns",
    quote: "I learn best when I can do, move and experience it.",
    skills: ["Hands-on learning", "Problem solving", "Adaptability", "Teamwork", "Perseverance"],
    takeaway:
      "This is why work-based learning has taught me so much: selling, front-desk work, workplace observation and job shadowing all let me learn by doing.",
  },
};

export const devPlan = {
  assignment: "Assignment 1.8 · ENL 231",
  date: "24 September 2026",
  goal: "Land an entry-level role as a Luxury Marketing Assistant at a premium brand within one year after graduation.",
  goals: [
    {
      label: "Short-term goal 1",
      title: "Learn the luxury industry",
      when: "Within 6 months",
      steps: [
        "Learn how luxury brands use social media, storytelling and VIP events.",
        "Complete free basic certificates in Google Analytics and Social Media Marketing.",
      ],
      resources: ["Free online courses (Google, HubSpot)", "Luxury news sites like Business of Fashion"],
    },
    {
      label: "Short-term goal 2",
      title: "Get real-world experience",
      when: "By graduation",
      steps: [
        "Get a part-time job or internship in high-end retail, local boutique marketing or event planning.",
        "Build a simple portfolio showing mock social media posts, mood boards or campaign ideas for luxury brands.",
      ],
      resources: ["Internship websites (Simplicity, LinkedIn)", "Canva for portfolio creation"],
    },
    {
      label: "Short-term goal 3",
      title: "Apply & network",
      when: "Within a year after graduation",
      steps: [
        "Set up a clean LinkedIn profile and connect with people working in entry-level luxury roles.",
        "Apply for entry-level jobs (Assistant, Coordinator or Junior Specialist) and practice interviewing.",
      ],
      resources: ["LinkedIn", "NDU career support center"],
    },
  ],
  progress: [
    "High-end retail experience selling fine jewelry at Elie Saliba Jewelry.",
    "Job shadowed the founder of a paid media agency and was invited to apply for an internship.",
    "Recorded a video résumé and practiced interviewing in ENL 231.",
    "Built this portfolio and set up my professional LinkedIn profile.",
  ],
  worksheet: [
    { src: asset("/media/coursework/pdp-1.jpg"), alt: "Professional development plan worksheet, page 1" },
    { src: asset("/media/coursework/pdp-2.jpg"), alt: "Professional development plan worksheet, page 2" },
  ],
};

export const certifications = [
  { title: "Preparing Yourself for Change", issuer: "LinkedIn Learning · Nammiskills / Forward MENA" },
  { title: "Persuading Others", issuer: "LinkedIn Learning · Nammiskills / Forward MENA" },
];

export const languages = [
  { name: "Arabic", level: "Native", pct: 100 },
  { name: "English", level: "Fluent", pct: 92 },
  { name: "French", level: "Fluent", pct: 88 },
];

export const references = [
  {
    name: "Mr. Bacel Alhashem",
    title: "Founder & Managing Partner",
    company: "House of Performance, Dubai, UAE",
    email: "hello@house-of-performance.com",
    note: "Job shadowing supervisor · phone available on request",
  },
];
