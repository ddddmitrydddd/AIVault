import fs from 'node:fs';
import path from 'node:path';

const PREVIEWS_DIR = path.resolve('public/previews');
const report = JSON.parse(fs.readFileSync(path.resolve('scripts/verify-1000-report.json'), 'utf8'));

const MODALITY_OVERRIDES = {
  claude: 'Text',
  notebooklm: 'PDF/Docs',
  suno: 'Audio',
  'huggingface-spaces': 'Code',
  chatgpt: 'Text',
  groq: 'Text',
  slidesai: 'PDF/Docs',
  'google-colab': 'Code',
  kaggle: 'Code',
  'lightning-ai': 'Code',
  'lm-studio': 'Text',
  gpt4all: 'Text',
  'open-webui': 'Text',
  'msty-app': 'Text',
  typingmind: 'Text',
  chathub: 'Text',
  openrouter: 'Text',
  'together-ai': 'Text',
  'perplexity-labs': 'Text',
  'huggingface-arena-lm': 'Text',
  'vellum-compare': 'Text',
  'semantic-scholar': 'PDF/Docs',
  consensus: 'PDF/Docs',
  'connected-papers': 'PDF/Docs',
  researchrabbit: 'PDF/Docs',
  elicit: 'PDF/Docs',
  'elicit-research': 'PDF/Docs',
  'scite-assistant': 'PDF/Docs',
  'arxiv-org': 'PDF/Docs',
  'alphaxiv-org': 'PDF/Docs',
  'huggingface-papers': 'PDF/Docs',
  'suno-chirp-udio': 'Audio',
  'suno-udio-alt': 'Audio',
  'musicgen-audiocraft': 'Audio',
  'speechify-studio-murf': 'Audio',
  'weights-gg': 'Audio',
  'descript-squadcast': 'Audio',
  mubert: 'Audio',
  moises: 'Audio',
  riffusion: 'Audio',
  elevenlabs: 'Audio',
  'adobe-podcast': 'Audio',
  krisp: 'Audio',
  descript: 'Video',
  runway: 'Video',
  pika: 'Video',
  vidu: 'Video',
  hedra: 'Video',
  heygen: 'Video',
  veed: 'Video',
  capcut: 'Video',
  'invideo-ai': 'Video',
  'hailuoai-video': 'Video',
  'minimax-chat': 'Video',
  'davinci-resolve-free': 'Video',
  'clipchamp-web': 'Video',
  'krea-3d-spline': '3D',
  'spline-mirror': '3D',
  'realtimemesh-luma': '3D',
  'meshy-3d': '3D',
  'spline-3d': '3D',
  'hf-vast-ai-triposg': '3D',
  'hf-gdtharusha-3d-modle-generator': '3D',
  gamma: 'PDF/Docs',
  'gamma-app': 'PDF/Docs',
};

function deriveTasksAndModality(app) {
  const hay = `${app.name} ${app.category} ${app.freeAllowance} ${app.points.join(' ')}`.toLowerCase();
  const tasks = new Set();

  if (app.category === 'Creative' || /write|story|essay|grammar|paraphrase|fiction|copy|prompt|character|novel/.test(hay)) {
    tasks.add('Write & Brainstorm');
  }
  if (app.category === 'Learning & Study' || /tutor|flashcard|learn|study|quiz|math|language|course|explain|homework|socratic/.test(hay)) {
    tasks.add('Learn & Study');
  }
  if (app.category === 'Research' || /paper|arxiv|pdf|citation|literature|pubmed|research|scholar|semantic|reading/.test(hay)) {
    tasks.add('Read Papers & PDFs');
  }
  if (app.category === 'Visual & Design' || /image|flux|svg|vector|upscale|cutout|remove background|diagram|palette|font|logo|photo|paint|draw/.test(hay)) {
    tasks.add('Images & Vector');
  }
  if (app.category === 'Audio & Video' && /music|song|tts|speech|voice|audio|whisper|transcri|stem|vocal|podcast|sound|midi/.test(hay)) {
    tasks.add('Audio & Music');
  }
  if (app.category === 'Audio & Video' && /video|clip|subtitle|caption|avatar|animate|lip|motion|film|edit/.test(hay)) {
    tasks.add('Video & Motion');
  }
  if (app.category === 'Audio & Video' && !tasks.has('Audio & Music') && !tasks.has('Video & Motion')) {
    tasks.add('Audio & Music');
  }
  if (app.category === 'Code & Build' || /code|react|html|sql|regex|github|ide|terminal|app builder|agent|workflow|api|sdk/.test(hay)) {
    tasks.add('Code & Build');
  }
  if (app.category === 'Productivity' || /slide|deck|note|mind map|spreadsheet|meeting|calendar|email|form|outline|markdown/.test(hay)) {
    tasks.add('Notes & Decks');
  }
  if (/3d|mesh|splat|gaussian|glb|obj|blender|skybox|360°|depth map/.test(hay)) {
    tasks.add('3D & Spatial');
  }
  if (/local|offline|open-source|open source|self-host|ollama|gguf|webgpu|in browser|runs locally|desktop/.test(hay) || app.category === 'Open Models') {
    tasks.add('Local & Offline');
  }

  if (tasks.size === 0) {
    const map = {
      Creative: 'Write & Brainstorm',
      'Learning & Study': 'Learn & Study',
      Research: 'Read Papers & PDFs',
      'Visual & Design': 'Images & Vector',
      'Audio & Video': 'Audio & Music',
      'Code & Build': 'Code & Build',
      Productivity: 'Notes & Decks',
      'Open Models': 'Local & Offline',
    };
    tasks.add(map[app.category] || 'Write & Brainstorm');
  }

  const bodyHay = `${app.name} ${app.freeAllowance} ${app.points.join(' ')}`.toLowerCase();
  let modality = MODALITY_OVERRIDES[app.id] || 'Text';
  if (!MODALITY_OVERRIDES[app.id]) {
    if (/\b(3d|mesh|splat|glb|obj)\b/.test(bodyHay) && !/\b(music|tts|speech|voice)\b/.test(bodyHay)) {
      modality = '3D';
    } else if (
      app.category === 'Audio & Video' &&
      /\b(video|animate|lip-sync|motion|subtitle|mp4|film|clip|avatar|edit)\b/.test(bodyHay)
    ) {
      modality = 'Video';
    } else if (
      /\b(music|song|lyric|vocal|beat|stem|speech|voice|audio|podcast|tts|sound|whisper|transcrib|chord|melody|midi|sing)\b/.test(
        bodyHay
      ) &&
      (app.category === 'Audio & Video' || /\b(tts|whisper|speech|voice|music|audio)\b/.test(app.name.toLowerCase()))
    ) {
      modality = 'Audio';
    } else if (
      /\b(pdf|paper|citation|arxiv|doc|ebook|epub|slide|deck)\b/.test(bodyHay) &&
      (app.category === 'Research' || app.category === 'Learning & Study' || /pdf|arxiv|slide/.test(bodyHay))
    ) {
      modality = 'PDF/Docs';
    } else if (
      app.category === 'Code & Build' ||
      /\b(code|sql|regex|github|ide|python|typescript|react|html)\b/.test(app.name.toLowerCase())
    ) {
      modality = 'Code';
    } else if (
      app.category === 'Visual & Design' ||
      /\b(image|photo|draw|sketch|diagram|palette|upscale|flux|lora|inpaint)\b/.test(app.name.toLowerCase())
    ) {
      modality = 'Image';
    }
  }

  return {
    tasks: Array.from(tasks).slice(0, 3),
    modality,
  };
}

const TARGET = 1000;
const categories = [
  'Creative',
  'Learning & Study',
  'Visual & Design',
  'Research',
  'Audio & Video',
  'Code & Build',
  'Productivity',
  'Open Models',
];

const seenUrls = new Set();
const deduped = [];
for (const item of report.ok) {
  const norm = item.url.replace(/\/$/, '').toLowerCase();
  if (seenUrls.has(norm)) continue;
  seenUrls.add(norm);
  deduped.push(item);
}

const standalone = deduped.filter((a) => a.sourceType === 'standalone');
const spaces = deduped
  .filter((a) => a.sourceType === 'space')
  .sort((a, b) => (b.likes || 0) - (a.likes || 0));

const standaloneByCat = new Map(categories.map((c) => [c, []]));
for (const app of standalone) {
  const arr = standaloneByCat.get(app.category) || [];
  arr.push(app);
  standaloneByCat.set(app.category, arr);
}

const selected = [];
const selectedIds = new Set();

let moreStandalone = true;
while (moreStandalone && selected.length < TARGET) {
  moreStandalone = false;
  for (const cat of categories) {
    if (selected.length >= TARGET) break;
    const pool = standaloneByCat.get(cat);
    if (pool && pool.length > 0) {
      const next = pool.shift();
      if (!selectedIds.has(next.id)) {
        selected.push(next);
        selectedIds.add(next.id);
      }
      moreStandalone = true;
    }
  }
}

const spacesByCat = new Map(categories.map((c) => [c, []]));
for (const sp of spaces) {
  if (selectedIds.has(sp.id)) continue;
  const arr = spacesByCat.get(sp.category) || [];
  arr.push(sp);
  spacesByCat.set(sp.category, arr);
}

while (selected.length < TARGET) {
  let added = false;
  for (const cat of categories) {
    if (selected.length >= TARGET) break;
    const pool = spacesByCat.get(cat);
    if (pool && pool.length > 0) {
      const next = pool.shift();
      selected.push(next);
      selectedIds.add(next.id);
      added = true;
    }
  }
  if (!added) break;
}

const finalApps = selected.slice(0, TARGET).map((item) => {
  const { tasks, modality } = deriveTasksAndModality(item);
  return {
    id: item.id,
    name: item.name,
    url: item.url,
    category: item.category,
    freeAllowance: item.freeAllowance,
    accountRequired: item.accountRequired,
    hasOptionalPro: Boolean(item.hasOptionalPro),
    points: item.points,
    previewImage: item.previewImage,
    kind: item.sourceType === 'space' ? 'Open Space' : 'Web App',
    tasks,
    modality,
  };
});

fs.writeFileSync(path.resolve('src/data/apps.json'), JSON.stringify(finalApps, null, 2) + '\n');

const keepFiles = new Set(finalApps.map((a) => path.basename(a.previewImage)));
let removed = 0;
for (const file of fs.readdirSync(PREVIEWS_DIR)) {
  if (!keepFiles.has(file)) {
    fs.unlinkSync(path.join(PREVIEWS_DIR, file));
    removed++;
  }
}

const byCat = {};
const byMod = {};
const byTask = {};
for (const a of finalApps) {
  byCat[a.category] = (byCat[a.category] || 0) + 1;
  byMod[a.modality] = (byMod[a.modality] || 0) + 1;
  for (const t of a.tasks) byTask[t] = (byTask[t] || 0) + 1;
}
console.log('Final count:', finalApps.length, 'Standalone:', standalone.length, 'Cleaned unused previews:', removed);
console.log('By category:', byCat);
console.log('By modality:', byMod);
console.log('By task:', byTask);
