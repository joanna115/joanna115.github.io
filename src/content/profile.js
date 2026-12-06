// ─────────────────────────────────────────────────────────────
//  All of Joanna's portfolio content lives here.
//  Every text below is taken from Joanna's own documents; each block
//  names its source. Edit this file to update the site.
// ─────────────────────────────────────────────────────────────

// Prefixes files in /public with the site's base path (needed on GitHub Pages).
const asset = (path) => `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${path}`;

// Source: CV header + ENL 231 contact info message
export const profile = {
  firstName: "Joanna",
  middleName: "Joseph",
  lastName: "Geara",
  title: "Business – Marketing Student",
  program: "Bachelor of Business – Marketing, Notre Dame University",
  location: "Jbeil, Lebanon",
  phone: "+961 81 517 618",
  phoneHref: "tel:+96181517618",
  email: "joannajeara000@gmail.com",
  linkedin: "linkedin.com/in/joanna-geara",
  linkedinHref: "https://www.linkedin.com/in/joanna-geara",
  cvHref: asset("/docs/joanna-geara-cv.docx"),
  // Still frame from her video résumé — swap for a proper photo when available.
  headshot: asset("/media/joanna-headshot.jpg"),
  // Source: CV professional summary ("seeking a Marketing Internship")
  status: "Seeking a Marketing Internship",
  // Source: video résumé, opening line
  hello:
    "Hello, I'm Joanna Geara, a Business Marketing student at Notre Dame University, passionate about social media and content creation.",
};

export const sections = [
  { id: "summary", num: "01", label: "Professional Summary & Video Résumé", short: "About" },
  { id: "cv", num: "02", label: "Curriculum Vitae", short: "CV" },
  { id: "skills", num: "03", label: "Skills", short: "Skills" },
  { id: "cover-letter", num: "04", label: "Cover Letter", short: "Letter" },
  { id: "work-based-learning", num: "05", label: "Job Shadowing", short: "Shadowing" },
  { id: "reflection", num: "06", label: "Work-Based Learning Reflection", short: "Reflection" },
  { id: "coursework", num: "07", label: "ENL 231 · Sample Coursework", short: "ENL 231" },
  { id: "development-plan", num: "08", label: "Professional Development Plan", short: "Plan" },
  { id: "certifications", num: "09", label: "Certifications & Languages", short: "Certs" },
  { id: "contact", num: "10", label: "Contact & References", short: "Contact" },
];

// Source: CV professional summary (verbatim) + Assignment 1.8 long-term goal
export const summary = {
  lead:
    "Business–Marketing student at Notre Dame University seeking a Marketing Internship, with hands-on experience in customer service, sales support, and front-desk administration.",
  body: [
    "Skilled in client communication, tracking and reporting sales data, and presenting products effectively, with a strong interest in marketing campaign planning, market research, competitor analysis, digital and social media marketing, content creation, and brand development.",
    "Proficient in English and Arabic with solid written and verbal communication, organization, attention to detail, and comfort with Microsoft Office (Word, Excel, PowerPoint).",
  ],
  goal: "Land an entry-level role as a Luxury Marketing Assistant at a premium brand within one year after graduation.",
  // Counts taken from the CV
  stats: [
    { value: "2", label: "work experiences" },
    { value: "3", label: "languages" },
    { value: "1", label: "job shadowing" },
    { value: "2028", label: "expected graduation" },
  ],
};

// Source: video résumé (transcript typed from its captions)
export const videoIntro = {
  src: asset("/media/joanna-intro.mp4"),
  poster: asset("/media/joanna-intro-poster.jpg"),
  duration: "0:36",
  title: "Video résumé",
  tags: ["Sales", "Customer service", "Communication", "Teamwork", "Organization", "Digital marketing", "Content creation"],
  transcript: [
    "Hello, I'm Joanna Geara, a Business Marketing student at Notre Dame University, passionate about social media and content creation.",
    "My experience in sales and customer service has strengthened my communication, teamwork, and organizational skills.",
    "Combined with my knowledge of digital marketing and content creation, these skills align with the Social Media and Content Coordinator position at Two Media Group.",
    "I would welcome the opportunity to discuss my qualifications in an interview. Thank you for your time and consideration.",
  ],
};

// Source: CV education (+ coursework line from cover letter)
export const education = [
  {
    degree: "Bachelor of Business – Marketing",
    school: "Notre Dame University",
    place: "Zouk Mosbeh, Lebanon",
    dates: "September 2024 – Expected Graduation: Spring 2028",
    note: "Coursework in consumer behavior and market analysis.",
  },
  {
    degree: "Lebanese Baccalaureate II – Life Sciences",
    school: "Monsef International School",
    place: "Monsef, Lebanon",
    dates: "September 2021 – June 2024",
  },
];

// Source: CV work experience (verbatim)
export const experience = [
  {
    role: "Receptionist",
    company: "Fitness Gate Gym",
    dates: "June 2026 – Present",
    current: true,
    color: "mint",
    bullets: [
      "Welcome members and visitors and respond to phone and in-person inquiries, applying strong communication and customer service skills when interacting with clients and internal team members.",
      "Manage bookings and membership requests and follow up on customer inquiries, supporting client engagement and positive customer experience while working closely with the team.",
      "Process customer payments and maintain accurate front-desk records, ensuring accurate tracking of information and efficient completion of daily tasks with attention to detail.",
      "Manage multiple tasks in a fast-paced environment while maintaining a welcoming, professional atmosphere through warm customer engagement and clear communication.",
    ],
  },
  {
    role: "Sales / Cashier",
    company: "Elie Saliba Jewelry",
    dates: "April 2025 – June 2025",
    color: "butter",
    bullets: [
      "Welcomed customers and provided personalized product guidance, gaining firsthand market insight into customer preferences, needs, and budgets.",
      "Explained product features, answered questions, and supported sales conversations and customer follow-up to help clients compare options and make informed purchasing decisions.",
      "Processed cash and card transactions accurately and prepared daily sales reports, tracking sales performance and supporting accurate, data-based reporting.",
      "Arranged product displays and maintained visual merchandising standards, presenting new arrivals and best-selling products in an appealing manner that supported product promotion and brand image.",
    ],
  },
];

// Skills list with where each was developed/applied.
// Every quote is copied from the named document.
export const skillStories = [
  {
    skill: "Client Communication",
    color: "bubble",
    evidence: [
      { source: "Fitness Gate Gym · CV", text: "Welcome members and visitors and respond to phone and in-person inquiries, applying strong communication and customer service skills." },
      { source: "Elie Saliba Jewelry · CV", text: "Explained product features, answered questions, and supported sales conversations and customer follow-up." },
    ],
  },
  {
    skill: "Sales Reporting",
    color: "butter",
    evidence: [
      { source: "Elie Saliba Jewelry · CV", text: "Prepared daily sales reports, tracking sales performance and supporting accurate, data-based reporting." },
      { source: "Fitness Gate Gym · CV", text: "Maintain accurate front-desk records, ensuring accurate tracking of information." },
    ],
  },
  {
    skill: "Visual Brand Presentation",
    color: "lilac",
    evidence: [
      { source: "Elie Saliba Jewelry · CV", text: "Arranged product displays and maintained visual merchandising standards, presenting new arrivals and best-selling products in an appealing manner." },
    ],
  },
  {
    skill: "Market Research & Customer Insight",
    color: "mint",
    evidence: [
      { source: "Elie Saliba Jewelry · CV", text: "Gaining firsthand market insight into customer preferences, needs, and budgets." },
      { source: "NDU studies · Cover letter", text: "Through my studies, I have gained hands-on experience in market research, competitor tracking, and digital content creation." },
    ],
  },
  {
    skill: "Media Planning",
    color: "peach",
    evidence: [
      { source: "House of Performance · Job shadowing", text: "I was taken through how the agency builds a basic media plan after going over a brief with the client." },
      { source: "Skill learned · Job shadowing", text: "How to structure a media plan and split a budget across digital platforms." },
    ],
  },
  {
    skill: "Multitasking in Fast-Paced Environments",
    color: "blush",
    evidence: [
      { source: "Fitness Gate Gym · CV", text: "Manage multiple tasks in a fast-paced environment while maintaining a welcoming, professional atmosphere." },
    ],
  },
];

// Source: CV
export const technicalSkills = [
  "Microsoft Word",
  "Microsoft Excel",
  "Microsoft PowerPoint",
  "Basic Data Analysis",
  "Sales Reporting",
  "Digital Marketing Tools (basic knowledge)",
  "Social Media Platforms (basic knowledge)",
  "Content Creation",
  "Market Research",
  "Competitor Analysis",
  "Marketing Campaign Planning",
  "Point-of-Sale (POS) Systems",
];

// Source: CV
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

// Source: Joanna's final cover letter (6 Dec). Only spelling/grammar corrected.
export const coverLetter = {
  to: "Hiring Manager",
  company: "Jean El Khoury Development",
  role: "Marketing Intern",
  paragraphs: [
    "I am applying for the position of Marketing Intern at Jean El Khoury Development. The vacancy was advertised on LinkedIn. The position fits very well with my experience and career interests.",
    "My academic background in Marketing and coursework in consumer behavior and market analysis have prepared me well for this intern role. Through my studies, I have gained hands-on experience in market research, competitor tracking, and digital content creation. I am comfortable using MS Office (Word, Excel, PowerPoint) and basic data analysis tools to prepare reports and performance presentations. This experience has prepared me to work with your team to support marketing campaigns, promotional events, and client outreach as described in the job description.",
    "I am pursuing a degree in Marketing and am fluent in English and Arabic. I have strong communication skills and a keen eye for visual brand presentation and social media management.",
    "My enclosed resume provides more details on my qualifications.",
    "I would be happy to come for an interview to discuss my skills and interests further.",
  ],
  signoff: "Sincerely,",
};

// Source: Job Shadowing student form + Record of Job Shadowing (verbatim answers)
export const shadowing = {
  company: "House of Performance (HoP)",
  companyNote: "A Dubai-based paid media agency serving brands across the MENA region.",
  date: "Friday, 27 November 2026",
  duration: "One day · 4–6 hours",
  departments: "Media Planning and Client Servicing",
  host: "Mr. Bacel Alhashem",
  hostTitle: "Founder and Managing Partner",
  tools: ["Meta Ads Manager", "TikTok Ads Manager", "Google Analytics", "Excel", "Claude (AI assistant)"],
  log: [
    { activity: "Client call", learned: "How an agency communicates with clients and understands their goals and objectives." },
    { activity: "Building a basic media plan from a client brief", learned: "How to structure a media plan and split a budget across digital platforms." },
    { activity: "Campaign setup", learned: "The steps involved in setting up an advertising campaign." },
    { activity: "Checking campaigns on Meta Ads Manager and TikTok Ads Manager", learned: "How to read campaign results in the ads managers." },
    { activity: "Analysing website data on Google Analytics", learned: "How website traffic and visitor behaviour are tracked." },
    { activity: "Use of Excel and AI tools (Claude) in daily work", learned: "How technology and AI support reporting, analysis and planning." },
    { activity: "Managing and delegating tasks to staff", learned: "How a manager delegates work and gives clear direction to a team." },
  ],
  interview: [
    { q: "What do you like about your job?", a: "Dealing with clients and planning marketing strategies." },
    { q: "What type of education and training prepared you for this career field/job?", a: "A Bachelor's degree in Finance from the Lebanese American University (LAU), followed by 8 years of on-the-job experience at Publicis in Dubai." },
    { q: "What type of education and training would you recommend for someone starting out in this career?", a: "Basic marketing knowledge is enough to enter the marketing and advertising field. What matters most is confidence and communication skills; most operational skills are taught on the job." },
    { q: "What types of skills are the most important in your job?", a: "Communication skills, teamwork, time management, English proficiency and computer skills." },
    { q: "Can you describe a typical day at work?", a: "Mornings start with checking campaign performance and aligning with the team on priorities. Most of the day goes to client calls and meetings, taking briefs, building media plans and deciding how to allocate budgets across platforms. Afternoons are for reviewing the team's work and reports before they go to clients, as well as new business and running the agency." },
    { q: "What is the most challenging/difficult part of your job?", a: "Knowing how to allocate budgets across digital platforms to best deliver the client's business results." },
    { q: "Is there a possibility for further career advancement?", a: "Yes. In Dubai, career advancement is very fast – at Publicis, a hardworking professional can be promoted about every year and a half. In Lebanon, promotions are a lot less frequent." },
    { q: "What does your employer look for in young job seekers?", a: "Great English, critical and logical thinking, quick thinking and adaptability." },
    { q: "How has technology changed this career?", a: "AI has revolutionized the work: content creation, automation of reports and strategies, optimization of social ads, and finding gaps that humans usually miss." },
    { q: "What types of vacation jobs or internships should I look for as I continue my education?", a: "Paid media internships, where you learn media planning and client management." },
  ],
  supervisorQuote:
    "Joanna showed high awareness and eagerness to learn. She has excellent communication skills, which is what any employer looks for in a new hire. She would make an excellent intern at House of Performance.",
};

// Source: Joanna's own answers on the job shadowing form ("Overall Impressions")
// and her group's answers on the ENL 231 workplace observation form.
export const reflection = {
  groups: [
    {
      title: "Job shadowing · House of Performance",
      items: [
        { q: "Did you see an area of work that might interest you?", a: "Yes – media planning and client servicing, especially turning a client brief into a media plan." },
        { q: "What were some of the most interesting things you learned about the workplace?", a: "How a media plan is created after a client brief; how campaigns are checked on Meta Ads Manager and other platforms; how website performance is followed on Google Analytics; and how the founder manages his staff, delegates tasks and gives them direction." },
        { q: "Did the tasks you performed help you better understand what your choice of career involves?", a: "Yes. Working through a media plan showed me how a client's goals are turned into a budget split across platforms, which is a core part of a career in marketing and advertising." },
        { q: "In what ways did this job shadowing experience help you understand if you have made the correct career choice?", a: "I enjoyed shadowing Mr. Bacel Alhashem and seeing the real day-to-day work of an agency. It confirmed my interest in marketing, and it would be a pleasure to intern at House of Performance and work with professionals in the field based in the UAE." },
        { q: "Did you see anything that made you think it might not be a suitable career for you?", a: "No, on the opposite, it made me feel like I made a great choice choosing this major." },
      ],
    },
    {
      title: "Workplace observation · Moulin D'Or",
      items: [
        { q: "Does this look like a fun or interesting place to work?", a: "Yes, Moulin D'Or does appear to be an interesting workplace where employees work in various sections, gain knowledge of different skills and deal with numerous customers daily. During the many times we visited the place, we noticed workers rotate between certain tasks. This enables the employee to learn many different tasks, and to have high adaptability and confidence." },
        { q: "Do you think there might be work experience or internship opportunities here?", a: "Certainly, Moulin D'Or can provide job experience in baking, preparing food, serving customers, and retail. Through this kind of experience, students will gain important skills in communication, cooperation, and time management." },
      ],
    },
  ],
};

// Source: ENL 231 paragraph (verbatim), Assignment 2.16, Big Five results, learning-style poster
export const enl231 = {
  course: "ENL 231",
  intro:
    "In ENL 231, I learned how to present myself professionally by writing a clear CV, preparing a video résumé, and practicing for a job interview. I also learned how to connect my skills and experience to a job description and explain why I would be a good fit. These activities helped me feel more confident when applying for jobs.",
  builtHere: [
    { label: "CV", href: "#cv" },
    { label: "Video résumé", href: "#intro" },
    { label: "Cover letter", href: "#cover-letter" },
    { label: "Professional development plan", href: "#development-plan" },
  ],
  observation: {
    assignment: "Assignment 2.16",
    title: "Observing Communication in the Workplace",
    place: "Moulin D'Or · Zouk Mosbeh branch",
    date: "10/15/2026 · ~60 minutes",
    team: "Marc Bourgi – Mikael Khalife – Joanna Geara",
    grade: "95",
    facts: [
      { k: "Employees", v: "33" },
      { k: "Industry", v: "Bakery & food retail" },
      { k: "Customers", v: "Zouk Mosbeh residents & NDU students" },
    ],
    skills: ["Communication", "Teamwork", "Time management", "Organizational", "Attention to detail", "Supervisory & leadership", "Technical"],
    quotes: [
      { q: "Employee interaction", a: "Employees communicate with each other to organize the completion of orders and deliver products and services as needed. The floor supervisor tracks the working performance of employees." },
      { q: "Customer service", a: "During our visit, we mainly saw good interactions only. Workers communicate with customers directly to process orders, respond to inquiries, and deliver the requested items." },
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
    title: "The Big Five",
    source: "bigfive-test.com",
    max: 120,
    traits: [
      { name: "Neuroticism", score: 79 },
      { name: "Extraversion", score: 82, top: true },
      { name: "Openness to Experience", score: 68 },
      { name: "Agreeableness", score: 69 },
      { name: "Conscientiousness", score: 74 },
    ],
  },
  learningStyle: {
    title: "I am a Kinesthetic Learner",
    image: asset("/media/coursework/kinesthetic-learner.jpg"),
    alt: "Poster titled 'I am a Kinesthetic Learner' with sticky notes about how Joanna learns",
    quote: "I learn best when I can do, move and experience it.",
    notes: [
      "I use my hands and body to understand and remember.",
      "I like practical activities and real-life examples.",
      "I remember better when I do something instead of just reading or listening.",
      "I stay focused when I'm active and involved.",
      "I'm good at problem solving when I can try, move or experiment.",
    ],
    skills: ["Hands-on learning", "Problem solving", "Adaptability", "Teamwork", "Physical coordination", "Perseverance"],
  },
};

// Source: Assignment 1.8 — My Professional Development Plan (worksheet)
export const devPlan = {
  assignment: "Assignment 1.8",
  date: "24/9/2026",
  goal: "Land an entry-level role as a Luxury Marketing Assistant at a premium brand within one year after graduation.",
  goals: [
    {
      label: "Short-term goal 1",
      title: "Learn the luxury industry",
      when: "6 months",
      steps: [
        "Learn how luxury brands use social media, storytelling, and VIP events.",
        "Complete free basic certificates in Google Analytics and Social Media Marketing.",
      ],
      resources: ["Free online courses (Google, HubSpot)", "Luxury news sites like Business of Fashion"],
    },
    {
      label: "Short-term goal 2",
      title: "Get real world experience",
      when: "Graduation",
      steps: [
        "Get a part-time job/internship in high-end retail, local boutique marketing, or event planning.",
        "Build a simple portfolio showing mock social media posts, mood boards, or campaign ideas for luxury brands.",
      ],
      resources: ["Internship websites (Simplicity, LinkedIn)", "Canva for portfolio creation"],
    },
    {
      label: "Short-term goal 3",
      title: "Apply & network",
      when: "A year after graduation",
      steps: [
        "Set up a clean LinkedIn profile and connect with people working in entry-level luxury roles.",
        "Apply for entry-level jobs (Assistant, Coordinator, or Junior Specialist) and practice interviewing.",
      ],
      resources: ["LinkedIn", "School career support center"],
    },
  ],
  worksheet: [
    { src: asset("/media/coursework/pdp-1.jpg"), alt: "Professional development plan worksheet, page 1" },
    { src: asset("/media/coursework/pdp-2.jpg"), alt: "Professional development plan worksheet, page 2" },
  ],
};

// Source: CV
export const certifications = [
  { title: "Preparing Yourself for Change", issuer: "LinkedIn Learning · Nammiskills / Forward MENA" },
  { title: "Persuading Others", issuer: "LinkedIn Learning · Nammiskills / Forward MENA" },
];

// Source: CV
export const languages = [
  { name: "Arabic", level: "Native / Fluent" },
  { name: "English", level: "Fluent" },
  { name: "French", level: "Fluent" },
];

// Source: Job shadowing form (contact information section)
export const references = [
  {
    name: "Mr. Bacel Alhashem",
    title: "Founder and Managing Partner",
    company: "House of Performance, Dubai, United Arab Emirates",
    email: "hello@house-of-performance.com",
    note: "Job shadowing supervisor",
  },
];
