const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export const profile = {
  name: 'Pierre Hanne',
  role: 'Senior Forward Deployed Engineer',
  location: 'Paris, France',
  company: 'Salesforce',
  logo: `${base}/logos/co-salesforce.svg`,
  pitch: 'I turn complex problems into systems that scale. From data pipelines to AI agents, I design the architecture and build what brings it to life.',
};

export const socials = {
  linkedin: { label: 'LinkedIn', href: 'https://www.linkedin.com/in/pierre-hanne-a590b5132', icon: `${base}/logos/linkedin.svg` },
  github: { label: 'GitHub', href: 'https://github.com/pierrehanne', icon: `${base}/logos/github.svg` },
  trailhead: { label: 'Trailhead', href: 'https://www.salesforce.com/trailblazer/n5r5rgda08i8ptidww', icon: profile.logo },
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
}

export const jobs: Job[] = [
  {
    company: profile.company,
    logo: profile.logo,
    role: profile.role,
    period: '2026 – Present',
    location: profile.location,
  },
  {
    company: 'IDEMIA', logo: `${base}/logos/co-idemia.png`, role: 'GenAI Domain Lead',
    period: '2025 – 2026', location: 'France',
  },
  {
    company: 'IDEMIA', logo: `${base}/logos/co-idemia.png`, role: 'Data Scientist',
    period: '2023 – 2024', location: 'France',
  },
  {
    company: 'Société Générale', logo: `${base}/logos/co-societegenerale.svg`, role: 'Data Scientist',
    period: '2021 – 2022', location: 'France',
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
  {
    title: 'eSIM analytics and AI agents for mobile operators',
    format: 'Smart Connect AI · IDEMIA',
    icon: 'external',
    href: 'https://www.idemia.com/data-analytics-ai-esim',
  },
  {
    title: 'Machine learning for predictive maintenance',
    format: 'IDEMIA case study · AWS',
    icon: 'article',
    href: 'https://aws.amazon.com/fr/blogs/industries/idemia-how-a-global-leader-in-identity-leverages-aws-to-improve-productivity-in-manufacturing/',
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
  { name: 'Salesforce Certified Agentforce Specialist', logo: profile.logo },
  { name: 'AWS Certified Solutions Architect – Associate', logo: stackLogo('AWS') },
  { name: 'AWS Certified Data Engineer – Associate', logo: stackLogo('AWS') },
];

export const education = [
  { school: 'ESIEA, Paris', logo: `${base}/logos/co-esiea.png`, href: 'https://www.esiea.fr/en/homepage/', detail: 'Master’s degree in engineering', period: '2015 – 2021', focus: 'Major in AI and Data Science' },
  { school: 'Université de Sherbrooke', logo: `${base}/logos/co-sherbrooke.png`, href: 'https://www.usherbrooke.ca', detail: 'Engineering exchange semester', period: '2020', focus: 'Distributed systems, databases and software design' },
];
