export interface SocialLink { label: string; href: string; icon: string; }
export interface JobLink { label: string; href: string; }
export interface Job {
  company: string; logo: string; role: string; period: string; location: string;
  summary: string; narrative: string; stack: string[]; links?: JobLink[];
}
export interface EduItem { school: string; logo?: string; href?: string; detail: string; period: string; focus: string; }
export interface Logo { name: string; src: string; }

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

export const techLogos: Record<string, string> = {
  'Terraform': `${BASE}/logos/terraform.svg`,
  'Airflow': `${BASE}/logos/airflow.svg`,
  'Docker': `${BASE}/logos/docker.svg`,
  'Python': `${BASE}/logos/python.svg`,
  'Scala': `${BASE}/logos/scala.svg`,
  'TypeScript': `${BASE}/logos/typescript.svg`,
  'JavaScript': `${BASE}/logos/javascript.svg`,
  'Spark': `${BASE}/logos/spark.svg`,
  'Flink': `${BASE}/logos/flink.svg`,
  'Hadoop': `${BASE}/logos/hadoop.svg`,
  'React': `${BASE}/logos/react.svg`,
  'Next.js': `${BASE}/logos/nextjs.svg`,
  'NestJS': `${BASE}/logos/nestjs.svg`,
  'Tableau': `${BASE}/logos/tableau.svg`,
  'Dash': `${BASE}/logos/dash.svg`,
  'PyTorch': `${BASE}/logos/pytorch.svg`,
  'PostgreSQL': `${BASE}/logos/postgresql.svg`,
  'Redis': `${BASE}/logos/redis.svg`,
  'VS Code': `${BASE}/logos/vscode.svg`,
  'Jupyter': `${BASE}/logos/jupyter.svg`,
  'GitHub': `${BASE}/logos/github.svg`,
  'GitHub Actions': `${BASE}/logos/githubactions.svg`,
  'Jenkins': `${BASE}/logos/jenkins.svg`,
  'Bitbucket': `${BASE}/logos/bitbucket.svg`,
  'Confluence': `${BASE}/logos/confluence.svg`,
  'Jira': `${BASE}/logos/jira.svg`,
};

export const stackLogo = (name: string): string =>
  techLogos[name] ?? `${BASE}/logos/aws.svg`;

export const site = {
  name: 'Pierre',
  title: 'Lead AI Engineer - building AI-powered systems on AWS',
  // Rendered as HTML - highlighted terms use <span class="hl"> for the blue accent.
  pitch:
    'I know three things well - <span class="hl">Applied AI</span>, <span class="hl">Cloud Architecture</span> and <span class="hl">Data Engineering</span>. My goal is to bridge the gap between what artificial intelligence can do and what enterprises actually need.',
  // TODO: review tagline wording with Pierre
  tagline: 'Technology is the means, not the goal.',
};

export const socials: SocialLink[] = [
  { label: 'GitHub', href: 'https://github.com/pierrehanne', icon: `${BASE}/logos/github.svg` },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/pierre-hanne-a590b5132', icon: `${BASE}/logos/linkedin.svg` },
];

// Official brand logos (Devicon), self-hosted in public/logos/
// Ordered by category: Cloud & Infra → Languages → Data & Orchestration
export const heroLogos: Logo[] = [
  { name: 'AWS', src: `${BASE}/logos/aws.svg` },
  { name: 'Terraform', src: `${BASE}/logos/terraform.svg` },
  { name: 'Docker', src: `${BASE}/logos/docker.svg` },
  { name: 'Python', src: `${BASE}/logos/python.svg` },
  { name: 'Scala', src: `${BASE}/logos/scala.svg` },
  { name: 'TypeScript', src: `${BASE}/logos/typescript.svg` },
  { name: 'Apache Spark', src: `${BASE}/logos/spark.svg` },
  { name: 'Apache Flink', src: `${BASE}/logos/flink.svg` },
  { name: 'Apache Airflow', src: `${BASE}/logos/airflow.svg` },
];

export const jobs: Job[] = [
  {
    company: 'IDEMIA', logo: `${BASE}/logos/co-idemia.png`, role: 'Lead AI Engineer', period: '2025 - Present', location: 'Headquarters, France',
    summary: 'Own the architecture and lead development of INSIDER, IDEMIA\'s multi-tenant GenAI platform - now serving 500+ recurring monthly users across internal teams and external customers.',
    narrative: 'Took the award-winning INSIDER MVP to production as a multi-tenant platform, owning the architecture and leading development while shaping the roadmap with the Chief Data Officer and mentoring junior engineers.\n\nArchitected a governed GenAI platform - a web app and admin panel enforcing company security and data-governance policy - powering agentic use cases from document and deck generation to LLM-native dashboards and email-triggered workflows. Built and exposed MCP servers to external customers, including a Text2SQL service for querying product data. Established the evaluation and monitoring layer with MLflow, LLM-as-judge, and human annotation to keep quality measurable.\n\nDrove organization-wide adoption through an internal AI Ambassador Program, and opened the platform to external customers - scaling INSIDER to 500+ recurring monthly users.',
    stack: ['AWS', 'Terraform', 'Docker', 'Jenkins', 'Bitbucket', 'Confluence', 'Jira', 'TypeScript', 'JavaScript', 'Python', 'React', 'Next.js', 'NestJS', 'Spark', 'Airflow', 'PostgreSQL'],
    links: [
      { label: `Read: "Generative AI is not a wave; it's a decision shift"`, href: 'https://www.idemia.com/insights/generative-ai-not-wave-its-decision-shift' },
    ],
  },
  {
    company: 'IDEMIA', logo: `${BASE}/logos/co-idemia.png`, role: 'Machine Learning Engineer', period: '2023 - 2025', location: 'Headquarters, France',
    summary: 'Part of IDEMIA\'s global data team, building data pipelines and services on AWS - then co-building the award-winning GenAI MVP that became INSIDER.',
    narrative: 'I joined IDEMIA\'s global data team - engineers across France, Poland, Morocco, and Spain - responsible for collecting internal and product data and turning it into data services exposed internally and to customers: dashboards, streaming dashboards, ML models like fraud detection and inventory forecasting, and GenAI services. My first focus was collecting eSIM events emitted by IDEMIA\'s SMDP+ product, building the batch and streaming pipelines behind them. I then moved to the platform side, designing reusable AWS Terraform modules and generic libraries and building the Airflow DAG pipelines the wider team ran on.\n\nWhen C-level leadership asked whether IDEMIA should buy or build a GenAI capability, I joined an AWS GenAI program and a team of three to answer it by building one. We shipped INSIDER, a web-app MVP that runs RAG over internal documents while respecting IDEMIA\'s privacy constraints - and it won the Group IT Trophy for Most Innovative Project of the Year. I owned the backend, building a custom orchestration layer over the Bedrock Converse API to create agents and attach tools, which cut the friction of reaching internal information and improved how knowledge flows across the organization.',
    stack: ['AWS', 'Terraform', 'Docker', 'Jenkins', 'Bitbucket', 'Confluence', 'Jira', 'Scala', 'TypeScript', 'Python', 'Spark', 'Flink', 'Airflow', 'PostgreSQL', 'Redis'],
    links: [
      { label: 'Read: “How IDEMIA leverages AWS to improve productivity in manufacturing”', href: 'https://aws.amazon.com/fr/blogs/industries/idemia-how-a-global-leader-in-identity-leverages-aws-to-improve-productivity-in-manufacturing/' },
    ],
  },
  {
    company: 'Société Générale', logo: `${BASE}/logos/co-societegenerale.svg`, role: 'Data Scientist', period: '2021 - 2023', location: 'Headquarters, France',
    summary: 'Data Scientist in the HR Datalab, working on group-wide HR data from the on-premise HR DataHub - from exploratory PoCs to a production NLP classification system.',
    narrative: 'Inside the HR Datalab, I worked on group-wide HR data drawn from the on-premise HR DataHub, delivering exploratory PoCs and analyses across HRIS domains that surfaced actionable insights - and a high-ROI opportunity in training-catalog classification.\n\nTraining catalogs were tagged manually, with the same topic mapped inconsistently across sources, so I built an NLP text-classification model to map 200K+ courses to a single source-of-truth taxonomy, reaching 94% accuracy and saving 4 FTE/month. To keep pace with continuous catalog ingestion feeding the website, I productionized the classifier into the ingestion pipeline alongside a data architect, DevOps, and an ML engineer, so every new training is auto-tagged on ingest and displays with the correct topic automatically.',
    stack: ['VS Code', 'Jupyter', 'GitHub', 'GitHub Actions', 'Hadoop', 'Spark', 'Python', 'PyTorch', 'Dash', 'Tableau'],
  },
];

export const education: EduItem[] = [
  { school: 'ESIEA', logo: `${BASE}/logos/co-esiea.png`, href: 'https://www.esiea.fr/en/homepage/', detail: "Master's degree, Engineering School", period: '2015 - 2021', focus: 'Big Data, Data Science, Computer Science, Cloud Architecture, Cybersecurity.' },
  { school: 'Sherbrooke University', logo: `${BASE}/logos/co-sherbrooke.png`, href: 'https://www.usherbrooke.ca', detail: 'Exchange semester, Engineering Department', period: '2020', focus: 'Design patterns, Distributed Programs, Databases, Network, Management.' },
];
