import type { ResumeData } from './types'

let idCounter = 0
const id = () => `id-${++idCounter}`

export const emptyData: ResumeData = {
  personal: {
    name: '',
    title: '',
    email: '',
    phone: '',
    location: '',
    website: '',
    linkedin: '',
  },
  summary: '',
  strengths: [],
  experience: [],
  education: [],
  skills: [],
  projects: [],
  certifications: [],
  languages: [],
  achievements: [],
  whyMe: '',
}

export const placeholderData: ResumeData = {
  personal: {
    name: 'Your Name',
    title: 'Your Professional Title Goes Here',
    email: 'youremail@example.com',
    phone: '+91 00000 00000',
    location: 'Your City, State',
    website: 'www.yourwebsite.com',
    linkedin: 'linkedin.com/in/yourprofile',
    dateOfBirth: 'DD / MM / YYYY',
    gender: 'Your Gender',
    nationality: 'Your Nationality',
  },
  summary:
    'Write a brief summary about your professional background, years of experience, key skills, and what you bring to the role. Focus on your strengths, achievements, and value you can deliver to an organization.',
  strengths: [
    'Client Coordination & Relationship Building',
    'Quick Response & Fast Work Execution',
    'Team Management & Staff Coordination',
    'Understanding Client Needs',
    'Daily Task Completion with Accuracy',
  ],
  experience: [
    {
      id: id(),
      company: 'Company Name Here',
      position: 'Your Designation',
      startDate: 'Mon YYYY',
      endDate: 'Mon YYYY',
      description: 'Write a brief description about the company and your role.',
      highlights: [
        'Add your key responsibility or achievement here.',
        'Add your key responsibility or achievement here.',
      ],
    },
  ],
  education: [
    {
      id: id(),
      institution: 'University / Board Name',
      degree: 'Degree Name',
      startDate: 'Mon YYYY',
      endDate: 'Mon YYYY',
    },
  ],
  skills: [
    { id: id(), name: 'Microsoft Excel', level: 80 },
    { id: id(), name: 'Microsoft Word', level: 90 },
  ],
  projects: [],
  certifications: [],
  languages: [{ id: id(), name: 'Language 1', level: 'Fluent' }],
  achievements: [],
  whyMe:
    'Write a short note on why you are the right fit for the opportunity. Highlight your strengths, experience, and how you can contribute to the organization\'s growth and success.',
}

/* ─────────────────────────  TEST DATASETS  ───────────────────────── */

export const datasetMinimal: ResumeData = {
  personal: {
    name: 'Aisha Khan',
    title: 'Junior Accountant',
    email: 'aisha.khan@example.com',
    phone: '+91 98765 43210',
    location: 'Pune, Maharashtra',
  },
  summary: '',
  strengths: [],
  experience: [],
  education: [
    {
      id: id(),
      institution: 'University of Pune',
      degree: 'B.Com in Accounting',
      startDate: 'Jun 2020',
      endDate: 'May 2023',
    },
  ],
  skills: [
    { id: id(), name: 'Tally', level: 70 },
    { id: id(), name: 'MS Excel', level: 75 },
    { id: id(), name: 'GST Filing', level: 60 },
    { id: id(), name: 'Bookkeeping', level: 65 },
    { id: id(), name: 'Communication', level: 80 },
  ],
  projects: [
    {
      id: id(),
      name: 'Global Payment Retry Platform',
      startDate: '2022',
      endDate: 'Present',
      current: true,
      technologies: 'Go, Kafka, Vitess, Kubernetes',
      description: 'Built a distributed retry platform that recovered $47M in annual payment revenue across 50+ markets.',
    },
    {
      id: id(),
      name: 'Merchant Risk Signals Service',
      startDate: '2020',
      endDate: '2021',
      technologies: 'Python, Kafka, PostgreSQL, AWS',
      description: 'Launched a real-time risk scoring service that reduced payment chargebacks by 22%.',
    },
  ],
  certifications: [
    {
      id: id(),
      name: 'AWS',
      description: 'AWS Certified Solutions Architect - Associate',
      issuer: 'Amazon Web Services',
      year: '2024',
    },
    {
      id: id(),
      name: 'Kubernetes',
      description: 'Certified Kubernetes Application Developer',
      issuer: 'Cloud Native Computing Foundation',
      year: '2023',
    },
  ],
  languages: [
    { id: id(), name: 'English', level: 'Fluent' },
    { id: id(), name: 'French', level: 'Professional' },
  ],
  achievements: [],
  whyMe: '',
}

export const datasetNormal: ResumeData = {
  personal: {
    name: 'Rahul Mehta',
    title: 'Operations Manager',
    email: 'rahul.mehta@example.com',
    phone: '+91 90000 12345',
    location: 'Mumbai, Maharashtra',
    linkedin: 'linkedin.com/in/rahulmehta',
    website: 'rahulmehta.dev',
    dateOfBirth: '14 / 03 / 1992',
    gender: 'Male',
    nationality: 'Indian',
  },
  summary:
    'Results-driven Operations Manager with 6+ years of experience streamlining client operations, leading cross-functional teams, and driving measurable efficiency gains across mid-size organizations.',
  strengths: [
    'Client Relationship Management',
    'Team Leadership & Development',
    'Process Optimization',
    'Vendor & Resource Management',
    'Cross-functional Coordination',
  ],
  experience: [
    {
      id: id(),
      company: 'Bluewave Logistics',
      position: 'Operations Manager',
      location: 'Mumbai',
      startDate: 'Jan 2022',
      endDate: 'Present',
      current: true,
      description: 'Leading daily operations across three regional warehouses.',
      highlights: [
        'Reduced fulfillment turnaround time by 22% through workflow redesign.',
        'Managed a team of 18 staff across shifts, improving retention by 15%.',
        'Negotiated vendor contracts saving ₹12L annually.',
      ],
    },
    {
      id: id(),
      company: 'Sharma Traders Pvt Ltd',
      position: 'Assistant Manager, Operations',
      location: 'Pune',
      startDate: 'Jun 2019',
      endDate: 'Dec 2021',
      description: 'Supported branch operations and client servicing.',
      highlights: [
        'Coordinated with clients to resolve escalations within 24 hours.',
        'Implemented a digital inventory tracking system.',
      ],
    },
  ],
  education: [
    {
      id: id(),
      institution: 'Symbiosis Institute of Management',
      degree: 'MBA, Operations',
      startDate: '2017',
      endDate: '2019',
    },
    {
      id: id(),
      institution: 'University of Pune',
      degree: 'B.E. Mechanical Engineering',
      startDate: '2013',
      endDate: '2017',
    },
  ],
  skills: [
    { id: id(), name: 'MS Office Suite', level: 90 },
    { id: id(), name: 'SAP ERP', level: 75 },
    { id: id(), name: 'Team Leadership', level: 85 },
    { id: id(), name: 'Vendor Negotiation', level: 80 },
    { id: id(), name: 'Process Improvement', level: 88 },
    { id: id(), name: 'Data Analysis', level: 70 },
    { id: id(), name: 'Budgeting', level: 65 },
    { id: id(), name: 'CRM Tools', level: 72 },
  ],
  projects: [
    {
      id: id(),
      name: 'Warehouse Digitization Initiative',
      description: 'Led rollout of barcode-based inventory tracking across 3 sites.',
      technologies: 'Zoho Inventory, Barcode Scanners',
    },
    {
      id: id(),
      name: 'Client Onboarding Revamp',
      description: 'Cut onboarding time from 2 weeks to 4 days.',
    },
  ],
  certifications: [
    { id: id(), name: 'Six Sigma Green Belt', issuer: 'ASQ', year: '2021' },
    { id: id(), name: 'Certified Supply Chain Professional', issuer: 'APICS', year: '2020' },
  ],
  languages: [
    { id: id(), name: 'English', level: 'Fluent' },
    { id: id(), name: 'Hindi', level: 'Fluent' },
    { id: id(), name: 'Marathi', level: 'Native' },
  ],
  achievements: [],
  whyMe:
    'I bring a rare combination of hands-on operational expertise and strategic thinking, consistently delivering measurable efficiency gains while building high-performing teams.',
}

export const datasetHeavy: ResumeData = {
  personal: {
    name: 'Dr. Priya Sharma',
    title: 'Senior Program Director',
    email: 'priya.sharma@example.com',
    phone: '+91 99887 66554',
    location: 'Bengaluru, Karnataka',
    linkedin: 'linkedin.com/in/priyasharma',
    website: 'priyasharma.io',
    dateOfBirth: '02 / 11 / 1985',
    gender: 'Female',
    nationality: 'Indian',
  },
  summary:
    'Accomplished Senior Program Director with over 15 years of progressive leadership experience spanning healthcare technology, non-profit management, and enterprise software delivery. Proven record of scaling multi-million dollar programs, building and mentoring high-performing cross-functional teams across three continents, and driving strategic partnerships that deliver sustained organizational growth. Recognized for translating complex business challenges into actionable roadmaps and for fostering a culture of accountability, innovation, and continuous improvement across every organization served.',
  strengths: [
    'Strategic Program Leadership',
    'Cross-functional Team Building',
    'Stakeholder & Board Management',
    'Budget & P&L Ownership',
    'Change Management',
    'Global Partnership Development',
    'Risk & Compliance Oversight',
    'Data-Driven Decision Making',
  ],
  experience: [
    {
      id: id(),
      company: 'Meridian Health Systems',
      position: 'Senior Program Director',
      location: 'Bengaluru',
      startDate: 'Mar 2021',
      endDate: 'Present',
      current: true,
      description: 'Own strategic delivery of a $40M digital health portfolio spanning 6 countries.',
      highlights: [
        'Scaled program team from 12 to 65 across engineering, clinical, and ops functions.',
        'Delivered 4 major platform launches on time and under budget.',
        'Established governance framework adopted company-wide.',
        'Cut cross-team delivery delays by 35% via new prioritization model.',
      ],
    },
    {
      id: id(),
      company: 'Global Impact Foundation',
      position: 'Director of Programs',
      location: 'Delhi',
      startDate: 'Jul 2017',
      endDate: 'Feb 2021',
      description: 'Directed a portfolio of education and livelihood programs across 9 states.',
      highlights: [
        'Secured ₹18Cr in new grant funding through strategic donor relationships.',
        'Built M&E framework used to report outcomes to 20+ institutional funders.',
        'Led a team of 40 program managers and field staff.',
      ],
    },
    {
      id: id(),
      company: 'Vertex Software Solutions',
      position: 'Senior Project Manager',
      location: 'Bengaluru',
      startDate: 'Apr 2013',
      endDate: 'Jun 2017',
      description: 'Managed enterprise SaaS delivery for Fortune 500 clients.',
      highlights: [
        'Ran concurrent projects worth $8M+ annual contract value.',
        'Improved client renewal rate from 78% to 94%.',
      ],
    },
    {
      id: id(),
      company: 'Infinity Consulting Group',
      position: 'Project Manager',
      location: 'Mumbai',
      startDate: 'Aug 2010',
      endDate: 'Mar 2013',
      description: 'Delivered process improvement consulting engagements.',
      highlights: [
        'Led engagements across banking and manufacturing sectors.',
        'Mentored 5 junior consultants.',
      ],
    },
    {
      id: id(),
      company: 'Bright Future NGO',
      position: 'Program Coordinator',
      location: 'Jaipur',
      startDate: 'Jun 2008',
      endDate: 'Jul 2010',
      description: 'Coordinated community health outreach programs.',
      highlights: ['Managed field operations across 30 villages.'],
    },
    {
      id: id(),
      company: 'TechStart Inc.',
      position: 'Business Analyst',
      location: 'Pune',
      startDate: 'May 2006',
      endDate: 'May 2008',
      description: 'Supported requirements gathering and process documentation.',
      highlights: ['Documented workflows for 3 enterprise clients.'],
    },
  ],
  education: [
    { id: id(), institution: 'Indian Institute of Management, Ahmedabad', degree: 'MBA, Strategy', startDate: '2004', endDate: '2006' },
    { id: id(), institution: 'Delhi University', degree: 'M.A. Public Policy', startDate: '2002', endDate: '2004' },
    { id: id(), institution: 'Delhi University', degree: 'B.A. Economics (Hons)', startDate: '1999', endDate: '2002' },
    { id: id(), institution: 'Harvard Business School (Exec Ed)', degree: 'Executive Program in Leadership', startDate: '2019', endDate: '2019' },
  ],
  skills: Array.from({ length: 20 }).map((_, i) => ({
    id: id(),
    name: [
      'Program Governance', 'Agile & Scrum', 'P&L Management', 'Stakeholder Engagement',
      'Risk Management', 'M&E Frameworks', 'Salesforce', 'Power BI', 'Jira / Confluence',
      'Contract Negotiation', 'Public Speaking', 'Grant Writing', 'Team Mentoring',
      'Change Management', 'Financial Modeling', 'OKR Planning', 'Vendor Management',
      'Cross-cultural Communication', 'Six Sigma', 'Executive Reporting',
    ][i],
    level: 60 + ((i * 7) % 35),
  })),
  projects: [
    { id: id(), name: 'Digital Health Platform Launch', description: 'End-to-end launch across 6 countries.', technologies: 'Salesforce, Power BI' },
    { id: id(), name: 'Grant Portfolio Modernization', description: 'Rebuilt donor reporting pipeline.', technologies: 'Excel, Tableau' },
    { id: id(), name: 'Enterprise SaaS Rollout', description: 'Delivered for 12 Fortune 500 clients.', technologies: 'Jira, Confluence' },
    { id: id(), name: 'Community Health Outreach', description: 'Scaled to 30 villages in 18 months.' },
    { id: id(), name: 'Internal Leadership Academy', description: 'Designed mentorship program for 200+ staff.' },
  ],
  certifications: [
    { id: id(), name: 'PMP', issuer: 'PMI', year: '2015' },
    { id: id(), name: 'Certified ScrumMaster', issuer: 'Scrum Alliance', year: '2016' },
    { id: id(), name: 'Executive Leadership Program', issuer: 'Harvard Business School', year: '2019' },
    { id: id(), name: 'Six Sigma Black Belt', issuer: 'ASQ', year: '2018' },
    { id: id(), name: 'Certified Nonprofit Professional', issuer: 'CNP', year: '2014' },
    { id: id(), name: 'Advanced Data Analytics', issuer: 'Coursera', year: '2022' },
  ],
  languages: [
    { id: id(), name: 'English', level: 'Fluent' },
    { id: id(), name: 'Hindi', level: 'Native' },
    { id: id(), name: 'French', level: 'Intermediate' },
    { id: id(), name: 'Spanish', level: 'Basic' },
  ],
  achievements: [
    { id: id(), text: 'Named "40 Under 40" leader by Business India, 2022.' },
    { id: id(), text: 'Grew program portfolio 3x within 24 months at Meridian Health.' },
    { id: id(), text: 'Keynote speaker at Global Health Innovation Summit, 2023.' },
    { id: id(), text: 'Published 2 case studies on cross-border program delivery.' },
  ],
  whyMe:
    'I combine strategic vision with disciplined execution - a track record of scaling complex, multi-stakeholder programs while building teams and cultures that outlast any single initiative.',
  additionalInfo: { openToRelocate: true, noticePeriod: '60 Days' },
}

export const datasetAcademic: ResumeData = {
  personal: {
    name: 'Dr. Priya Sharma',
    title: 'Assistant Professor of Bioengineering',
    institution: 'Stanford University · Stanford, CA 94305',
    email: 'priya.sharma@stanford.edu',
    phone: '+1 (650) 724-0001',
    location: 'Stanford, CA',
    website: 'stanford.edu/~priya',
    googleScholar: 'scholar.google.com/citations?user=priyasharma',
    orcid: '0000-0002-1234-5678',
  },
  researchInterests:
    'Machine learning for functional genomics; CRISPR therapeutic design at population scale; single-cell multi-omics and chromatin accessibility; interpretable AI for clinical decision-making.',
  summary: '',
  strengths: [],
  experience: [
    {
      id: id(),
      company: 'Stanford University, School of Engineering',
      position: 'Assistant Professor, Bioengineering',
      startDate: '2021',
      endDate: 'Present',
      current: true,
      highlights: [],
    },
    {
      id: id(),
      company: 'Broad Institute of MIT and Harvard',
      position: 'Postdoctoral Fellow, Computational Biology',
      startDate: '2019',
      endDate: '2021',
      description: 'PI: Feng Zhang · Klarman Cell Observatory',
      highlights: [],
    },
  ],
  education: [
    {
      id: id(),
      institution: 'Massachusetts Institute of Technology',
      degree: 'Ph.D., Computational Biology',
      startDate: '2014',
      endDate: '2019',
      description: 'Dissertation: "Scalable Deep Learning Frameworks for CRISPR Guide RNA Efficacy Prediction" · Advisor: Prof. David Bartel',
    },
    {
      id: id(),
      institution: 'Indian Institute of Technology, Bombay',
      degree: 'B.Tech. (Hons.), Bioengineering',
      startDate: '2010',
      endDate: '2014',
      description: 'First Class with Distinction · Institute Silver Medal for Academic Excellence',
    },
  ],
  publications: [
    {
      id: id(),
      authors: 'Sharma P, Nakamura T, Liu J, Zhang F',
      title: 'CRISPRForge: Deep learning–guided sgRNA design for therapeutic editing at population scale',
      journal: 'Nature Methods',
      citation: '20(4):512–524',
      year: '2023',
      doi: '10.1038/s41592-023-01789-4',
    },
    {
      id: id(),
      authors: 'Sharma P, Gupta R, Kim S, Bhatt D',
      title: 'Single-cell transcriptomic atlas of human pancreatic development reveals novel progenitor states',
      journal: 'Cell Genomics',
      citation: '3(2):100258',
      year: '2022',
      doi: '10.1016/j.xgen.2022.100258',
    },
    {
      id: id(),
      authors: 'Sharma P, Bartel DP',
      title: 'Interpretable attention models reveal cis-regulatory grammar of CRISPR off-target activity',
      journal: 'Genome Research',
      citation: '30(11):1628–1639',
      year: '2020',
      doi: '10.1101/gr.265694.120',
    },
    {
      id: id(),
      authors: 'Chen X, Sharma P, Weissman JS',
      title: 'High-throughput measurement of translation efficiency resolves the contribution of synonymous codon usage to gene expression',
      journal: 'Cell Systems',
      citation: '8(4):323–336',
      year: '2019',
      doi: '10.1016/j.cels.2019.02.009',
    },
  ],
  talks: [
    {
      id: id(),
      title: 'Predicting CRISPR therapeutic windows at genome scale with CRISPRForge',
      venue: 'American Society of Human Genetics (ASHG), Washington D.C.',
      date: 'Nov 2023',
      type: 'Invited Talk',
    },
    {
      id: id(),
      title: 'Single-cell epigenomic heterogeneity in pancreatic ductal adenocarcinoma',
      venue: 'Cold Spring Harbor Genome Informatics, New York',
      date: 'Oct 2022',
      type: 'Platform Talk',
    },
    {
      id: id(),
      title: 'Interpretable deep learning for CRISPR guide efficiency prediction',
      venue: 'International Society for Computational Biology (ISMB), Lyon',
      date: 'Jul 2021',
      type: 'Poster',
    },
  ],
  grants: [
    {
      id: id(),
      name: 'NIH R01 HG011234 · Principal Investigator',
      description: 'Machine learning approaches to CRISPR therapeutic target identification in rare genetic disease',
      period: '2022 – 2027',
      amount: 'Total Direct Costs: $2,400,000',
    },
    {
      id: id(),
      name: 'NSF CAREER Award 2143890 · Principal Investigator',
      description: 'Scalable computational frameworks for single-cell epigenomics and chromatin accessibility',
      period: '2023 – 2028',
      amount: 'Total Award: $650,000',
    },
  ],
  teaching: [
    { id: id(), course: 'BIOE 217: Translational Bioinformatics', institution: 'Stanford University', role: 'Instructor of Record', period: '2022 – Present' },
    { id: id(), course: 'BIOE 101: Introduction to Bioengineering', institution: 'Stanford University', role: 'Guest Lecturer', period: 'Fall 2021' },
    { id: id(), course: '7.91J: Computational Biology - Genomes, Networks, Evolution', institution: 'MIT', role: 'Teaching Assistant', period: '2016 – 2018' },
  ],
  skills: [
    { id: id(), name: 'Python, R, Julia, Bash, SQL' },
    { id: id(), name: 'PyTorch, TensorFlow, JAX, scikit-learn' },
    { id: id(), name: 'Seurat, Scanpy, STAR, Bowtie2, GATK' },
    { id: id(), name: 'AWS, Google Cloud, SLURM, Nextflow, Docker' },
  ],
  service: [
    { id: id(), text: 'Peer reviewer: Nature Methods, Genome Research, Nucleic Acids Research, PLOS Computational Biology' },
    { id: id(), text: 'Program Committee, International Conference on Machine Learning in Bioinformatics (ICMLB), 2023 – Present' },
    { id: id(), text: 'Faculty Advisor, Stanford Women in Science & Engineering (WISE), 2022 – Present' },
    { id: id(), text: 'Organiser, Bay Area Computational Biology Symposium, 2022' },
    { id: id(), text: 'Mentor, MIT Summer Research Program (MSRP) for underrepresented minorities, 2017 – 2019' },
  ],
  honors: [
    { id: id(), title: 'Chan Zuckerberg Biohub Investigator Award', year: '2022' },
    { id: id(), title: 'MIT School of Science Award for Excellence in Graduate Research', year: '2019' },
    { id: id(), title: 'NIH F31 Predoctoral Fellowship, National Human Genome Research Institute', year: '2016 – 2019' },
    { id: id(), title: 'IIT Bombay Institute Silver Medal for Academic Excellence', year: '2014' },
  ],
  referencesNote: 'Available upon request.',
}

export const datasetTechResume: ResumeData = {
  personal: {
    name: 'Jordan Okafor',
    title: 'Senior Software Engineer · Distributed Systems · Payments Infrastructure',
    email: 'jordan.okafor@email.com',
    phone: '+1 (734) 552-8910',
    location: 'San Francisco, CA',
    linkedin: 'linkedin.com/in/jordanokafor',
    github: 'github.com/jokafor',
  },
  summary:
    'Backend engineer with 7 years building payment infrastructure that processes billions of dollars at scale. Specialises in distributed systems, high-throughput API design, and cross-team technical leadership - consistently shipping work that measurably moves revenue and reliability metrics.',
  strengths: [],
  experience: [
    {
      id: id(),
      company: 'Stripe',
      position: 'Senior Software Engineer, Payments Infrastructure',
      location: 'San Francisco, CA',
      startDate: 'Jan 2022',
      endDate: 'Present',
      current: true,
      highlights: [
        'Redesigned the payment retry engine, cutting failed transaction rates by 18% and recovering $47M in annual revenue across 50+ markets',
        'Built a distributed rate-limiting service handling 2.4M rps at p99 latency <12ms, replacing a degrading Redis-based solution',
        'Led zero-downtime migration of 140M payment records from monolithic PostgreSQL to sharded Vitess, reducing query latency by 60%',
        'Authored 3 internal RFCs adopted org-wide, cutting cross-team API integration time from 3 weeks to under 4 days on average',
      ],
    },
    {
      id: id(),
      company: 'Airbnb',
      position: 'Software Engineer, Payments',
      location: 'San Francisco, CA',
      startDate: 'Aug 2019',
      endDate: 'Dec 2021',
      highlights: [
        'Shipped fraud-detection improvements using gradient-boosted trees on 90-day behavioural features, reducing chargebacks by 22% ($14M/year)',
        'Parallelised downstream API calls and introduced client-side prefetching, cutting checkout p95 latency from 1,400ms to 340ms',
        'Mentored 3 junior engineers; 2 promoted to SWE II within 18 months of joining the team',
      ],
    },
    {
      id: id(),
      company: 'Google',
      position: 'Software Engineer, Google Pay',
      location: 'Mountain View, CA',
      startDate: 'Jul 2017',
      endDate: 'Jul 2019',
      highlights: [
        'Developed the core payment flow for the B2B merchant dashboard, now processing $2.1B+ annually',
        'Parallelised test shards across 400 workers, cutting median CI build time from 28 min to 9 min - a 68% improvement',
      ],
    },
  ],
  education: [
    {
      id: id(),
      institution: 'University of Michigan, College of Engineering',
      degree: 'B.S. Computer Science',
      startDate: '',
      endDate: '2017',
      description: "GPA 3.9 / 4.0 · Dean's List all semesters",
    },
  ],
  skills: [
    { id: id(), name: 'Go, Python, TypeScript, Java, SQL', category: 'Languages' },
    { id: id(), name: 'gRPC, FastAPI, Kafka, Apache Spark, React', category: 'Frameworks' },
    { id: id(), name: 'AWS (EC2, RDS, SQS, Lambda), Kubernetes, Terraform, PostgreSQL, Redis, Vitess', category: 'Infrastructure' },
    { id: id(), name: 'Distributed Systems, System Design, Payment Protocols, ML Inference, API Design', category: 'Concepts' },
  ],
  projects: [],
  certifications: [],
  languages: [],
  achievements: [],
  whyMe: '',
}

/* Sample for "Test: Preferred Raw Resume" - a realistic entry-level ML/AI
 * Engineer profile. The Raw Resume design turns these fields into LaTeX. */
export const datasetRawMLResume: ResumeData = {
  personal: {
    name: 'Alex Morgan',
    title: '',
    email: 'alexmorgan.ml@gmail.com',
    phone: '+91 98765 43210',
    location: '',
    linkedin: 'linkedin.com/in/alexmorgan-ml',
    github: 'github.com/alexmorgan-ml',
  },
  summary:
    'Results-driven ML/AI Engineer with hands-on experience building and deploying machine learning and deep learning models for real-world applications. Proficient in Python, TensorFlow, PyTorch, and Scikit-learn, with a strong foundation in NLP, Computer Vision, and MLOps. Seeking an entry-level or internship role to apply data-driven problem-solving at scale.',
  strengths: [],
  experience: [
    {
      id: id(),
      company: 'DataSense Analytics Pvt. Ltd.',
      position: 'Machine Learning Intern',
      location: 'Remote',
      startDate: 'Jun 2024',
      endDate: 'Aug 2024',
      highlights: [
        'Built a customer churn prediction pipeline using Logistic Regression and XGBoost; applied SMOTE oversampling to handle class imbalance and improve minority-class recall.',
        'Performed end-to-end exploratory data analysis on 50,000+ customer records; engineered 12 domain-specific features that measurably improved model F1 score on validation data.',
        "Deployed a REST inference API using FastAPI, enabling real-time churn predictions integrated into the company's internal dashboard.",
        'Automated weekly model retraining via a Python script and GitHub Actions, eliminating manual intervention and maintaining model freshness.',
      ],
    },
    {
      id: id(),
      company: 'OpenMind Labs',
      position: 'AI Research Intern (Part-time)',
      location: 'Bengaluru',
      startDate: 'Jan 2024',
      endDate: 'Mar 2024',
      highlights: [
        'Assisted in fine-tuning a BERT-based sentiment classifier on domain-specific corpora using Hugging Face Transformers and PyTorch.',
        "Preprocessed and annotated 8,000+ text samples with Python scripts, significantly accelerating the team's data preparation workflow.",
        'Conducted reproducibility experiments on NLP benchmark papers and summarized findings in structured technical reports.',
      ],
    },
  ],
  education: [
    {
      id: id(),
      institution: 'XYZ Institute of Technology, Bengaluru',
      degree: 'B.Tech in Computer Science and Engineering (AI & ML Specialization)',
      startDate: '',
      endDate: 'May 2025',
      description: 'CGPA: 8.7 / 10.0',
    },
  ],
  skills: [
    { id: id(), name: 'Python, SQL, Bash', category: 'Languages' },
    { id: id(), name: 'Scikit-learn, TensorFlow, Keras, PyTorch, Hugging Face Transformers, OpenCV', category: 'ML / AI Frameworks' },
    {
      id: id(),
      name: 'Supervised & Unsupervised Learning, Deep Learning, NLP, Computer Vision, Transfer Learning, Feature Engineering, Hyperparameter Tuning, Model Evaluation',
      category: 'ML Concepts',
    },
    { id: id(), name: 'Pandas, NumPy, Matplotlib, Jupyter Notebook, Git, GitHub, Docker, FastAPI, Streamlit', category: 'Tools & Platforms' },
    { id: id(), name: 'AWS SageMaker (basics), MLflow, Weights & Biases, Google Colab', category: 'Cloud / MLOps' },
  ],
  projects: [
    {
      id: id(),
      name: 'Hate Speech Detection using NLP',
      technologies: 'Python, BERT, Hugging Face Transformers, FastAPI, Docker',
      description:
        'Fine-tuned a pre-trained BERT model on a multi-class hate speech dataset (Twitter); implemented data augmentation to address class imbalance across 3 target categories.\nOutperformed TF-IDF + SVM baseline by a significant margin on minority-class F1 score on held-out test data.\nContainerized the FastAPI inference endpoint with Docker for reproducible, production-ready serving.',
    },
    {
      id: id(),
      name: 'Real-Time Object Detection System',
      technologies: 'Python, YOLOv8, OpenCV, PyTorch',
      description:
        'Trained a YOLOv8 model via transfer learning on a custom dataset of 4,500 annotated images spanning 10 object categories.\nOptimized the inference pipeline with OpenCV for live webcam feeds; reduced per-frame latency through model quantization.\nPackaged the system as a standalone Python application with configurable confidence thresholds and real-time bounding-box visualization.',
    },
    {
      id: id(),
      name: 'House Price Prediction - End-to-End ML Pipeline',
      technologies: 'Python, Scikit-learn, XGBoost, MLflow, Streamlit',
      description:
        'Designed a complete ML pipeline covering data ingestion, preprocessing, feature engineering, model training, and experiment tracking with MLflow.\nEvaluated Linear Regression, Random Forest, and XGBoost via cross-validation; selected the best model using RMSE and R² as primary metrics.\nBuilt an interactive Streamlit web app enabling users to input property features and receive instant price estimates.',
    },
  ],
  certifications: [
    { id: id(), name: 'Machine Learning Specialization', issuer: 'DeepLearning.AI / Coursera (Andrew Ng)', year: '2024' },
    { id: id(), name: 'Deep Learning Specialization', issuer: 'DeepLearning.AI / Coursera', year: '2024' },
    { id: id(), name: 'AWS Certified Cloud Practitioner', issuer: 'Amazon Web Services', year: '2023' },
  ],
  languages: [],
  achievements: [],
  whyMe: '',
}

export const datasetPreferredShortCV: ResumeData = {
  personal: {
    name: 'Alex Chen',
    title: 'Senior Product Manager · B2B SaaS · AI Products',
    email: 'alex.chen@email.com',
    phone: '+1 (415) 890-2341',
    location: 'San Francisco, CA',
    linkedin: 'linkedin.com/in/alexchen',
    github: 'github.com/alexchen',
  },
  summary:
    'Product Manager with 6+ years building data-driven B2B SaaS products from zero to one and scaling them to $20M+ ARR. Specialises in bridging complex technical capability with clear user value - having shipped AI-powered features adopted by 85,000+ enterprise users. Seeking to drive product strategy at a high-growth company redefining how teams work.',
  strengths: [],
  experience: [
    {
      id: id(),
      company: 'Notion',
      position: 'Senior Product Manager',
      location: 'San Francisco, CA',
      startDate: 'Apr 2022',
      endDate: 'Present',
      current: true,
      highlights: [
        'Launched Notion AI writing assistant, achieving 2.1M feature activations within 90 days and generating $8.4M in incremental ARR',
        'Reduced customer onboarding time by 34% by redesigning the first-run experience through 12 rounds of user testing across 3 market segments',
        'Defined and shipped a 6-month enterprise tier roadmap, increasing average contract values by 28% among accounts with 500+ seats',
        'Led a cross-functional squad of 8 engineers, 2 designers, and 3 data scientists, sustaining 94% sprint velocity over 18 months',
      ],
    },
    {
      id: id(),
      company: 'Figma',
      position: 'Product Manager',
      location: 'San Francisco, CA',
      startDate: 'Jun 2020',
      endDate: 'Mar 2022',
      highlights: [
        'Owned Component Properties end-to-end, driving adoption to 1.4M designers within 6 months of launch',
        'Partnered with enterprise sales to identify 15 product gaps blocking 7 Fortune 500 deals, closing $3.2M in revenue after resolution',
        'Built a design-system analytics dashboard tracking 40 north-star metrics, reducing stakeholder reporting time by 60%',
      ],
    },
    {
      id: id(),
      company: 'Dropbox',
      position: 'Associate Product Manager',
      location: 'San Francisco, CA',
      startDate: 'Jul 2018',
      endDate: 'May 2020',
      highlights: [
        "Led discovery for Paper's collaborative editing experience, interviewing 120+ users across 6 industries to surface key friction points",
        'Increased the DAU/MAU ratio from 18% to 27% via a targeted engagement initiative combining push notifications and contextual prompts',
        'Coordinated a 2,000-user SMB beta programme, generating a 94-point NPS score that shaped the GA release strategy',
      ],
    },
  ],
  education: [
    {
      id: id(),
      institution: 'UC Berkeley, Haas School of Business',
      degree: 'B.S. Computer Science & Business Administration',
      startDate: '',
      endDate: '2018',
      description: 'GPA 3.8 / 4.0',
    },
  ],
  skills: [
    'Product Strategy', 'OKRs & Roadmapping', 'Agile / Scrum', 'A/B Testing', 'SQL & Data Analysis',
    'User Research', 'Go-to-Market', 'Stakeholder Management', 'API Product Management', 'AI / ML Products',
    'Cross-functional Leadership', 'Figma',
  ].map((name) => ({ id: id(), name })),
  projects: [],
  certifications: [
    { id: id(), name: 'Certified Scrum Product Owner (CSPO)' },
    { id: id(), name: 'Google Analytics Certified' },
    { id: id(), name: 'AWS Cloud Practitioner' },
  ],
  languages: [
    { id: id(), name: 'English', level: 'Native' },
    { id: id(), name: 'Mandarin', level: 'Fluent' },
    { id: id(), name: 'Spanish', level: 'Conversational' },
  ],
  achievements: [],
  whyMe: '',
  volunteering: 'Mentor, Code.org - teaching Python to underserved youth (2021–present)',
}
