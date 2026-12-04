// Single source of truth for site content, transcribed from the ML Engineer resume.
// Text wrapped in **double asterisks** is rendered bold.

export interface Link {
  label: string;
  href: string;
}

export interface Job {
  company: string;
  location: string;
  role: string;
  dates: string;
  bullets: string[];
  links?: Link[];
}

export interface School {
  name: string;
  location: string;
  degree: string;
  dates: string;
  note: string;
}

export interface Project {
  name: string;
  stack: string[];
  bullets: string[];
  link: Link;
}

export interface SkillGroup {
  name: string;
  items: string[];
}

export const profile = {
  name: 'Stefanus Stanley Yoga Setiawan',
  shortName: 'Stanley',
  title: 'Machine Learning Engineer',
  location: 'Melbourne, Australia',
  email: 'yoga360227@gmail.com',
  linkedin: { label: 'linkedin.com/in/stanley-yoga', href: 'https://linkedin.com/in/stanley-yoga' },
  github: { label: 'github.com/stanleyyoga123', href: 'https://github.com/stanleyyoga123' },
};

export const summary: string[] = [
  'Machine Learning Engineer with 2.5 years full-time at tiket.com and 6 months of part-time freelance work, taking ML models to production through deployment automation, serving, and cloud infrastructure.',
  'Focused on ML and software engineering, working closely with DevOps, data science, and product teams.',
];

export const aiLevate: Job = {
  company: 'AI-Levate',
  location: 'Melbourne, Australia',
  role: 'AI Engineer (Part-time Freelance)',
  dates: 'Apr 2026 - Sep 2026',
  bullets: [
    '**Automated supervisor email routing** by deploying a Python workflow that extracts PDF details with Qwen vision-language models and forwards messages through AWS and Microsoft Entra integrations.',
    '**Integrated payroll and project-management data** from internal systems and SharePoint into Databricks.',
    '**Delivered an end-to-end digital credential management platform** with integrated Stripe payments by building and deploying FastAPI and React applications on AWS infrastructure provisioned through Terraform.',
  ],
};

export const tiket: Job = {
  company: 'tiket.com',
  location: 'Jakarta, Indonesia',
  role: 'Machine Learning Engineer',
  dates: 'Sep 2022 - Feb 2025',
  bullets: [
    '**Owned eight concurrent ML projects end to end** across price optimization, recommendation, ranking, computer vision, and NLP, from architecture design and code review to feature development with unit tests, performance optimization, production releases, and fixing production issues.',
    '**Designed and deployed real-time Python and FastAPI services** that handled **6,000+ requests per minute** combined under normal traffic, alongside asynchronous ML workloads on Kubernetes.',
    '**Mentored an intern** through onboarding, code review, and pair programming, guiding them to ship a model feature refresh pipeline to production.',
    '**Reduced Kubeflow releases to one Jenkins pipeline action** for training and batch-inference pipelines by automating Docker image builds, pipeline-manifest creation, and deployment.',
    '**Reduced processing costs by 90% compared with always-on workers** by using KEDA to scale image-scoring, sentiment, and paraphrasing workers to zero when the Pub/Sub backlog was empty.',
    '**Enabled query understanding and ranking** by building an ML search orchestration platform with Elasticsearch, XGBoost, and spaCy, using named entity recognition and phrase-affinity classification.',
    '**Delivered personalized nearby-location results** by building a real-time, geo-aware recommendation system with CatBoost, Elasticsearch, Redis, BigQuery, and MongoDB in production.',
    '**Built a system that processed 100,000+ images weekly** at normal production volume using TensorFlow and PyTorch image-scoring modules for object detection, image similarity, quality, and OCR.',
    '**Built a React dashboard that surfaced production pipeline monitoring information**, giving teams without direct production access visibility into Kubeflow execution status, failures, and existing alerts.',
    '**Benchmarked 17x faster GPU inference with NVIDIA TensorRT** than TensorFlow, PyTorch, and ONNX while leading the initial migration of computer vision workloads, using YOLO and EfficientNet models.',
  ],
  links: [
    {
      label: 'TensorRT article',
      href: 'https://medium.com/tiket-com/tensorrt-the-missing-piece-for-computer-vision-models-at-scale-f60987ea1b4d',
    },
  ],
};

export const tiketStats = [
  { value: '8', label: 'concurrent ML projects' },
  { value: '6,000+', label: 'requests / minute' },
  { value: '100k+', label: 'images / week' },
];

export const education: School[] = [
  {
    name: 'The University of Melbourne',
    location: 'Melbourne, Australia',
    degree: 'Master of Computer Science',
    dates: 'Feb 2025 - Dec 2026',
    note: 'Awarded the Engineering and IT Graduate Scholarship with a living allowance; completed Machine Learning Applications for Health (H1), Cluster and Cloud Computing (H1), and Distributed Systems.',
  },
  {
    name: 'Bandung Institute of Technology',
    location: 'West Java, Indonesia',
    degree: 'Bachelor of Computer Science',
    dates: 'Aug 2018 - Jul 2022',
    note: 'Graduated with honors; earned A grades in Artificial Intelligence, Machine Learning, Advanced Machine Learning, Natural Language Processing, Data Science and Data Mining, and Database Management.',
  },
];

export const skills: SkillGroup[] = [
  { name: 'Backend and Cloud', items: ['Python', 'SQL', 'FastAPI', 'REST APIs', 'Google Pub/Sub', 'AWS', 'Google Cloud'] },
  { name: 'Machine Learning', items: ['PyTorch', 'TensorFlow', 'scikit-learn', 'XGBoost', 'CatBoost', 'NLP', 'Computer Vision'] },
  { name: 'LLMs and Serving', items: ['LLMs', 'RAG', 'MCP', 'Qwen', 'Gemini', 'vLLM', 'NVIDIA Triton', 'NVIDIA TensorRT', 'ONNX'] },
  { name: 'MLOps', items: ['Kubernetes', 'Docker', 'Kubeflow', 'Jenkins', 'GitHub Actions', 'KEDA', 'Terraform', 'Prometheus', 'Jaeger', 'Loki'] },
  { name: 'Data', items: ['PostgreSQL', 'MongoDB', 'Redis', 'Elasticsearch', 'Milvus', 'BigQuery', 'Databricks'] },
];

export const projects: Project[] = [
  {
    name: 'IncidentBench',
    stack: ['Python', 'Kubernetes', 'MCP', 'vLLM', 'Prometheus', 'Jaeger', 'Loki', 'PostgreSQL'],
    bullets: [
      "**Built a multi-agent system** for my master's thesis that responds to Kubernetes incidents, triggering three LLM agents from Prometheus anomalies to find the root cause, apply a fix, and record lessons learned.",
      '**Made evaluation repeatable with 69 configured scenarios** across three microservice applications, capturing telemetry, agent sessions, and tool-call audits for offline review.',
    ],
    link: { label: 'GitHub', href: 'https://github.com/stanleyyoga123/IncidentBench' },
  },
  {
    name: 'Jev Resume Screening',
    stack: ['Python', 'FastAPI', 'React', 'OpenRouter', 'GitHub Actions', 'Vercel'],
    bullets: [
      '**Built a full-stack web app to explore TypeSafe Jev**, a newly released structured decision model, that compares a resume with a job description and explains each gap.',
      '**Designed a two-step LLM workflow** in which one model turns the job description into editable screening questions and Jev answers each one, separating unmet requirements from missing evidence.',
      '**Automated testing and deployment** with GitHub Actions, running backend and frontend tests on every pull request and deploying both apps to Vercel on merges to main.',
    ],
    link: { label: 'GitHub', href: 'https://github.com/stanleyyoga123/jev-screening' },
  },
  {
    name: 'ESCI Search',
    stack: ['Python', 'FastAPI', 'Elasticsearch', 'NVIDIA Triton', 'ONNX', 'Docker'],
    bullets: [
      '**Built a two-stage product search service** on the Amazon ESCI dataset, where a FastAPI gateway retrieves BM25 candidates from Elasticsearch and reranks them with a cross-encoder served on NVIDIA Triton.',
      '**Served the cross-encoder as an int8 ONNX model** through a Triton ensemble with server-side tokenization and dynamic batching, and grouped titles by length to reduce padding in rerank requests.',
    ],
    link: { label: 'GitHub', href: 'https://github.com/stanleyyoga123/simple-triton-showcase' },
  },
  {
    name: 'TikTekTo',
    stack: ['Python', 'Milvus', 'Google Gemini', 'RAG'],
    bullets: [
      "**Placed third of 60+ teams** at the University of Melbourne's FEIT Hackathon 2025, building the backend.",
      "**Generated learning pathways** from uploaded documents or structured profiles by combining Milvus vector retrieval with Google Gemini, tailoring each pathway to the user's background and career goals.",
    ],
    link: { label: 'GitHub', href: 'https://github.com/stanleyyoga123/TikTekTo' },
  },
];

export const publication = {
  title: 'Lexical Complexity Prediction using Deep Learning with Sentence and Word Features',
  venue: 'ICAICTA, 2022',
  note: 'First author of a lexical complexity study using BERT, RoBERTa, XLNet, Word2vec, and FastText.',
  links: [
    { label: 'Paper', href: 'https://doi.org/10.1109/ICAICTA56449.2022.9932964' },
    { label: 'Code', href: 'https://github.com/stanleyyoga123/Complexity-Prediction-SemEval2021' },
  ] as Link[],
};
