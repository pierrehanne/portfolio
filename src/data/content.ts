const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export const profile = {
  name: 'Pierre Hanne',
  role: 'Senior Forward Deployed Engineer',
  location: 'Paris, France',
  company: 'Salesforce',
  logo: `${base}/logos/co-salesforce.svg`,
  joining: true,
  pitch: 'I build AI agents with the teams who use them. At IDEMIA, we took our AI platform from prototype to 500+ monthly users.',
};

export const socials = {
  linkedin: { label: 'LinkedIn', href: 'https://www.linkedin.com/in/pierre-hanne-a590b5132', icon: `${base}/logos/linkedin.svg` },
  github: { label: 'GitHub', href: 'https://github.com/pierrehanne', icon: `${base}/logos/github.svg` },
};

const techLogos = {
  AWS: 'aws', Terraform: 'terraform', Airflow: 'airflow', Docker: 'docker',
  Python: 'python', Scala: 'scala', TypeScript: 'typescript', Spark: 'spark',
  Flink: 'flink', PyTorch: 'pytorch', PostgreSQL: 'postgresql',
};

type Technology = keyof typeof techLogos;
export const stackLogo = (name: Technology) => `${base}/logos/${techLogos[name]}.svg`;

export interface Job {
  company: string;
  logo: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  narrative: string[];
  stack?: Technology[];
  link?: { label: string; href: string };
}

export const jobs: Job[] = [
  {
    company: profile.company,
    logo: profile.logo,
    role: profile.role,
    period: profile.joining ? 'Incoming' : '2026 – Present',
    location: profile.location,
    summary: profile.joining
      ? 'I’ll work directly with enterprise customers to build and deploy agents on Agentforce.'
      : 'I work directly with enterprise customers to build and deploy agents on Agentforce.',
    narrative: [
      profile.joining
        ? 'My focus will be connecting agents to customer data and APIs, defining which actions need human approval and testing performance on real customer workflows.'
        : 'I connect agents to customer data and APIs, define which actions need human approval and test performance on real customer workflows.',
    ],
  },
  {
    company: 'IDEMIA', logo: `${base}/logos/co-idemia.png`, role: 'GenAI Domain Lead',
    period: '2025 – 2026', location: 'France',
    summary: 'Owned the architecture and backend of INSIDER, IDEMIA’s AI platform. Led AI red teaming on AWS.',
    narrative: [
      'I led the team that took INSIDER to production on Amazon Bedrock and AgentCore. I set priorities with the Chief Data Officer and built an MCP server so customers could query product data in plain English.',
      'I designed the red teaming program with our CISO, cybersecurity and security operations teams. To track INSIDER’s quality, I paired automated evaluations in MLflow with human review.',
      'I also led engineering for eSIM analytics and AI agents on Smart Connect AI (SCAI). Mobile operators can investigate eSIM issues and approve fixes in the same conversation.',
    ],
    stack: ['AWS', 'Python', 'TypeScript', 'PostgreSQL', 'Docker', 'Terraform'],
    link: { label: 'Explore Smart Connect AI at IDEMIA', href: 'https://www.idemia.com/data-analytics-ai-esim' },
  },
  {
    company: 'IDEMIA', logo: `${base}/logos/co-idemia.png`, role: 'Data Scientist',
    period: '2023 – 2024', location: 'France',
    summary: 'Built pipelines that processed about 1 million eSIM events a day for customer billing and KPI reporting.',
    narrative: [
      'I tuned batch and streaming pipelines for cost and throughput and improved recovery after ingestion failures.',
      'Two colleagues and I built the first INSIDER prototype. I wrote the backend that let agents search internal documents and call tools through Amazon Bedrock.',
      'I helped build an AWS IoT system that used machine learning to flag abnormal robot vibrations. The program reported up to 10% less downtime and a two-year increase in robot lifespan.',
    ],
    stack: ['AWS', 'Scala', 'Spark', 'Flink', 'Airflow', 'Python'],
    link: { label: 'How IDEMIA used AWS IoT to reduce robot downtime', href: 'https://aws.amazon.com/fr/blogs/industries/idemia-how-a-global-leader-in-identity-leverages-aws-to-improve-productivity-in-manufacturing/' },
  },
  {
    company: 'Société Générale', logo: `${base}/logos/co-societegenerale.svg`, role: 'Data Scientist',
    period: '2021 – 2022', location: 'France',
    summary: 'Automated tagging for 100,000 training courses across 20 topics, saving the equivalent of three full-time roles.',
    narrative: [
      'I built NLP models to analyze HR survey responses and classify course descriptions. We integrated the classifier into the catalog pipeline so new courses arrived with the right topic already assigned.',
    ],
    stack: ['Python', 'PyTorch', 'Spark'],
  },
];

export const features = [
  {
    title: 'From data scientist to GenAI domain lead',
    format: 'IDEMIA interview',
    duration: '4 min 30 sec',
    icon: 'play',
    href: 'https://www.youtube.com/watch?v=pI2Uu-LL5HU',
  },
  {
    title: 'Who’s accountable when AI shapes a decision?',
    format: 'My article for IDEMIA',
    duration: '4 min read',
    icon: 'article',
    href: 'https://www.idemia.com/insights/generative-ai-not-wave-its-decision-shift',
  },
] as const;

export const expertise = [
  {
    title: 'AI agents',
    tools: 'Agentforce, Amazon Bedrock and AgentCore',
    methods: 'RAG, fine-tuning, inference optimization, evaluation and AI red teaming',
  },
  {
    title: 'Data engineering',
    tools: 'Apache Spark, Flink, Airflow and Kedro',
    methods: 'Batch processing, event streaming and real-time analytics',
  },
  {
    title: 'Cloud & DevOps',
    tools: 'AWS, Terraform, Docker, Kubernetes, Jenkins and GitHub Actions',
    methods: 'Infrastructure as code, continuous delivery, MLOps and LLMOps',
  },
];

export const languages = [
  { title: 'Programming', value: 'Python, TypeScript, JavaScript, Scala, Go and SQL' },
  { title: 'Languages', value: 'French (native) and English (fluent)' },
];

export const certifications = [
  'AWS Certified Solutions Architect – Associate',
  'AWS Certified Data Engineer – Associate',
];

export const education = [
  { school: 'ESIEA, Paris', logo: `${base}/logos/co-esiea.png`, href: 'https://www.esiea.fr/en/homepage/', detail: 'Master’s degree in engineering', period: '2015 – 2021', focus: 'Major in AI and Data Science' },
  { school: 'Université de Sherbrooke', logo: `${base}/logos/co-sherbrooke.png`, href: 'https://www.usherbrooke.ca', detail: 'Engineering exchange semester', period: '2020', focus: 'Distributed systems, databases and software design' },
];
