import fs from 'node:fs';
import path from 'node:path';
import { STANDALONE_APPS } from './standalone-apps.mjs';

const PREVIEWS_DIR = path.resolve('public/previews');
const report = JSON.parse(fs.readFileSync(path.resolve('scripts/verify-report.json'), 'utf8'));

function findPreviewFile(id) {
  for (const ext of ['jpg', 'jpeg', 'png', 'webp', 'gif']) {
    const p = path.join(PREVIEWS_DIR, `${id}.${ext}`);
    if (fs.existsSync(p) && fs.statSync(p).size > 3500) {
      return `/previews/${id}.${ext}`;
    }
  }
  return null;
}

const byId = new Map();
for (const item of [...report.ok, ...report.needShot, ...report.failed]) {
  if (!byId.has(item.id)) byId.set(item.id, item);
}

// Also merge any standalone apps that have a preview file on disk
for (const sa of STANDALONE_APPS) {
  if (sa.skip) continue;
  const existing = byId.get(sa.id) || { ...sa, sourceType: 'standalone' };
  const preview = findPreviewFile(sa.id);
  if (preview) {
    byId.set(sa.id, { ...existing, ...sa, sourceType: 'standalone', previewImage: preview });
  }
}

const allReady = [];
for (const item of byId.values()) {
  const preview = item.previewImage || findPreviewFile(item.id);
  if (!preview) continue;
  allReady.push({
    id: item.id,
    name: item.name,
    url: item.url,
    category: item.category,
    freeAllowance: item.freeAllowance,
    accountRequired: item.accountRequired,
    hasOptionalPro: Boolean(item.hasOptionalPro),
    points: item.points,
    previewImage: preview,
    sourceType: item.sourceType || 'standalone',
    likes: item.likes || 0,
  });
}

const standaloneReady = allReady.filter((a) => a.sourceType === 'standalone');
const spaceReady = allReady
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

// Interleave standalone apps round-robin across categories so curated view is immediately diverse
const standaloneByCat = new Map(categories.map((c) => [c, []]));
for (const app of standaloneReady) {
  const arr = standaloneByCat.get(app.category) || [];
  arr.push(app);
  standaloneByCat.set(app.category, arr);
}

const selected = [];
const selectedIds = new Set();

let moreStandalone = true;
while (moreStandalone && selected.length < 300) {
  moreStandalone = false;
  for (const cat of categories) {
    if (selected.length >= 300) break;
    const pool = standaloneByCat.get(cat);
    if (pool && pool.length > 0) {
      const next = pool.shift();
      selected.push(next);
      selectedIds.add(next.id);
      moreStandalone = true;
    }
  }
}

const spacesByCat = new Map(categories.map((c) => [c, []]));
for (const sp of spaceReady) {
  if (selectedIds.has(sp.id)) continue;
  const arr = spacesByCat.get(sp.category) || [];
  arr.push(sp);
  spacesByCat.set(sp.category, arr);
}

while (selected.length < 300) {
  let addedInRound = false;
  for (const cat of categories) {
    if (selected.length >= 300) break;
    const pool = spacesByCat.get(cat);
    if (pool && pool.length > 0) {
      const next = pool.shift();
      selected.push(next);
      selectedIds.add(next.id);
      addedInRound = true;
    }
  }
  if (!addedInRound) break;
}

// Strip internal fields before saving src/data/apps.json
const finalApps = selected.slice(0, 300).map(({ likes, sourceType, ...rest }) => ({
  ...rest,
  kind: sourceType === 'space' ? 'Open Space' : 'Web App',
}));

fs.writeFileSync(path.resolve('src/data/apps.json'), JSON.stringify(finalApps, null, 2));

// Clean unused preview files so public/previews matches final 300
const keepFiles = new Set(finalApps.map((a) => path.basename(a.previewImage)));
for (const file of fs.readdirSync(PREVIEWS_DIR)) {
  if (!keepFiles.has(file)) {
    fs.unlinkSync(path.join(PREVIEWS_DIR, file));
  }
}

const counts = {};
for (const a of finalApps) {
  counts[a.category] = (counts[a.category] || 0) + 1;
}
console.log(`Final catalog count: ${finalApps.length}`);
console.log('By category:', counts);
console.log('Standalone vs Space:', {
  webApp: finalApps.filter((a) => a.kind === 'Web App').length,
  openSpace: finalApps.filter((a) => a.kind === 'Open Space').length,
});
