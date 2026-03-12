// ================================================================
//  PORTFOLIO DATA  —  Edit this file to update your portfolio
// ================================================================

export const personalInfo = {
  name: 'Jawad Bin Hamid',
  roles: ['Full-Stack Developer', 'Backend Engineer', 'AI/ML Enthusiast'],
  tagline: 'Building robust, scalable systems — from pixel-perfect UIs to intelligent AI-powered backends.',
  email: 'jawadbinhamid@gmail.com',
  phone: '0316-0513468',
  linkedin: 'https://linkedin.com/in/jawad-bin-hamid-37903a248',
  github: 'https://github.com/Jawad-00',
  location: 'Rawalpindi, Pakistan',
};

// ──────────────────────────────────────────────────────────────
//  EXPERIENCE  (add new jobs at the TOP)
// ──────────────────────────────────────────────────────────────
export const experience = [
  {
    id: 1,
    role: 'Associate Software Developer',
    company: 'Microagility APAC',
    period: 'Jun 2025 – Present',
    current: true,
    bullets: [
      'Architect and deliver end-to-end full-stack applications using NestJS, FastAPI, React.js, PostgreSQL, and MongoDB with Redux/Zustand state management.',
      'Engineered backend modules for a company-wide HRMS portal covering leave management, attendance tracking, WFH requests, employee records, and document management.',
      'Integrated automated email notifications and containerised services with Docker for streamlined CI/CD pipelines. Collaborated in agile sprints conducting code reviews.',
    ],
    tech: ['React.js', 'NestJS', 'FastAPI', 'PostgreSQL', 'MongoDB', 'Docker', 'Redux', 'Zustand', 'Cloudinary'],
  },
  {
    id: 2,
    role: 'Software Development Intern',
    company: 'AlphaSquad',
    period: 'Feb 2025 – May 2025',
    current: false,
    bullets: [
      'Built responsive React.js interfaces from Figma designs using Tailwind CSS and developed RESTful backend services with Go Fiber, shipping production features on schedule.',
      'Engineered a referral system for a trading platform with unique referral code generation and Twilio-powered real-time SMS/in-app alerts.',
      'Built a dynamic leaderboard ranking users by referrals and trading activity, plus a full admin panel to manage referral records and notifications.',
    ],
    tech: ['React.js', 'Tailwind CSS', 'Go', 'Go Fiber', 'Twilio', 'Appwrite', 'Docker', 'Jest'],
  },
  {
    id: 3,
    role: 'Software Development Intern',
    company: 'Army Welfare Trust',
    period: 'July 2023 – Sep 2023',
    current: false,
    bullets: [
      'Developed and enhanced front-end components for the AWT portal using HTML, CSS, Bootstrap, and React.js to improve usability and interface responsiveness.',
      'Collaborated with the development team to integrate front-end features with backend services built using FastAPI.',
      'Contributed to improving overall user experience by implementing responsive layouts and optimizing UI performance.'
    ],
    tech: ['React.js', 'Tailwind CSS', 'HTML', 'CSS', 'Bootstrap'],
  },
];

// ──────────────────────────────────────────────────────────────
//  PROJECTS  (add new projects at the TOP  ✅)
// ──────────────────────────────────────────────────────────────
export const projects = [
  {
    id: 1,
    title: 'OraCure-AI',
    subtitle: 'Dental Disease Detection — Final Year Project',
    category: 'AI / Full-Stack',
    featured: true,
    description:
      'AI-powered dental marketplace with role-based accounts for patients and dentists. Integrated a ResNet-150 deep learning model to detect 5 dental diseases from uploaded images with high diagnostic accuracy.',
    highlights: [
      'ResNet-150 model for 5-class dental disease detection',
      'Separate role-based accounts for patients & dentists',
      'Freelancing-style consultation & appointment booking',
      'Full REST API documentation via Swagger',
    ],
    tech: ['React.js', 'Flask', 'Express.js', 'Node.js', 'MongoDB', 'Python', 'Swagger', 'Cloudinary'],
    github: 'https://github.com/Jawad-00',
    live: '',
  },
  {
    id: 2,
    title: 'Padel Hub',
    subtitle: 'Court Management Platform',
    category: 'Full-Stack',
    featured: true,
    description:
      'Full-stack facility management platform with user authentication, real-time court scheduling, and online booking management using NestJS and PostgreSQL.',
    highlights: [
      'Real-time court scheduling & booking system',
      'Cloudinary for dynamic image uploads',
      'Gmail SMTP for automated notifications',
      'TypeORM + Jest for a reliable tested data layer',
    ],
    tech: ['React.js', 'NestJS', 'PostgreSQL', 'TypeORM', 'Cloudinary', 'Gmail SMTP', 'Jest'],
    github: 'https://github.com/Jawad-00',
    live: '',
  },
  {
    id: 3,
    title: 'DressUp',
    subtitle: 'eCommerce Clothing Store',
    category: 'Full-Stack',
    featured: false,
    description:
      'Complete eCommerce platform with role-based access control (Admin/User), shopping cart, JWT authentication, and an admin dashboard for order and inventory management.',
    highlights: [
      'Admin/User role-based access control',
      'Shopping cart with Redux global state',
      'JWT authentication & secure routes',
      'Admin dashboard for orders & inventory',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Redux', 'Cloudinary', 'JWT'],
    github: 'https://github.com/Jawad-00',
    live: '',
  },
  {
    id: 4,
    title: 'AI Human Attributes Classifier',
    subtitle: 'CNN-Based Classification System',
    category: 'AI / ML',
    featured: false,
    description:
      'CNN-based deep learning system to classify gender, age, and ethnicity from facial images. Deployed via a Flask REST API for real-time inference from uploaded images.',
    highlights: [
      'Classifies gender, age & ethnicity',
      'OpenCV for image preprocessing',
      'TensorFlow/Keras model training',
      'Flask REST API for real-time inference',
    ],
    tech: ['Python', 'CNN', 'TensorFlow', 'Keras', 'OpenCV', 'Flask', 'NumPy'],
    github: 'https://github.com/Jawad-00',
    live: '',
  },
  // ✅ ADD NEW PROJECT HERE — copy block above and fill in details
];

// ──────────────────────────────────────────────────────────────
//  SKILLS  (add/remove freely  ✅)
// ──────────────────────────────────────────────────────────────
export const skills = {
  Frontend:  ['React.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap', 'Redux', 'Zustand', 'Axios', 'Socket.io', 'React Router'],
  Backend:   ['Node.js', 'NestJS', 'Express.js', 'FastAPI', 'Flask', 'Go', 'Go Fiber', 'Cloudinary', 'Gmail SMTP', 'Twilio'],
  Databases: ['PostgreSQL', 'MongoDB', 'SQL', 'TypeORM', 'GORM'],
  'AI / ML': ['TensorFlow', 'Keras', 'Scikit-Learn', 'CNN', 'OpenCV', 'NumPy', 'Pandas', 'Matplotlib', 'n8n'],
  Languages: ['JavaScript', 'TypeScript', 'Python', 'Go', 'C++', 'SQL'],
  Tools:     ['Docker', 'Git', 'GitHub', 'Postman', 'Swagger', 'Figma', 'VS Code'],
  // ✅ ADD A NEW CATEGORY: "CategoryName": ["skill1", "skill2"]
};

// ──────────────────────────────────────────────────────────────
//  EDUCATION
// ──────────────────────────────────────────────────────────────
export const education = [
  {
    degree: 'B.Sc. Computer Science',
    institution: 'Bahria University, Islamabad',
    period: 'Feb 2021 – Jan 2025',
    gpa: '3.32 / 4.0',
    gpaRaw: 3.32,
    gpaMax: 4.0,
  },
];

// ──────────────────────────────────────────────────────────────
//  CERTIFICATIONS  (add new ones  ✅)
// ──────────────────────────────────────────────────────────────
export const certifications = [
  { name: 'Learn SQL',                 issuer: 'Boot.dev'  },
  { name: 'Learn Go',                  issuer: 'Boot.dev'  },
  { name: 'Learn HTTP Client in Go',   issuer: 'Boot.dev'  },
  { name: 'Introduction to SQL',       issuer: 'DataCamp'  },
  // ✅ ADD NEW: { name: "Cert Name", issuer: "Provider" }
];
