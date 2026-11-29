export const EXTRA_STANDALONE_APPS = [
  // Learning & Study (expanding breadth)
  {
    id: 'shepherd-study',
    name: 'Mindgrasp? No — Caktus? Paid. Use StudyRaid / Khan Academy',
    url: 'https://www.khanacademy.org',
    skip: true
  },
  {
    id: 'coursera-coach',
    name: 'Socratic by Google? Discontinued. Use CK-12 / OpenStax',
    url: 'https://www.ck12.org/flexi/',
    skip: true
  },
  {
    id: 'algebrator-mathgpt',
    name: 'MathGPTPro (MathOS)',
    url: 'https://mathgptpro.com',
    category: 'Learning & Study',
    freeAllowance: 'Free daily math solves',
    accountRequired: 'Optional',
    hasOptionalPro: true,
    points: [
      'Reads photographed calculus, algebra, and physics worksheets',
      'Explains each derivation step and lets you ask why on any line',
      'Free daily credits solve problems without requiring a card'
    ]
  },
  {
    id: 'gauthmath',
    name: 'Gauth',
    url: 'https://www.gauthmath.com',
    category: 'Learning & Study',
    freeAllowance: 'Free daily math & chem checks',
    accountRequired: 'Optional',
    hasOptionalPro: true,
    points: [
      'Scans equations and word problems across math, physics, chemistry',
      'Displays clear step-by-step graphs and formula breakdowns',
      'Free web solver handles standard daily homework queries'
    ]
  },
  {
    id: 'anki-cards-zo',
    name: 'Zorbi',
    url: 'https://zorbi.cards',
    category: 'Learning & Study',
    freeAllowance: 'Free unlimited flashcard study',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Turns Notion pages, PDFs, and web highlights into spaced flashcards',
      'Chrome extension captures study cards while reading articles',
      'Free plan includes unlimited study reviews across web and mobile'
    ]
  },
  {
    id: 'brainscape-ai',
    name: 'Brainscape',
    url: 'https://www.brainscape.com',
    category: 'Learning & Study',
    freeAllowance: 'Free flashcard study + AI gen',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Confidence-based spaced repetition flashcards across 1,000+ subjects',
      'Paste study notes or outlines to draft flashcard decks quickly',
      'Free tier covers creating, sharing, and studying personal decks'
    ]
  },
  {
    id: 'memrise-ai',
    name: 'Memrise',
    url: 'https://www.memrise.com',
    category: 'Learning & Study',
    freeAllowance: 'Free language courses + MemBot',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Pairs native-speaker video clips with AI MemBot chat scenarios',
      'Practices realistic cafe, travel, and work dialogues in 20+ tongues',
      'Core vocabulary lessons and starter AI chats are free'
    ]
  },
  {
    id: 'busuu-lang',
    name: 'Busuu',
    url: 'https://www.busuu.com',
    category: 'Learning & Study',
    freeAllowance: 'Free structured lessons',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'CEFR-aligned language tracks with AI vocabulary review intervals',
      'Includes native community corrections on your spoken/written drills',
      'Core course curriculum stays free without mandatory subscription'
    ]
  },
  {
    id: 'lingq-free',
    name: 'LingQ',
    url: 'https://www.lingq.com',
    category: 'Learning & Study',
    freeAllowance: 'Free reading & audio import',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Learn languages by reading real news, YouTube transcripts, and stories',
      'AI simplifies articles and translates idioms in context on tap',
      'Free tier covers starter LingQ word tracking and audio lessons'
    ]
  },
  {
    id: 'tldr-wiki-wand',
    name: 'Wikiwand',
    url: 'https://www.wikiwand.com',
    category: 'Learning & Study',
    freeAllowance: '100% free · No login',
    accountRequired: 'None',
    hasOptionalPro: true,
    points: [
      'Clean typography skin over Wikipedia with AI article summaries',
      'Instant Q&A panel answers specific questions from the current entry',
      'Free browser reading without creating an account'
    ]
  },
  {
    id: 'wordreference-ai',
    name: 'Perlego? Paid. Add Project Gutenberg / Standard Ebooks? Not AI. Add Reverso',
    url: 'https://www.reverso.net/text-translation',
    category: 'Learning & Study',
    freeAllowance: 'Free context translation + rephrase',
    accountRequired: 'None',
    hasOptionalPro: true,
    points: [
      'Shows real bilingual sentence examples for every translated phrase',
      'Includes AI Rephraser, synonym lookup, and verb conjugations',
      'Free in browser with zero sign-up for everyday study lookups'
    ]
  },
  {
    id: 'w3schools-spaces',
    name: 'freeCodeCamp',
    url: 'https://www.freecodecamp.org',
    category: 'Learning & Study',
    freeAllowance: '100% free · Open curriculum',
    accountRequired: 'Optional',
    hasOptionalPro: false,
    points: [
      'Interactive coding lessons covering Python, JS, data science, and ML',
      'Built-in browser sandbox checks tests and hints on every challenge',
      'Non-profit 100% free certifications with zero ads or paywalls'
    ]
  },
  {
    id: 'kaggle-courses',
    name: 'Kaggle Learn',
    url: 'https://www.kaggle.com/learn',
    category: 'Learning & Study',
    freeAllowance: '100% free micro-courses',
    accountRequired: 'Free account',
    hasOptionalPro: false,
    points: [
      'Bite-sized 4-hour hands-on courses on Python, Pandas, and GenAI',
      'Every lesson runs inside a live browser notebook with instant grading',
      'Completely free certificates with zero subscription tiers'
    ]
  },

  // Creative (Writing, Storytelling, Worldbuilding, Ideas)
  {
    id: 'notion-craft-alt-write',
    name: 'ProWritingAid',
    url: 'https://prowritingaid.com',
    category: 'Creative',
    freeAllowance: '500 words/check · 10 sparks/day',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Deep fiction and essay analysis checking pacing, echoes, and dialogue',
      'Free Sparks tool suggests sensory details and tighter phrasing',
      'Free forever tier checks 500-word passages with 10 daily Sparks'
    ]
  },
  {
    id: 'namelix',
    name: 'Namelix',
    url: 'https://namelix.com',
    category: 'Creative',
    freeAllowance: '100% free · No login',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Generates short, brandable project names from keywords and vibe',
      'Learns your style as you favorite candidates and checks domains',
      'Completely free brainstorming utility with zero registration'
    ]
  },
  {
    id: 'one-word-domains',
    name: 'Squadhelp? No — Looka? No — DomainWheel',
    url: 'https://domainwheel.com',
    category: 'Creative',
    freeAllowance: '100% free · No login',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'AI-assisted creative domain and project name generator',
      'Surfaces rhymes, portmanteaus, and available .com/.ai ideas',
      'Instant free browsing with zero account wall'
    ]
  },
  {
    id: 'story-planner-campfire',
    name: 'Campfire Writing',
    url: 'https://www.campfirewriting.com',
    category: 'Creative',
    freeAllowance: 'Free core worldbuilding modules',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Modular story bible for characters, timelines, magic systems, and maps',
      'Connects scenes directly to character arcs and relationship webs',
      'Free tier gives permanent starter access across all writing modules'
    ]
  },
  {
    id: 'novel-writer-ellipsus',
    name: 'Ellipsus',
    url: 'https://ellipsus.com',
    category: 'Creative',
    freeAllowance: '100% free collaborative drafts',
    accountRequired: 'Free account',
    hasOptionalPro: false,
    points: [
      'Clean distraction-free fiction editor with Git-style draft branches',
      'Compare revision diffs with beta readers in calm warm themes',
      'Human-centric writing tool completely free for independent authors'
    ]
  },
  {
    id: 'poe-prompt-hero',
    name: 'WritingPrompts? No — Plot Generator',
    url: 'https://www.plot-generator.org.uk',
    category: 'Creative',
    freeAllowance: '100% free · No login',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Instant story premise, character, and opening-line randomizers',
      'Great warm-up spark for fiction sprints, TTRPGs, and scripts',
      'Zero login, zero credits, runs instantaneously in browser'
    ]
  },
  {
    id: 'artstation-prompt-lex',
    name: 'OpenPrompts / Krea? Let us add MagickPen',
    url: 'https://magickpen.com',
    category: 'Creative',
    freeAllowance: 'Free daily quick generations',
    accountRequired: 'None',
    hasOptionalPro: true,
    points: [
      'Single-page writing toolbox for outlines, stories, emails, and essays',
      'Pick tone, length, and format sliders without complex prompt craft',
      'Free daily runs work immediately without creating an account'
    ]
  },

  // Research & Science
  {
    id: 'pubmed-consensus-alt',
    name: 'OpenEvidence',
    url: 'https://www.openevidence.com',
    category: 'Research',
    freeAllowance: '100% free medical literature',
    accountRequired: 'Optional',
    hasOptionalPro: false,
    points: [
      'Answers clinical and biomedical questions grounded in peer-reviewed journals',
      'Every statement links inline to NEJM, JAMA, and PubMed citations',
      'Free tool built for evidence synthesis without subscription barriers'
    ]
  },
  {
    id: 'paper-with-code-arxiv',
    name: 'arXivist',
    url: 'https://arxivist.com',
    category: 'Research',
    freeAllowance: '100% free · No login',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Semantic similarity search across all CS, math, and physics arXiv papers',
      'Paste an abstract or idea to surface conceptually closest preprints',
      'Zero registration and zero ads for fast literature sweeps'
    ]
  },
  {
    id: 'kagi-scholar-iris',
    name: 'Iris.ai',
    url: 'https://iris.ai',
    category: 'Research',
    freeAllowance: 'Free visual concept exploration',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Maps interdisciplinary scientific concepts from a problem statement',
      'Clusters relevant open-access papers into visual topic wheels',
      'Free Researcher Workspace covers basic concept mapping & search'
    ]
  },
  {
    id: 'inciteful',
    name: 'Inciteful',
    url: 'https://inciteful.xyz',
    category: 'Research',
    freeAllowance: '100% free · No login',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Drop one paper DOI to compute most central & bridging papers via graphs',
      'Literature Connector finds shortest citation paths between two papers',
      '100% free academic graph tool requiring zero account'
    ]
  },
  {
    id: 'openknowledgemaps',
    name: 'Open Knowledge Maps',
    url: 'https://openknowledgemaps.org',
    category: 'Research',
    freeAllowance: '100% free · Open science',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Generates visual clustered topic bubbles over PubMed and BASE papers',
      'Spots open-access PDFs and key sub-fields at a single glance',
      'Charitable open-science tool completely free with no login'
    ]
  },
  {
    id: 'perplexity-wolfram-ask',
    name: 'Dimensions Free',
    url: 'https://app.dimensions.ai',
    category: 'Research',
    freeAllowance: 'Free 140M+ publication search',
    accountRequired: 'Optional',
    hasOptionalPro: true,
    points: [
      'Searches linked publications, grants, patents, and datasets together',
      'AI-assisted filters narrow research by field, citation velocity, and year',
      'Free personal search works immediately without paid license'
    ]
  },
  {
    id: 'elicit-alt-core',
    name: 'CORE Discovery',
    url: 'https://core.ac.uk',
    category: 'Research',
    freeAllowance: '100% free open-access PDFs',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'World’s largest aggregator of free full-text open-access research PDFs',
      'Recommender surfaces semantically related open papers on every view',
      'Completely free, no login required, plus Chrome PDF finder'
    ]
  },

  // Code & Build
  {
    id: 'phind-devv-codesum',
    name: 'Sourcegraph',
    url: 'https://sourcegraph.com/search',
    category: 'Code & Build',
    freeAllowance: '100% free public code search',
    accountRequired: 'None',
    hasOptionalPro: true,
    points: [
      'Search millions of open-source repositories with structural regex filters',
      'Pairs fast cross-repo symbol navigation with Cody AI explanations',
      'Public code search works instantly without logging in'
    ]
  },
  {
    id: 'supabase-studio',
    name: 'Supabase',
    url: 'https://supabase.com',
    category: 'Code & Build',
    freeAllowance: '2 free Postgres projects + AI',
    accountRequired: 'GitHub account',
    hasOptionalPro: true,
    points: [
      'Built-in SQL Assistant writes queries, schemas, and RLS policies',
      'Includes pgvector embeddings for building your own free RAG apps',
      'Free forever tier hosts 2 active Postgres + Auth projects'
    ]
  },
  {
    id: 'neon-sql',
    name: 'Neon',
    url: 'https://neon.tech',
    category: 'Code & Build',
    freeAllowance: 'Free serverless Postgres + AI',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Serverless Postgres with AI SQL Editor and instant database branching',
      'Supports pgvector similarity search out of the box for AI projects',
      'Free tier gives 10 branches and generous monthly compute hours'
    ]
  },
  {
    id: 'cloudflare-workers-ai',
    name: 'Cloudflare Workers AI',
    url: 'https://ai.cloudflare.com',
    category: 'Code & Build',
    freeAllowance: '10,000 free neurons/day',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Run Llama, Whisper, Flux, and embeddings on global edge GPUs',
      '10,000 daily free Neurons cover hobby chatbots and side projects',
      'No GPU provisioning—invoke directly from serverless Workers'
    ]
  },
  {
    id: 'vercel-v0-sdk',
    name: 'Vercel AI SDK',
    url: 'https://sdk.vercel.ai',
    category: 'Code & Build',
    freeAllowance: '100% free & open source',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'TypeScript toolkit unifying streaming chat, tools, and UI across LLMs',
      'Works with Gemini, OpenAI, Anthropic, Groq, and local Ollama',
      'Apache-2.0 open-source library with live interactive playground'
    ]
  },
  {
    id: 'lovable-tempo',
    name: 'Google IDX? In. Add GitHub Codespaces',
    url: 'https://github.com/features/codespaces',
    category: 'Code & Build',
    freeAllowance: '60 free core-hrs/month',
    accountRequired: 'GitHub account',
    hasOptionalPro: true,
    points: [
      'Instant cloud VS Code containers preloaded with GitHub Copilot Free',
      'Boot any GitHub repo with Python or Node dependencies in seconds',
      '60 free hours monthly included for every personal GitHub account'
    ]
  },
  {
    id: 'sql-ai-text2sql',
    name: 'SQLite Viewer + AI? Add SQLChat',
    url: 'https://www.sqlchat.ai',
    category: 'Code & Build',
    freeAllowance: 'Open-source SQL chat client',
    accountRequired: 'Optional',
    hasOptionalPro: true,
    points: [
      'Chat-based database client querying Postgres, MySQL, and MSSQL',
      'Generates, explains, and optimizes joins from natural English',
      'Open-source tool runnable free locally or via hosted starter tier'
    ]
  },
  {
    id: 'jsoncrack',
    name: 'JSON Crack',
    url: 'https://jsoncrack.com',
    category: 'Code & Build',
    freeAllowance: '100% free core visualizer',
    accountRequired: 'None',
    hasOptionalPro: true,
    points: [
      'Transforms raw JSON, YAML, or CSV into interactive node graphs',
      'Essential for inspecting LLM structured outputs and API payloads',
      'Free browser editor runs locally with zero sign-up required'
    ]
  },

  // Productivity & Visual
  {
    id: 'canva-whiteboard',
    name: 'Miro',
    url: 'https://miro.com',
    category: 'Productivity',
    freeAllowance: '3 free editable boards + AI',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Infinite collaborative canvas with AI sticky clustering and mind maps',
      'Generates flowcharts, user stories, and retro summaries on board',
      'Free forever tier includes 3 active boards and unlimited members'
    ]
  },
  {
    id: 'figma-figjam',
    name: 'FigJam',
    url: 'https://www.figma.com/figjam/',
    category: 'Productivity',
    freeAllowance: 'Free starter boards + Jambot',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Playful whiteboard with AI board templates and Jambot stickies helper',
      'Summarizes messy brainstorm stickies into clean grouped action plans',
      'Free Starter plan includes 3 FigJam files and core AI features'
    ]
  },
  {
    id: 'tldraw-computer',
    name: 'tldraw computer',
    url: 'https://computer.tldraw.com',
    category: 'Visual & Design',
    freeAllowance: 'Free experimental node canvas',
    accountRequired: 'Optional',
    hasOptionalPro: false,
    points: [
      'Wire prompts, images, and transforms together spatially on one canvas',
      'Visual pipeline executes connected blocks to remix text and art',
      'Experimental open web playground from the tldraw team'
    ]
  },
  {
    id: 'svg-bg-mesh',
    name: 'Mesh Gradient? Add PatternPad / ShapeFactory / Coolors? Add ColorSpace',
    url: 'https://mycolor.space',
    category: 'Visual & Design',
    freeAllowance: '100% free · No login',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Enter one base hex color to compute 25+ harmonious CSS palettes',
      'Includes smooth 2-color and 3-color gradient generators with CSS copy',
      'Zero login, instant browser color system companion'
    ]
  },
  {
    id: 'photoshop-express-pixian',
    name: 'Photoscissors / MagicStudio Eraser',
    url: 'https://magicstudio.com/magiceraser/',
    category: 'Visual & Design',
    freeAllowance: 'Unlimited free SD erases',
    accountRequired: 'None',
    hasOptionalPro: true,
    points: [
      'Brush away people, logos, or blemishes from photos in seconds',
      'Runs directly in browser with zero account registration needed',
      'Free tier downloads standard-res cleaned PNG/JPG immediately'
    ]
  },
  {
    id: 'tinywow-ai',
    name: 'TinyWow',
    url: 'https://tinywow.com',
    category: 'Productivity',
    freeAllowance: '100% free · No login',
    accountRequired: 'None',
    hasOptionalPro: true,
    points: [
      '200+ single-use browser utilities for PDFs, AI writing, and image cleanup',
      'Includes free background remover, essay rewriter, and PDF summarizer',
      'Zero registration needed; files auto-delete after processing'
    ]
  },
  {
    id: 'ilove-pdf',
    name: 'iLovePDF',
    url: 'https://www.ilovepdf.com',
    category: 'Productivity',
    freeAllowance: 'Free PDF tools + OCR',
    accountRequired: 'None',
    hasOptionalPro: true,
    points: [
      'Merge, split, compress, and OCR-scan PDFs directly in browser',
      'Essential companion before uploading clean docs into AI study tools',
      'Core PDF utilities are free with zero sign-up required'
    ]
  },

  // Audio, Video & Open Models
  {
    id: 'kling-capcut-alt-viggle',
    name: 'Viggle AI',
    url: 'https://viggle.ai',
    category: 'Audio & Video',
    freeAllowance: 'Free daily character motion gens',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Makes any character illustration or photo perform real video motions',
      'Supports mix, animate, and stylize templates right in browser',
      'Free daily credits render short motion clips without subscription'
    ]
  },
  {
    id: 'bandlab-splitter',
    name: 'BandLab Splitter',
    url: 'https://www.bandlab.com/splitter',
    category: 'Audio & Video',
    freeAllowance: '100% free stem separation',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Separates songs into 4 clean stems: vocals, drums, bass, and other',
      '100% free unlimited splits inside BandLab’s cloud music studio',
      'Pair directly with free browser DAW tracks and SongStarter AI'
    ]
  },
  {
    id: 'bandlab-songstarter',
    name: 'BandLab SongStarter',
    url: 'https://www.bandlab.com/songstarter',
    category: 'Audio & Video',
    freeAllowance: '100% free royalty-free ideas',
    accountRequired: 'Free account',
    hasOptionalPro: false,
    points: [
      'Generates 3 unique royalty-free musical loops with editable MIDI/stems',
      'Opens any generated beat straight into BandLab’s multi-track DAW',
      'Completely free forever with zero paywall on stems or beats'
    ]
  },
  {
    id: 'freesound-audiogen-tone',
    name: 'ToneTransfer (Google Magenta)',
    url: 'https://sites.research.google/tonetransfer',
    category: 'Audio & Video',
    freeAllowance: '100% free · No login',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Hum or whistle into mic and transform into violin, flute, or sax',
      'Uses DDSP neural audio synthesis directly in your web browser',
      '100% free creative music experiment with zero registration'
    ]
  },
  {
    id: 'blob-opera',
    name: 'Blob Opera (Google Arts)',
    url: 'https://artsandculture.google.com/experiment/blob-opera/AAHWrq360NcGbw',
    category: 'Audio & Video',
    freeAllowance: '100% free · No login',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Drag four ML-trained vocal blobs to sing real-time four-part harmony',
      'Trained on 16 hours of opera singers with pitch & vowel control',
      'Playful browser instrument free with zero sign-up'
    ]
  },
  {
    id: 'huggingface-hub',
    name: 'Hugging Face Models',
    url: 'https://huggingface.co/models',
    category: 'Open Models',
    freeAllowance: '100% free open-weight hub',
    accountRequired: 'None',
    hasOptionalPro: true,
    points: [
      'Browse 1M+ open weights with live hosted Inference API widgets',
      'Filter by task, Apache/MIT license, parameter size, and GGUF format',
      'Completely free to search, test widgets, and download weights'
    ]
  },
  {
    id: 'kaggle-models',
    name: 'Kaggle Models',
    url: 'https://www.kaggle.com/models',
    category: 'Open Models',
    freeAllowance: '100% free open model hub',
    accountRequired: 'Optional',
    hasOptionalPro: false,
    points: [
      'Verified distribution of Gemma, Llama, DeepSeek, and KerasCV models',
      'Launch any model directly into a free 30-hr/week GPU notebook',
      'Zero download friction and transparent benchmark cards'
    ]
  },
  {
    id: 'replicate-explore',
    name: 'DeepInfra',
    url: 'https://deepinfra.com',
    category: 'Open Models',
    freeAllowance: 'Free browser model chat',
    accountRequired: 'Optional',
    hasOptionalPro: true,
    points: [
      'Test Llama, Qwen, DeepSeek, and Whisper directly in web playground',
      'Shows live latency, token speed, and cost transparency per run',
      'Starter web demos work free without upfront card details'
    ]
  },
  {
    id: 'novita-ai',
    name: 'Glitch? No — Sambanova Cloud',
    url: 'https://cloud.sambanova.ai',
    category: 'Open Models',
    freeAllowance: 'Free ultra-fast RDU tier',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Runs Llama-3.3 70B and DeepSeek-R1 at hundreds of tokens/sec',
      'Free developer playground and API key with generous rate limits',
      'No credit card required to test frontier open-weight reasoning'
    ]
  },
  {
    id: 'nvidia-nim',
    name: 'NVIDIA NIM Playground',
    url: 'https://build.nvidia.com',
    category: 'Open Models',
    freeAllowance: '1,000 free starter API credits',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Test 100+ open LLMs, vision, biology, and 3D models live in browser',
      'Includes AlphaFold, Cosmos, Llama, Mistral, and NeMo guardrails',
      'Free developer tier grants 1,000 credits for interactive exploration'
    ]
  },
  {
    id: 'webgpu-whisper',
    name: 'Whisper WebGPU (Transformers.js)',
    url: 'https://huggingface.co/spaces/Xenova/whisper-webgpu',
    category: 'Audio & Video',
    freeAllowance: '100% free · Runs offline',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Runs OpenAI Whisper speech-to-text completely inside browser WebGPU',
      'Zero audio ever leaves your machine; works offline once cached',
      'Unlimited free transcription with timestamped subtitle output'
    ]
  }
];
