import type {
  AccessFilter,
  AiApp,
  AppCategory,
  AppModality,
  AppTask,
  CreativeBrief,
  DeckMode,
  MatchGoal,
  ProjectStack,
  SortMode,
} from '../types/app';

export const ALL_CATEGORIES: readonly AppCategory[] = [
  'Creative',
  'Visual & Design',
  'Audio & Video',
  'Learning & Study',
  'Research',
  'Code & Build',
  'Productivity',
  'Open Models',
] as const;

export const ALL_TASKS: readonly AppTask[] = [
  'Write & Brainstorm',
  'Learn & Study',
  'Read Papers & PDFs',
  'Images & Vector',
  'Audio & Music',
  'Video & Motion',
  'Code & Build',
  'Notes & Decks',
  '3D & Spatial',
  'Local & Offline',
] as const;

export const ALL_MODALITIES: readonly AppModality[] = [
  'Text',
  'Image',
  'Audio',
  'Video',
  'PDF/Docs',
  'Code',
  '3D',
] as const;

export interface GoalPreset {
  id: MatchGoal;
  label: string;
  task: AppTask;
  categories: readonly AppCategory[];
  preferredRoles: readonly string[];
}

export const GOAL_PRESETS: readonly GoalPreset[] = [
  {
    id: 'writing',
    label: 'Write & Edit',
    task: 'Write & Brainstorm',
    categories: ['Creative', 'Productivity', 'Research', 'Open Models'],
    preferredRoles: ['Draft & Ideate', 'Verify Facts', 'Clarify & Edit', 'Format Output'],
  },
  {
    id: 'study',
    label: 'Study & Exams',
    task: 'Learn & Study',
    categories: ['Learning & Study', 'Research', 'Productivity', 'Creative'],
    preferredRoles: ['Source & Read', 'Guided Tutor', 'Practice & Recall', 'Summarize Notes'],
  },
  {
    id: 'visuals',
    label: 'Visuals & 3D',
    task: 'Images & Vector',
    categories: ['Visual & Design', 'Visual & Design', 'Open Models', 'Visual & Design'],
    preferredRoles: ['Concept & Layout', 'Generate Asset', 'Open Visual Lab', 'Palette & Type'],
  },
  {
    id: 'media',
    label: 'Audio & Video',
    task: 'Audio & Music',
    categories: ['Audio & Video', 'Audio & Video', 'Audio & Video', 'Open Models'],
    preferredRoles: ['Clean & Prep', 'Compose or Voice', 'Edit Timeline', 'Open Audio Lab'],
  },
  {
    id: 'coding',
    label: 'Code & Apps',
    task: 'Code & Build',
    categories: ['Code & Build', 'Open Models', 'Visual & Design', 'Productivity'],
    preferredRoles: ['Wireframe UI', 'Write & Run', 'Data & API', 'Local Inference'],
  },
  {
    id: 'research',
    label: 'Research & PDFs',
    task: 'Read Papers & PDFs',
    categories: ['Research', 'Learning & Study', 'Productivity', 'Open Models'],
    preferredRoles: ['Find Citations', 'Analyze PDFs', 'Organize Notes', 'Export Slides'],
  },
] as const;

export const PROJECT_STACKS: readonly ProjectStack[] = [
  {
    id: 'research-study-lab',
    title: 'Zero-Cost Research & Study Lab',
    goal: 'Find peer-reviewed studies, unpack dense PDFs, and turn notes into audio briefings and flashcards.',
    steps: [
      'Discover cited papers in Consensus or Semantic Scholar',
      'Synthesize PDFs + Audio Overviews inside NotebookLM',
      'Drill key concepts with Knowt spaced-repetition cards',
    ],
    appIds: ['consensus', 'semantic-scholar', 'notebooklm', 'knowt'],
  },
  {
    id: 'indie-game-3d-kit',
    title: 'Indie Game Art & 3D Prototype Kit',
    goal: 'Generate style-locked game textures, 3D GLB meshes, Gaussian splat scenes, and ambient soundtracks for $0.',
    steps: [
      'Paint real-time textures and sprites in Krea AI',
      'Convert concept images into 3D meshes via TripoSG',
      'Stage spatial scenes in Luma Interactive & score tracks in Beatoven.ai',
    ],
    appIds: ['krea', 'hf-vast-ai-triposg', 'krea-3d-spline', 'suno-chirp-udio'],
  },
  {
    id: 'weekend-app-builder',
    title: 'Weekend Full-Stack Web App Launch',
    goal: 'Sketch UI, scaffold React/Node code, run serverless functions, and ship straight from the browser.',
    steps: [
      'Sketch wireframes into live components with Excalidraw & v0',
      'Build & preview full-stack apps inside Bolt.new',
      'Deploy instant API endpoints and cron tasks on Val Town',
    ],
    appIds: ['excalidraw', 'v0', 'bolt-new', 'val-town'],
  },
  {
    id: 'visual-essay-deck',
    title: 'Visual Essay & Presentation Desk',
    goal: 'Draft clear prose, turn outlines into clean diagrams, pick accessible palettes, and build slide decks.',
    steps: [
      'Structure crisp arguments and drafts in Claude',
      'Convert plain outlines into visual diagrams via Napkin AI',
      'Format slides in SlidesAI styled with Huemint palettes',
    ],
    appIds: ['claude', 'napkin', 'huemint', 'slidesai'],
  },
  {
    id: 'podcast-audio-studio',
    title: 'Podcast, Music & Narration Studio',
    goal: 'Clean noisy mic tracks, isolate stems, compose custom intros, and edit transcripts for free.',
    steps: [
      'Enhance raw mic speech via Adobe Podcast Enhance',
      'Compose custom intros in Suno & split stems in Moises',
      'Edit spoken timelines like text documents in Descript',
    ],
    appIds: ['adobe-podcast', 'suno', 'moises', 'descript'],
  },
  {
    id: 'offline-private-rig',
    title: '100% Offline & Private AI Workstation',
    goal: 'Run local LLMs, self-hosted chat workspaces, 4x image upscaling, and browser speech transcription privately.',
    steps: [
      'Run local GGUF models in LM Studio paired with Open WebUI',
      'Upscale artwork offline at 4x with Upscayl',
      'Transcribe private audio in-browser via Whisper WebGPU',
    ],
    appIds: ['lm-studio', 'open-webui', 'upscayl', 'webgpu-whisper'],
  },
];

export const CREATIVE_BRIEFS: readonly CreativeBrief[] = [
  {
    id: 'illustrated-field-guide',
    title: '60-Minute Illustrated Field Guide',
    challenge: 'Pick any niche topic, map three verified sources, generate matching spot illustrations, and package a shareable zine.',
    timebox: '~60 min',
    slotRoles: ['Gather Sources', 'Draft & Shape', 'Illustrate & Style'],
    slotTasks: ['Read Papers & PDFs', 'Write & Brainstorm', 'Images & Vector'],
  },
  {
    id: 'audio-study-sprint',
    title: 'Interactive Study Podcast & Quiz',
    challenge: 'Turn a dense syllabus or research PDF into a spoken walkthrough, flashcards, and quick visual summary.',
    timebox: '~45 min',
    slotRoles: ['Unpack PDF', 'Audio Companion', 'Recall Practice'],
    slotTasks: ['Read Papers & PDFs', 'Audio & Music', 'Learn & Study'],
  },
  {
    id: 'micro-world-prototype',
    title: 'Playable 3D Moodboard Scene',
    challenge: 'Design concept art, turn one key prop into a 3D mesh, and score an atmospheric ambient loop.',
    timebox: '~90 min',
    slotRoles: ['Concept Art', '3D Asset', 'Ambient Sound'],
    slotTasks: ['Images & Vector', '3D & Spatial', 'Audio & Music'],
  },
  {
    id: 'zero-budget-micro-app',
    title: 'Single-Evening Micro Web Utility',
    challenge: 'Sketch a clean interface, generate working interactive code, and pair it with crisp documentation slides.',
    timebox: '~2 hrs',
    slotRoles: ['Sketch & Diagram', 'Write & Ship Code', 'Pitch Deck'],
    slotTasks: ['Images & Vector', 'Code & Build', 'Notes & Decks'],
  },
  {
    id: 'private-local-studio',
    title: 'Zero-Cloud Private Workbench',
    challenge: 'Assemble a fully offline or zero-login workflow for private writing, image cleanup, and local model experiments.',
    timebox: '~40 min',
    slotRoles: ['Local Runner', 'Offline Prep', 'Clean Notes'],
    slotTasks: ['Local & Offline', 'Images & Vector', 'Notes & Decks'],
  },
  {
    id: 'visual-video-essay',
    title: '2-Minute Visual Mini-Documentary',
    challenge: 'Verify three primary facts, outline a tight narration script, and pair clean motion clips with voiceover.',
    timebox: '~75 min',
    slotRoles: ['Fact Check', 'Script & Story', 'Motion & Voice'],
    slotTasks: ['Read Papers & PDFs', 'Write & Brainstorm', 'Video & Motion'],
  },
] as const;

export function getDomain(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

export function isNoSignUp(app: AiApp): boolean {
  const acc = app.accountRequired.toLowerCase();
  return acc === 'none' || acc === 'optional';
}

export function filterApps(
  apps: readonly AiApp[],
  options: {
    query: string;
    category: AppCategory | 'All';
    task: AppTask | 'All';
    modality: AppModality | 'All';
    access: AccessFilter;
    savedIds: ReadonlySet<string>;
    sort: SortMode;
  }
): AiApp[] {
  const q = options.query.trim().toLowerCase();

  const filtered = apps.filter((app) => {
    if (options.category !== 'All' && app.category !== options.category) {
      return false;
    }
    if (options.task !== 'All' && !app.tasks.includes(options.task)) {
      return false;
    }
    if (options.modality !== 'All' && app.modality !== options.modality) {
      return false;
    }
    if (options.access === 'no-signup' && !isNoSignUp(app)) {
      return false;
    }
    if (options.access === 'fully-free' && app.hasOptionalPro) {
      return false;
    }
    if (options.access === 'saved' && !options.savedIds.has(app.id)) {
      return false;
    }
    if (!q) return true;

    const hay = `${app.name} ${app.category} ${app.modality} ${app.tasks.join(' ')} ${app.freeAllowance} ${app.accountRequired} ${getDomain(app.url)} ${app.points.join(' ')}`.toLowerCase();
    return hay.includes(q);
  });

  if (options.sort === 'name-asc') {
    return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
  }
  if (options.sort === 'no-signup-first') {
    return [...filtered].sort((a, b) => {
      const aNo = isNoSignUp(a) ? 0 : 1;
      const bNo = isNoSignUp(b) ? 0 : 1;
      if (aNo !== bNo) return aNo - bNo;
      return a.name.localeCompare(b.name);
    });
  }
  return filtered;
}

export function countByCategory(apps: readonly AiApp[]): Record<AppCategory | 'All', number> {
  const counts: Record<string, number> = { All: apps.length };
  for (const cat of ALL_CATEGORIES) counts[cat] = 0;
  for (const app of apps) {
    counts[app.category] = (counts[app.category] ?? 0) + 1;
  }
  return counts as Record<AppCategory | 'All', number>;
}

export function getRelatedApps(allApps: readonly AiApp[], target: AiApp, limit = 4): AiApp[] {
  const targetTasks = new Set(target.tasks);
  return allApps
    .filter((a) => a.id !== target.id)
    .map((candidate) => {
      let score = 0;
      if (candidate.category === target.category) score += 4;
      if (candidate.modality === target.modality) score += 2;
      for (const task of candidate.tasks) {
        if (targetTasks.has(task)) score += 3;
      }
      if (isNoSignUp(candidate)) score += 1;
      return { candidate, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((entry) => entry.candidate);
}

const COMPLEMENTARY_MODALITY_MAP: Record<AppModality, readonly AppModality[]> = {
  Text: ['Image', 'PDF/Docs', 'Audio'],
  Image: ['3D', 'Video', 'Text'],
  Audio: ['Video', 'Text', 'Image'],
  Video: ['Audio', 'Image', 'Text'],
  'PDF/Docs': ['Text', 'Audio', 'Image'],
  Code: ['Image', 'PDF/Docs', 'Text'],
  '3D': ['Image', 'Audio', 'Code'],
};

export function getComplementaryTools(
  allApps: readonly AiApp[],
  target: AiApp,
  limit = 2
): AiApp[] {
  const desiredModalities = COMPLEMENTARY_MODALITY_MAP[target.modality] ?? ['Image', 'Text'];
  const targetTasks = new Set(target.tasks);

  return allApps
    .filter((candidate) => candidate.id !== target.id && candidate.category !== target.category)
    .map((candidate) => {
      let score = 0;
      const modIdx = desiredModalities.indexOf(candidate.modality);
      if (modIdx === 0) score += 5;
      else if (modIdx === 1) score += 3;
      else if (modIdx === 2) score += 2;

      for (const task of candidate.tasks) {
        if (!targetTasks.has(task)) score += 1;
      }
      if (isNoSignUp(candidate)) score += 2;
      if (!candidate.hasOptionalPro) score += 1;
      return { candidate, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((entry) => entry.candidate);
}

export function getCreativePrompt(app: AiApp): string {
  switch (app.category) {
    case 'Research':
      return `Gather 3–5 verified citations in ${app.name}, then feed your notes into a diagram or slide tool.`;
    case 'Learning & Study':
      return `Drop a dense chapter or lecture topic into ${app.name} and quiz yourself in 15-minute sprints.`;
    case 'Visual & Design':
      return `Prototype a clean visual moodboard or diagram in ${app.name} before exporting assets to your build.`;
    case 'Audio & Video':
      return `Draft a 60-second soundscape, clean narration, or motion loop in ${app.name} for a story or game.`;
    case 'Code & Build':
      return `Scaffold a single-evening interactive widget or mini API inside ${app.name} and ship the prototype.`;
    case 'Open Models':
      return `Test open weights inside ${app.name} without lock-in—great for custom workflows or local experimentation.`;
    case 'Productivity':
      return `Turn scattered notes into a crisp one-page brief or visual deck inside ${app.name}.`;
    case 'Creative':
    default:
      return `Use ${app.name} to brainstorm 5 unconventional angles first, then pair the best idea with a visual tool.`;
  }
}

export function buildDeckOrder(
  apps: readonly AiApp[],
  options: {
    category: AppCategory | 'All';
    noLoginOnly: boolean;
    mode: DeckMode;
    shuffleSeed: number;
  }
): AiApp[] {
  const filtered = apps.filter((app) => {
    if (options.category !== 'All' && app.category !== options.category) return false;
    if (options.noLoginOnly && !isNoSignUp(app)) return false;
    return true;
  });

  const ordered =
    options.mode === 'gems'
      ? [...filtered].sort((a, b) => {
          const aGem = (a.kind === 'Open Space' ? 2 : 0) + (!a.hasOptionalPro ? 2 : 0) + (isNoSignUp(a) ? 1 : 0);
          const bGem = (b.kind === 'Open Space' ? 2 : 0) + (!b.hasOptionalPro ? 2 : 0) + (isNoSignUp(b) ? 1 : 0);
          if (aGem !== bGem) return bGem - aGem;
          return b.id.localeCompare(a.id);
        })
      : filtered;

  if (options.shuffleSeed === 0) return ordered;
  const copy = [...ordered];
  let state = options.shuffleSeed * 9301 + 49297;
  for (let i = copy.length - 1; i > 0; i--) {
    state = (state * 16807) % 2147483647;
    const j = state % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function buildBriefStack(
  apps: readonly AiApp[],
  brief: CreativeBrief,
  remixSeed = 0
): { role: string; app: AiApp }[] {
  const usedIds = new Set<string>();
  const slots: { role: string; app: AiApp }[] = [];

  brief.slotRoles.forEach((role, idx) => {
    const task = brief.slotTasks[idx] ?? brief.slotTasks[0];
    const pool = apps.filter((a) => !usedIds.has(a.id) && a.tasks.includes(task));
    const fallbackPool = pool.length > 0 ? pool : apps.filter((a) => !usedIds.has(a.id));
    if (fallbackPool.length === 0) return;
    const pickIdx = (remixSeed * (idx + 3) + idx * 7) % fallbackPool.length;
    const picked = fallbackPool[pickIdx] ?? fallbackPool[0];
    usedIds.add(picked.id);
    slots.push({ role, app: picked });
  });

  return slots;
}

export function pickStackAppAlternative(
  apps: readonly AiApp[],
  currentAppIds: readonly string[],
  replaceIndex: number
): AiApp | null {
  const currentId = currentAppIds[replaceIndex];
  if (!currentId) return null;
  const currentApp = apps.find((a) => a.id === currentId);
  if (!currentApp) return null;

  const otherIds = new Set(currentAppIds.filter((_, idx) => idx !== replaceIndex));
  const candidates = apps.filter(
    (a) =>
      a.id !== currentId &&
      !otherIds.has(a.id) &&
      (a.category === currentApp.category || a.tasks.some((t) => currentApp.tasks.includes(t)))
  );

  if (candidates.length === 0) return null;
  const idx = Math.abs(currentAppIds.join('').length + replaceIndex * 11) % candidates.length;
  return candidates[idx] ?? candidates[0];
}

export function pickRandomApp(
  apps: readonly AiApp[],
  excludeId?: string,
  rng: () => number = Math.random
): AiApp | null {
  if (apps.length === 0) return null;
  if (apps.length === 1) return apps[0];
  const pool = excludeId ? apps.filter((a) => a.id !== excludeId) : apps;
  const idx = Math.floor(rng() * pool.length);
  return pool[idx] ?? apps[0];
}

export function formatCardMeta(app: AiApp): string {
  const accRaw = app.accountRequired;
  const accShort =
    accRaw === 'None'
      ? 'No login'
      : accRaw === 'Optional'
        ? 'Optional login'
        : accRaw === 'Free account'
          ? 'Account'
          : accRaw.replace(/ account$/i, '');

  const allowanceLower = app.freeAllowance.toLowerCase();
  const alreadyMentionsLogin =
    allowanceLower.includes('no login') ||
    allowanceLower.includes('anonymous') ||
    allowanceLower.includes('public space');

  const parts = [app.category, app.freeAllowance];
  if (!alreadyMentionsLogin) parts.push(accShort);
  return parts.join(' · ');
}

export interface MatchedKitSlot {
  role: string;
  app: AiApp;
}

export function buildGoalMatchKit(
  apps: readonly AiApp[],
  options: {
    goal: MatchGoal;
    access: AccessFilter;
    modality: AppModality | 'All';
  }
): MatchedKitSlot[] {
  const preset = GOAL_PRESETS.find((g) => g.id === options.goal) ?? GOAL_PRESETS[0];

  const basePool = apps.filter((app) => {
    if (options.access === 'no-signup' && !isNoSignUp(app)) return false;
    if (options.access === 'fully-free' && app.hasOptionalPro) return false;
    if (options.modality !== 'All' && app.modality !== options.modality) return false;
    return true;
  });

  const chosen: MatchedKitSlot[] = [];
  const usedIds = new Set<string>();

  preset.preferredRoles.forEach((role, idx) => {
    const preferredCat = preset.categories[idx % preset.categories.length];
    const candidate =
      basePool.find(
        (a) => !usedIds.has(a.id) && a.category === preferredCat && a.tasks.includes(preset.task)
      ) ??
      basePool.find((a) => !usedIds.has(a.id) && a.tasks.includes(preset.task)) ??
      basePool.find((a) => !usedIds.has(a.id) && a.category === preferredCat) ??
      basePool.find((a) => !usedIds.has(a.id));

    if (candidate) {
      usedIds.add(candidate.id);
      chosen.push({ role, app: candidate });
    }
  });

  return chosen;
}

export function pickSlotAlternative(
  apps: readonly AiApp[],
  options: {
    goal: MatchGoal;
    slotIndex: number;
    currentSlots: readonly MatchedKitSlot[];
    access: AccessFilter;
    modality: AppModality | 'All';
  }
): AiApp | null {
  const preset = GOAL_PRESETS.find((g) => g.id === options.goal) ?? GOAL_PRESETS[0];
  const preferredCat = preset.categories[options.slotIndex % preset.categories.length];
  const currentApp = options.currentSlots[options.slotIndex]?.app;
  const otherIds = new Set(
    options.currentSlots
      .filter((_, idx) => idx !== options.slotIndex)
      .map((slot) => slot.app.id)
  );

  const candidates = apps.filter((app) => {
    if (otherIds.has(app.id)) return false;
    if (options.access === 'no-signup' && !isNoSignUp(app)) return false;
    if (options.access === 'fully-free' && app.hasOptionalPro) return false;
    if (options.modality !== 'All' && app.modality !== options.modality) return false;
    return app.tasks.includes(preset.task) || app.category === preferredCat;
  });

  if (candidates.length <= 1) return null;
  const currentIdx = currentApp ? candidates.findIndex((a) => a.id === currentApp.id) : -1;
  const nextIdx = currentIdx >= 0 ? (currentIdx + 1) % candidates.length : 0;
  return candidates[nextIdx] ?? null;
}

export interface QuickLens {
  id: string;
  label: string;
  category: AppCategory | 'All';
  task: AppTask | 'All';
  modality: AppModality | 'All';
  access: AccessFilter;
}

export const QUICK_LENSES: readonly QuickLens[] = [
  {
    id: 'instant-no-login',
    label: 'Instant · No login',
    category: 'All',
    task: 'All',
    modality: 'All',
    access: 'no-signup',
  },
  {
    id: 'zero-paywall',
    label: '100% Free forever',
    category: 'All',
    task: 'All',
    modality: 'All',
    access: 'fully-free',
  },
  {
    id: 'study-pdfs',
    label: 'PDF & Study desk',
    category: 'All',
    task: 'Read Papers & PDFs',
    modality: 'PDF/Docs',
    access: 'all',
  },
  {
    id: 'local-offline',
    label: 'Local & Offline AI',
    category: 'All',
    task: 'Local & Offline',
    modality: 'All',
    access: 'all',
  },
  {
    id: 'audio-music',
    label: 'Audio & Stem studio',
    category: 'Audio & Video',
    task: 'Audio & Music',
    modality: 'Audio',
    access: 'all',
  },
  {
    id: 'spatial-3d',
    label: '3D & Spatial lab',
    category: 'All',
    task: '3D & Spatial',
    modality: '3D',
    access: 'all',
  },
] as const;

export function createCustomStack(
  title: string,
  apps: readonly AiApp[],
  goalOverride?: string
): ProjectStack | null {
  const cleanTitle = title.trim();
  if (!cleanTitle || apps.length === 0) return null;
  const uniqueIds = Array.from(new Set(apps.map((a) => a.id)));
  return {
    id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    title: cleanTitle,
    goal: goalOverride?.trim() || `Personal ${uniqueIds.length}-tool workflow saved from Vault AI.`,
    steps: apps.slice(0, 4).map((a) => `${a.name} — ${a.points[0] ?? a.category}`),
    appIds: uniqueIds,
  };
}

export function formatToolSummaryText(app: AiApp): string {
  return `${app.name} (${app.url}) — ${app.category} · ${app.freeAllowance} · ${app.hasOptionalPro ? 'Optional Pro' : '100% Free'}`;
}

export function exportSavedMarkdown(
  apps: readonly AiApp[],
  notesById?: Readonly<Record<string, string>>
): string {
  if (apps.length === 0) return '# Vault AI Saved Tools\n\nNo saved tools yet.\n';
  const lines = [`# Vault AI — Saved Free AI Tools (${apps.length})`, ''];
  for (const app of apps) {
    lines.push(
      `- **[${app.name}](${app.url})** — ${app.category} · ${app.freeAllowance} · ${app.hasOptionalPro ? 'Optional Pro' : '100% Free'}`
    );
    if (app.points[0]) {
      lines.push(`  - ${app.points[0]}`);
    }
    const note = notesById?.[app.id]?.trim();
    if (note) {
      lines.push(`  - Note: ${note}`);
    }
  }
  return lines.join('\n') + '\n';
}
