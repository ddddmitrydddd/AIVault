import fs from 'node:fs';
import path from 'node:path';

const PREVIEWS_DIR = path.resolve('public/previews');
const report = JSON.parse(fs.readFileSync(path.resolve('scripts/verify-500-report.json'), 'utf8'));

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

  // Fallback by category if empty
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
  let modality = 'Text';
  if (/\b(3d|mesh|splat|glb|obj)\b/.test(bodyHay) && !/\b(music|tts|speech|voice)\b/.test(bodyHay)) modality = '3D';
  else if (/\b(video|animate|lip-sync|motion|subtitle|mp4|film|clip|avatar)\b/.test(bodyHay) && app.category === 'Audio & Video') modality = 'Video';
  else if (/\b(music|song|tts|speech|voice|audio|whisper|podcast|stem|vocal|midi|sing|sound)\b/.test(bodyHay)) modality = 'Audio';
  else if (/\b(pdf|paper|citation|arxiv|doc|ebook|epub)\b/.test(bodyHay) && (app.category === 'Research' || app.category === 'Learning & Study' || /pdf/.test(bodyHay))) modality = 'PDF/Docs';
  else if (/\b(code|sql|regex|github|ide|python|typescript|react|html)\b/.test(bodyHay) && app.category === 'Code & Build') modality = 'Code';
  else if (app.category === 'Visual & Design' || /\b(image|svg|photo|upscale|diagram|palette)\b/.test(bodyHay)) modality = 'Image';

  return {
    tasks: Array.from(tasks).slice(0, 3),
    modality,
  };
}

const standalone = report.ok.filter((a) => a.sourceType === 'standalone');
const spaces = report.ok
  .filter((a) => a.sourceType === 'space')
  .sort((a, b) => (b.likes || 0) - (a.likes || 0));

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

// Interleave standalone apps round-robin across categories
const standaloneByCat = new Map(categories.map((c) => [c, []]));
for (const app of standalone) {
  const arr = standaloneByCat.get(app.category) || [];
  arr.push(app);
  standaloneByCat.set(app.category, arr);
}

const selected = [];
const selectedIds = new Set();

let moreStandalone = true;
while (moreStandalone && selected.length < 500) {
  moreStandalone = false;
  for (const cat of categories) {
    if (selected.length >= 500) break;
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

// Balance spaces across categories (cap huge categories lightly so all 8 categories stay diverse)
const spacesByCat = new Map(categories.map((c) => [c, []]));
for (const sp of spaces) {
  if (selectedIds.has(sp.id)) continue;
  const arr = spacesByCat.get(sp.category) || [];
  arr.push(sp);
  spacesByCat.set(sp.category, arr);
}

while (selected.length < 500) {
  let added = false;
  for (const cat of categories) {
    if (selected.length >= 500) break;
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

const finalApps = selected.slice(0, 500).map((item) => {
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

fs.writeFileSync(path.resolve('src/data/apps.json'), JSON.stringify(finalApps, null, 2));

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
console.log('Final 500 count:', finalApps.length, 'Cleaned unused previews:', removed);
console.log('By category:', byCat);
console.log('By modality:', byMod);
console.log('By task:', byTask);
