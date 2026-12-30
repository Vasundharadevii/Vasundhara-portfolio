// Skills, achievements, certifications and education, from the resumes.

export const skills = [
  {
    title: 'Programming Languages',
    items: ['Python', 'JavaScript', 'TypeScript', 'SQL'],
  },
  {
    title: 'Frontend Development',
    items: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'HTML5', 'CSS3', 'Bootstrap 5', 'jQuery', 'AJAX', 'Streamlit', 'Responsive Design'],
  },
  {
    title: 'Backend Development',
    items: ['FastAPI', 'Django', 'Django REST Framework', 'Django Channels (WebSockets)', 'Pydantic', 'SQLAlchemy', 'REST APIs', 'JWT / Token Auth', 'Role-Based Access Control'],
  },
  {
    title: 'Databases',
    items: ['PostgreSQL', 'MySQL', 'SQLite', 'Qdrant', 'ChromaDB'],
  },
  {
    title: 'AI & Generative AI',
    items: [
      'LLM APIs (Groq)', 'Prompt Engineering', 'RAG', 'Embeddings', 'sentence-transformers',
      'Hybrid Search (BM25 + Vector)', 'Reranking', 'Query Rewriting', 'RAGAS Evaluation',
      'LangGraph', 'LangChain', 'Multi-Agent Systems', 'Tool Calling', 'Human-in-the-Loop',
      'Checkpointing', 'Whisper (Speech-to-Text)', 'Text-to-Speech', 'Langfuse Tracing', 'Prompt Injection Defence',
    ],
  },
  {
    title: 'Developer Tools',
    items: ['Git', 'GitHub', 'PyTest', 'Vercel', 'Render', 'CI/CD from GitHub', 'Environment-Variable Secrets', 'Pandas', 'Power BI'],
  },
]

export const achievements = [
  {
    numeral: 'I',
    role: 'Team Lead',
    org: 'Innovate Sphere Club',
    context: 'Vignan’s Institute of Engineering for Women',
    summary: 'Led the team that planned and ran the club’s technical events.',
    points: [
      'Coordinated planning, workshops and sessions across student teams.',
      'Handled team communication and scheduling to keep several campus initiatives on track.',
      'Prepared structured presentations, schedules and documentation for club programmes.',
    ],
  },
  {
    numeral: 'II',
    role: 'Member',
    org: 'IIED Cell',
    orgFull: 'Innovation, Incubation & Entrepreneurship Development',
    context: 'Vignan’s Institute of Engineering for Women',
    summary: 'Helped plan and run campus ideathons and student innovation events.',
    points: [
      'Worked with cross-functional student organisers on ideathons and pitch sessions.',
      'Supported participant coordination and smooth day-of event operations.',
      'Helped compile event documentation, decks and post-session notes.',
    ],
  },
]

export const certifications = [
  {
    title: 'Data Analytics with Python',
    issuer: 'NPTEL — IIT Roorkee',
    date: '2025',
    text: 'Python-based data manipulation, exploratory data analysis and statistical analytics.',
  },
  {
    title: 'JavaScript Essentials 1',
    issuer: 'Cisco Networking Academy',
    date: 'Oct 2023',
    text: 'Core JavaScript syntax, data types, control flow, functions and error handling.',
  },
]

export const journey = [
  {
    when: '2020',
    title: 'Secondary School Certificate (Class X)',
    place: 'Mrs. Mariadas School',
    grade: 'Percentage: 99%',
    type: 'education',
  },
  {
    when: '2022',
    title: 'Intermediate (Class XII)',
    place: 'Sri Chaitanya Junior College',
    grade: 'Percentage: 77%',
    type: 'education',
  },
  {
    when: '2022 – 2026',
    title: 'B.Tech, Electronics and Communication Engineering',
    place: 'Vignan’s Institute of Engineering for Women',
    grade: 'CGPA: 7.56 / 10',
    type: 'education',
  },
  {
    when: 'Oct 2023',
    title: 'JavaScript Essentials 1',
    place: 'Cisco Networking Academy',
    detail: 'First formal step into web development.',
    type: 'milestone',
  },
  {
    when: '2025',
    title: 'Data Analytics with Python',
    place: 'NPTEL — IIT Roorkee',
    detail: 'Built a foundation in Python, EDA and analytics.',
    type: 'milestone',
  },
  {
    when: 'Recent work',
    title: 'From web apps to products and AI systems',
    place: 'CrickBid · VoxBridge · DocuMind · AgentHive',
    detail: 'Delivered a real-time auction platform for a client’s live tournament, then built RAG pipelines, multi-agent systems and an AI assistant platform.',
    type: 'milestone',
  },
]
