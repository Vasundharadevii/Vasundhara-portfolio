// All project content is taken from Vasundhara's resumes.
// Screenshots are genuine: CrickBid images were captured from the live
// deployment, VoxBridge images come from the project's own user manual.
// Projects without real screenshots show an architecture diagram instead,
// clearly labelled as a diagram.
//
// To add a GitHub link for a project, fill in links.github.

export const crickbid = {
  slug: 'crickbid',
  title: 'CrickBid',
  altTitle: 'ArenaOS',
  kind: ['Full-Stack'],
  tagline: 'A real-time cricket player auction platform, built with a client and used to run a live tournament auction.',
  client: 'A local cricket tournament organizer',
  brief:
    'The organizer was running player auctions on software with clear limitations, alongside manual spreadsheets and paper bid sheets. Bids, team budgets and squad rules all had to be tracked by hand, live, in front of teams and an audience.',
  process: [
    {
      title: 'Listening first',
      text: 'Sat down with the organizer to understand how their auction actually ran: who operates it, what the audience needs to see, and where the existing software and spreadsheets broke down.',
    },
    {
      title: 'Turning needs into scope',
      text: 'Translated those conversations into concrete requirements: team and player registration, Star / Gold / Silver categories, budget rules, a live display and exportable reports.',
    },
    {
      title: 'Agreeing expectations',
      text: 'Discussed and negotiated what would be delivered for auction day, prioritising the features the event could not run without.',
    },
    {
      title: 'Delivering for the live event',
      text: 'Built, deployed and handed over a working platform that ran the tournament’s live player auction.',
    },
  ],
  features: [
    {
      title: 'Synchronised live views',
      text: 'Operator console, audience display and a 1920×1080 transparent OBS / YouTube Live overlay stay in sync in real time over WebSockets.',
    },
    {
      title: 'Max-Bid reserve algorithm',
      text: 'Calculates how much each team can still bid while keeping enough purse to complete its squad, enforcing budgets and squad rules.',
    },
    {
      title: 'No double sales',
      text: 'Atomic transactions with row-level locking in PostgreSQL ensure a player can never be sold twice.',
    },
    {
      title: 'Undo / redo with audit trail',
      text: 'An audit-log-based engine lets the operator reverse and replay auction actions safely during the live event.',
    },
    {
      title: 'Self-service registration',
      text: 'Teams and players register themselves, with payment verification and a public registration-status check.',
    },
    {
      title: 'Reports & exports',
      text: 'Print-ready PDF directories (ReportLab) and formatted multi-sheet Excel reports (OpenPyXL) for final squads.',
    },
    {
      title: 'Access control',
      text: 'Token authentication and role-based access control, with each tournament’s data isolated per organizer.',
    },
    {
      title: 'Tested & deployed',
      text: 'React / TypeScript frontend on Vercel with CI/CD from GitHub; Django backend on Render with an automated build script. 18 automated Django tests.',
    },
  ],
  contributions: [
    'Gathered requirements directly from the client and shaped them into a buildable scope.',
    'Designed the interface and its visual system, including the broadcast overlay and audience display.',
    'Built the Django REST Framework and Django Channels (ASGI / WebSocket) backend on PostgreSQL.',
    'Built the React + TypeScript frontend with Tailwind CSS and Framer Motion.',
    'Deployed and maintained the frontend on Vercel and the backend on Render.',
  ],
  stack: [
    'React 18', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Django REST Framework',
    'Django Channels', 'WebSockets', 'PostgreSQL', 'ReportLab', 'OpenPyXL', 'Vercel', 'Render',
  ],
  images: [
    { src: import.meta.env.BASE_URL + 'projects/crickbid-auction.webp', alt: 'CrickBid live auction broadcast display for the CricBid Premier League demo', caption: 'Live auction display — the broadcast-style view shown to the audience' },
    { src: import.meta.env.BASE_URL + 'projects/crickbid-teams.webp', alt: 'CrickBid tournament page listing seven teams with remaining purse, spend and squad size', caption: 'Tournament dashboard — team purses, spend and squad counts, with PDF exports' },
    { src: import.meta.env.BASE_URL + 'projects/crickbid-home.webp', alt: 'CrickBid landing page with the demo tournament card', caption: 'Landing page — tournaments, registration status and organizer sign-in' },
  ],
  links: {
    live: 'https://crick-auction-eight.vercel.app',
    github: 'https://github.com/Vasundharadevii/Crick_Auction',
  },
}

export const projects = [
  {
    slug: 'voxbridge',
    title: 'VoxBridge',
    kind: ['AI Engineering', 'Full-Stack'],
    tagline: 'Multi-tenant AI assistant platform for clinics, restaurants and stores.',
    overview:
      'An AI assistant platform where each business gets its own AI agent. The agent answers customer questions through chat or simulated voice calls using that business’s own documents (RAG), and can book, reschedule and cancel appointments.',
    problem:
      'Small businesses field the same customer questions and booking requests all day. VoxBridge lets them hand those to an assistant grounded in their own information, while keeping sensitive actions safe and reliable.',
    contributions: [
      'Developed the LLM tool-calling engine supporting OpenAI-compatible and Anthropic models.',
      'Engine validates inputs, asks the customer to confirm sensitive actions, prevents duplicate actions, logs operations, and falls back to a rule-based assistant if the model fails.',
      'Prevented double bookings with unique database indexes, slot holds and row locking — verified with a test where six users try to book the same slot at once and only one succeeds.',
      'Implemented 63 automated tests across the project.',
    ],
    stack: ['Python', 'FastAPI', 'React', 'TypeScript', 'PostgreSQL', 'RAG', 'LLM Tool Calling'],
    images: [
      { src: import.meta.env.BASE_URL + 'projects/voxbridge-chat.webp', alt: 'VoxBridge test chat with the clinic assistant answering insurance and parking questions', caption: 'Testing the assistant — answers grounded in the clinic’s own knowledge' },
      { src: import.meta.env.BASE_URL + 'projects/voxbridge-dashboard.webp', alt: 'VoxBridge business dashboard showing appointments, chats and AI actions', caption: 'Business dashboard — appointments and actions taken by the AI' },
      { src: import.meta.env.BASE_URL + 'projects/voxbridge-knowledge.webp', alt: 'VoxBridge knowledge base page for uploading business documents', caption: 'Knowledge base — the documents each assistant answers from' },
      { src: import.meta.env.BASE_URL + 'projects/voxbridge-appointments.webp', alt: 'VoxBridge appointments page listing scheduled bookings', caption: 'Appointments — bookings created, rescheduled or cancelled through the assistant' },
    ],
    imageNote: 'Screenshots from the VoxBridge user manual; numbered callouts belong to the manual.',
    links: { live: '', github: '' },
  },
  {
    slug: 'documind',
    title: 'DocuMind',
    kind: ['AI Engineering'],
    tagline: 'Advanced RAG pipeline for question answering over many documents.',
    overview:
      'A document Q&A system that goes beyond basic RAG. Documents are split by headings and sections rather than fixed sizes, and every chunk keeps its file, page and section, so each answer cites its exact source.',
    problem:
      'Basic RAG often retrieves the wrong passage and gives answers you cannot trace. DocuMind focuses on retrieval accuracy and verifiable citations, and measures quality instead of guessing.',
    contributions: [
      'Structure-aware chunking with file, page and section metadata for exact citations.',
      'Hybrid retrieval: BM25 keyword search plus vector search in Qdrant.',
      'Cross-encoder reranking to keep only the best chunks, and query rewriting for vague or follow-up questions.',
      'Evaluated with RAGAS (faithfulness, answer relevancy, context precision) on a test set with known answers, and used the scores to tune chunk size, top-k and reranking.',
      'A later iteration extends it into a knowledge platform with multi-tenant workspaces, role-based access control, document-level authorization, conversation history and usage analytics.',
    ],
    stack: ['Python', 'LangChain', 'Qdrant', 'sentence-transformers', 'BM25', 'Cross-Encoder', 'Groq LLM', 'RAGAS', 'FastAPI'],
    diagram: ['Documents', 'Section-aware chunks', 'BM25 + Vector search', 'Cross-encoder rerank', 'Cited answer', 'RAGAS evaluation'],
    links: { live: '', github: '' },
  },
  {
    slug: 'agenthive',
    title: 'AgentHive',
    kind: ['AI Engineering'],
    tagline: 'Supervisor-led multi-agent system that researches, analyses and writes reports.',
    overview:
      'A supervisor agent splits a request into tasks and hands each one to a specialist: a researcher that searches the web, a data analyst that works with Pandas, and a writer that drafts the report.',
    problem:
      'Single-prompt agents struggle with multi-step work and can loop or make unsupported claims. AgentHive structures the work, checks it, and keeps a human in control of the final output.',
    contributions: [
      'Supervisor reads shared state to decide which agent works next.',
      'Reviewer agent sends drafts back when a claim has no source; step limits stop agents from looping.',
      'Human approval step before the final report, with LangGraph checkpoints so runs can pause and resume.',
      'Every agent call traced in Langfuse, showing which agent did what, with tokens and latency.',
    ],
    stack: ['Python', 'LangGraph', 'LangChain', 'Groq LLM', 'Tavily Search', 'Pandas', 'Langfuse', 'FastAPI', 'Streamlit'],
    diagram: ['Request', 'Supervisor', 'Researcher · Analyst · Writer', 'Reviewer', 'Human approval', 'Report'],
    links: { live: '', github: '' },
  },
  {
    slug: 'skyindia-weather',
    title: 'SkyIndia Weather',
    kind: ['Full-Stack'],
    tagline: 'Responsive weather dashboard with live conditions, AQI and opt-in email alerts.',
    overview:
      'A weather dashboard for Indian cities showing live conditions, air quality, hourly and 7-day forecasts and weather tips, updated with AJAX without page reloads.',
    problem:
      'Weather data comes from several services that can fail or return gaps. The app combines them reliably and adds an alert feature that respects consent and cannot be abused.',
    contributions: [
      'Integrated Open-Meteo Weather, Geocoding and Air Quality REST APIs with 10-minute caching, input validation and friendly fallback states.',
      'Built the responsive interface with HTML5, CSS3, Bootstrap 5, jQuery and AJAX.',
      'Added an optional daily email alert (Brevo API) with OTP verification, rate limiting, lockout on failed attempts, consent tracking, duplicate-send protection and pause / unsubscribe controls.',
      'Kept API secrets in environment variables.',
    ],
    stack: ['JavaScript', 'HTML5', 'CSS3', 'Bootstrap 5', 'jQuery', 'AJAX', 'Django', 'REST APIs', 'Brevo API'],
    diagram: ['City search', 'Geocoding', 'Weather + AQI APIs', '10-min cache', 'Dashboard', 'OTP-verified alerts'],
    links: { live: '', github: 'https://github.com/Vasundharadevii/SkyIndia' },
  },
  {
    slug: 'shopping-behavior-analysis',
    title: 'Customer Shopping Behavior Analysis',
    kind: ['Data'],
    tagline: 'SQL, Pandas and Power BI analysis of customer purchasing patterns.',
    overview:
      'An analysis of customer purchasing behaviour, sales trends, subscription patterns and product performance, presented in interactive Power BI dashboards.',
    problem:
      'Raw shopping data is messy and hard to act on. The project cleans it, queries it, and turns it into dashboards a team can use to make decisions.',
    contributions: [
      'Wrote structured SQL queries in MySQL to analyse purchases, sales trends, subscriptions and product performance.',
      'Cleaned and transformed the dataset in Pandas, handling missing values and engineering derived features.',
      'Designed interactive Power BI dashboards for customer segments, revenue trends and key metrics.',
    ],
    stack: ['SQL', 'MySQL', 'Python', 'Pandas', 'Power BI'],
    diagram: ['Raw data', 'Pandas cleaning', 'MySQL queries', 'Power BI dashboards'],
    links: { live: '', github: '' },
  },
]

export const projectFilters = ['All', 'AI Engineering', 'Full-Stack', 'Data']

export const allProjects = [crickbid, ...projects]
