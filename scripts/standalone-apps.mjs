export const STANDALONE_APPS = [
  // ================= CREATIVE =================
  {
    id: 'claude',
    name: 'Claude',
    url: 'https://claude.ai',
    category: 'Creative',
    freeAllowance: 'Free daily messages',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Nuanced long-form writing, editing, and structured brainstorming',
      'Artifacts side-panel renders live React, SVG, and docs',
      'Free tier resets every few hours; optional Pro raises limits'
    ]
  },
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    url: 'https://chatgpt.com',
    category: 'Creative',
    freeAllowance: 'Free GPT-4o mini + caps',
    accountRequired: 'Optional',
    hasOptionalPro: true,
    points: [
      'General creative writing, ideation, voice mode, and image gen',
      'Works without login for quick chats; Canvas edits inline',
      'Free tier includes web search and file uploads with caps'
    ]
  },
  {
    id: 'gemini',
    name: 'Gemini',
    url: 'https://gemini.google.com',
    category: 'Creative',
    freeAllowance: 'Unlimited standard tier',
    accountRequired: 'Google account',
    hasOptionalPro: true,
    points: [
      'Multimodal assistant for drafting, coding, and image generation',
      'Long context window handles full scripts and large PDFs',
      'Free tier connects cleanly with Google Docs and Drive'
    ]
  },
  {
    id: 'deepseek-chat',
    name: 'DeepSeek Chat',
    url: 'https://chat.deepseek.com',
    category: 'Creative',
    freeAllowance: 'Unlimited free web chat',
    accountRequired: 'Free account',
    hasOptionalPro: false,
    points: [
      'DeepSeek-V3 and R1 reasoning models free in browser',
      'Shows step-by-step chain of thought on complex prompts',
      'No consumer subscription wall; fast multilingual prose and code'
    ]
  },
  {
    id: 'qwen-chat',
    name: 'Qwen Chat',
    url: 'https://chat.qwen.ai',
    category: 'Creative',
    freeAllowance: 'Unlimited free chat',
    accountRequired: 'Free account',
    hasOptionalPro: false,
    points: [
      'Alibaba open-weight Qwen models with web search and artifacts',
      'Generates images, code previews, and multilingual drafts',
      'Completely free web interface with generous context limits'
    ]
  },
  {
    id: 'poe',
    name: 'Poe',
    url: 'https://poe.com',
    category: 'Creative',
    freeAllowance: 'Daily free compute points',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Switch between Claude, GPT, Gemini, and Flux in one thread',
      'Build custom system-prompt bots and share public links',
      'Daily refreshing point budget covers casual exploration'
    ]
  },
  {
    id: 'character-ai',
    name: 'Character.ai',
    url: 'https://character.ai',
    category: 'Creative',
    freeAllowance: 'Unlimited free chat',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Interactive dialogue with user-created personas and tutors',
      'Supports group chats, voice calls, and scenario roleplay',
      'Core messaging is free; optional c.ai+ speeds up responses'
    ]
  },
  {
    id: 'koboldai-lite',
    name: 'KoboldAI Lite',
    url: 'https://lite.koboldai.net',
    category: 'Creative',
    freeAllowance: '100% free · Crowd workers',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Browser fiction, CYOA, and worldbuilding powered by AI Horde',
      'Supports memory lorebooks, author notes, and custom samplers',
      'Zero login or subscription; runs via volunteer GPU horde'
    ]
  },
  {
    id: 'perchance-story',
    name: 'Perchance Story Gen',
    url: 'https://perchance.org/ai-story-generator',
    category: 'Creative',
    freeAllowance: 'Unlimited · 100% free',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Generates chapters, scenes, and outlines directly in browser',
      'No account, no credits, and no daily message limits',
      'Editable outline fields keep multi-part stories coherent'
    ]
  },
  {
    id: 'perchance-chat',
    name: 'Perchance AI Chat',
    url: 'https://perchance.org/ai-character-chat',
    category: 'Creative',
    freeAllowance: 'Unlimited · 100% free',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Local-stored character chat and group storytelling workspace',
      'Zero sign-up required; saves chat history in browser storage',
      'Supports custom system instructions and inline image prompts'
    ]
  },
  {
    id: 'aidungeon',
    name: 'AI Dungeon',
    url: 'https://aidungeon.com',
    category: 'Creative',
    freeAllowance: 'Unlimited base models',
    accountRequired: 'Optional',
    hasOptionalPro: true,
    points: [
      'Infinite text adventure engine across fantasy, sci-fi, and noir',
      'Story cards track characters, locations, and world state',
      'Free tier offers unlimited turns; paid plans unlock larger context'
    ]
  },
  {
    id: 'dreamily',
    name: 'Dreamily',
    url: 'https://dreamily.ai',
    category: 'Creative',
    freeAllowance: 'Free daily story turns',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Offers 3 distinct continuation branches for every story beat',
      'Includes Dreamipedia to lock character traits and relationships',
      'Free daily allowance works well for short fiction drafting'
    ]
  },
  {
    id: 'wordtune',
    name: 'Wordtune',
    url: 'https://www.wordtune.com',
    category: 'Creative',
    freeAllowance: '10 free rewrites/day',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Rewrites awkward sentences into casual, formal, or concise prose',
      'Expands or condenses paragraphs inline across web editors',
      'Free tier grants 10 daily rewrites and 3 AI summaries'
    ]
  },
  {
    id: 'quillbot',
    name: 'QuillBot',
    url: 'https://quillbot.com',
    category: 'Creative',
    freeAllowance: '125 words/pass · Unlimited',
    accountRequired: 'None',
    hasOptionalPro: true,
    points: [
      'Paraphraser, grammar checker, and citation generator in browser',
      'Standard and Fluency modes work immediately without sign-up',
      'Summarizer condenses articles up to 1,200 words for free'
    ]
  },
  {
    id: 'grammarly',
    name: 'Grammarly',
    url: 'https://www.grammarly.com',
    category: 'Creative',
    freeAllowance: 'Unlimited grammar + 100 prompts',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Catches spelling, punctuation, and tone slips across web apps',
      'Free tier includes 100 monthly generative rewrite prompts',
      'Browser extension works inside Gmail, Docs, and Notion'
    ]
  },
  {
    id: 'languagetool',
    name: 'LanguageTool',
    url: 'https://languagetool.org',
    category: 'Creative',
    freeAllowance: '10k chars/check · Free',
    accountRequired: 'None',
    hasOptionalPro: true,
    points: [
      'Open-core grammar and style checker for 30+ languages',
      'Instant browser checking without creating an account',
      'Highlights passive voice, repetition, and punctuation errors'
    ]
  },
  {
    id: 'hemingway',
    name: 'Hemingway Editor',
    url: 'https://hemingwayapp.com',
    category: 'Creative',
    freeAllowance: '100% free web editor',
    accountRequired: 'None',
    hasOptionalPro: true,
    points: [
      'Color-codes dense sentences, passive voice, and adverb bloat',
      'Displays live reading grade level and word count',
      'Classic editor is completely free with zero login required'
    ]
  },
  {
    id: 'deepl-write',
    name: 'DeepL Write',
    url: 'https://www.deepl.com/write',
    category: 'Creative',
    freeAllowance: 'Free w/ character cap',
    accountRequired: 'None',
    hasOptionalPro: true,
    points: [
      'Polishes grammar, phrasing, and nuance in real time',
      'Click any word for context-aware synonym replacements',
      'Free to use directly in browser without signing up'
    ]
  },
  {
    id: 'rytr',
    name: 'Rytr',
    url: 'https://rytr.me',
    category: 'Creative',
    freeAllowance: '10k chars/month free',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      '40+ structured templates for outlines, emails, and taglines',
      'Supports 30+ languages and custom tone-of-voice presets',
      'Free forever tier includes 10,000 generated characters monthly'
    ]
  },
  {
    id: 'copy-ai',
    name: 'Copy.ai',
    url: 'https://www.copy.ai',
    category: 'Creative',
    freeAllowance: '2,000 words/month free',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Drafts product descriptions, hooks, and landing page copy',
      'Free chat workspace tests marketing angles without a card',
      'Includes built-in brand voice and prompt library templates'
    ]
  },
  {
    id: 'writesonic',
    name: 'Writesonic',
    url: 'https://writesonic.com',
    category: 'Creative',
    freeAllowance: 'Free starter credits',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Article writer and Chatsonic with live Google search facts',
      'Generates SEO outlines, meta descriptions, and ad variants',
      'Free plan lets solo creators test workflows without billing'
    ]
  },
  {
    id: 'simplified',
    name: 'Simplified',
    url: 'https://simplified.com',
    category: 'Creative',
    freeAllowance: 'Free forever tier',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Combines AI copywriting, social templates, and video trims',
      '80+ copy frameworks for hooks, bios, and newsletters',
      'Free workspace includes starter credits and cloud storage'
    ]
  },
  {
    id: 'lex',
    name: 'Lex',
    url: 'https://lex.page',
    category: 'Creative',
    freeAllowance: 'Free core writing tier',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Clean Google-Docs-style editor with inline AI critique',
      'Ask AI for title ideas, structural checks, or line edits',
      'Free tier covers unlimited documents and base model checks'
    ]
  },
  {
    id: 'jenni',
    name: 'Jenni AI',
    url: 'https://jenni.ai',
    category: 'Creative',
    freeAllowance: '200 AI words/day free',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Co-writes essays and literature drafts with inline citations',
      'Accepts uploaded PDFs to ground sentences in your sources',
      'Daily refreshing free word limit suits steady academic drafting'
    ]
  },
  {
    id: 'paperpal',
    name: 'Paperpal',
    url: 'https://paperpal.com',
    category: 'Creative',
    freeAllowance: '200 edits/month free',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Academic language editor trained on published journal prose',
      'Checks technical phrasing, tense consistency, and conciseness',
      'Free plan grants monthly suggestions and pre-submission checks'
    ]
  },
  {
    id: 'flowgpt',
    name: 'FlowGPT',
    url: 'https://flowgpt.com',
    category: 'Creative',
    freeAllowance: 'Free daily messages',
    accountRequired: 'Optional',
    hasOptionalPro: true,
    points: [
      'Community catalog of tested prompts and specialized chat bots',
      'Filter prompts by coding, writing, study, or game design',
      'Run community bots free in browser before copying prompts'
    ]
  },
  {
    id: 'prompthero',
    name: 'PromptHero',
    url: 'https://prompthero.com',
    category: 'Creative',
    freeAllowance: '100% free archive',
    accountRequired: 'None',
    hasOptionalPro: true,
    points: [
      'Search millions of image prompts across Flux, SDXL, and Midjourney',
      'Inspect exact negative prompts, seeds, and aspect settings',
      'Zero login needed to browse, filter, and copy prompt recipes'
    ]
  },
  {
    id: 'typefully',
    name: 'Typefully',
    url: 'https://typefully.com',
    category: 'Creative',
    freeAllowance: 'Free tier + Vesper AI',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Minimal distraction-free thread editor for X, LinkedIn, Bluesky',
      'AI assistant suggests hooks, rewrites, and punchier endings',
      'Free plan supports drafting, previews, and scheduled posts'
    ]
  },
  {
    id: 'writecream',
    name: 'Writecream',
    url: 'https://www.writecream.com',
    category: 'Creative',
    freeAllowance: '20 credits/month free',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Drafts personalized intros, blog sections, and short voiceovers',
      '40+ writing tools accessible from one lightweight dashboard',
      'Free forever plan renews 20 credits monthly with no card'
    ]
  },
  {
    id: 'hyperwrite',
    name: 'HyperWrite',
    url: 'https://www.hyperwriteai.com',
    category: 'Creative',
    freeAllowance: '15 free gens/month',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Personal writing assistant, summarizer, and Chrome autocomplete',
      'Scholar AI mode searches papers while drafting arguments',
      'Free tier covers everyday rewrites and browser completions'
    ]
  },
  {
    id: 'paragraphai',
    name: 'ParagraphAI',
    url: 'https://paragraphai.com',
    category: 'Creative',
    freeAllowance: 'Free daily generations',
    accountRequired: 'Optional',
    hasOptionalPro: true,
    points: [
      'Generates clean emails, replies, and paragraphs via tone sliders',
      'Adjust formal, assertive, or friendly output in one click',
      'Free daily quota works across web, iOS, and Chrome extension'
    ]
  },

  // ================= VISUAL & DESIGN =================
  {
    id: 'excalidraw',
    name: 'Excalidraw',
    url: 'https://excalidraw.com',
    category: 'Visual & Design',
    freeAllowance: '100% free core canvas',
    accountRequired: 'None',
    hasOptionalPro: true,
    points: [
      'Hand-drawn whiteboard with built-in Text-to-Diagram AI',
      'Wireframe-to-code experiment turns sketches into working UI',
      'Opens directly in browser with zero account or paywall'
    ]
  },
  {
    id: 'tldraw',
    name: 'tldraw',
    url: 'https://www.tldraw.com',
    category: 'Visual & Design',
    freeAllowance: '100% free infinite canvas',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Fast collaborative vector whiteboard with live multiplayer rooms',
      'Powers Make Real workflows converting UI sketches to HTML',
      'Completely free web app with instant export to SVG/PNG'
    ]
  },
  {
    id: 'napkin',
    name: 'Napkin AI',
    url: 'https://www.napkin.ai',
    category: 'Visual & Design',
    freeAllowance: 'Free weekly AI credits',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Turns pasted notes or essays into clean editable diagrams',
      'Generates flowcharts, timelines, and visual matrices in one click',
      'Export finished graphics as crisp SVG, PNG, or PDF'
    ]
  },
  {
    id: 'krea',
    name: 'Krea AI',
    url: 'https://www.krea.ai',
    category: 'Visual & Design',
    freeAllowance: 'Free daily compute units',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Real-time canvas updates generated images as you paint shapes',
      'Includes AI upscaler, enhancer, and pattern/logo fusion',
      'Daily refreshing free compute covers casual studio sessions'
    ]
  },
  {
    id: 'recraft',
    name: 'Recraft',
    url: 'https://www.recraft.ai',
    category: 'Visual & Design',
    freeAllowance: '50 free credits/day',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Generates true editable SVG vectors, icons, and brand sets',
      'Locks consistent color palettes and illustration style across assets',
      'Free daily credits include public vector and raster downloads'
    ]
  },
  {
    id: 'ideogram',
    name: 'Ideogram',
    url: 'https://ideogram.ai',
    category: 'Visual & Design',
    freeAllowance: 'Free weekly slow credits',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Industry-leading accurate typography inside posters and logos',
      'Canvas editor supports remixing, magic fill, and aspect ratios',
      'Free tier grants weekly credits for exploring art and lettering'
    ]
  },
  {
    id: 'leonardo',
    name: 'Leonardo.Ai',
    url: 'https://leonardo.ai',
    category: 'Visual & Design',
    freeAllowance: '150 free tokens/day',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Phoenix and Flux models tuned for game art, concepts, and photos',
      'Interactive canvas supports inpainting, outpainting, and upscales',
      '150 daily renewing tokens let hobbyists render dozens of images'
    ]
  },
  {
    id: 'playground',
    name: 'Playground',
    url: 'https://playground.com',
    category: 'Visual & Design',
    freeAllowance: 'Free daily designs',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Template-driven AI graphic editor for posters, stickers, and covers',
      'Remix curated styles with plain-English edits and swaps',
      'Free tier allows daily image generations and PNG downloads'
    ]
  },
  {
    id: 'ms-designer',
    name: 'Microsoft Designer',
    url: 'https://designer.microsoft.com',
    category: 'Visual & Design',
    freeAllowance: '15 free daily boosts',
    accountRequired: 'Microsoft account',
    hasOptionalPro: true,
    points: [
      'Creates social layouts, avatars, stickers, and greeting cards',
      'Built-in background blur, object erase, and restyle filters',
      'Free daily AI boosts included with any standard Microsoft login'
    ]
  },
  {
    id: 'bing-image-creator',
    name: 'Bing Image Creator',
    url: 'https://www.bing.com/images/create',
    category: 'Visual & Design',
    freeAllowance: 'Free daily fast boosts',
    accountRequired: 'Microsoft account',
    hasOptionalPro: false,
    points: [
      'Runs DALL-E 3 and GPT image models completely free',
      'Generates 4 variations per prompt with aspect options',
      'Continues generating at standard speed after fast boosts run out'
    ]
  },
  {
    id: 'adobe-firefly',
    name: 'Adobe Firefly',
    url: 'https://firefly.adobe.com',
    category: 'Visual & Design',
    freeAllowance: '25 free credits/month',
    accountRequired: 'Free Adobe account',
    hasOptionalPro: true,
    points: [
      'Trained on licensed stock for commercially safe visual assets',
      'Text-to-image, generative fill, and textured typography effects',
      'Free tier gives 25 monthly generative credits without Creative Cloud'
    ]
  },
  {
    id: 'canva',
    name: 'Canva AI Studio',
    url: 'https://www.canva.com/ai-image-generator/',
    category: 'Visual & Design',
    freeAllowance: '50 lifetime free AI gens',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Generates illustrations and photos directly inside design layouts',
      'Pair with thousands of free fonts, grids, and templates',
      'Free tier covers starter Magic Media and basic design exports'
    ]
  },
  {
    id: 'craiyon',
    name: 'Craiyon',
    url: 'https://www.craiyon.com',
    category: 'Visual & Design',
    freeAllowance: 'Unlimited free (ad-supported)',
    accountRequired: 'None',
    hasOptionalPro: true,
    points: [
      'Accessible browser art, photo, and vector-style generator',
      'No account needed; supports negative words and style presets',
      'Free tier runs unlimited prompts with brief queue time'
    ]
  },
  {
    id: 'perchance-image',
    name: 'Perchance Image Gen',
    url: 'https://perchance.org/ai-text-to-image-generator',
    category: 'Visual & Design',
    freeAllowance: 'Unlimited · 100% free',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Batch-generates 6+ art or photo styles in one click',
      'Zero sign-up, zero credits, and no daily generation ceiling',
      'Includes portrait, watercolor, cinematic, and anime presets'
    ]
  },
  {
    id: 'nightcafe',
    name: 'NightCafe',
    url: 'https://creator.nightcafe.studio',
    category: 'Visual & Design',
    freeAllowance: '5 free credits/day',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Run Flux, SDXL, Imagen, and Dall-E from one community studio',
      'Daily check-ins and challenges award bonus free credits',
      'Base Stable Diffusion 1.5 runs unlimited without spending credits'
    ]
  },
  {
    id: 'tensor-art',
    name: 'Tensor.Art',
    url: 'https://tensor.art',
    category: 'Visual & Design',
    freeAllowance: '100 free credits/day',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Run thousands of community Flux, SDXL, and ControlNet models',
      'Supports LoRA stacking, img2img, and Comfy-style workflows',
      '100 daily refreshing credits allow extensive free experimentation'
    ]
  },
  {
    id: 'civitai',
    name: 'Civitai',
    url: 'https://civitai.com',
    category: 'Visual & Design',
    freeAllowance: 'Free daily Buzz credits',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Largest open-weight image model, LoRA, and workflow directory',
      'Browser generator lets you test models without a local GPU',
      'Earn free daily Buzz via community likes and reactions'
    ]
  },
  {
    id: 'lexica',
    name: 'Lexica',
    url: 'https://lexica.art',
    category: 'Visual & Design',
    freeAllowance: 'Free search + starter gens',
    accountRequired: 'Optional',
    hasOptionalPro: true,
    points: [
      'Search millions of crisp AI illustrations with exact prompt text',
      'Lexica Aperture generates stylized editorial art in browser',
      'Browse and copy high-performing aesthetic prompts with no login'
    ]
  },
  {
    id: 'mage-space',
    name: 'Mage.space',
    url: 'https://www.mage.space',
    category: 'Visual & Design',
    freeAllowance: 'Unlimited free base model',
    accountRequired: 'Optional',
    hasOptionalPro: true,
    points: [
      'Instant browser image generation with minimal interface noise',
      'Base SD model is unlimited and free even without signing in',
      'Optional membership unlocks Flux Pro and private galleries'
    ]
  },
  {
    id: 'photopea',
    name: 'Photopea',
    url: 'https://www.photopea.com',
    category: 'Visual & Design',
    freeAllowance: '100% free in browser',
    accountRequired: 'None',
    hasOptionalPro: true,
    points: [
      'Full Photoshop-grade layer editor running locally in browser',
      'Includes AI Magic Replace, object removal, and background cutout',
      'Opens PSD, XD, Sketch, and RAW files with zero sign-up'
    ]
  },
  {
    id: 'pixlr',
    name: 'Pixlr',
    url: 'https://pixlr.com',
    category: 'Visual & Design',
    freeAllowance: '3 free saves/day',
    accountRequired: 'None',
    hasOptionalPro: true,
    points: [
      'Fast browser photo editor with AI generative fill and cutout',
      'Supports AI object removal, face swap, and batch resize',
      'Opens directly in browser; free tier allows 3 exports daily'
    ]
  },
  {
    id: 'remove-bg',
    name: 'remove.bg',
    url: 'https://www.remove.bg',
    category: 'Visual & Design',
    freeAllowance: 'Unlimited preview cutouts',
    accountRequired: 'None',
    hasOptionalPro: true,
    points: [
      '1-click hair-accurate subject isolation from any photo',
      'Swap solid colors, blur, or custom backdrops in browser',
      'Standard-res PNG cutouts download free with zero login'
    ]
  },
  {
    id: 'cleanup-pictures',
    name: 'Cleanup.pictures',
    url: 'https://cleanup.pictures',
    category: 'Visual & Design',
    freeAllowance: 'Unlimited up to 720px',
    accountRequired: 'None',
    hasOptionalPro: true,
    points: [
      'Paint over unwanted people, cables, or text to erase cleanly',
      'Powered by LaMa inpainting for natural texture reconstruction',
      'Unlimited free downloads at 720px without creating an account'
    ]
  },
  {
    id: 'upscale-media',
    name: 'Upscale.media',
    url: 'https://www.upscale.media',
    category: 'Visual & Design',
    freeAllowance: 'Free 2x/4x upscales',
    accountRequired: 'Optional',
    hasOptionalPro: true,
    points: [
      'Sharpens blurry photos and removes JPEG artifacts up to 4x',
      'Preserves facial details and fine typography better than bicubic',
      'Free starter credits work directly from drag-and-drop upload'
    ]
  },
  {
    id: 'upscayl',
    name: 'Upscayl',
    url: 'https://upscayl.org',
    category: 'Visual & Design',
    freeAllowance: '100% free & open source',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Offline desktop AI image upscaler for macOS, Linux, Windows',
      'Bundles Real-ESRGAN models for photos, digital art, and anime',
      'Zero cloud uploads, zero watermarks, and zero usage limits'
    ]
  },
  {
    id: 'clipdrop',
    name: 'Clipdrop',
    url: 'https://clipdrop.co',
    category: 'Visual & Design',
    freeAllowance: 'Free watermarked/SD tools',
    accountRequired: 'Optional',
    hasOptionalPro: true,
    points: [
      'Suite of Relight, Uncrop, Cleanup, and Background Removal tools',
      'Relight adds realistic studio light sources onto flat portraits',
      'Core web utilities run free in browser with starter limits'
    ]
  },
  {
    id: 'photoroom',
    name: 'Photoroom',
    url: 'https://www.photoroom.com',
    category: 'Visual & Design',
    freeAllowance: 'Free core exports',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Turns casual product snapshots into studio-lit ecommerce shots',
      'Auto-generates realistic cast shadows and clean surfaces',
      'Free tier covers background removal and basic studio scenes'
    ]
  },
  {
    id: 'kittl',
    name: 'Kittl',
    url: 'https://www.kittl.com',
    category: 'Visual & Design',
    freeAllowance: '20 free AI credits',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Typography-first vector editor for merch, badges, and packaging',
      'AI Vectorizer and illustration generator match editable layers',
      'Free plan supports active projects and standard exports'
    ]
  },
  {
    id: 'khroma',
    name: 'Khroma',
    url: 'https://www.khroma.co',
    category: 'Visual & Design',
    freeAllowance: '100% free · No limits',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Pick 50 favorite hues to train a personal neural palette model',
      'Previews infinite pairings as typography, gradients, and cards',
      'Includes built-in WCAG contrast ratios with zero login'
    ]
  },
  {
    id: 'huemint',
    name: 'Huemint',
    url: 'https://huemint.com',
    category: 'Visual & Design',
    freeAllowance: '100% free · No limits',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Uses machine learning to assign foreground/background UI roles',
      'Previews generated palettes live on mock websites and posters',
      'Completely free, instant, and requires zero sign-up'
    ]
  },
  {
    id: 'fontjoy',
    name: 'Fontjoy',
    url: 'https://fontjoy.com',
    category: 'Visual & Design',
    freeAllowance: '100% free · No limits',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Deep-learning typography pairing for headings, subheads, and body',
      'Contrast slider tunes between harmonious and dramatic pairings',
      'Lock any single font and regenerate companions in one click'
    ]
  },
  {
    id: 'autodraw',
    name: 'AutoDraw',
    url: 'https://www.autodraw.com',
    category: 'Visual & Design',
    freeAllowance: '100% free · No login',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Google doodle classifier matches rough mouse strokes to crisp icons',
      'Instant vector-clean illustrations downloadable as PNG',
      'Ideal for quick diagrams, slides, and classroom worksheets'
    ]
  },
  {
    id: 'eraser',
    name: 'Eraser',
    url: 'https://www.eraser.io',
    category: 'Visual & Design',
    freeAllowance: 'Free starter files + AI',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'DiagramGPT converts plain English or code into system architecture',
      'Produces editable cloud, sequence, and ER diagrams in seconds',
      'Free tier includes starter files and AI diagram generations'
    ]
  },
  {
    id: 'mermaid-chart',
    name: 'Mermaid Chart',
    url: 'https://www.mermaidchart.com',
    category: 'Visual & Design',
    freeAllowance: 'Free up to 5 diagrams',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Text-to-Mermaid AI builds flowcharts, Gantt, and state diagrams',
      'Syncs visual edits back into clean versionable Mermaid syntax',
      'Free tier covers personal diagrams and AI prompt assistance'
    ]
  },
  {
    id: 'whimsical',
    name: 'Whimsical',
    url: 'https://whimsical.com',
    category: 'Visual & Design',
    freeAllowance: 'Free starter workspace',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Clean flowcharts, wireframes, and mind maps with AI node expansion',
      'Generates entire process flows or sticky clusters from a prompt',
      'Free plan includes starter boards and monthly AI actions'
    ]
  },
  {
    id: 'framer',
    name: 'Framer',
    url: 'https://www.framer.com',
    category: 'Visual & Design',
    freeAllowance: 'Free hobby site hosting',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Design-first web builder with AI Wireframer and page translation',
      'Generates responsive sections and color themes from text briefs',
      'Free tier publishes live framer.website URLs indefinitely'
    ]
  },
  {
    id: 'relume',
    name: 'Relume',
    url: 'https://www.relume.io',
    category: 'Visual & Design',
    freeAllowance: 'Free 1-project starter',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Generates full multi-page sitemaps and wireframes in seconds',
      'Exports clean component structures to Figma and Webflow',
      'Free tier lets you generate and refine one active site project'
    ]
  },
  {
    id: 'visily',
    name: 'Visily',
    url: 'https://www.visily.ai',
    category: 'Visual & Design',
    freeAllowance: 'Free starter AI credits',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Converts app screenshots or hand sketches into editable wireframes',
      'Text-to-UI builds multi-screen flows with consistent components',
      'Free plan includes starter boards and monthly AI credits'
    ]
  },
  {
    id: 'polotno',
    name: 'Polotno Studio',
    url: 'https://studio.polotno.com',
    category: 'Visual & Design',
    freeAllowance: '100% free · No watermark',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Open browser Canva alternative with AI background removal',
      'Includes free stock photos, icons, QR tools, and SVG export',
      'Zero sign-up required; exports clean PNG/PDF directly'
    ]
  },
  {
    id: 'meshy',
    name: 'Meshy',
    url: 'https://www.meshy.ai',
    category: 'Visual & Design',
    freeAllowance: '100 free credits/month',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Turns text prompts or reference photos into textured 3D meshes',
      'Generates PBR textures and auto-rigged character animations',
      'Free tier refreshes monthly credits for GLB/FBX previews'
    ]
  },
  {
    id: 'tripo3d',
    name: 'Tripo 3D',
    url: 'https://www.tripo3d.ai',
    category: 'Visual & Design',
    freeAllowance: '300 free credits/month',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Generates clean 3D models from a single image in ~10 seconds',
      'Supports quad-remeshing, stylization, and game-ready GLB export',
      'Free monthly credits cover dozens of 3D prototype assets'
    ]
  },
  {
    id: 'spline',
    name: 'Spline',
    url: 'https://spline.design',
    category: 'Visual & Design',
    freeAllowance: 'Free personal 3D scenes',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Interactive web 3D editor with AI texture and 3D object gen',
      'Embeds interactive WebGL scenes into React or static sites',
      'Free personal tier allows unlimited files and public links'
    ]
  },
  {
    id: 'svg-io',
    name: 'SVG.io',
    url: 'https://svg.io',
    category: 'Visual & Design',
    freeAllowance: 'Free starter SVGs',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Prompts convert straight into scalable vector SVG graphics',
      'Clean flat icon and mascot output ready for Figma or code',
      'Free starter credits require no subscription commitment'
    ]
  },
  {
    id: 'luma-dream',
    name: 'Luma Dream Machine',
    url: 'https://lumalabs.ai/dream-machine',
    category: 'Visual & Design',
    freeAllowance: 'Free monthly Photon gens',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Photon image & Ray video models with natural camera language',
      'Brainstorm board keeps visual references and iterations linked',
      'Free plan includes monthly image generations for non-commercial use'
    ]
  },

  // ================= AUDIO & VIDEO =================
  {
    id: 'suno',
    name: 'Suno',
    url: 'https://suno.com',
    category: 'Audio & Video',
    freeAllowance: '50 credits/day (~10 songs)',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Generates complete songs with lyrics, vocals, and instrumentation',
      'Custom mode accepts your own lyrics, tempo, and genre tags',
      '50 daily refreshing credits make ~10 full tracks every day'
    ]
  },
  {
    id: 'udio',
    name: 'Udio',
    url: 'https://www.udio.com',
    category: 'Audio & Video',
    freeAllowance: '10 daily + 100 monthly',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'High-fidelity music tracks with section-by-section extend & remix',
      'Strong vocal realism across jazz, indie, orchestral, and synth',
      'Free tier gives daily credits plus a monthly bonus allowance'
    ]
  },
  {
    id: 'riffusion',
    name: 'Riffusion',
    url: 'https://www.riffusion.com',
    category: 'Audio & Video',
    freeAllowance: 'Free daily song gens',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Fuzz model generates full tracks, covers, and audio variations',
      'Upload short humming or guitar clips to build full arrangements',
      'Generous free tier makes rapid musical sketching effortless'
    ]
  },
  {
    id: 'elevenlabs',
    name: 'ElevenLabs',
    url: 'https://elevenlabs.io',
    category: 'Audio & Video',
    freeAllowance: '10k characters/month free',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Lifelike expressive speech synthesis in 30+ languages',
      'Includes Sound Effects generator and voice library presets',
      'Free plan gives 10,000 monthly characters (~10 mins audio)'
    ]
  },
  {
    id: 'ttsmaker',
    name: 'TTSMaker',
    url: 'https://ttsmaker.com',
    category: 'Audio & Video',
    freeAllowance: '20k chars/week · No login',
    accountRequired: 'None',
    hasOptionalPro: true,
    points: [
      '300+ natural voices across 50+ languages free in browser',
      'Supports commercial audio downloads without creating an account',
      'Adjustable speed, pitch, and pause tags for clean narration'
    ]
  },
  {
    id: 'naturalreader',
    name: 'NaturalReader',
    url: 'https://www.naturalreaders.com',
    category: 'Audio & Video',
    freeAllowance: 'Unlimited free voices',
    accountRequired: 'Optional',
    hasOptionalPro: true,
    points: [
      'Reads PDFs, ePubs, and pasted articles aloud with synced highlighting',
      'Dyslexia-friendly font mode aids focused study reading',
      'Free voices run unlimited; Plus voices offer daily preview minutes'
    ]
  },
  {
    id: 'adobe-podcast',
    name: 'Adobe Podcast Enhance',
    url: 'https://podcast.adobe.com/enhance',
    category: 'Audio & Video',
    freeAllowance: '30 mins/day free',
    accountRequired: 'Free Adobe account',
    hasOptionalPro: true,
    points: [
      'Removes room echo, wind, and hum to sound like a studio mic',
      'Single drag-and-drop WAV/MP3 processing in browser',
      'Free tier cleans up to 30 minutes of speech daily'
    ]
  },
  {
    id: 'vocalremover',
    name: 'VocalRemover.org',
    url: 'https://vocalremover.org',
    category: 'Audio & Video',
    freeAllowance: '100% free · No login',
    accountRequired: 'None',
    hasOptionalPro: true,
    points: [
      'Separates vocals and backing tracks in under 30 seconds',
      'Includes free pitch shifter, BPM/key finder, and audio cutter',
      'Runs directly in browser with zero sign-up required'
    ]
  },
  {
    id: 'lalal',
    name: 'LALAL.AI',
    url: 'https://www.lalal.ai',
    category: 'Audio & Video',
    freeAllowance: '10 free preview mins',
    accountRequired: 'Optional',
    hasOptionalPro: true,
    points: [
      'Splits vocals, drums, bass, piano, and guitar into clean stems',
      'Echo and reverb remover rescues muddy live recordings',
      'Preview stem separation directly without upfront payment'
    ]
  },
  {
    id: 'moises',
    name: 'Moises',
    url: 'https://moises.ai',
    category: 'Audio & Video',
    freeAllowance: '5 free songs/month',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Musician practice app with stem mute, smart metronome, and chords',
      'Detects live chord progressions and lets you transpose keys',
      'Free tier processes 5 full tracks monthly across web and mobile'
    ]
  },
  {
    id: 'aiva',
    name: 'AIVA',
    url: 'https://www.aiva.ai',
    category: 'Audio & Video',
    freeAllowance: '3 free downloads/month',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Composes orchestral, ambient, electronic, and game soundtracks',
      'Exports editable MIDI and sheet music alongside rendered audio',
      'Free tier grants 3 monthly track downloads for personal projects'
    ]
  },
  {
    id: 'mubert',
    name: 'Mubert',
    url: 'https://mubert.com',
    category: 'Audio & Video',
    freeAllowance: '25 free tracks/month',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Generates royalty-free loops and ambient stems by mood/duration',
      'Ideal for background music in videos, games, and focus timers',
      'Free Ambassador plan includes 25 monthly track renders'
    ]
  },
  {
    id: 'turboscribe',
    name: 'TurboScribe',
    url: 'https://turboscribe.ai',
    category: 'Audio & Video',
    freeAllowance: '3 free files/day (30m)',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Whisper-powered transcription supporting 98+ languages & speaker labels',
      'Exports clean TXT, DOCX, PDF, and SRT subtitle files',
      'Free tier transcribes 3 half-hour audio/video files every day'
    ]
  },
  {
    id: 'riverside-transcribe',
    name: 'Riverside Transcription',
    url: 'https://riverside.fm/transcription',
    category: 'Audio & Video',
    freeAllowance: '100% free · No login',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Drag-and-drop MP3, WAV, or MP4 → instant accurate transcript',
      'Exports plain text or timestamped SRT captions in 100+ languages',
      'Completely free utility with zero signup or watermark'
    ]
  },
  {
    id: 'descript',
    name: 'Descript',
    url: 'https://www.descript.com',
    category: 'Audio & Video',
    freeAllowance: '1 free hour/month',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Edit video and podcasts by deleting words in the text transcript',
      'Studio Sound, filler-word removal, and eye-contact correction',
      'Free tier includes 1 monthly transcription hour & 720p export'
    ]
  },
  {
    id: 'capcut',
    name: 'CapCut Web',
    url: 'https://www.capcut.com',
    category: 'Audio & Video',
    freeAllowance: 'Free core editor + captions',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Full browser timeline video editor with auto-captions and script AI',
      'Background removal, silence trim, and resize for vertical clips',
      'Free tier handles standard edits without mandatory subscription'
    ]
  },
  {
    id: 'clipchamp',
    name: 'Clipchamp',
    url: 'https://clipchamp.com',
    category: 'Audio & Video',
    freeAllowance: 'Unlimited 1080p free',
    accountRequired: 'Microsoft account',
    hasOptionalPro: true,
    points: [
      'In-browser video editor with Azure neural voiceovers & subtitles',
      'Auto-compose cuts footage to beat and removes dead pauses',
      '1080p exports are unlimited and watermark-free on free tier'
    ]
  },
  {
    id: 'opusclip',
    name: 'OpusClip',
    url: 'https://www.opus.pro',
    category: 'Audio & Video',
    freeAllowance: '60 mins/month free',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Slices long podcasts or talks into captioned vertical highlights',
      'Auto-tracks active speaker framing and dynamic word captions',
      'Free forever tier processes 60 source minutes every month'
    ]
  },
  {
    id: 'runway',
    name: 'Runway',
    url: 'https://runwayml.com',
    category: 'Audio & Video',
    freeAllowance: '125 starter credits free',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Gen-3/Gen-4 text-to-video, green screen, and motion brush tools',
      'Includes 30+ AI magic tools for inpainting and frame interpolation',
      'Free plan includes 125 starter credits and 3 active video projects'
    ]
  },
  {
    id: 'pika',
    name: 'Pika',
    url: 'https://pika.art',
    category: 'Audio & Video',
    freeAllowance: 'Free monthly video credits',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Animates still photos or text briefs into stylized short clips',
      'Pikaffects and scene ingredients blend objects into video',
      'Free Basic tier refreshes monthly credits for experimentation'
    ]
  },
  {
    id: 'kling',
    name: 'Kling AI',
    url: 'https://klingai.com',
    category: 'Audio & Video',
    freeAllowance: 'Free daily login credits',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Generates 5-to-10 second fluid physics and human-motion clips',
      'Supports start/end keyframe interpolation and virtual try-on',
      'Free monthly/daily credits let creators render clips without paying'
    ]
  },
  {
    id: 'hailuo',
    name: 'Hailuo AI',
    url: 'https://hailuoai.video',
    category: 'Audio & Video',
    freeAllowance: 'Free daily login credits',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'MiniMax video model known for expressive character acting & lighting',
      'Image-to-video preserves source illustration or photo fidelity',
      'Daily login credits let users test prompts on the free tier'
    ]
  },
  {
    id: 'vidu',
    name: 'Vidu',
    url: 'https://www.vidu.com',
    category: 'Audio & Video',
    freeAllowance: 'Free monthly starter credits',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Reference-to-video locks up to 3 subjects across changing scenes',
      'Strong anime and realistic motion consistency in 4-8s clips',
      'Free tier provides monthly credits with standard queue access'
    ]
  },
  {
    id: 'hedra',
    name: 'Hedra',
    url: 'https://www.hedra.com',
    category: 'Audio & Video',
    freeAllowance: 'Free monthly starter credits',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Animates portraits to speak or sing with expressive head motion',
      'Pairs with uploaded audio or built-in voice synthesis',
      'Free tier includes monthly Character video credits'
    ]
  },
  {
    id: 'heygen',
    name: 'HeyGen',
    url: 'https://www.heygen.com',
    category: 'Audio & Video',
    freeAllowance: '3 free videos/month',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Presenter avatar videos and lip-synced multi-language dubbing',
      'Upload slides + script to render explainer walkthroughs',
      'Free plan includes 3 monthly videos up to 3 minutes each'
    ]
  },
  {
    id: 'veed',
    name: 'VEED.IO',
    url: 'https://www.veed.io',
    category: 'Audio & Video',
    freeAllowance: 'Free tier (10m exports)',
    accountRequired: 'Optional',
    hasOptionalPro: true,
    points: [
      'Browser video editor with fast auto-subtitles and translation',
      'Includes eye-contact fix, background noise clean, and avatars',
      'Free plan edits and exports clips up to 10 minutes at 720p'
    ]
  },
  {
    id: 'krisp',
    name: 'Krisp',
    url: 'https://krisp.ai',
    category: 'Audio & Video',
    freeAllowance: '60 mins/day noise cancel',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Strips background voices, barking, and keyboard clatter live',
      'Works as a virtual mic inside Zoom, Discord, Meet, and OBS',
      'Free tier includes 60 daily noise-free minutes + unlimited notes'
    ]
  },

  // ================= LEARNING & STUDY =================
  {
    id: 'notebooklm',
    name: 'NotebookLM',
    url: 'https://notebooklm.google.com',
    category: 'Learning & Study',
    freeAllowance: '100% free · 50 sources/nb',
    accountRequired: 'Google account',
    hasOptionalPro: true,
    points: [
      'Grounds every answer strictly in your PDFs, docs, URLs, and videos',
      'Generates 2-host Audio Overviews, mind maps, and study guides',
      'Generous free tier handles 100 notebooks with inline citations'
    ]
  },
  {
    id: 'learn-about',
    name: 'Google Learn About',
    url: 'https://learning.google.com/experiments/learn-about',
    category: 'Learning & Study',
    freeAllowance: '100% free experiment',
    accountRequired: 'Google account',
    hasOptionalPro: false,
    points: [
      'Visual conversational tutor built on Google LearnLM pedagogy',
      'Pairs answers with interactive vocabulary, quizzes, and sidebars',
      'Completely free learning companion with zero subscription'
    ]
  },
  {
    id: 'khanmigo',
    name: 'Khanmigo',
    url: 'https://www.khanmigo.ai',
    category: 'Learning & Study',
    freeAllowance: 'Free for teachers · Open tools',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Socratic tutor guiding math, coding, and humanities step-by-step',
      'Refuses to simply hand out answers; nudges active reasoning',
      'Free teacher suite includes 25+ classroom prep & rubric tools'
    ]
  },
  {
    id: 'wolfram-alpha',
    name: 'Wolfram|Alpha',
    url: 'https://www.wolframalpha.com',
    category: 'Learning & Study',
    freeAllowance: 'Unlimited standard compute',
    accountRequired: 'None',
    hasOptionalPro: true,
    points: [
      'Symbolic engine solving calculus, algebra, chemistry, and physics',
      'Computes exact plots, unit conversions, and verified data lookups',
      'Core query engine is free with no account; Pro adds full steps'
    ]
  },
  {
    id: 'photomath',
    name: 'Photomath',
    url: 'https://photomath.com',
    category: 'Learning & Study',
    freeAllowance: 'Unlimited core math steps',
    accountRequired: 'Optional',
    hasOptionalPro: true,
    points: [
      'Scans printed or handwritten equations for step-by-step solutions',
      'Covers arithmetic through calculus with interactive graphs',
      'Core step-by-step explanations remain free without paying'
    ]
  },
  {
    id: 'symbolab',
    name: 'Symbolab',
    url: 'https://www.symbolab.com',
    category: 'Learning & Study',
    freeAllowance: 'Free equation solver',
    accountRequired: 'Optional',
    hasOptionalPro: true,
    points: [
      'Symbolic math calculator for integrals, matrices, and ODEs',
      'Displays plotted curves, domain/range, and key intermediate hints',
      'Free web access solves equations without mandatory subscription'
    ]
  },
  {
    id: 'julius',
    name: 'Julius AI',
    url: 'https://julius.ai',
    category: 'Learning & Study',
    freeAllowance: '15 free messages/month',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Upload CSVs, Excel sheets, or math photos to run Python analysis',
      'Generates publication-ready charts, regressions, and stats tests',
      'Free tier includes 15 monthly analyses for homework & data tasks'
    ]
  },
  {
    id: 'knowt',
    name: 'Knowt',
    url: 'https://knowt.com',
    category: 'Learning & Study',
    freeAllowance: 'Unlimited free flashcards',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Free Quizlet alternative with AI note-to-flashcard & Learn mode',
      'Summarizes lecture videos and PDFs into spaced practice tests',
      'Unlimited Learn mode and spaced repetition without paywalls'
    ]
  },
  {
    id: 'gizmo',
    name: 'Gizmo',
    url: 'https://gizmo.ai',
    category: 'Learning & Study',
    freeAllowance: 'Free core flashcard study',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Turns notes, slides, and YouTube videos into active-recall quizzes',
      'Uses spaced repetition and gamified streaks for exam prep',
      'Free tier covers daily card generation and spaced review'
    ]
  },
  {
    id: 'remnote',
    name: 'RemNote',
    url: 'https://www.remnote.com',
    category: 'Learning & Study',
    freeAllowance: 'Unlimited notes & cards',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Outliner note-taker that turns bullet points into flashcards inline',
      'AI tutor quizzes weak spots and generates mnemonic clues',
      'Free tier includes unlimited notes, cards, and mobile sync'
    ]
  },
  {
    id: 'quizlet',
    name: 'Quizlet',
    url: 'https://quizlet.com',
    category: 'Learning & Study',
    freeAllowance: 'Free study sets + starter AI',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Converts uploaded class notes into flashcards and Magic Notes',
      'Q-Chat AI tutor quizzes vocabulary and concepts conversationally',
      'Millions of shared study decks accessible on the free plan'
    ]
  },
  {
    id: 'turbolearn',
    name: 'Turbolearn AI',
    url: 'https://www.turbolearn.ai',
    category: 'Learning & Study',
    freeAllowance: 'Free starter lectures',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Records live audio or ingests PDFs into structured study notes',
      'Auto-builds matching flashcards, quizzes, and source chat',
      'Free tier lets students test full lecture conversion pipelines'
    ]
  },
  {
    id: 'duolingo',
    name: 'Duolingo',
    url: 'https://www.duolingo.com',
    category: 'Learning & Study',
    freeAllowance: 'Unlimited free courses',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Adaptive AI-paced lessons across 40+ languages, math, and music',
      'Birdbrain model personalizes review difficulty per mistake',
      'Entire curriculum is free to complete with optional Super tier'
    ]
  },
  {
    id: 'gliglish',
    name: 'Gliglish',
    url: 'https://gliglish.com',
    category: 'Learning & Study',
    freeAllowance: 'Free daily speech mins',
    accountRequired: 'Optional',
    hasOptionalPro: true,
    points: [
      'Practice speaking 30+ languages with realistic roleplay scenarios',
      'Shows live grammar corrections, translations, and reply hints',
      'Free daily quota lets learners practice speaking without paying'
    ]
  },
  {
    id: 'talkpal',
    name: 'TalkPal',
    url: 'https://talkpal.ai',
    category: 'Learning & Study',
    freeAllowance: '10 mins/day free',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'GPT-powered voice partner for 57+ languages at adjustable speeds',
      'Switches between casual chat, debates, and travel roleplay',
      'Free Basic plan grants 10 daily minutes of voice & text feedback'
    ]
  },
  {
    id: 'chatpdf',
    name: 'ChatPDF',
    url: 'https://www.chatpdf.com',
    category: 'Learning & Study',
    freeAllowance: '2 free PDFs/day · No login',
    accountRequired: 'None',
    hasOptionalPro: true,
    points: [
      'Drop any textbook chapter or manual to ask questions with page refs',
      'Auto-generates starter summary and key study questions',
      'Works instantly without registration for 2 PDFs per day'
    ]
  },
  {
    id: 'humata',
    name: 'Humata',
    url: 'https://www.humata.ai',
    category: 'Learning & Study',
    freeAllowance: '60 free pages total',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Synthesizes answers across technical manuals and long papers',
      'Highlights exact cited passages inside the side-by-side PDF viewer',
      'Free tier covers up to 60 uploaded pages with unlimited Q&A'
    ]
  },
  {
    id: 'explainpaper',
    name: 'Explainpaper',
    url: 'https://www.explainpaper.com',
    category: 'Learning & Study',
    freeAllowance: 'Free core explanations',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Highlight confusing equations or jargon in any PDF for clarity',
      'Select explanation depth from High Schooler to Expert',
      'Free tier lets students unpack academic papers without paywalls'
    ]
  },
  {
    id: 'teach-anything',
    name: 'Teach Anything',
    url: 'https://www.teach-anything.com',
    category: 'Learning & Study',
    freeAllowance: '100% free · No login',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Explains any concept in seconds tailored to Easy or Advanced level',
      'Supports 10+ output languages for quick cross-lingual learning',
      'Zero sign-up, zero clutter—just question, difficulty, and answer'
    ]
  },
  {
    id: 'summarize-tech',
    name: 'Summarize.tech',
    url: 'https://www.summarize.tech',
    category: 'Learning & Study',
    freeAllowance: 'Free daily video summaries',
    accountRequired: 'None',
    hasOptionalPro: true,
    points: [
      'Paste any YouTube lecture URL for chapter-by-chapter summaries',
      'Expand any 5-minute segment for granular bullet takeaways',
      'Works straight in browser with zero account required'
    ]
  },
  {
    id: 'eightify',
    name: 'Eightify',
    url: 'https://eightify.app',
    category: 'Learning & Study',
    freeAllowance: '3 free summaries/week',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Extracts 8 core insights and timestamped takeaways from YouTube',
      'Translates video summaries across 40+ languages cleanly',
      'Free plan covers weekly lecture and podcast digests'
    ]
  },
  {
    id: 'glasp',
    name: 'Glasp',
    url: 'https://glasp.co',
    category: 'Learning & Study',
    freeAllowance: 'Free highlighter + summaries',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Social web & PDF highlighter with one-click YouTube AI summary',
      'Exports highlighted notes directly to Markdown, Obsidian, or Notion',
      'Core highlighting and transcript summarization remain free'
    ]
  },
  {
    id: 'goblin-tools',
    name: 'Goblin.tools',
    url: 'https://goblin.tools',
    category: 'Learning & Study',
    freeAllowance: '100% free web tools',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Magic ToDo breaks overwhelming projects into tiny actionable steps',
      'Includes Tone Judge, Formalizer, Time Estimator, and Chef',
      'Designed for neurodivergent focus; 100% free with zero ads'
    ]
  },
  {
    id: 'magicschool',
    name: 'MagicSchool',
    url: 'https://www.magicschool.ai',
    category: 'Learning & Study',
    freeAllowance: 'Free forever educator suite',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      '70+ structured tools for rubrics, quizzes, and lesson scaffolds',
      'Raina chatbot adapts materials to reading levels and standards',
      'Generous free tier built specifically for teachers and students'
    ]
  },
  {
    id: 'diffit',
    name: 'Diffit',
    url: 'https://web.diffit.me',
    category: 'Learning & Study',
    freeAllowance: 'Free level-adapted packs',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Rewrites any topic, article, or PDF to grades 2 through 11+',
      'Auto-generates vocabulary lists, MCQs, and open prompts',
      'Free tier exports clean study worksheets and slides'
    ]
  },
  {
    id: 'brisk-teaching',
    name: 'Brisk Teaching',
    url: 'https://www.briskteaching.com',
    category: 'Learning & Study',
    freeAllowance: 'Free forever Chrome tool',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Chrome overlay inside Google Docs for rubric feedback & quizzes',
      'Adjusts reading levels or translates articles directly on the page',
      'Free forever plan covers 30+ classroom & self-study workflows'
    ]
  },
  {
    id: 'curipod',
    name: 'Curipod',
    url: 'https://curipod.com',
    category: 'Learning & Study',
    freeAllowance: 'Free interactive lessons',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Generates interactive slide decks with live polls and AI feedback',
      'Supports exit tickets, word clouds, and drawing prompts',
      'Free tier covers up to 5 active interactive lesson decks'
    ]
  },

  // ================= RESEARCH =================
  {
    id: 'perplexity',
    name: 'Perplexity',
    url: 'https://www.perplexity.ai',
    category: 'Research',
    freeAllowance: 'Unlimited search + 3 Pro/day',
    accountRequired: 'Optional',
    hasOptionalPro: true,
    points: [
      'Real-time web answer engine citing clickable inline sources',
      'Focus modes narrow search to Academic, Social, or Writing',
      'Unlimited standard searches with zero login; 3 Pro searches/day'
    ]
  },
  {
    id: 'consensus',
    name: 'Consensus',
    url: 'https://consensus.app',
    category: 'Research',
    freeAllowance: 'Unlimited paper search',
    accountRequired: 'Optional',
    hasOptionalPro: true,
    points: [
      'Searches 200M+ peer-reviewed papers for evidence-backed answers',
      'Consensus Meter tallies Yes / Possibly / No across studies',
      'Core search is free; monthly credits cover GPT-4 synthesis'
    ]
  },
  {
    id: 'elicit',
    name: 'Elicit',
    url: 'https://elicit.com',
    category: 'Research',
    freeAllowance: '5,000 starter credits free',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Automates literature reviews into structured comparison tables',
      'Extracts sample size, methods, and findings across multiple PDFs',
      '5,000 one-time free credits let researchers run full reviews'
    ]
  },
  {
    id: 'semantic-scholar',
    name: 'Semantic Scholar',
    url: 'https://www.semanticscholar.org',
    category: 'Research',
    freeAllowance: '100% free · No login',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Allen Institute AI graph over 215M+ scientific papers',
      'Generates 1-sentence TL;DRs and detects influential citations',
      'Completely free academic search with open research feeds'
    ]
  },
  {
    id: 'connected-papers',
    name: 'Connected Papers',
    url: 'https://www.connectedpapers.com',
    category: 'Research',
    freeAllowance: '5 free graphs/month',
    accountRequired: 'Optional',
    hasOptionalPro: true,
    points: [
      'Builds visual force-directed graphs from any seed paper',
      'Surfaces foundational Prior Works and recent Derivative Works',
      '5 free visual citation graphs per month cover literature scans'
    ]
  },
  {
    id: 'researchrabbit',
    name: 'ResearchRabbit',
    url: 'https://www.researchrabbit.ai',
    category: 'Research',
    freeAllowance: '100% free for researchers',
    accountRequired: 'Free account',
    hasOptionalPro: false,
    points: [
      'Spotify-style discovery maps for papers, authors, and citations',
      'Syncs two-way with Zotero collections and emails new paper alerts',
      'Forever free for individual academic and independent researchers'
    ]
  },
  {
    id: 'scite',
    name: 'Scite',
    url: 'https://scite.ai',
    category: 'Research',
    freeAllowance: 'Free citation lookups',
    accountRequired: 'Optional',
    hasOptionalPro: true,
    points: [
      'Classifies whether later papers support, mention, or contrast a claim',
      'Shows exact surrounding citation snippet without opening PDFs',
      'Free browser extension and limited searches aid verification'
    ]
  },
  {
    id: 'litmaps',
    name: 'Litmaps',
    url: 'https://www.litmaps.com',
    category: 'Research',
    freeAllowance: 'Free up to 2 maps (100 refs)',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Plots citation networks chronologically by date and citation count',
      'Auto-discovers bridging papers missing from your bibliography',
      'Free tier supports 2 literature maps and automated paper alerts'
    ]
  },
  {
    id: 'scispace',
    name: 'SciSpace',
    url: 'https://typeset.io',
    category: 'Research',
    freeAllowance: 'Free starter Copilot chats',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Highlight equations, tables, or jargon in papers for instant answers',
      'Literature Review matrix compares top papers across columns',
      'Free tier covers daily Copilot questions and paper reading'
    ]
  },
  {
    id: 'scholarcy',
    name: 'Scholarcy',
    url: 'https://www.scholarcy.com',
    category: 'Research',
    freeAllowance: 'Free Chrome summaries',
    accountRequired: 'Optional',
    hasOptionalPro: true,
    points: [
      'Breaks long research articles into structured flashcard highlights',
      'Extracts key claims, limitations, and linked open-access PDFs',
      'Browser extension summarizes papers free without subscription'
    ]
  },
  {
    id: 'you-com',
    name: 'You.com',
    url: 'https://you.com',
    category: 'Research',
    freeAllowance: 'Free Smart & Research modes',
    accountRequired: 'Optional',
    hasOptionalPro: true,
    points: [
      'Multi-model research engine with live web citations and code output',
      'Research mode compiles multi-source reports with numbered links',
      'Free tier lets users query Smart and Research modes daily'
    ]
  },
  {
    id: 'phind',
    name: 'Phind',
    url: 'https://www.phind.com',
    category: 'Research',
    freeAllowance: 'Unlimited free base search',
    accountRequired: 'None',
    hasOptionalPro: true,
    points: [
      'Technical answer engine tuned for engineering, docs, and debugging',
      'Renders inline code blocks alongside clickable documentation links',
      'Works instantly with zero login for fast developer lookups'
    ]
  },
  {
    id: 'brave-search',
    name: 'Brave Search AI',
    url: 'https://search.brave.com',
    category: 'Research',
    freeAllowance: '100% free · No tracking',
    accountRequired: 'None',
    hasOptionalPro: true,
    points: [
      'Independent web index paired with instant Answer with AI synthesis',
      'Follow-up mode drills deeper with zero user profiling or ads',
      'Completely free, fast, and works without an account'
    ]
  },
  {
    id: 'andi-search',
    name: 'Andi Search',
    url: 'https://andisearch.com',
    category: 'Research',
    freeAllowance: '100% free · No login',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Clean conversational search showing visual cards and concise answers',
      'Strips SEO spam and ad clutter to surface direct primary pages',
      '100% free and private with zero account wall'
    ]
  },
  {
    id: 'komo',
    name: 'Komo',
    url: 'https://komo.ai',
    category: 'Research',
    freeAllowance: 'Free fast AI search',
    accountRequired: 'Optional',
    hasOptionalPro: true,
    points: [
      'Fast ad-free search with Ask, Explore, and Search perspectives',
      'Clusters community discussions and web citations cleanly',
      'Free tier runs unlimited fast queries without a credit card'
    ]
  },
  {
    id: 'felo',
    name: 'Felo',
    url: 'https://felo.ai',
    category: 'Research',
    freeAllowance: 'Unlimited standard + mind maps',
    accountRequired: 'Optional',
    hasOptionalPro: true,
    points: [
      'Searches global multi-language sources and translates insights back',
      'One-click converts any research report into a mind map or deck',
      'Free standard searches work immediately without mandatory sign-in'
    ]
  },
  {
    id: 'stanford-storm',
    name: 'Stanford STORM',
    url: 'https://storm.genie.stanford.edu',
    category: 'Research',
    freeAllowance: '100% free academic tool',
    accountRequired: 'Optional',
    hasOptionalPro: false,
    points: [
      'Simulates multi-expert interviews to synthesize Wikipedia-style articles',
      'Produces sectioned long-form overviews backed by verified citations',
      'Open Stanford research project free for exploratory deep dives'
    ]
  },
  {
    id: 'exa',
    name: 'Exa',
    url: 'https://exa.ai',
    category: 'Research',
    freeAllowance: 'Free websets & search tier',
    accountRequired: 'Optional',
    hasOptionalPro: true,
    points: [
      'Neural embedding search finds pages by meaning rather than keywords',
      'Websets mode builds structured tables of companies, papers, or repos',
      'Free playground & starter credits explore semantic search live'
    ]
  },
  {
    id: 'liner',
    name: 'Liner',
    url: 'https://getliner.com',
    category: 'Research',
    freeAllowance: 'Free basic AI search & marks',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Line-by-line cited answers with Academic Scholar toggle',
      'Highlight key sentences directly on webpages and PDFs',
      'Free tier covers daily searches and highlighted research notes'
    ]
  },
  {
    id: 'openalex',
    name: 'OpenAlex',
    url: 'https://openalex.org',
    category: 'Research',
    freeAllowance: '100% free open catalog',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Fully open index of 250M+ scholarly works, authors, and institutions',
      'Topic taxonomy and citation metrics built with machine learning',
      'Zero paywall, zero login, plus generous open REST API'
    ]
  },

  // ================= CODE & BUILD =================
  {
    id: 'google-ai-studio',
    name: 'Google AI Studio',
    url: 'https://aistudio.google.com',
    category: 'Code & Build',
    freeAllowance: 'Free Gemini API + UI playground',
    accountRequired: 'Google account',
    hasOptionalPro: true,
    points: [
      'Prompt, test, and prototype with Gemini models on huge context',
      'Supports video, audio, structured JSON, and grounding tools',
      'Free tier offers generous interactive usage and free API key'
    ]
  },
  {
    id: 'v0',
    name: 'v0 by Vercel',
    url: 'https://v0.dev',
    category: 'Code & Build',
    freeAllowance: 'Free monthly credits',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Generates clean React, Tailwind, and shadcn/ui components live',
      'Iterates visually via chat and deploys to Vercel in one click',
      'Free tier grants monthly credits for UI prototyping and code copy'
    ]
  },
  {
    id: 'bolt-new',
    name: 'Bolt.new',
    url: 'https://bolt.new',
    category: 'Code & Build',
    freeAllowance: 'Free daily & monthly tokens',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Full-stack Node, Vite, and React apps running inside WebContainers',
      'Installs npm packages, edits files, and previews live in browser',
      'Free tier provides daily tokens to scaffold and test projects'
    ]
  },
  {
    id: 'lovable',
    name: 'Lovable',
    url: 'https://lovable.dev',
    category: 'Code & Build',
    freeAllowance: '5 free messages/day',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Chat-driven full-stack app builder with clean two-way GitHub sync',
      'Connects directly to Supabase auth, databases, and edge functions',
      '5 free daily credits let builders prototype live public apps'
    ]
  },
  {
    id: 'replit',
    name: 'Replit',
    url: 'https://replit.com',
    category: 'Code & Build',
    freeAllowance: 'Free starter Agent + Repls',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Zero-setup browser IDE with AI Agent, Assistant, and live hosting',
      'Runs Python, Node, Go, and databases with instant shareable URLs',
      'Free Starter tier includes public projects and Assistant runs'
    ]
  },
  {
    id: 'github-copilot',
    name: 'GitHub Copilot Free',
    url: 'https://github.com/features/copilot',
    category: 'Code & Build',
    freeAllowance: '2,000 completions + 50 chats/mo',
    accountRequired: 'GitHub account',
    hasOptionalPro: true,
    points: [
      'Inline code completions and multi-file edits inside VS Code',
      'Choose between Claude, GPT-4o, and o3-mini inside IDE chat',
      'Permanent Free tier covers 2,000 completions & 50 chats monthly'
    ]
  },
  {
    id: 'windsurf',
    name: 'Windsurf (Codeium)',
    url: 'https://codeium.com',
    category: 'Code & Build',
    freeAllowance: 'Unlimited autocomplete + starter flow',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Fast unlimited AI autocomplete across 70+ languages and IDEs',
      'Cascade agent edits across files and runs terminal commands',
      'Free forever individual tier includes unlimited completions'
    ]
  },
  {
    id: 'cursor',
    name: 'Cursor',
    url: 'https://www.cursor.com',
    category: 'Code & Build',
    freeAllowance: 'Free Hobby tier (2,000 tabs)',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'AI-native code editor with codebase indexing and Tab predictions',
      'Composer handles multi-file refactors and inline diffs cleanly',
      'Free Hobby tier includes 2,000 completions and 50 slow requests'
    ]
  },
  {
    id: 'zed',
    name: 'Zed',
    url: 'https://zed.dev',
    category: 'Code & Build',
    freeAllowance: '100% free open-source editor',
    accountRequired: 'Optional',
    hasOptionalPro: true,
    points: [
      'GPU-accelerated Rust code editor with inline AI assistant panel',
      'Connect your own API keys, Ollama local models, or free Copilot',
      'Completely free open-source editor with optional hosted AI credits'
    ]
  },
  {
    id: 'continue-dev',
    name: 'Continue',
    url: 'https://www.continue.dev',
    category: 'Code & Build',
    freeAllowance: '100% free & open source',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Open-source VS Code & JetBrains extension for chat and tab edits',
      'Connects freely to local Ollama or any free-tier API provider',
      'Zero vendor lock-in; customize prompts and context providers'
    ]
  },
  {
    id: 'cline',
    name: 'Cline',
    url: 'https://cline.bot',
    category: 'Code & Build',
    freeAllowance: '100% free extension',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Autonomous VS Code coding agent with step-by-step user approval',
      'Reads files, edits code, runs tests, and inspects headless browser',
      'Open-source tool supporting free Gemini, DeepSeek, or local models'
    ]
  },
  {
    id: 'aider',
    name: 'Aider',
    url: 'https://aider.chat',
    category: 'Code & Build',
    freeAllowance: '100% free CLI tool',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Terminal AI pair programmer that commits clean diffs directly to git',
      'Maps entire repository symbols for accurate cross-file edits',
      'Open-source CLI works with free API keys or local Ollama models'
    ]
  },
  {
    id: 'blackbox',
    name: 'Blackbox AI',
    url: 'https://www.blackbox.ai',
    category: 'Code & Build',
    freeAllowance: 'Free web code chat',
    accountRequired: 'Optional',
    hasOptionalPro: true,
    points: [
      'Code-focused chat, image-to-code, and live repo search',
      'Renders interactive HTML/JS previews directly beside answers',
      'Free web chat works immediately without mandatory registration'
    ]
  },
  {
    id: 'deepwiki',
    name: 'DeepWiki',
    url: 'https://deepwiki.com',
    category: 'Code & Build',
    freeAllowance: '100% free · No login',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Replace github.com with deepwiki.com for instant repo architecture docs',
      'Generates interactive flow diagrams and module breakdowns',
      'Ask natural-language questions about any public GitHub repository'
    ]
  },
  {
    id: 'gitingest',
    name: 'Gitingest',
    url: 'https://gitingest.com',
    category: 'Code & Build',
    freeAllowance: '100% free · No login',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Converts any GitHub repo URL into a clean single-text prompt digest',
      'Includes directory tree, file filter sliders, and token count',
      'Zero account needed; paste straight into Claude, Gemini, or ChatGPT'
    ]
  },
  {
    id: 'repomix',
    name: 'Repomix',
    url: 'https://repomix.com',
    category: 'Code & Build',
    freeAllowance: '100% free & open source',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Packs local or remote repositories into AI-optimized XML/Markdown',
      'Strips comments or binary noise while checking token budgets',
      'Free CLI and web tool built for feeding full codebases to LLMs'
    ]
  },
  {
    id: 'cody',
    name: 'Sourcegraph Cody',
    url: 'https://sourcegraph.com/cody',
    category: 'Code & Build',
    freeAllowance: 'Free individual tier',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Uses Sourcegraph code graph for multi-file context in VS Code/JetBrains',
      'Fast autocomplete plus unit test and docstring generation',
      'Free tier includes generous monthly chats and completions'
    ]
  },
  {
    id: 'tabnine',
    name: 'Tabnine',
    url: 'https://www.tabnine.com',
    category: 'Code & Build',
    freeAllowance: 'Free Basic tier',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Privacy-focused IDE autocomplete trained on permissive open code',
      'Zero code retention option keeps proprietary snippets private',
      'Free Basic plan provides short inline completions in major IDEs'
    ]
  },
  {
    id: 'amazon-q',
    name: 'Amazon Q Developer',
    url: 'https://aws.amazon.com/q/developer/',
    category: 'Code & Build',
    freeAllowance: 'Free individual tier',
    accountRequired: 'AWS Builder ID',
    hasOptionalPro: true,
    points: [
      'IDE coding completions, security scans, and AWS architecture Q&A',
      '50 monthly agentic chat & transform tasks on the free tier',
      'Free Builder ID requires no credit card or AWS billing account'
    ]
  },
  {
    id: 'autoregex',
    name: 'AutoRegex',
    url: 'https://www.autoregex.xyz',
    category: 'Code & Build',
    freeAllowance: '100% free · No login',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Translates plain English matching rules into tested RegEx patterns',
      'Also decodes cryptic existing regex expressions into English',
      'Instant single-purpose developer utility with zero sign-up'
    ]
  },
  {
    id: 'websim',
    name: 'Websim',
    url: 'https://websim.com',
    category: 'Code & Build',
    freeAllowance: 'Free daily generations',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Prompt or invent fake URLs to spawn working interactive web apps',
      'Remix community games, synths, and tools with live code diffs',
      'Free daily runs let anyone build and publish mini web projects'
    ]
  },
  {
    id: 'val-town',
    name: 'Val Town',
    url: 'https://www.val.town',
    category: 'Code & Build',
    freeAllowance: 'Free TypeScript val hosting',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Social serverless JS/TS playground with Townie AI code assistant',
      'Write HTTP endpoints, cron jobs, and email bots in one file',
      'Free tier runs active vals and Townie generations indefinitely'
    ]
  },
  {
    id: 'dify',
    name: 'Dify',
    url: 'https://dify.ai',
    category: 'Code & Build',
    freeAllowance: '200 free Sandbox runs',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Visual drag-and-drop studio for RAG pipelines and AI agents',
      'Connects document knowledge bases to 50+ LLM providers',
      'Free Sandbox hosts prototype apps; also 100% free self-hosted'
    ]
  },
  {
    id: 'langflow',
    name: 'Langflow',
    url: 'https://www.langflow.org',
    category: 'Code & Build',
    freeAllowance: '100% free & open source',
    accountRequired: 'None',
    hasOptionalPro: true,
    points: [
      'Visual Python flow builder for multi-agent and RAG workflows',
      'Exports flows directly as JSON or clean API endpoints',
      'Open-source local/cloud runner with zero mandatory license'
    ]
  },
  {
    id: 'flowise',
    name: 'Flowise',
    url: 'https://flowiseai.com',
    category: 'Code & Build',
    freeAllowance: '100% free & open source',
    accountRequired: 'None',
    hasOptionalPro: true,
    points: [
      'Low-code node canvas for LangChain agents, tools, and chat widgets',
      'Embeds custom knowledge-base bots via simple script snippet',
      'Free open-source self-host plus free cloud starter tier'
    ]
  },
  {
    id: 'n8n',
    name: 'n8n',
    url: 'https://n8n.io',
    category: 'Code & Build',
    freeAllowance: 'Free open self-host + trials',
    accountRequired: 'Optional',
    hasOptionalPro: true,
    points: [
      '400+ integrations paired with native AI Agent and vector nodes',
      'Mix visual workflow triggers with custom JavaScript/Python steps',
      'Community edition is free to self-host with unlimited executions'
    ]
  },
  {
    id: 'activepieces',
    name: 'Activepieces',
    url: 'https://www.activepieces.com',
    category: 'Code & Build',
    freeAllowance: '1,000 free tasks/month',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Open-source Zapier alternative with built-in AI Copilot & steps',
      'Clean no-code builder supports TypeScript code pieces and webhooks',
      'Free cloud tier grants 1,000 monthly tasks; MIT open-source self-host'
    ]
  },
  {
    id: 'pieces-app',
    name: 'Pieces for Developers',
    url: 'https://pieces.app',
    category: 'Code & Build',
    freeAllowance: '100% free desktop copilot',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'On-device long-term memory captures workflow context across apps',
      'Saves enriched code snippets with auto-tags and local LLM chat',
      'Completely free desktop suite with offline local model support'
    ]
  },
  {
    id: 'warp',
    name: 'Warp',
    url: 'https://www.warp.dev',
    category: 'Code & Build',
    freeAllowance: '100 free AI requests/mo',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Modern GPU terminal turning natural English into shell commands',
      'Diagnoses stack traces and multi-step git errors right in prompt',
      'Free individual tier covers 100 monthly AI queries & full terminal'
    ]
  },
  {
    id: 'screenshottocode',
    name: 'Screenshot to Code',
    url: 'https://screenshottocode.com',
    category: 'Code & Build',
    freeAllowance: 'Free open-source + demo',
    accountRequired: 'None',
    hasOptionalPro: true,
    points: [
      'Drops a UI screenshot and outputs clean HTML, Tailwind, or React',
      'Supports live preview and iterative text refinements',
      'Open-source repo runs free locally; hosted demo tests quickly'
    ]
  },

  // ================= PRODUCTIVITY =================
  {
    id: 'gamma',
    name: 'Gamma',
    url: 'https://gamma.app',
    category: 'Productivity',
    freeAllowance: '400 starter credits free',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Turns brief prompts or pasted outlines into designed decks & pages',
      'Responsive card layouts avoid cramped PowerPoint text boxes',
      '400 free credits create ~10 full decks with PDF/PPTX export'
    ]
  },
  {
    id: 'tome',
    name: 'Tome',
    url: 'https://tome.app',
    category: 'Productivity',
    freeAllowance: 'Free Basic workspace',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Visual storytelling decks mixing structured layouts and generated art',
      'Turns research notes into scannable narrative presentation tiles',
      'Free tier allows creating and sharing unlimited manual/basic tomes'
    ]
  },
  {
    id: 'slidesai',
    name: 'SlidesAI',
    url: 'https://www.slidesai.io',
    category: 'Productivity',
    freeAllowance: '3 free decks/month',
    accountRequired: 'Google account',
    hasOptionalPro: true,
    points: [
      'Add-on inside Google Slides turning long text into slide decks',
      'Suggests layouts, concise bullets, and stock visuals automatically',
      'Free Basic plan covers 3 monthly presentations (2,500 chars each)'
    ]
  },
  {
    id: 'mapify',
    name: 'Mapify',
    url: 'https://mapify.so',
    category: 'Productivity',
    freeAllowance: '10 free credits starter',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Converts YouTube videos, PDFs, podcasts, and URLs into mind maps',
      'One-click expands sub-branches or exports clean markdown/PNG',
      'Starter credits test full multi-source visual summarizing free'
    ]
  },
  {
    id: 'xmind-ai',
    name: 'Xmind',
    url: 'https://xmind.com',
    category: 'Productivity',
    freeAllowance: 'Free desktop & web tier',
    accountRequired: 'Optional',
    hasOptionalPro: true,
    points: [
      'Structured mind-mapping app with AI topic expansion & to-do trees',
      'Clean keyboard-first branching for project planning and notes',
      'Core mapping app is free indefinitely across desktop and web'
    ]
  },
  {
    id: 'taskade',
    name: 'Taskade',
    url: 'https://www.taskade.com',
    category: 'Productivity',
    freeAllowance: 'Free forever workspace',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Switches project outlines instantly between list, Kanban, and mind map',
      'Build custom AI task agents to research and organize checklists',
      'Free tier includes 1 workspace, unlimited tasks, and starter AI'
    ]
  },
  {
    id: 'obsidian',
    name: 'Obsidian',
    url: 'https://obsidian.md',
    category: 'Productivity',
    freeAllowance: '100% free personal app',
    accountRequired: 'None',
    hasOptionalPro: true,
    points: [
      'Local-first Markdown vault with interactive backlink knowledge graph',
      'Hundreds of free community AI plugins (Copilot, Smart Connections)',
      'Completely free for personal and study use with zero lock-in'
    ]
  },
  {
    id: 'logseq',
    name: 'Logseq',
    url: 'https://logseq.com',
    category: 'Productivity',
    freeAllowance: '100% free & open source',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Open-source local outliner combining daily notes, flashcards, and PDFs',
      'Supports free community LLM & local Ollama summarizer plugins',
      'Your markdown/org files stay 100% private on your own disk'
    ]
  },
  {
    id: 'coda',
    name: 'Coda',
    url: 'https://coda.io',
    category: 'Productivity',
    freeAllowance: 'Free docs + AI starter',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'All-in-one docs and relational tables with inline AI summary columns',
      'Drafts project briefs, trackers, and meeting takeaways in one doc',
      'Free tier covers unlimited unshared docs and starter AI runs'
    ]
  },
  {
    id: 'fathom',
    name: 'Fathom',
    url: 'https://fathom.video',
    category: 'Productivity',
    freeAllowance: 'Unlimited free recording',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Records, transcribes, and summarizes Zoom, Meet, and Teams calls',
      'Unlimited free recordings and transcripts with 5 monthly AI summaries',
      'One-click copies formatted action items to Notion or Docs'
    ]
  },
  {
    id: 'tldv',
    name: 'tl;dv',
    url: 'https://tldv.io',
    category: 'Productivity',
    freeAllowance: 'Unlimited free recordings',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Unlimited meeting recording and transcription in 30+ languages',
      'Free forever tier includes 10 AI meeting notes and ask-AI queries',
      'Generates timestamped video reels of key customer moments'
    ]
  },
  {
    id: 'otter',
    name: 'Otter.ai',
    url: 'https://otter.ai',
    category: 'Productivity',
    freeAllowance: '300 free mins/month',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Live speech-to-text speaker-labeled transcripts for lectures & calls',
      'Auto-captures shared slides inline alongside meeting quotes',
      'Free Basic tier includes 300 monthly transcription minutes'
    ]
  },
  {
    id: 'fireflies',
    name: 'Fireflies.ai',
    url: 'https://fireflies.ai',
    category: 'Productivity',
    freeAllowance: 'Unlimited transcription free',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Joins video calls to transcribe and index searchable meeting audio',
      'Free plan includes unlimited transcripts and 800 mins storage',
      'Tracks action items, questions, and speaker talk-time ratios'
    ]
  },
  {
    id: 'tactiq',
    name: 'Tactiq',
    url: 'https://tactiq.io',
    category: 'Productivity',
    freeAllowance: '10 free transcripts/month',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Bot-free Chrome extension capturing live Google Meet & Zoom captions',
      'Generates 1-click AI action items, follow-up emails, and recaps',
      'Free tier covers 10 monthly meetings and 5 AI prompt credits'
    ]
  },
  {
    id: 'granola',
    name: 'Granola',
    url: 'https://www.granola.ai',
    category: 'Productivity',
    freeAllowance: '25 free meetings total',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Bot-free notepad blending your rough jottings with live call audio',
      'Outputs clean, human-sounding structured notes in your style',
      'Free tier covers your first 25 meetings with full templates'
    ]
  },
  {
    id: 'rows',
    name: 'Rows',
    url: 'https://rows.com',
    category: 'Productivity',
    freeAllowance: 'Free unlimited spreadsheets',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Modern spreadsheet with built-in AI Analyst and live API data pulls',
      'Ask natural-language questions to generate pivot tables and charts',
      'Free tier includes unlimited spreadsheets and starter AI runs'
    ]
  },
  {
    id: 'quadratic',
    name: 'Quadratic',
    url: 'https://www.quadratichq.com',
    category: 'Productivity',
    freeAllowance: 'Free personal sheets',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Infinite-canvas spreadsheet supporting native Python, SQL, and JS',
      'AI assistant writes formulas, cleans messy CSVs, and builds plots',
      'Free Personal plan covers unlimited local/cloud files'
    ]
  },
  {
    id: 'formulabot',
    name: 'Formula Bot',
    url: 'https://formulabot.com',
    category: 'Productivity',
    freeAllowance: 'Free monthly starter quota',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Converts plain English tasks into Excel, Google Sheets, and SQL',
      'Also explains nested complex formulas in straightforward prose',
      'Free plan includes monthly formula and data-chat allowances'
    ]
  },
  {
    id: 'make',
    name: 'Make',
    url: 'https://www.make.com',
    category: 'Productivity',
    freeAllowance: '1,000 free ops/month',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Visual scenario builder connecting 1,800+ apps with AI modules',
      'Route emails, RSS feeds, or forms through LLM classifiers free',
      'Free tier gives 1,000 monthly operations and 2 active scenarios'
    ]
  },
  {
    id: 'zapier',
    name: 'Zapier',
    url: 'https://zapier.com',
    category: 'Productivity',
    freeAllowance: '100 free tasks/month',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Connects 7,000+ web apps with AI workflow builder and Chatbots',
      'Prompt-to-Zap drafts two-step automations in plain English',
      'Free tier covers unlimited 2-step Zaps up to 100 tasks monthly'
    ]
  },
  {
    id: 'reclaim',
    name: 'Reclaim.ai',
    url: 'https://reclaim.ai',
    category: 'Productivity',
    freeAllowance: 'Free Lite tier forever',
    accountRequired: 'Google/MS account',
    hasOptionalPro: true,
    points: [
      'Smart calendar blocks flexible focus time, habits, and tasks',
      'Auto-reschedules deep-work blocks around shifting meetings',
      'Free Lite tier supports 1 calendar, 3 habits, and task sync'
    ]
  },
  {
    id: 'shortwave',
    name: 'Shortwave',
    url: 'https://www.shortwave.com',
    category: 'Productivity',
    freeAllowance: 'Free Gmail AI tier',
    accountRequired: 'Google account',
    hasOptionalPro: true,
    points: [
      'Bundles newsletters, summarizes long threads, and searches inbox',
      'AI assistant drafts replies grounded in past email context',
      'Free tier gives 90-day searchable history and starter AI queries'
    ]
  },
  {
    id: 'tally',
    name: 'Tally',
    url: 'https://tally.so',
    category: 'Productivity',
    freeAllowance: 'Unlimited free forms',
    accountRequired: 'Optional',
    hasOptionalPro: true,
    points: [
      'Notion-like form builder with AI question and logic generation',
      'Unlimited forms and submissions on the free tier with clean UI',
      'Integrates cleanly with Sheets, Notion, Slack, and webhooks'
    ]
  },

  // ================= OPEN MODELS & LABS =================
  {
    id: 'huggingface-spaces',
    name: 'Hugging Face Spaces',
    url: 'https://huggingface.co/spaces',
    category: 'Open Models',
    freeAllowance: '100% free community apps',
    accountRequired: 'Optional',
    hasOptionalPro: true,
    points: [
      'Directory of 100,000+ free live open-source AI web demos',
      'Test image, audio, 3D, and vision models directly in browser',
      'Zero cost to run public ZeroGPU spaces; optional Pro adds priority'
    ]
  },
  {
    id: 'huggingchat',
    name: 'HuggingChat',
    url: 'https://huggingface.co/chat',
    category: 'Open Models',
    freeAllowance: '100% free open-model chat',
    accountRequired: 'Optional',
    hasOptionalPro: true,
    points: [
      'Free privacy-friendly chat running Llama, Qwen, Mistral, DeepSeek',
      'Supports web search grounding and custom shareable assistants',
      'Open-source alternative to closed chat subscriptions'
    ]
  },
  {
    id: 'mistral-le-chat',
    name: 'Le Chat (Mistral)',
    url: 'https://chat.mistral.ai',
    category: 'Open Models',
    freeAllowance: 'Unlimited free flash tier',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Blazing-fast Flash Answers with web search, Canvas, and Flux gen',
      'Reads uploaded PDFs, spreadsheets, and screenshots reliably',
      'Generous free tier without daily credit anxiety'
    ]
  },
  {
    id: 'groq',
    name: 'GroqChat',
    url: 'https://groq.com',
    category: 'Open Models',
    freeAllowance: 'Free instant LPU inference',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Serves Llama, Gemma, and Whisper at 500+ tokens per second',
      'Near-zero latency makes iterating on code and drafts feel instant',
      'Free web playground and developer API tier with rate caps'
    ]
  },
  {
    id: 'cerebras',
    name: 'Cerebras Inference',
    url: 'https://inference.cerebras.ai',
    category: 'Open Models',
    freeAllowance: 'Free wafer-scale speed',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Runs open Llama and Qwen models over 2,000 tokens per second',
      'Browser playground shows real-time speed benchmarks per prompt',
      'Free developer tier requires no credit card to start testing'
    ]
  },
  {
    id: 'duckduckgo-ai',
    name: 'Duck.ai (DuckDuckGo)',
    url: 'https://duckduckgo.com/aichat',
    category: 'Open Models',
    freeAllowance: '100% free · Anonymous',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Private proxied chat with GPT-4o mini, Claude, Llama, and Mistral',
      'Strips IP address and never stores chats for model training',
      'Completely free in browser with zero sign-up required'
    ]
  },
  {
    id: 'openrouter',
    name: 'OpenRouter',
    url: 'https://openrouter.ai',
    category: 'Open Models',
    freeAllowance: '20+ :free models included',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Compare 200+ models side by side in one clean chat playground',
      'Dozens of tagged :free models cost $0 for chat and API prototyping',
      'Transparent token costs and latency metrics across providers'
    ]
  },
  {
    id: 'together-ai',
    name: 'Together AI',
    url: 'https://www.together.ai',
    category: 'Open Models',
    freeAllowance: 'Free starter credits + Flux Free',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Playground hosting top open chat, code, and FLUX.1-schnell-Free',
      'Clean comparison across Llama, Qwen, DeepSeek, and Mixtral',
      'Free starter credits cover testing and lightweight app prototypes'
    ]
  },
  {
    id: 'replicate',
    name: 'Replicate',
    url: 'https://replicate.com',
    category: 'Open Models',
    freeAllowance: 'Free explore runs on web',
    accountRequired: 'GitHub account',
    hasOptionalPro: true,
    points: [
      'Run thousands of open vision, audio, and video models in browser',
      'Clean input forms auto-generate ready Python/Node API snippets',
      'Free starter runs let you inspect real outputs before paying'
    ]
  },
  {
    id: 'fal-ai',
    name: 'fal.ai',
    url: 'https://fal.ai',
    category: 'Open Models',
    freeAllowance: 'Free starter playground credits',
    accountRequired: 'GitHub account',
    hasOptionalPro: true,
    points: [
      'Fastest inference hub for FLUX, LoRAs, audio, and video models',
      'Interactive form UI previews latency and output assets live',
      'Starter credits let makers test open media models immediately'
    ]
  },
  {
    id: 'ollama',
    name: 'Ollama',
    url: 'https://ollama.com',
    category: 'Open Models',
    freeAllowance: '100% free · Offline local',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Run Llama, Gemma, Qwen, and DeepSeek locally with one command',
      'Exposes an OpenAI-compatible local endpoint for dev tools',
      'Zero cloud fees, zero telemetry, works offline on Mac/Win/Linux'
    ]
  },
  {
    id: 'lm-studio',
    name: 'LM Studio',
    url: 'https://lmstudio.ai',
    category: 'Open Models',
    freeAllowance: '100% free personal app',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Polished desktop app for downloading and chatting with local GGUFs',
      'Chat privately with local PDFs and Word docs fully offline',
      'Auto-detects your GPU/RAM to recommend fast models that fit'
    ]
  },
  {
    id: 'jan-ai',
    name: 'Jan',
    url: 'https://jan.ai',
    category: 'Open Models',
    freeAllowance: '100% free & open source',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Clean open-source desktop alternative to ChatGPT running offline',
      'Supports local GGUF models plus optional remote API keys',
      'Stores all threads and system prompts locally on your drive'
    ]
  },
  {
    id: 'gpt4all',
    name: 'GPT4All',
    url: 'https://www.nomic.ai/gpt4all',
    category: 'Open Models',
    freeAllowance: '100% free desktop app',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Privacy-first local LLM runner by Nomic with LocalDocs RAG',
      'Point it at a local folder of notes or PDFs with zero internet',
      'Runs efficiently on consumer CPUs as well as Apple Silicon'
    ]
  },
  {
    id: 'anythingllm',
    name: 'AnythingLLM',
    url: 'https://anythingllm.com',
    category: 'Open Models',
    freeAllowance: '100% free desktop & open',
    accountRequired: 'None',
    hasOptionalPro: true,
    points: [
      'All-in-one local workspace turning docs into searchable AI agents',
      'Bundles built-in embedder, vector DB, and Ollama compatibility',
      'Desktop app is completely free with zero data leaving your device'
    ]
  },
  {
    id: 'pinokio',
    name: 'Pinokio',
    url: 'https://pinokio.computer',
    category: 'Open Models',
    freeAllowance: '100% free local launcher',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      '1-click browser installs ComfyUI, FaceFusion, RVC, and Whisper',
      'Automates Python environments, dependencies, and GPU setup',
      'Completely free open launcher for running local AI tools'
    ]
  },
  {
    id: 'comfyui',
    name: 'ComfyUI',
    url: 'https://www.comfy.org',
    category: 'Open Models',
    freeAllowance: '100% free & open source',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Industry-standard node graph for local image, video, and 3D pipelines',
      'Supports Flux, SDXL, ControlNet, Wan, and custom community nodes',
      'Desktop app and workflow JSON sharing are completely free'
    ]
  },
  {
    id: 'webllm',
    name: 'WebLLM',
    url: 'https://webllm.mlc.ai',
    category: 'Open Models',
    freeAllowance: '100% free · Runs in browser',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Executes Llama, Phi, and Qwen locally via browser WebGPU',
      'Zero servers, zero API keys—disconnect Wi-Fi after model caches',
      'Open-source demo showcases client-side private inference'
    ]
  },
  {
    id: 'teachable-machine',
    name: 'Teachable Machine',
    url: 'https://teachablemachine.withgoogle.com',
    category: 'Open Models',
    freeAllowance: '100% free · No login',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Train custom image, audio, or pose classifiers right in your browser',
      'Uses webcam or uploaded samples in seconds with zero ML code',
      'Exports TensorFlow.js and TFLite models free for web projects'
    ]
  },
  {
    id: 'tf-playground',
    name: 'TensorFlow Playground',
    url: 'https://playground.tensorflow.org',
    category: 'Open Models',
    freeAllowance: '100% free · No login',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Interactive visual sandbox for tinkering with neural net layers',
      'Watch decision boundaries, weights, and loss update live',
      'Classic zero-setup browser tool for grasping deep learning basics'
    ]
  },
  {
    id: 'transformer-explainer',
    name: 'Transformer Explainer',
    url: 'https://poloclub.github.io/transformer-explainer/',
    category: 'Open Models',
    freeAllowance: '100% free · No login',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Live interactive GPT-2 running in browser showing attention & logits',
      'Adjust temperature and watch next-token probabilities shift live',
      'Open university visualization for understanding how LLMs work'
    ]
  },
  {
    id: 'cnn-explainer',
    name: 'CNN Explainer',
    url: 'https://poloclub.github.io/cnn-explainer/',
    category: 'Open Models',
    freeAllowance: '100% free · No login',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Interactive explorer visualizing how image neural nets see edges',
      'Click any convolutional layer to inspect activations and kernels',
      'Free zero-install web tool for visual machine learning study'
    ]
  },
  {
    id: 'netron',
    name: 'Netron',
    url: 'https://netron.app',
    category: 'Open Models',
    freeAllowance: '100% free · No login',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Interactive graph viewer for ONNX, PyTorch, SafeTensors, TFLite',
      'Inspect layer shapes, weights, and operators right in browser',
      'Open-source utility essential for students and ML tinkerers'
    ]
  },
  {
    id: 'google-colab',
    name: 'Google Colab',
    url: 'https://colab.research.google.com',
    category: 'Open Models',
    freeAllowance: 'Free cloud T4 GPU notebooks',
    accountRequired: 'Google account',
    hasOptionalPro: true,
    points: [
      'Run Python AI notebooks, fine-tuning, and demos on free cloud GPUs',
      'Built-in Gemini code assistant fixes errors and explains cells',
      'Free tier covers T4 GPU sessions for learning and experiments'
    ]
  },
  {
    id: 'kaggle',
    name: 'Kaggle',
    url: 'https://www.kaggle.com',
    category: 'Open Models',
    freeAllowance: '30 hrs/week free GPU + TPU',
    accountRequired: 'Free account',
    hasOptionalPro: false,
    points: [
      '30 hours/week of free P100/T4x2 GPUs plus thousands of datasets',
      'Host and fork runnable AI notebooks with zero local hardware',
      'Includes free micro-courses on Python, ML, and GenAI'
    ]
  },
  {
    id: 'lightning-ai',
    name: 'Lightning AI',
    url: 'https://lightning.ai',
    category: 'Open Models',
    freeAllowance: '22 free GPU credits/month',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Cloud VS Code & Jupyter studios with persistent storage + GPUs',
      '1-click templates launch open LLMs, ComfyUI, and fine-tuning labs',
      'Free tier grants 22 monthly credits for GPU experiments'
    ]
  },
  {
    id: 'quick-draw',
    name: 'Quick, Draw!',
    url: 'https://quickdraw.withgoogle.com',
    category: 'Open Models',
    freeAllowance: '100% free · No login',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      '20-second neural sketching game guessing doodles in real time',
      'Inspect how the model ranked your strokes against 50M drawings',
      'Playful browser showcase of stroke-based ML classification'
    ]
  },
  {
    id: 'google-ai-experiments',
    name: 'Experiments with Google',
    url: 'https://experiments.withgoogle.com/collection/ai',
    category: 'Open Models',
    freeAllowance: '100% free creative demos',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Curated gallery of open browser experiments in sound, art, and ML',
      'Includes Blob Opera, Giorgio Cam, Infinite Drum Machine, and more',
      'Every experiment runs free in browser with open-source code'
    ]
  },

  // ================= EXTRA DIVERSE STANDALONE FREE TOOLS =================
  {
    id: 'photomaker-v2',
    name: 'InstantID / Photomaker',
    url: 'https://instantid.github.io',
    category: 'Visual & Design',
    freeAllowance: '100% free open research',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Zero-shot identity preservation from a single portrait photo',
      'Links straight to live interactive demos and open weights',
      'Great for stylizing avatars while preserving facial likeness'
    ]
  },
  {
    id: 'depth-anything',
    name: 'Depth Anything V2',
    url: 'https://depth-anything-v2.github.io',
    category: 'Visual & Design',
    freeAllowance: '100% free open model',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Generates crisp 16-bit depth maps from any single 2D photo',
      'Useful for 3D parallax, Blender displacement, and DOF blur',
      'Open-source research with free online demo linked on page'
    ]
  },
  {
    id: 'segment-anything',
    name: 'Meta Segment Anything 2',
    url: 'https://sam2.metademolab.com',
    category: 'Visual & Design',
    freeAllowance: '100% free interactive demo',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Click any object in video or images to track and mask cleanly',
      'Live browser demo isolates moving subjects frame-by-frame',
      'Zero login required; open Apache-2.0 weights for creators'
    ]
  },
  {
    id: 'animated-drawings',
    name: 'Animated Drawings',
    url: 'https://sketch.metademolab.com',
    category: 'Creative',
    freeAllowance: '100% free · No login',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Uploads child or hand-drawn character sketches and rigs them',
      'Applies dance, jump, and walk cycles in under 30 seconds',
      'Meta AI research tool free in browser with MP4 download'
    ]
  },
  {
    id: 'musicfx',
    name: 'MusicFX (AI Test Kitchen)',
    url: 'https://labs.google/fx/tools/music-fx',
    category: 'Audio & Video',
    freeAllowance: '100% free Google Labs',
    accountRequired: 'Google account',
    hasOptionalPro: false,
    points: [
      'Google DeepMind Lyria model generates loopable 30–70s tracks',
      'DJ mode blends instruments, BPM, and genres live in real time',
      'Completely free creative audio sandbox with zero paywall'
    ]
  },
  {
    id: 'imagefx',
    name: 'ImageFX (AI Test Kitchen)',
    url: 'https://labs.google/fx/tools/image-fx',
    category: 'Visual & Design',
    freeAllowance: 'Free Google Labs Imagen',
    accountRequired: 'Google account',
    hasOptionalPro: false,
    points: [
      'Runs Google Imagen 3 with interactive Expressive Chip keywords',
      'Swap lighting, lens, or style words via dropdown chips instantly',
      'Completely free to generate and download high-res images'
    ]
  },
  {
    id: 'whisk',
    name: 'Whisk (Google Labs)',
    url: 'https://labs.google/fx/tools/whisk',
    category: 'Visual & Design',
    freeAllowance: '100% free Google Labs',
    accountRequired: 'Google account',
    hasOptionalPro: false,
    points: [
      'Remix images visually using Subject, Scene, and Style slots',
      'No complex prompt engineering needed—drop 3 pictures to blend',
      'Free creative experiment powered by Gemini + Imagen'
    ]
  },
  {
    id: 'illuminate',
    name: 'Illuminate (Google)',
    url: 'https://illuminate.google.com',
    category: 'Learning & Study',
    freeAllowance: '100% free research audio',
    accountRequired: 'Google account',
    hasOptionalPro: false,
    points: [
      'Turns computer science & arxiv papers into 2-voice audio podcasts',
      'Browse existing public library of narrated research summaries',
      'Free Google experiment tailored for auditory academic learning'
    ]
  },
  {
    id: 'pi-ai',
    name: 'Pi',
    url: 'https://pi.ai',
    category: 'Creative',
    freeAllowance: '100% free conversational AI',
    accountRequired: 'Optional',
    hasOptionalPro: false,
    points: [
      'Warm, concise voice & text sounding board for ideas and reflection',
      'Multiple natural voice personas work hands-free in browser',
      'Completely free with zero ads or subscription tier'
    ]
  },
  {
    id: 'meta-ai',
    name: 'Meta AI',
    url: 'https://www.meta.ai',
    category: 'Creative',
    freeAllowance: '100% free Llama + Imagine',
    accountRequired: 'Optional',
    hasOptionalPro: false,
    points: [
      'Powered by Llama models with real-time Bing/Google web search',
      'Imagine feature generates and animates illustrations on the fly',
      'Free web access with fast conversational image edits'
    ]
  },
  {
    id: 'grok-free',
    name: 'Grok',
    url: 'https://grok.com',
    category: 'Research',
    freeAllowance: 'Free daily message quota',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Real-time web & X search paired with Aurora photorealistic images',
      'DeepSearch mode compiles multi-step sourced research briefs',
      'Free tier covers daily reasoning and image generations'
    ]
  },
  {
    id: 'pika-swap',
    name: 'Krea Upscaler & Enhancer',
    url: 'https://www.krea.ai/apps/image/enhancer',
    category: 'Visual & Design',
    freeAllowance: 'Free daily compute units',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Adds realistic skin, fabric, and architectural detail during upscaling',
      'Resemblance slider controls faithful cleanup vs creative re-texture',
      'Free daily compute refreshes automatically for solo creators'
    ]
  },
  {
    id: 'adobe-express',
    name: 'Adobe Express',
    url: 'https://www.adobe.com/express/',
    category: 'Visual & Design',
    freeAllowance: '25 free AI credits/month',
    accountRequired: 'Free Adobe account',
    hasOptionalPro: true,
    points: [
      'Quick posters, social flyers, and PDF edits powered by Firefly',
      'Includes free background removal, captioning, and QR code tools',
      'Free forever tier with 25 monthly generative AI credits'
    ]
  },
  {
    id: 'suno-chirp-udio',
    name: 'Beatoven.ai',
    url: 'https://www.beatoven.ai',
    category: 'Audio & Video',
    freeAllowance: 'Free unlimited composition',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Creates mood-driven background music synced to video cuts',
      'Re-compose specific bars or mute individual instrument stems',
      'Free tier lets you generate and preview custom soundtracks'
    ]
  },
  {
    id: 'speechma',
    name: 'OpenAI.fm',
    url: 'https://www.openai.fm',
    category: 'Audio & Video',
    freeAllowance: '100% free voice sandbox',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Interactive text-to-speech playground with expressive vibe presets',
      'Test Noir Detective, Calm Guide, or Cowboy delivery in browser',
      'Zero login required; downloads clean WAV snippets immediately'
    ]
  },
  {
    id: 'kittl-mockup',
    name: 'MockupBro',
    url: 'https://mockupbro.com',
    category: 'Visual & Design',
    freeAllowance: '100% free · No watermark',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Browser product mockup generator for devices, tees, and print',
      'Zero Photoshop needed—drop artwork and download high-res PNG',
      'Completely free without login or subscription gates'
    ]
  },
  {
    id: 'mindstudio',
    name: 'MindStudio',
    url: 'https://www.mindstudio.ai',
    category: 'Code & Build',
    freeAllowance: 'Free starter builder tier',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Visual IDE to chain prompts, web scraping, and 50+ AI models',
      'Publish custom mini AI web tools or Chrome extensions quickly',
      'Free builder tier supports prototyping and testing workflows'
    ]
  },
  {
    id: 'botpress',
    name: 'Botpress',
    url: 'https://botpress.com',
    category: 'Code & Build',
    freeAllowance: 'Free Pay-As-You-Go ($5 credit)',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Visual chatbot studio with built-in document/website RAG tables',
      'Embeds trained Q&A widgets onto any static or React site',
      'Free tier covers starter bots with monthly free AI spend credit'
    ]
  },
  {
    id: 'stackblitz-bolt',
    name: 'StackBlitz',
    url: 'https://stackblitz.com',
    category: 'Code & Build',
    freeAllowance: '100% free public sandboxes',
    accountRequired: 'Optional',
    hasOptionalPro: true,
    points: [
      'Instant Node.js & Vite browser IDE powering rapid web prototypes',
      'Zero local setup; share runnable full-stack URLs in seconds',
      'Free tier covers unlimited public projects and GitHub imports'
    ]
  },
  {
    id: 'v0-chat-play',
    name: 'Google Stitch',
    url: 'https://stitch.withgoogle.com',
    category: 'Visual & Design',
    freeAllowance: 'Free Google Labs UI gen',
    accountRequired: 'Google account',
    hasOptionalPro: false,
    points: [
      'Turns text prompts or wireframe sketches into clean UI screens',
      'Exports directly to Figma layers or production HTML/CSS code',
      'Free Google Labs tool built for rapid product & app exploration'
    ]
  },
  {
    id: 'opal-google',
    name: 'Opal (Google Labs)',
    url: 'https://opal.withgoogle.com',
    category: 'Code & Build',
    freeAllowance: '100% free Google Labs',
    accountRequired: 'Google account',
    hasOptionalPro: false,
    points: [
      'Build and share mini AI web apps by chaining prompts visually',
      'Generates working single-purpose tools without writing boilerplate',
      'Free Labs tool ideal for creative and learning micro-apps'
    ]
  },
  {
    id: 'mariner-pomelli',
    name: 'Mixboard (Google Labs)',
    url: 'https://labs.google/mixboard',
    category: 'Creative',
    freeAllowance: '100% free moodboard AI',
    accountRequired: 'Google account',
    hasOptionalPro: false,
    points: [
      'Infinite AI moodboard canvas for exploring visual themes & ideas',
      'Generate, blend, and restyle reference tiles from one prompt',
      'Free creative sandbox built for early project direction'
    ]
  },
  {
    id: 'musicgen-audiocraft',
    name: 'AudioCraft (Meta)',
    url: 'https://audiocraft.metademolab.com',
    category: 'Audio & Video',
    freeAllowance: '100% free open research',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Open suite behind MusicGen, AudioGen, and EnCodec synthesis',
      'Creates sound effects and musical loops from text descriptions',
      'MIT/CC open-weight models linked to live free browser demos'
    ]
  },
  {
    id: 'gamma-sites',
    name: 'Webflow? No — Dorik / Unicorn? Wait — Framer/Vercel/Netlify',
    url: 'https://pages.cloudflare.com',
    skip: true
  },
  {
    id: 'descript-squadcast',
    name: 'AssemblyAI Playground',
    url: 'https://www.assemblyai.com/playground',
    category: 'Audio & Video',
    freeAllowance: 'Free browser speech playground',
    accountRequired: 'Optional',
    hasOptionalPro: true,
    points: [
      'Test speech-to-text, speaker diarization, and audio intelligence',
      'Summarizes spoken files and detects sentiment or key chapters',
      'Playground runs live audio tests free without setting up billing'
    ]
  },
  {
    id: 'deepgram-play',
    name: 'Deepgram Playground',
    url: 'https://playground.deepgram.com',
    category: 'Audio & Video',
    freeAllowance: 'Free live STT/TTS sandbox',
    accountRequired: 'Optional',
    hasOptionalPro: true,
    points: [
      'Test Nova speech recognition and Aura voices live in browser',
      'Upload audio or record mic to benchmark speed and accuracy',
      'No credit card required to explore models in the playground'
    ]
  },
  {
    id: 'cartesia-play',
    name: 'Cartesia Playground',
    url: 'https://play.cartesia.ai',
    category: 'Audio & Video',
    freeAllowance: 'Free Sonic voice credits',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Sub-100ms Sonic voice synthesis with emotion and speed controls',
      'Supports 15+ languages and instant voice cloning tests',
      'Free starter credits let creators experiment with low-latency TTS'
    ]
  },
  {
    id: 'roboflow-universe',
    name: 'Roboflow Universe',
    url: 'https://universe.roboflow.com',
    category: 'Open Models',
    freeAllowance: '100% free open vision models',
    accountRequired: 'Optional',
    hasOptionalPro: true,
    points: [
      '50,000+ community computer-vision models testable in browser',
      'Drop any image to test object detection, OCR, or segmentation',
      'Public datasets and hosted test inference are free to browse'
    ]
  },
  {
    id: 'weights-gg',
    name: 'Weights',
    url: 'https://www.weights.com',
    category: 'Audio & Video',
    freeAllowance: 'Free daily covers & images',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Community hub for voice models, AI song covers, and image styles',
      'Create custom voice-swapped audio tracks in minutes in browser',
      'Free daily quota supports casual creative experiments'
    ]
  },
  {
    id: 'socratic-way',
    name: 'Perplexity Pages',
    url: 'https://www.perplexity.ai/discover',
    category: 'Research',
    freeAllowance: '100% free visual guides',
    accountRequired: 'Optional',
    hasOptionalPro: true,
    points: [
      'Curated magazine-style research briefings generated with citations',
      'Browse daily science, tech, and culture explainers cleanly',
      'Free to read and explore without a subscription'
    ]
  },
  {
    id: 'scholar-ai',
    name: 'arXiv Vanity',
    url: 'https://www.arxiv-vanity.com',
    category: 'Learning & Study',
    freeAllowance: '100% free · No login',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Renders dense arXiv LaTeX PDFs into clean responsive web pages',
      'Makes reading AI & math papers on screens effortless with MathJax',
      'Completely free utility for deep technical reading'
    ]
  },
  {
    id: 'alphaxiv',
    name: 'alphaXiv',
    url: 'https://www.alphaxiv.org',
    category: 'Research',
    freeAllowance: '100% free open paper forum',
    accountRequired: 'Optional',
    hasOptionalPro: false,
    points: [
      'Open discussion layer + AI assistant directly alongside arXiv PDFs',
      'Read researcher commentary, blog summaries, and figure Q&A',
      'Completely free community hub for staying current on ML papers'
    ]
  },
  {
    id: 'huggingface-papers',
    name: 'Hugging Face Daily Papers',
    url: 'https://huggingface.co/papers',
    category: 'Research',
    freeAllowance: '100% free · No login',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Community-curated daily feed of top new AI research papers',
      'Links each paper straight to open code, weights, and live Spaces',
      'Includes concise AI takeaways and researcher discussions free'
    ]
  },
  {
    id: 'paperswithcode',
    name: 'Papers With Code',
    url: 'https://paperswithcode.com',
    category: 'Research',
    freeAllowance: '100% free · No login',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Pairs ML papers directly with GitHub repos and benchmark tables',
      'Browse state-of-the-art leaderboards across vision, audio, and NLP',
      'Completely free open resource backed by Meta AI'
    ]
  },
  {
    id: 'suno-udio-alt',
    name: 'Magenta Studio',
    url: 'https://magenta.tensorflow.org/studio',
    category: 'Audio & Video',
    freeAllowance: '100% free & open source',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Google open-source MIDI tools to generate, interpolate, and groove',
      'Runs standalone or as Ableton Live plugins with zero cloud fees',
      'Generates fresh melodies and drum patterns locally'
    ]
  },
  {
    id: 'scribble-diffusion',
    name: 'Scribble Diffusion',
    url: 'https://scribblediffusion.com',
    category: 'Visual & Design',
    freeAllowance: 'Free browser sketch-to-art',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Draw a 5-second stick doodle + short caption → refined image',
      'Open-source Replicate showcase with zero sign-up wall',
      'Great for quick storyboarding and concept ideation'
    ]
  },
  {
    id: 'palette-fm',
    name: 'Palette.fm',
    url: 'https://palette.fm',
    category: 'Visual & Design',
    freeAllowance: 'Free SD colorizations',
    accountRequired: 'None',
    hasOptionalPro: true,
    points: [
      'Colorizes black-and-white historical or family photos automatically',
      '20+ artistic film and lighting filters adjust mood in seconds',
      'Unlimited standard-resolution downloads free without sign-in'
    ]
  },
  {
    id: 'colorize-cc',
    name: 'DeOldify (DeepAI)',
    url: 'https://deepai.org/machine-learning-model/colorizer',
    category: 'Visual & Design',
    freeAllowance: 'Free quick colorizations',
    accountRequired: 'None',
    hasOptionalPro: true,
    points: [
      'Instant browser photo colorizer restoring vintage B&W snapshots',
      'Zero registration needed for single-click uploads and previews',
      'Part of DeepAI suite of lightweight single-purpose ML tools'
    ]
  },
  {
    id: 'deepai-image',
    name: 'DeepAI',
    url: 'https://deepai.org',
    category: 'Creative',
    freeAllowance: 'Free web chat & art gens',
    accountRequired: 'None',
    hasOptionalPro: true,
    points: [
      'Fast browser text-to-image, chat, and style generators with no login',
      '100+ art styles from watercolor to pixel art and vintage posters',
      'Free tier runs immediately with optional Pro for HD batches'
    ]
  },
  {
    id: 'imgupscaler',
    name: 'iloveimg Upscale',
    url: 'https://www.iloveimg.com/upscale-image',
    category: 'Visual & Design',
    freeAllowance: 'Free batch upscales',
    accountRequired: 'None',
    hasOptionalPro: true,
    points: [
      '2x/4x AI image enlargement inside a clean no-signup photo toolkit',
      'Pair directly with free crop, compress, and background removal',
      'Runs cleanly in browser with zero watermark on free downloads'
    ]
  },
  {
    id: 'vectorizer-kiwi',
    name: 'Recraft AI Vectorizer',
    url: 'https://www.recraft.ai/ai-vectorizer',
    category: 'Visual & Design',
    freeAllowance: 'Free daily SVG conversions',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Converts raster PNG/JPG sketches and logos into clean layered SVGs',
      'Reduces anchor clutter compared to legacy auto-trace tools',
      'Uses free daily Recraft credits with instant SVG export'
    ]
  },
  {
    id: 'napkin-alt-mermaid',
    name: 'Mermaid Live Editor',
    url: 'https://mermaid.live',
    category: 'Productivity',
    freeAllowance: '100% free · No login',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Paste LLM-generated Mermaid code to render instant clean diagrams',
      'Exports sharp SVG/PNG charts and saves state in the share URL',
      '100% free open-source companion to any AI coding assistant'
    ]
  },
  {
    id: 'markmap',
    name: 'Markmap',
    url: 'https://markmap.js.org',
    category: 'Productivity',
    freeAllowance: '100% free · No login',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Turns any Markdown outline from ChatGPT/Claude into a mind map',
      'Interactive collapsible tree exports cleanly as SVG or HTML',
      'Zero account, zero tracking—open-source browser renderer'
    ]
  },
  {
    id: 'tldraw-makereal',
    name: 'Make Real (tldraw)',
    url: 'https://makereal.tldraw.com',
    category: 'Code & Build',
    freeAllowance: 'Free BYO-key / demo canvas',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Draw rough UI boxes and arrows, then render working HTML/JS live',
      'Test live buttons, sliders, and apps right on the infinite canvas',
      'Open-source pioneer of sketch-to-software workflows'
    ]
  },
  {
    id: 'codium-pr-agent',
    name: 'CodeRabbit (Open Source)',
    url: 'https://www.coderabbit.ai',
    category: 'Code & Build',
    freeAllowance: '100% free for open-source',
    accountRequired: 'GitHub account',
    hasOptionalPro: true,
    points: [
      'Automated line-by-line AI code review on GitHub & GitLab PRs',
      'Generates PR summaries, sequence diagrams, and bug catches',
      'Forever free for all public open-source repositories'
    ]
  },
  {
    id: 'mintlify-doc',
    name: 'Context7',
    url: 'https://context7.com',
    category: 'Code & Build',
    freeAllowance: '100% free dev docs MCP',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Pulls up-to-date library docs directly into Cursor, Claude, or Windsurf',
      'Eliminates hallucinated deprecated APIs across thousands of packages',
      'Free public search & MCP server with zero paywall'
    ]
  },
  {
    id: 'phind-devdocs',
    name: 'Devv AI',
    url: 'https://devv.ai',
    category: 'Code & Build',
    freeAllowance: 'Free coding search engine',
    accountRequired: 'Optional',
    hasOptionalPro: true,
    points: [
      'Developer search engine indexing official docs and GitHub repos',
      'Agent and Web modes walk through debugging with cited references',
      'Free tier works straight in browser without mandatory credit card'
    ]
  },
  {
    id: 'krea-pattern',
    name: 'PatternedAI',
    url: 'https://www.patterned.ai',
    category: 'Visual & Design',
    freeAllowance: 'Free starter seamless tiles',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Generates seamless repeating textures for fabric, web, and 3D',
      'Test tileability live on grid previews before exporting',
      'Free starter credits let designers generate custom patterns'
    ]
  },
  {
    id: 'wombo-dream',
    name: 'WOMBO Dream',
    url: 'https://dream.ai',
    category: 'Visual & Design',
    freeAllowance: 'Unlimited free base styles',
    accountRequired: 'Optional',
    hasOptionalPro: true,
    points: [
      'Fast stylized artwork generator in 50+ curated visual themes',
      'Core generation runs free in browser and mobile without login',
      'Great for quick mood art, album concepts, and poster backgrounds'
    ]
  },
  {
    id: 'starryai',
    name: 'starryai',
    url: 'https://starryai.com',
    category: 'Visual & Design',
    freeAllowance: '5 free credits/day (25 gens)',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Daily refreshing credits render art, avatars, and illustrations',
      'Full ownership of generated artworks even on the free plan',
      'Web and mobile apps sync prompts and style recipes seamlessly'
    ]
  },
  {
    id: 'bluewillow-limewire',
    name: 'LimeWire AI Studio',
    url: 'https://limewire.com',
    category: 'Visual & Design',
    freeAllowance: '10 free daily credits',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Run Flux, SDXL, and Google Imagen inside one creative canvas',
      'Includes image outpainting, upscaling, and audio clip gen',
      'Free tier gives 10 daily credits for casual artwork creation'
    ]
  },
  {
    id: 'picfinder',
    name: 'PicFinder',
    url: 'https://picfinder.ai',
    category: 'Visual & Design',
    freeAllowance: 'Unlimited free scroll gens',
    accountRequired: 'None',
    hasOptionalPro: true,
    points: [
      'Infinite-scroll image generator creating dozens of variants fast',
      'Just keep scrolling down to stream fresh interpretations of your prompt',
      'Free to use directly in browser with zero sign-up needed'
    ]
  },
  {
    id: 'krea-video',
    name: 'Runway? No — PixVerse',
    url: 'https://app.pixverse.ai',
    category: 'Audio & Video',
    freeAllowance: 'Free daily video credits',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Fast text/image-to-video with smooth character and anime motion',
      'Lip-sync, motion brush, and fun transition templates included',
      'Free daily refreshing credits let creators render short clips'
    ]
  },
  {
    id: 'invideo-ai',
    name: 'InVideo AI',
    url: 'https://ai.invideo.io',
    category: 'Audio & Video',
    freeAllowance: '10 mins/week free video',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Prompts generate scripted, voiced, and subtitled explainer videos',
      'Edit scenes or swap stock clips using plain chat instructions',
      'Free tier creates up to 10 video minutes weekly with watermark'
    ]
  },
  {
    id: 'wondershare-virbo',
    name: 'Wisecut',
    url: 'https://www.wisecut.video',
    category: 'Audio & Video',
    freeAllowance: '30 mins/month free',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Auto-cuts awkward silences and adds punch-in zooms to talking heads',
      'Generates synced subtitles and ducks background music cleanly',
      'Free plan processes 30 monthly minutes at 720p'
    ]
  },
  {
    id: 'podcastle',
    name: 'Podcastle',
    url: 'https://podcastle.ai',
    category: 'Audio & Video',
    freeAllowance: 'Free multitrack + Magic Dust',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Browser podcast studio with Magic Dust noise cleanup & leveling',
      'Includes free multitrack recording and starter AI voice tools',
      'Free Basic tier exports clean audio podcasts indefinitely'
    ]
  },
  {
    id: 'cleanvoice',
    name: 'Cleanvoice',
    url: 'https://cleanvoice.ai',
    category: 'Audio & Video',
    freeAllowance: '30 free mins trial/starter',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Strips "um", "uh", mouth clicks, and long silences automatically',
      'Supports 20+ languages and regional accents accurately',
      'Free starter minutes clean first podcast or lecture recordings'
    ]
  },
  {
    id: 'suno-covers-riff',
    name: 'FakeYou? No — SongR',
    url: 'https://app.songr.ai',
    category: 'Audio & Video',
    freeAllowance: 'Free browser song maker',
    accountRequired: 'Optional',
    hasOptionalPro: false,
    points: [
      'Pick a genre, enter brief keywords, and generate vocal songs fast',
      'Supports custom lyrics and multiple AI singer voices',
      'Free web tool built for quick parodies, jingles, and study songs'
    ]
  },
  {
    id: 'quizizz',
    name: 'Quizizz AI',
    url: 'https://quizizz.com',
    category: 'Learning & Study',
    freeAllowance: 'Free Basic educator/learner',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Turns webpages, YouTube, or docs into interactive quiz games',
      'Adapts question difficulty and generates plain-English explanations',
      'Free Basic tier hosts quizzes and self-paced study decks'
    ]
  },
  {
    id: 'schoolai',
    name: 'SchoolAI',
    url: 'https://schoolai.com',
    category: 'Learning & Study',
    freeAllowance: 'Free for educators & tutors',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Launch custom Socratic Spaces (e.g. historical figures, STEM labs)',
      'Tracks student comprehension patterns without exposing student PII',
      'Free tier covers daily Space sessions for teachers and learners'
    ]
  },
  {
    id: 'studyable',
    name: 'Tutors / Socratic — Brainly? No — CK-12 Flexi',
    url: 'https://www.ck12.org/flexi/',
    category: 'Learning & Study',
    freeAllowance: '100% free STEM tutor',
    accountRequired: 'Optional',
    hasOptionalPro: false,
    points: [
      'Free AI science and math tutor grounded in CK-12 open textbooks',
      'Guides K-12 algebra, biology, physics, and chemistry step-by-step',
      'Non-profit open educational resource with zero paid tiers'
    ]
  },
  {
    id: 'geogebra',
    name: 'GeoGebra? Not AI — Mathway',
    url: 'https://www.mathway.com',
    category: 'Learning & Study',
    freeAllowance: 'Free instant problem answers',
    accountRequired: 'None',
    hasOptionalPro: true,
    points: [
      'Covers basic math, algebra, trig, calculus, and chemistry inputs',
      'Free answers and interactive plots work without creating an account',
      'Optional membership unlocks full line-by-line worked steps'
    ]
  },
  {
    id: 'tutorai',
    name: 'TutorAI',
    url: 'https://www.tutorai.me',
    category: 'Learning & Study',
    freeAllowance: 'Free starter learning modules',
    accountRequired: 'Optional',
    hasOptionalPro: true,
    points: [
      'Type any subject to generate a structured multi-chapter course',
      'Each lesson includes Simplify, Examples, Quiz, and Ask buttons',
      'Free queries explore structured self-study outlines fast'
    ]
  },
  {
    id: 'roadmap-sh',
    name: 'roadmap.sh AI',
    url: 'https://roadmap.sh/ai',
    category: 'Learning & Study',
    freeAllowance: '100% free · No login',
    accountRequired: 'None',
    hasOptionalPro: true,
    points: [
      'Generates interactive skill roadmaps and study paths for any tech topic',
      'Pairs community-verified developer guides with AI Tutor chat',
      'Free open educational site with zero paywall on roadmaps'
    ]
  },
  {
    id: 'rewordify-read',
    name: 'Rewordify',
    url: 'https://rewordify.com',
    category: 'Learning & Study',
    freeAllowance: '100% free · No login',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Simplifies dense Victorian or academic English into plain words',
      'Click highlighted phrases to learn vocabulary & build study lists',
      'Completely free literacy tool requiring zero registration'
    ]
  },
  {
    id: 'smodin-cite',
    name: 'MyBib',
    url: 'https://www.mybib.com',
    category: 'Research',
    freeAllowance: '100% free · No ads',
    accountRequired: 'Optional',
    hasOptionalPro: false,
    points: [
      'Auto-generates APA, MLA, Chicago, and BibTeX citations from URLs/DOIs',
      'Export clean bibliographies straight to Word, Google Docs, or Zotero',
      'Completely free ad-free citation assistant for students'
    ]
  },
  {
    id: 'zbib',
    name: 'ZoteroBib',
    url: 'https://zbib.org',
    category: 'Research',
    freeAllowance: '100% free · No login',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Paste any ISBN, DOI, arXiv ID, or URL for instant formatted citations',
      'Supports 10,000+ academic citation styles right in browser',
      'Open-source non-profit utility storing bibliographies locally'
    ]
  },
  {
    id: 'semanticscholar-tl',
    name: 'arXiv.org',
    url: 'https://arxiv.org',
    category: 'Research',
    skip: true // not an AI app itself
  },
  {
    id: 'kagi-universal-summarizer',
    name: 'TLDR This',
    url: 'https://www.tldrthis.com',
    category: 'Research',
    freeAllowance: 'Free browser article digest',
    accountRequired: 'None',
    hasOptionalPro: true,
    points: [
      'Distills long news articles and essays into 5 crisp bullet points',
      'Strips ads and extracts key author, date, and reading time',
      'Free basic summaries work instantly with no sign-up'
    ]
  },
  {
    id: 'smmry',
    name: 'SMMRY',
    url: 'https://smmry.com',
    category: 'Research',
    freeAllowance: '100% free · No login',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Reduces long pasted text or URLs down to an exact sentence count',
      'Zero fluff, instant algorithmic + AI key-sentence extraction',
      'Completely free utility running cleanly in browser'
    ]
  },
  {
    id: 'perplexity-labs',
    name: 'Perplexity Labs',
    url: 'https://labs.perplexity.ai',
    category: 'Open Models',
    freeAllowance: '100% free · No login',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Fast free playground to test Sonar online models and open R1',
      'Includes real-time web-connected answers with zero account wall',
      'Clean single-column chat UI ideal for quick benchmarks'
    ]
  },
  {
    id: 'chathub',
    name: 'ChatHub',
    url: 'https://chathub.gg',
    category: 'Open Models',
    freeAllowance: 'Free multi-bot extension',
    accountRequired: 'Optional',
    hasOptionalPro: true,
    points: [
      'Compare ChatGPT, Claude, Gemini, and DeepSeek side by side',
      'Browser extension runs one prompt across multiple tabs at once',
      'Free tier supports 2 simultaneous models using your own sessions'
    ]
  },
  {
    id: 'msty-app',
    name: 'Msty',
    url: 'https://msty.app',
    category: 'Open Models',
    freeAllowance: 'Free personal desktop app',
    accountRequired: 'None',
    hasOptionalPro: true,
    points: [
      'Run local offline models alongside online APIs in split chats',
      'Knowledge Stacks index local PDFs, Obsidian vaults, and web pages',
      'Free personal edition needs no login or account setup'
    ]
  },
  {
    id: 'open-webui',
    name: 'Open WebUI',
    url: 'https://openwebui.com',
    category: 'Open Models',
    freeAllowance: '100% free & open source',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Full-featured self-hosted ChatGPT UI for Ollama and OpenAI APIs',
      'Supports voice calls, RAG documents, web search, and Python tools',
      'Completely free open-source stack running privately on your hardware'
    ]
  },
  {
    id: 'huggingface-chat-assists',
    name: 'Kagi? No — Poe / Coze',
    url: 'https://www.coze.com',
    category: 'Code & Build',
    freeAllowance: 'Free bot builder & workflows',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'No-code AI bot studio with plugins, memory tables, and triggers',
      'Publish bots to web widgets, Discord, or Slack in minutes',
      'Free daily credits cover testing and personal workflow bots'
    ]
  },
  {
    id: 'streamlit',
    name: 'Streamlit Community Cloud',
    url: 'https://streamlit.io',
    category: 'Code & Build',
    freeAllowance: '100% free public app hosting',
    accountRequired: 'GitHub account',
    hasOptionalPro: false,
    points: [
      'Turns Python scripts into interactive AI data & LLM web apps fast',
      'Native chat UI elements (`st.chat_message`) deploy from GitHub',
      'Unlimited free hosting for public AI prototypes and demos'
    ]
  },
  {
    id: 'gradio',
    name: 'Gradio',
    url: 'https://www.gradio.app',
    category: 'Code & Build',
    freeAllowance: '100% free & open source',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Build shareable browser UIs for any ML model in 5 lines of Python',
      'Interactive playground lets you test components right on the site',
      'Apache-2.0 open-source standard powering thousands of free AI apps'
    ]
  },
  {
    id: 'notebook-kaggle-colab',
    name: 'Marimo',
    url: 'https://marimo.io',
    category: 'Code & Build',
    freeAllowance: '100% free & open source',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Reactive Python notebook stored as clean git-friendly `.py` files',
      'Built-in AI cell generation + live WASM notebooks in browser',
      'Open-source replacement for messy out-of-order Jupyter notebooks'
    ]
  },
  {
    id: 'draw-io',
    name: 'draw.io (diagrams.net)',
    url: 'https://app.diagrams.net',
    category: 'Productivity',
    freeAllowance: '100% free · No login',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Unlimited flowcharts, UML, and architecture diagrams with Mermaid AI',
      'Stores files locally, in GitHub, or Google Drive with zero lock-in',
      'Completely free forever with built-in smart text-to-diagram tools'
    ]
  },
  {
    id: 'notion-calendar-ai',
    name: 'Saner.ai',
    url: 'https://www.saner.ai',
    category: 'Productivity',
    freeAllowance: 'Free personal notes + AI',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Personal knowledge notes built for ADHD focus & quick recall',
      'Auto-tags notes, surfaces past context, and breaks down tasks',
      'Free tier covers starter notes, searches, and daily task synthesis'
    ]
  },
  {
    id: 'mindomo',
    name: 'MindMeister? No — GitMind',
    url: 'https://gitmind.com',
    category: 'Productivity',
    freeAllowance: '10 free mind maps',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Converts prompts, articles, and YouTube links into clean mind maps',
      'Supports flowcharts, org charts, and collaborative whiteboards',
      'Free tier allows creating up to 10 cloud mind maps & AI outlines'
    ]
  },
  {
    id: 'mymap-ai',
    name: 'MyMap.ai',
    url: 'https://www.mymap.ai',
    category: 'Productivity',
    freeAllowance: '5 free AI maps/day',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Chat-driven visual canvas generating concept maps & user flows',
      'Searches web sources to build cited visual diagrams quickly',
      'Free tier provides 5 daily AI credits with PNG/SVG export'
    ]
  },
  {
    id: 'decktopus',
    name: 'Presentations.AI? No — Plus AI / Canva / Pitch',
    url: 'https://pitch.com',
    category: 'Productivity',
    freeAllowance: 'Free starter decks + AI',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Collaborative presentation studio with AI draft & layout starter',
      'Clean editorial slide templates with live link analytics',
      'Free tier allows unlimited decks and starter AI generation'
    ]
  },
  {
    id: 'napkin-story',
    name: 'Chronicle? No — Prezi AI',
    url: 'https://prezi.com',
    category: 'Productivity',
    freeAllowance: 'Free Basic decks + AI',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Zooming spatial presentations generated from brief outlines',
      'AI structures visual storytelling paths instead of flat bullet slides',
      'Free Basic tier keeps public presentations active indefinitely'
    ]
  },
  {
    id: 'speechify-free',
    name: 'Speechify',
    url: 'https://speechify.com',
    category: 'Learning & Study',
    freeAllowance: 'Unlimited standard voices',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Listens to articles, PDFs, and Google Docs at up to 4.5x speed',
      'OCR scans photographed textbook pages into crisp spoken audio',
      'Free plan includes 10 natural reading voices across devices'
    ]
  },
  {
    id: 'deepl-trans',
    name: 'DeepL Translator',
    url: 'https://www.deepl.com/translator',
    category: 'Learning & Study',
    freeAllowance: 'Unlimited web translation',
    accountRequired: 'None',
    hasOptionalPro: true,
    points: [
      'Context-aware neural translation across 30+ languages',
      'Translates whole PDF/DOCX files preserving original formatting',
      'Unlimited text translation in browser without an account'
    ]
  },
  {
    id: 'krea-logo',
    name: 'Logo Diffusion? No — Brandmark? Paid. Let us use SVG Repo / Tabler / Recraft',
    skip: true
  },
  {
    id: 'coolors-ai',
    name: 'Coolors',
    url: 'https://coolors.co',
    category: 'Visual & Design',
    freeAllowance: '100% free core palette tool',
    accountRequired: 'Optional',
    hasOptionalPro: true,
    points: [
      'Press spacebar for instant harmonious palettes or image extraction',
      'Includes contrast checker, colorblindness sim, and CSS export',
      'Core palette generator is free with zero sign-up required'
    ]
  },
  {
    id: 'realtime-colors',
    name: 'Realtime Colors',
    url: 'https://www.realtimecolors.com',
    category: 'Visual & Design',
    freeAllowance: '100% free · No login',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Test color palettes and font pairings on a real live website UI',
      'Instantly swaps light/dark mode and exports Tailwind/CSS vars',
      'Completely free design tool with zero login wall'
    ]
  },
  {
    id: 'haikei',
    name: 'Haikei',
    url: 'https://app.haikei.app',
    category: 'Visual & Design',
    freeAllowance: '100% free · No login',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Generates unique organic SVG blobs, waves, and mesh gradients',
      'Randomized generative presets export clean lightweight SVGs',
      'Free zero-login browser design tool for web backgrounds'
    ]
  },
  {
    id: 'spline-mirror',
    name: 'Womp',
    url: 'https://womp.com',
    category: 'Visual & Design',
    freeAllowance: 'Free browser 3D studio',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Smooth Boolean 3D modeling in browser with real-time raytracing',
      'Friendly curve-based tools require zero traditional mesh skills',
      'Free tier supports unlimited scenes and community remixing'
    ]
  },
  {
    id: 'blockadelabs',
    name: 'Skybox AI (Blockade Labs)',
    url: 'https://skybox.blockadelabs.com',
    category: 'Visual & Design',
    freeAllowance: '15 free skyboxes/month',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Generates 360° equirectangular panoramic environments from prompts',
      'Includes sketch-to-360° brush for placing mountains or rooms',
      'Free tier grants monthly generations for games, VR, and Blender'
    ]
  },
  {
    id: 'csm-ai',
    name: 'CSM (Common Sense Machines)',
    url: 'https://3d.csm.ai',
    category: 'Visual & Design',
    freeAllowance: 'Free starter 3D conversions',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Turns single concept art images into downloadable 3D meshes',
      'Supports stylized characters, props, and game-ready assets',
      'Free tier lets 3D hobbyists generate and preview meshes online'
    ]
  },
  {
    id: 'remove-bg-adobe',
    name: 'Adobe Express Bg Remover',
    url: 'https://www.adobe.com/express/feature/image/remove-background',
    category: 'Visual & Design',
    freeAllowance: '100% free high-res cutouts',
    accountRequired: 'Free Adobe account',
    hasOptionalPro: false,
    points: [
      'Clean full-resolution PNG background removal in one drag-and-drop',
      'Preserves fine fur, hair, and translucent glass edges accurately',
      'No watermark or resolution downgrade on free downloads'
    ]
  },
  {
    id: 'watermark-pixelcut',
    name: 'Pixelcut',
    url: 'https://www.pixelcut.ai',
    category: 'Visual & Design',
    freeAllowance: 'Free background & magic erase',
    accountRequired: 'Optional',
    hasOptionalPro: true,
    points: [
      'Instant background remover, 4x upscaler, and magic object eraser',
      'Batch product shadow tools run cleanly in browser and mobile',
      'Core quick tools work free without forced subscription'
    ]
  },
  {
    id: 'bigjpg',
    name: 'Bigjpg',
    url: 'https://bigjpg.com',
    category: 'Visual & Design',
    freeAllowance: '20 free upscales/month',
    accountRequired: 'None',
    hasOptionalPro: true,
    points: [
      'Deep-CNN super-resolution tailored for anime, line art, and icons',
      'Up to 4x enlargement with zero ringing around crisp ink lines',
      'Free tier runs 20 monthly upscales without registration'
    ]
  },
  {
    id: 'vectorizer-svg',
    name: 'SVGTrace',
    url: 'https://svgtrace.com',
    category: 'Visual & Design',
    freeAllowance: '100% free · No login',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Converts flat PNG logos and sketches into multi-color SVG paths',
      'Adjust color quantization and smoothing sliders live in browser',
      'Zero sign-up and zero paywall on SVG downloads'
    ]
  },
  {
    id: 'wordcab-you',
    name: 'Recall',
    url: 'https://www.getrecall.ai',
    category: 'Productivity',
    freeAllowance: '10 free summaries + graph',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Summarizes YouTube, PDFs, and podcasts into a linked knowledge graph',
      'Auto-links related concepts and schedules spaced-repetition review',
      'Free starter tier includes 10 AI summaries and unlimited notes'
    ]
  },
  {
    id: 'mymind',
    name: 'mymind',
    url: 'https://mymind.com',
    category: 'Productivity',
    freeAllowance: '100 free saved cards',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Private visual bookmark vault that auto-tags images, notes, and quotes',
      'Search by color, object inside image, or fuzzy memory—no folders',
      'Free tier stores up to 100 cards forever with zero ads'
    ]
  },
  {
    id: 'fabric-so',
    name: 'Fabric',
    url: 'https://fabric.so',
    category: 'Productivity',
    freeAllowance: 'Free starter workspace + AI',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Self-organizing drive for screenshots, links, PDFs, and voice notes',
      'Ask AI across your entire visual library with source citations',
      'Free plan includes starter storage and daily AI assistant lookups'
    ]
  },
  {
    id: 'napkin-math',
    name: 'Julius? Already in. Let us add Observable',
    url: 'https://observablehq.com',
    category: 'Code & Build',
    freeAllowance: 'Free public notebooks',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Reactive JS data notebooks & Plot charts with AI query helpers',
      'Fork thousands of live interactive D3 visualizations in browser',
      'Free tier hosts unlimited public data explorations'
    ]
  },
  {
    id: 'codesandbox',
    name: 'CodeSandbox',
    url: 'https://codesandbox.io',
    category: 'Code & Build',
    freeAllowance: 'Free cloud devboxes',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Cloud sandboxes and microVMs with Boxy AI coding assistant',
      'Instant live preview URLs for React, Next.js, and Node repos',
      'Free plan covers personal sandboxes and open-source PR previews'
    ]
  },
  {
    id: 'gitpod-idx',
    name: 'Firebase Studio (Project IDX)',
    url: 'https://studio.firebase.google.com',
    category: 'Code & Build',
    freeAllowance: 'Free cloud AI workspace',
    accountRequired: 'Google account',
    hasOptionalPro: false,
    points: [
      'Full cloud VS Code workspace with App Prototyping Gemini Agent',
      'Builds Next.js, Flutter, and backend apps with live emulators',
      'Free Google developer workspaces with zero local setup'
    ]
  },
  {
    id: 'gradio-playground',
    name: 'Glitch',
    url: 'https://glitch.com',
    skip: true
  },
  {
    id: 'krea-chat',
    name: 'Anakin.ai',
    url: 'https://anakin.ai',
    category: 'Creative',
    freeAllowance: '30 free daily credits',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      '1,000+ prebuilt mini AI apps for writing, translation, and batch tasks',
      'Build multi-step prompt workflows without writing backend code',
      '30 daily refreshing credits let users run mini-apps free'
    ]
  },
  {
    id: 'you-learn',
    name: 'YouLearn',
    url: 'https://www.youlearn.ai',
    category: 'Learning & Study',
    freeAllowance: 'Free starter uploads & chat',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Upload lecture PDFs, slides, or YouTube videos for interactive study',
      'Generates chapter summaries, flashcards, and voice Q&A',
      'Free tier covers daily document chats and study pack tests'
    ]
  },
  {
    id: 'mindpal',
    name: 'MindPal',
    url: 'https://mindpal.space',
    category: 'Productivity',
    freeAllowance: 'Free starter AI agents',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Build multi-agent workflows and embeddable knowledge-base tools',
      'Supports PDFs, audio, and web links as shared agent context',
      'Free plan includes starter credits to test custom mini-tools'
    ]
  },
  {
    id: 'monica-im',
    name: 'Monica',
    url: 'https://monica.im',
    category: 'Productivity',
    freeAllowance: 'Free daily assistant queries',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'All-in-one sidebar Copilot for summarizing pages, PDFs, and emails',
      'Accesses GPT, Claude, Gemini, and Flux from one hotkey overlay',
      'Free daily quota covers quick page digests and translations'
    ]
  },
  {
    id: 'sider-ai',
    name: 'Sider',
    url: 'https://sider.ai',
    category: 'Productivity',
    freeAllowance: '30 free queries/day',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Browser sidebar for parallel reading, translation, and OCR',
      'Highlights any webpage paragraph to explain, rewrite, or save',
      '30 free daily queries work across Chrome, Edge, and Safari'
    ]
  },
  {
    id: 'merlin-ai',
    name: 'Merlin',
    url: 'https://www.getmerlin.in',
    category: 'Productivity',
    freeAllowance: 'Free daily queries',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Cmd+M browser overlay summarizes YouTube, Gmail, and PDFs fast',
      'Switch between Claude, Gemini, and DeepSeek models inline',
      'Daily free query budget requires no payment details'
    ]
  },
  {
    id: 'harpa-ai',
    name: 'HARPA AI',
    url: 'https://harpa.ai',
    category: 'Productivity',
    freeAllowance: 'Free Chrome automation',
    accountRequired: 'None',
    hasOptionalPro: true,
    points: [
      'Hybrid browser automation & AI sidebar monitoring page changes',
      'Extracts structured tables, prices, and summaries from open tabs',
      'Free plan runs local prompts and BYO/web sessions cleanly'
    ]
  },
  {
    id: 'notebook-chatdoc',
    name: 'ChatDOC',
    url: 'https://chatdoc.com',
    category: 'Research',
    freeAllowance: 'Free up to 2 docs/20 pages',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Click any table or paragraph inside a PDF to query exact figures',
      'Traceable citations scroll the document straight to source rows',
      'Free tier tests multi-page PDF analysis without a card'
    ]
  },
  {
    id: 'coral-ai',
    name: 'Coral AI',
    url: 'https://www.getcoralai.com',
    category: 'Research',
    freeAllowance: 'Free document uploads & Q&A',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Processes dense multi-hundred-page PDFs, slides, and Word files',
      'Translates entire documents and links answers to exact pages',
      'Free tier covers starter files and concise summary exports'
    ]
  },
  {
    id: 'askyourpdf',
    name: 'AskYourPDF',
    url: 'https://askyourpdf.com',
    category: 'Research',
    freeAllowance: 'Free daily doc Q&A',
    accountRequired: 'Optional',
    hasOptionalPro: true,
    points: [
      'Upload PDFs, EPUBs, or CSVs for instant cited Q&A and summaries',
      'Browser extension reads live arXiv and web PDFs without download',
      'Free tier includes daily uploads and 50 questions per month'
    ]
  },
  {
    id: 'documind',
    name: 'Sharly / MapDeduce',
    url: 'https://www.mapdeduce.com',
    category: 'Research',
    freeAllowance: 'Free document analyzer',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Uploads contracts, manuals, or essays to spot risks and key clauses',
      'Auto-generates plain-English summaries and cross-file questions',
      'Free tier analyzes starter documents without upfront billing'
    ]
  },
  {
    id: 'unriddle',
    name: 'Anara (Unriddle)',
    url: 'https://anara.com',
    category: 'Research',
    freeAllowance: 'Free starter library & Q&A',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Links uploaded research papers directly alongside an interactive writer',
      'Highlights cited evidence inside original PDFs as you draft',
      'Free tier lets students organize starter files and verify facts'
    ]
  },
  {
    id: 'julius-sourcetable',
    name: 'Sourcetable',
    url: 'https://sourcetable.com',
    category: 'Productivity',
    freeAllowance: 'Free AI spreadsheet tier',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Conversational AI builds formulas, pivot tables, and charts in sheets',
      'Enriches rows with web research and cleans messy CSV formatting',
      'Free tier handles personal workbooks and starter AI edits'
    ]
  },
  {
    id: 'photostock-free',
    name: 'OpenArt',
    url: 'https://openart.ai',
    category: 'Visual & Design',
    freeAllowance: '40 free starter credits',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Multi-model studio running Flux, SDXL, character lock, and workflows',
      'Sketch-to-image and pose control simplify consistent illustrations',
      'Free tier includes starter credits plus free basic base renders'
    ]
  },
  {
    id: 'dezgo',
    name: 'Dezgo',
    url: 'https://dezgo.com',
    category: 'Visual & Design',
    freeAllowance: 'Unlimited free · No login',
    accountRequired: 'None',
    hasOptionalPro: true,
    points: [
      'Instant Stable Diffusion & Flux text-to-image right in browser',
      'Supports img2img, inpainting, upscaling, and background removal',
      'Free tier runs unlimited single generations with zero registration'
    ]
  },
  {
    id: 'raphael-ai',
    name: 'Raphael AI',
    url: 'https://raphael.app',
    category: 'Visual & Design',
    freeAllowance: '100% free · No login',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Unlimited FLUX.1-Dev image generation completely free in browser',
      'Zero sign-up, zero watermarks, and fast aspect-ratio presets',
      'Built for rapid visual exploration without credit anxiety'
    ]
  },
  {
    id: 'fastflux',
    name: 'Flux1.ai / Black Forest Playground',
    url: 'https://playground.bfl.ai',
    category: 'Visual & Design',
    freeAllowance: 'Free starter Flux credits',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Official Black Forest Labs studio for FLUX.1 Kontext & Pro models',
      'Edit existing photos with natural-language instructions cleanly',
      'Free starter credits let creators test flagship FLUX models direct'
    ]
  },
  {
    id: 'artbreeder',
    name: 'Artbreeder',
    url: 'https://www.artbreeder.com',
    category: 'Creative',
    freeAllowance: 'Free monthly credits',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Blend portraits, landscapes, and characters with genetic gene sliders',
      'Collager and Mixer tools combine shapes and prompts playfully',
      'Free tier awards monthly credits for character & world design'
    ]
  },
  {
    id: 'civitai-green',
    name: 'Krita AI Diffusion',
    url: 'https://github.com/Acly/krita-ai-diffusion',
    category: 'Visual & Design',
    freeAllowance: '100% free & open source',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Integrates live Flux/SDXL painting & inpainting right inside Krita',
      'Real-time canvas updates layers as you draw with brush strokes',
      'Free open-source plugin running on local GPU or free cloud'
    ]
  },
  {
    id: 'blender-mcp',
    name: 'Rodin Gen-1 (Hyper3D)',
    url: 'https://hyper3d.ai',
    category: 'Visual & Design',
    freeAllowance: 'Free starter 3D gens',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'High-detail image/text-to-3D mesh generator with quad topology',
      'Supports multi-view image inputs for accurate hard-surface assets',
      'Free starter credits export preview GLB/OBJ meshes'
    ]
  },
  {
    id: 'sketchfab-ai',
    name: 'Genie (Luma AI)',
    url: 'https://lumalabs.ai/genie',
    category: 'Visual & Design',
    freeAllowance: '100% free 3D preview',
    accountRequired: 'Optional',
    hasOptionalPro: false,
    points: [
      'Generates 4 textured 3D prototypes per prompt in ~10 seconds',
      'Refine geometry and download GLB, USDZ, FBX, or OBJ directly',
      'Free experimental 3D generator for rapid concept blocking'
    ]
  },
  {
    id: 'sunomaker-boomy',
    name: 'Boomy',
    url: 'https://boomy.com',
    category: 'Audio & Video',
    freeAllowance: 'Free song creation',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Creates original beats and vocal melodies in seconds with zero DAW',
      'Customize instrument mix, tempo, and auto-mastered vocals',
      'Free tier saves unlimited drafts and tests 25 song creations'
    ]
  },
  {
    id: 'soundful',
    name: 'Soundful',
    url: 'https://soundful.com',
    category: 'Audio & Video',
    freeAllowance: 'Free personal track downloads',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Generates studio-clean background beats across lo-fi, EDM, and ambient',
      'Search curated mood templates and render variations in one click',
      'Free tier covers personal MP3 downloads for creators & students'
    ]
  },
  {
    id: 'speechify-studio-murf',
    name: 'SpeechGen.io',
    url: 'https://speechgen.io',
    category: 'Audio & Video',
    freeAllowance: 'Free starter characters',
    accountRequired: 'None',
    hasOptionalPro: true,
    points: [
      'Convert short scripts to natural MP3/WAV narration without login',
      'Multi-speaker dialogue editor mixes voices with custom pauses',
      'Free starter limits test voice clarity right in browser'
    ]
  },
  {
    id: 'respeecher-play',
    name: 'Play.ht',
    url: 'https://play.ht',
    category: 'Audio & Video',
    freeAllowance: '12,500 free characters',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      '800+ realistic AI voices across 140+ languages and accents',
      'Supports conversational multi-voice timing and emotion tags',
      'Free tier includes 12,500 characters & 1 instant voice clone'
    ]
  },
  {
    id: 'vrew',
    name: 'Vrew',
    url: 'https://vrew.ai',
    category: 'Audio & Video',
    freeAllowance: 'Free monthly video minutes',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Edit video tracks like a word processor with auto-generated captions',
      'Strips silent pauses and translates subtitles in one click',
      'Free tier provides monthly transcription and TTS minutes'
    ]
  },
  {
    id: 'vidnoz',
    name: 'Vidnoz AI',
    url: 'https://www.vidnoz.com',
    category: 'Audio & Video',
    freeAllowance: 'Free daily video minutes',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Talking avatar presenter videos from slides and text scripts',
      'Includes free headshots, voice changer, and dubbing utilities',
      'Free daily minutes let creators generate short explainers'
    ]
  },
  {
    id: 'krea-realtime-canvas',
    name: 'DreamStudio? No — Ideogram Canvas / Getimg.ai',
    url: 'https://getimg.ai',
    category: 'Visual & Design',
    freeAllowance: '100 free images/month',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Fast browser image studio with AI Canvas outpainting & resizing',
      'Includes 80+ community models, background removal, and video',
      'Free plan generates up to 100 images monthly without billing'
    ]
  },
  {
    id: 'photoleap-fotor',
    name: 'Fotor AI',
    url: 'https://www.fotor.com',
    category: 'Visual & Design',
    freeAllowance: 'Free starter AI edits',
    accountRequired: 'Optional',
    hasOptionalPro: true,
    points: [
      'Photo enhancer, object eraser, and style filters in one web app',
      'One-tap upscaling restores blurry snapshots and lighting',
      'Core photo adjustments and starter AI credits work free'
    ]
  },
  {
    id: 'codium-windsurf-tab',
    name: 'Replit? Already in. Let us add CodePen / Glitch? No — Phind/Poe/Ollama/HuggingFace/GitHub Spark',
    url: 'https://github.com/features/spark',
    skip: true
  },
  {
    id: 'kaggle-learn',
    name: 'fast.ai',
    url: 'https://course.fast.ai',
    category: 'Learning & Study',
    freeAllowance: '100% free · No login',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Top-down practical deep learning course built for coders',
      'Teaches building real vision, tabular, and NLP models from day 1',
      'Completely free videos, interactive Colab notebooks, and book'
    ]
  },
  {
    id: 'deeplearning-ai',
    name: 'DeepLearning.AI Short Courses',
    url: 'https://www.deeplearning.ai/short-courses/',
    category: 'Learning & Study',
    freeAllowance: '100% free short courses',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      '1-hour hands-on courses with built-in interactive Jupyter notebooks',
      'Covers prompting, RAG, agents, fine-tuning, and evals',
      'Short courses include free live API keys inside the lab environment'
    ]
  },
  {
    id: 'brilliant-learn',
    name: 'CS50.ai (Harvard)',
    url: 'https://cs50.ai',
    category: 'Learning & Study',
    freeAllowance: '100% free CS tutor',
    accountRequired: 'GitHub account',
    hasOptionalPro: false,
    points: [
      'Harvard pedagogical duck rubber-ducky tutor for CS & coding',
      'Guides debugging and logic step-by-step without spoiling code',
      'Completely free for anyone taking CS50 or learning Python/C/JS'
    ]
  },
  {
    id: 'phet-edu',
    name: 'Quizgecko',
    url: 'https://quizgecko.com',
    category: 'Learning & Study',
    freeAllowance: '3 free quizzes/month',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Paste text, URLs, or upload notes to generate MCQs and flashcards',
      'Auto-grades short-answer practice tests with instant feedback',
      'Free tier builds shareable quizzes and study decks monthly'
    ]
  },
  {
    id: 'mindstone-learn',
    name: 'Wisdolia',
    url: 'https://www.wisdolia.com',
    category: 'Learning & Study',
    freeAllowance: 'Free starter flashcard decks',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Chrome extension turns articles, PDFs, and YouTube into flashcards',
      'Grades your typed free-recall answers and highlights gaps',
      'Free starter quota generates interactive Anki-ready decks'
    ]
  },
  {
    id: 'wordcab-study',
    name: 'PDFgear',
    url: 'https://www.pdfgear.com',
    category: 'Productivity',
    freeAllowance: '100% free desktop & web',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Full free PDF editor, converter, and built-in AI Copilot sidebar',
      'Summarizes contracts, textbooks, and forms offline or online',
      'Zero watermarks, zero subscription wall, completely free'
    ]
  },
  {
    id: 'calibre-ocr',
    name: 'MinerU (PDF-Extract)',
    url: 'https://mineru.net',
    category: 'Research',
    freeAllowance: '100% free & open source',
    accountRequired: 'Free account',
    hasOptionalPro: false,
    points: [
      'Converts complex multi-column science PDFs into clean Markdown',
      'Preserves LaTeX math formulas, tables, and embedded figures',
      'Open-source parser with free cloud conversion demo'
    ]
  },
  {
    id: 'jina-reader',
    name: 'Jina Reader',
    url: 'https://jina.ai/reader',
    category: 'Research',
    freeAllowance: '100% free URL-to-Markdown',
    accountRequired: 'None',
    hasOptionalPro: true,
    points: [
      'Prepend r.jina.ai/ to any URL to get clean LLM-ready Markdown',
      'Strips navbars, ads, and scripts while keeping links and tables',
      'Free zero-login tool for feeding clean articles into any AI'
    ]
  },
  {
    id: 'firecrawl-play',
    name: 'Firecrawl Playground',
    url: 'https://www.firecrawl.dev',
    category: 'Code & Build',
    freeAllowance: '500 free pages/month',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Turns any website or docs site into clean LLM-ready Markdown/JSON',
      'Handles JS-rendered SPAs and structured schema extraction',
      '500 free starter credits let builders scrape & test cleanly'
    ]
  },
  {
    id: 'perplexity-sonar',
    name: 'SearchGPT / Copilot',
    url: 'https://copilot.microsoft.com',
    category: 'Creative',
    freeAllowance: '100% free web & voice',
    accountRequired: 'Optional',
    hasOptionalPro: true,
    points: [
      'Free conversational web search, voice mode, and image generation',
      'Think Deeper mode applies reasoning on tricky planning prompts',
      'Works directly in browser without mandatory sign-in'
    ]
  },
  {
    id: 'notion-free-alt',
    name: 'Affine',
    url: 'https://affine.pro',
    category: 'Productivity',
    freeAllowance: 'Free local-first workspace',
    accountRequired: 'Optional',
    hasOptionalPro: true,
    points: [
      'Blends Notion docs with an infinite Miro-style edgeless whiteboard',
      'Open-source local-first app with starter AI writing & mind maps',
      'Free personal edition keeps local workspaces unlimited'
    ]
  },
  {
    id: 'appflowy',
    name: 'AppFlowy',
    url: 'https://appflowy.io',
    category: 'Productivity',
    freeAllowance: 'Free open-source workspace',
    accountRequired: 'Optional',
    hasOptionalPro: true,
    points: [
      'Open-source Notion alternative supporting local & cloud AI models',
      'Kanban boards, relational databases, and inline document summaries',
      'Free personal workspace with zero vendor lock-in'
    ]
  },
  {
    id: 'siyuan',
    name: 'SiYuan',
    url: 'https://b3log.org/siyuan/en/',
    category: 'Productivity',
    freeAllowance: '100% free local notes',
    accountRequired: 'None',
    hasOptionalPro: true,
    points: [
      'Privacy-first block outliner with bidirectional graph & spaced review',
      'Built-in AI prompt blocks connect to local Ollama or any API',
      'Core desktop knowledge base is free and open source'
    ]
  },
  {
    id: 'typingmind',
    name: 'LibreChat',
    url: 'https://www.librechat.ai',
    category: 'Open Models',
    freeAllowance: '100% free & open source',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Self-hosted multi-provider chat UI supporting plugins and agents',
      'Unifies OpenAI, Anthropic, Gemini, Groq, and Ollama in one tab',
      'MIT open-source app with zero subscription fees'
    ]
  },
  {
    id: 'sillytavern',
    name: 'SillyTavern',
    url: 'https://docs.sillytavern.app',
    category: 'Creative',
    freeAllowance: '100% free & open source',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Power-user local interface for interactive fiction and character cards',
      'Connects to local Kobold/Ollama or free APIs with lorebook memory',
      'Zero cloud lock-in; includes TTS, image gen, and regex scripts'
    ]
  },
  {
    id: 'v0-bolt-alt',
    name: 'Create.xyz',
    url: 'https://www.create.xyz',
    category: 'Code & Build',
    freeAllowance: 'Free app builder tier',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Turn plain English specs into live React sites, APIs, and databases',
      'Integrates GPT, Vision, and web scraping components out of the box',
      'Free tier builds and publishes interactive projects online'
    ]
  },
  {
    id: 'databutton',
    name: 'Trickle',
    url: 'https://www.trickle.so',
    category: 'Code & Build',
    freeAllowance: 'Free starter app builds',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Canvas-first AI app builder with built-in database & hosting',
      'Generates landing pages, calculators, and mini-tools from prompts',
      'Free tier includes starter AI builds and live web deployment'
    ]
  },
  {
    id: 'krea-upscale-alt',
    name: 'Bigjpg? In. Let us add Vectorizer/Waifu2x',
    url: 'https://www.waifu2x.net',
    category: 'Visual & Design',
    freeAllowance: '100% free · No login',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Classic open-source neural upscaler and noise reducer for artwork',
      '2x enlargement preserves crisp comic, pixel, and illustration edges',
      'Completely free in browser with zero sign-up or limits'
    ]
  },
  {
    id: 'photobatch-birme',
    name: 'Photoscape / Img2Go',
    url: 'https://www.img2go.com/ai-art-generator',
    category: 'Visual & Design',
    freeAllowance: 'Free daily web credits',
    accountRequired: 'None',
    hasOptionalPro: true,
    points: [
      'Browser image utility combining AI art, upscaling, and cutouts',
      'No registration needed for quick single-image conversions',
      'Free daily credits reset automatically for light edits'
    ]
  },
  {
    id: 'speech-notebook-tts',
    name: 'Piper TTS (Demo)',
    url: 'https://rhasspy.github.io/piper-samples/',
    category: 'Audio & Video',
    freeAllowance: '100% free & open source',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Fast local neural text-to-speech voices running even on Raspberry Pi',
      'Browse dozens of clean multi-language voice samples instantly',
      'MIT open-source engine ideal for offline apps and accessibility'
    ]
  },
  {
    id: 'audiomass',
    name: 'Auphonic',
    url: 'https://auphonic.com',
    category: 'Audio & Video',
    freeAllowance: '2 free hours/month',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Automatic loudness leveling, noise removal, and podcast mastering',
      'Generates smart chapters and transcripts for spoken recordings',
      'Free tier processes 2 full hours of audio every month'
    ]
  },
  {
    id: 'clean-audio-podsqueeze',
    name: 'Vocali.se',
    url: 'https://vocali.se',
    category: 'Audio & Video',
    freeAllowance: '100% free stem splitter',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Browser tool splitting songs into vocals, drums, bass, and piano',
      'Free to upload and download clean separated tracks without login',
      'Useful for music practice, karaoke, and remix sampling'
    ]
  },
  {
    id: 'chordify-ai',
    name: 'Chordify',
    url: 'https://chordify.net',
    category: 'Learning & Study',
    freeAllowance: '3 free songs/day',
    accountRequired: 'Optional',
    hasOptionalPro: true,
    points: [
      'Audio ML detects guitar, piano, and ukulele chords from any song',
      'Syncs live chord diagrams alongside YouTube or uploaded MP3s',
      'Free tier lets learners play along with 3 new songs daily'
    ]
  },
  {
    id: 'langua-talk',
    name: 'Langua',
    url: 'https://languatalk.com',
    category: 'Learning & Study',
    freeAllowance: 'Free starter AI chat mins',
    accountRequired: 'Optional',
    hasOptionalPro: true,
    points: [
      'Natural native-accent AI language partner with instant corrections',
      'Save unfamiliar words during conversation to built-in flashcards',
      'Free trial/starter minutes test spoken comprehension without card'
    ]
  },
  {
    id: 'readlang',
    name: 'Readlang',
    url: 'https://readlang.com',
    category: 'Learning & Study',
    freeAllowance: 'Unlimited basic lookups',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Read foreign articles and click any word for contextual translation',
      'Turns clicked words into spaced-repetition sentence flashcards',
      'Free tier offers unlimited single-word lookups and study decks'
    ]
  },
  {
    id: 'elicit-scispace-alt',
    name: 'Semantic? In. Add Bohrium',
    url: 'https://www.bohrium.com',
    category: 'Research',
    freeAllowance: 'Free science search & docs',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Scientific knowledge hub indexing 160M+ papers and patents',
      'AI Scholar tool extracts equations, figures, and experimental data',
      'Free tier supports daily literature discovery and reading'
    ]
  },
  {
    id: 'globe-explorer',
    name: 'Globe Explorer',
    url: 'https://explorer.globe.engineer',
    category: 'Research',
    freeAllowance: '100% free · No login',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Search any topic to render an interactive visual tree with images',
      'Expands every sub-concept cleanly for rapid domain overviews',
      'Completely free, instant, and requires zero sign-up'
    ]
  },
  {
    id: 'krea-explore',
    name: 'Character? No — Same.energy',
    url: 'https://same.energy',
    category: 'Visual & Design',
    freeAllowance: '100% free · No login',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Visual deep-learning moodboard search matching style, mood, & composition',
      'Click any tile to branch endlessly into aesthetically similar works',
      'Completely free inspiration engine with zero registration'
    ]
  },
  {
    id: 'visualelectric',
    name: 'Visual Electric',
    url: 'https://visualelectric.com',
    category: 'Visual & Design',
    freeAllowance: '40 free gens/month',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Moodboard-first image canvas built specifically for designers',
      'Iterate on infinite spatial canvases with photographic lighting control',
      'Free tier includes 40 monthly generations with crisp export'
    ]
  },
  {
    id: 'krea-dream-alt',
    name: 'Shakker AI',
    url: 'https://www.shakker.ai',
    category: 'Visual & Design',
    freeAllowance: '200 free daily tokens',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Run Flux, ControlNet, and custom LoRAs on an interactive web canvas',
      'Includes regional prompt masking, upscaling, and style transfer',
      'Free daily tokens let creators render dozens of test assets'
    ]
  },
  {
    id: 'rendernet',
    name: 'Rendernet',
    url: 'https://rendernet.ai',
    category: 'Visual & Design',
    freeAllowance: '50 free starter credits',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'FaceLock and ControlNet keep AI characters consistent across scenes',
      'Pose, depth, and multi-character composition tools in browser',
      'Free starter credits test consistent character storytelling'
    ]
  },
  {
    id: 'scenario-gg',
    name: 'Scenario',
    url: 'https://www.scenario.com',
    category: 'Visual & Design',
    freeAllowance: 'Free starter game asset gens',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Style-consistent game art, sprites, tilesets, and isometric props',
      'Train custom style palettes or run Flux/ControlNet pipelines',
      'Free tier lets indie developers prototype cohesive game art'
    ]
  },
  {
    id: 'kaiber-ltx',
    name: 'LTX Studio',
    url: 'https://ltx.studio',
    category: 'Audio & Video',
    freeAllowance: 'Free monthly compute seconds',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Turns scripts into full storyboards, character casts, and shot lists',
      'Controls camera angles, continuity, and voiceovers per scene',
      'Free tier offers monthly compute to test short film pre-vis'
    ]
  },
  {
    id: 'eleven-reader',
    name: 'ElevenReader',
    url: 'https://elevenreader.io',
    category: 'Learning & Study',
    freeAllowance: 'Free weekly listening hours',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Turns EPUBs, PDFs, and web articles into expressive audiobook narration',
      'Generates podcast-style GenFM summaries of uploaded readings',
      'Free tier covers weekly listening hours across mobile and web'
    ]
  },
  {
    id: 'code-greptile-sweep',
    name: 'CodePen? No — Vercel AI SDK Playground',
    url: 'https://sdk.vercel.ai/playground',
    category: 'Open Models',
    freeAllowance: 'Free multi-model text compare',
    accountRequired: 'Optional',
    hasOptionalPro: false,
    points: [
      'Compare outputs across GPT, Claude, Gemini, and Mistral side-by-side',
      'Adjust temperature, max tokens, and system instructions visually',
      'Generates ready TypeScript Vercel AI SDK snippet for any setup'
    ]
  },
  {
    id: 'huggingface-arena-lm',
    name: 'Artificial Analysis',
    url: 'https://artificialanalysis.ai',
    category: 'Open Models',
    freeAllowance: '100% free · No login',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Independent live benchmarks for model quality, speed, and price',
      'Compares tokens/sec, latency, and context windows across APIs',
      'Essential zero-login reference before picking a model for projects'
    ]
  },
  {
    id: 'vellum-compare',
    name: 'Ollama Library',
    url: 'https://ollama.com/library',
    category: 'Open Models',
    freeAllowance: '100% free open-weight catalog',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Browse verified quantized weights (Qwen, Gemma, Llama, DeepSeek)',
      'Shows exact parameter counts, VRAM sizes, and pull commands',
      '100% free open catalog for offline local AI builders'
    ]
  },
  {
    id: 'glama-mcp',
    name: 'Smithery',
    url: 'https://smithery.ai',
    category: 'Code & Build',
    freeAllowance: 'Free MCP server registry',
    accountRequired: 'Optional',
    hasOptionalPro: true,
    points: [
      'Directory of 2,000+ Model Context Protocol tools for Claude & Cursor',
      'Install search, database, browser, and GitHub connectors in 1 click',
      'Free public registry with hosted & local configuration snippets'
    ]
  },
  {
    id: 'awesome-cursor',
    name: 'cursor.directory',
    url: 'https://cursor.directory',
    category: 'Code & Build',
    freeAllowance: '100% free · No login',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Community-curated `.cursorrules` and coding prompts by framework',
      'Filter rules for Next.js, TypeScript, Python, Swift, and Rust',
      'Zero login required to browse, copy, and adapt prompt rules'
    ]
  },
  {
    id: 'v0-ui-shadcn',
    name: '21st.dev',
    url: 'https://21st.dev',
    category: 'Code & Build',
    freeAllowance: 'Free open React UI registry',
    accountRequired: 'Optional',
    hasOptionalPro: true,
    points: [
      'Open-source registry of polished React + Tailwind components',
      'Copy code or send component specs straight into AI coding editors',
      'Free browsing and CLI installation across hundreds of blocks'
    ]
  },
  {
    id: 'magic-ui',
    name: 'Magic UI',
    url: 'https://magicui.design',
    category: 'Code & Build',
    freeAllowance: '100% free open components',
    accountRequired: 'None',
    hasOptionalPro: true,
    points: [
      '50+ animated React & Motion components designed for AI app UIs',
      'Drop-in bento grids, marquees, and interactive docks via CLI',
      'Core component library is MIT open source and completely free'
    ]
  },
  {
    id: 'lovable-prompts',
    name: 'PromptBase? Paid. Use SnackPrompt',
    url: 'https://snackprompt.com',
    category: 'Creative',
    freeAllowance: '100% free community prompts',
    accountRequired: 'Optional',
    hasOptionalPro: false,
    points: [
      'Upvoted collection of reusable prompts for writing, coding, and study',
      'Includes 1-click prompt variables and organized topic collections',
      'Completely free to browse and copy without paywalls'
    ]
  },
  {
    id: 'teach-video-submagic',
    name: 'Subtitles — Kapwing',
    url: 'https://www.kapwing.com',
    category: 'Audio & Video',
    freeAllowance: 'Free browser video + subs',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Collaborative browser video editor with auto-subtitles & smart cut',
      'Resizes clips for YouTube, Reels, and slides in one click',
      'Free tier exports 720p videos up to 4 minutes with watermark'
    ]
  },
  {
    id: 'krea-3d-spline',
    name: 'Luma Interactive Scenes',
    url: 'https://lumalabs.ai',
    category: 'Visual & Design',
    freeAllowance: 'Free 3D capture & splats',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Turn smartphone video scans into photorealistic 3D Gaussian splats',
      'Embed interactive 3D scenes in Three.js or Unreal Engine',
      'Free iOS/Web processing for personal 3D captures'
    ]
  },
  {
    id: 'poly-cam',
    name: 'Polycam',
    url: 'https://poly.cam',
    category: 'Visual & Design',
    freeAllowance: 'Free 3D photo & splat scans',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Photogrammetry, LiDAR, and 3D Gaussian Splatting from phone photos',
      'Generates AI seamless PBR textures directly from text prompts',
      'Free tier creates unlimited captures and exports GLTF/splats'
    ]
  },
  {
    id: 'notion-cal-motion-alt',
    name: 'Routine',
    url: 'https://routine.co',
    category: 'Productivity',
    freeAllowance: 'Free personal planner',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Unifies calendar, tasks, and natural-language quick capture notes',
      'AI assistant turns messy meeting notes into scheduled tasks',
      'Free personal tier covers desktop, web, and mobile sync'
    ]
  },
  {
    id: 'chrono-clock',
    name: 'Saner? In. Add Superlist',
    url: 'https://www.superlist.com',
    category: 'Productivity',
    freeAllowance: 'Free tasks & notes + AI',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Minimalist tasks & collaborative notes with Make-a-List AI helper',
      'Converts vague goals or voice notes into structured checklists',
      'Free tier covers unlimited personal lists and starter AI prompts'
    ]
  },
  {
    id: 'gladia-stt',
    name: 'Gladia',
    url: 'https://www.gladia.io',
    category: 'Audio & Video',
    freeAllowance: '10 free transcription hrs/mo',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Fast Whisper API & web playground supporting 100+ languages',
      'Handles live translation, summarization, and speaker separation',
      'Free tier includes 10 hours of audio processing every month'
    ]
  },
  {
    id: 'suno-riff-music',
    name: 'Loudly',
    url: 'https://www.loudly.com',
    category: 'Audio & Video',
    freeAllowance: 'Free monthly AI music gens',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: [
      'Generates royalty-free songs by selecting genre, energy, and instruments',
      'Customize stem mixes and track duration for videos or podcasts',
      'Free tier exports starter MP3 tracks for personal projects'
    ]
  },
  {
    id: 'krea-color-adobe',
    name: 'Adobe Color',
    url: 'https://color.adobe.com',
    category: 'Visual & Design',
    freeAllowance: '100% free · No login',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'AI-assisted theme extraction from photos plus WCAG contrast checks',
      'Generate complementary, triad, and mood-based palettes interactively',
      'Completely free web tool with instant hex/CSS copying'
    ]
  },
  {
    id: 'pika-chat-arena',
    name: 'Chatbot Arena (LMSYS)',
    url: 'https://lmarena.ai',
    category: 'Open Models',
    freeAllowance: '100% free · Blind eval',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [
      'Chat blind with two frontier models side-by-side and vote on quality',
      'Access GPT, Claude, Gemini, Grok, and DeepSeek completely free',
      'Powers the gold-standard crowdsourced Elo leaderboard in AI'
    ]
  }
];
