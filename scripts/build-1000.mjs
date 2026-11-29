import fs from 'node:fs';
import path from 'node:path';
import { STANDALONE_APPS } from './standalone-apps.mjs';
import { EXTRA_STANDALONE_APPS } from './extra-standalone.mjs';
import { EXTRA_STANDALONE_1000 } from './extra-standalone-1000.mjs';

const PREVIEWS_DIR = path.resolve('public/previews');
fs.mkdirSync(PREVIEWS_DIR, { recursive: true });
fs.mkdirSync(path.resolve('src/data'), { recursive: true });

const HEADERS = {
  'User-Agent':
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
  Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
  'Accept-Language': 'en-US,en;q=0.9',
};

const NAME_FIXES = {
  decktopus: 'Pitch',
  'chrono-clock': 'Superlist',
  'krea-explore': 'Same.energy',
};

function cleanUrl(u) {
  return u.replace(/&amp;/g, '&').trim();
}

function extractMetaImage(html, baseUrl) {
  const patterns = [
    /<meta[^>]+(?:property|name)=["'](?:og:image:secure_url|og:image|twitter:image|twitter:image:src)["'][^>]+content=["']([^"']+)["']/gi,
    /<meta[^>]+content=["']([^"']+)["'][^>]+(?:property|name)=["'](?:og:image:secure_url|og:image|twitter:image|twitter:image:src)["']/gi,
  ];
  for (const re of patterns) {
    let m;
    while ((m = re.exec(html)) !== null) {
      const raw = cleanUrl(m[1]);
      if (!raw || raw.startsWith('data:')) continue;
      if (/favicon|icon-16|icon-32|logo-sm/i.test(raw)) continue;
      try {
        return new URL(raw, baseUrl).toString();
      } catch {
        // ignore invalid URL
      }
    }
  }
  return null;
}

async function downloadImage(imgUrl, slug) {
  try {
    const res = await fetch(imgUrl, {
      redirect: 'follow',
      signal: AbortSignal.timeout(9000),
      headers: {
        'User-Agent': HEADERS['User-Agent'],
        Accept: 'image/avif,image/webp,image/apng,image/*,*/*;q=0.8',
        Referer: new URL(imgUrl).origin + '/',
      },
    });
    if (!res.ok) return null;
    const ct = (res.headers.get('content-type') || '').toLowerCase();
    if (!ct.startsWith('image/') || ct.includes('svg')) return null;
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length < 3500) return null;

    let ext = 'jpg';
    if (ct.includes('png')) ext = 'png';
    else if (ct.includes('webp')) ext = 'webp';
    else if (ct.includes('gif')) ext = 'gif';

    const filename = `${slug}.${ext}`;
    fs.writeFileSync(path.join(PREVIEWS_DIR, filename), buf);
    return `/previews/${filename}`;
  } catch {
    return null;
  }
}

function existingPreview(slug) {
  for (const ext of ['png', 'jpg', 'jpeg', 'webp', 'gif']) {
    const p = path.join(PREVIEWS_DIR, `${slug}.${ext}`);
    if (fs.existsSync(p) && fs.statSync(p).size > 3500) {
      return `/previews/${slug}.${ext}`;
    }
  }
  return null;
}

function categorizeSpace(id, title, shortDesc, tags) {
  const hay = `${id} ${title} ${shortDesc} ${(tags || []).join(' ')}`.toLowerCase();
  if (/music|audio|tts|speech|voice|whisper|video|animate|lip|sound|sing|podcast|bark|kokoro|chatterbox|f5-tts|fish-speech|wan2|ltx|cogvideo|dubbing|stem|rvc|accompaniment/.test(hay)) {
    return 'Audio & Video';
  }
  if (/code|coder|web|html|ui|site|app|sql|python|dev|repo|git|deepsite|svg|agent|mcp|terminal|compiler|sandbox/.test(hay)) {
    return 'Code & Build';
  }
  if (/paper|arxiv|research|science|molecule|protein|biolog|chem|med|search|rag|pdf|doc|extract|ocr|cite|scholar|dataset/.test(hay)) {
    return 'Research';
  }
  if (/tutor|learn|math|study|teach|explain|quiz|translat|language|education|flashcard|grammar|spell|chess|physics|chemistry/.test(hay)) {
    return 'Learning & Study';
  }
  if (/story|novel|write|chat|roleplay|comic|prompt|creative|game|poem|rpg|fiction|character/.test(hay)) {
    return 'Creative';
  }
  if (/note|slide|table|excel|csv|summar|workflow|schedule|diagram|chart|mindmap|resume|calendar|markdown/.test(hay)) {
    return 'Productivity';
  }
  if (/3d|mesh|flux|image|photo|paint|draw|diffusion|upscale|remove|bg|background|try-on|portrait|face|depth|segment|controlnet|illusion|lora|sticker|inpaint|restor|vision|splat|style|art/.test(hay)) {
    return 'Visual & Design';
  }
  return 'Open Models';
}

function buildSpaceEntry(s) {
  const rawTitle = (s.cardData?.title || s.id.split('/')[1] || s.id)
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const title = rawTitle.length > 36 ? rawTitle.slice(0, 35).trim() + '…' : rawTitle;
  const slug = 'hf-' + s.id.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const shortDesc = (s.cardData?.short_description || '').replace(/\s+/g, ' ').trim();
  const tags = (s.tags || []).filter((t) => !t.startsWith('region:')).slice(0, 4);
  const category = categorizeSpace(s.id, title, shortDesc, tags);
  const sdkLabel = s.sdk === 'gradio' ? 'Gradio web UI' : s.sdk === 'docker' ? 'Docker web app' : 'Interactive web app';
  const likesStr = s.likes >= 1000 ? `${(s.likes / 1000).toFixed(1)}k` : `${s.likes}`;
  const hardware = s.runtime?.hardware?.current || s.runtime?.hardware?.requested || 'Cloud';
  const hwLabel = /zero/i.test(hardware) ? 'ZeroGPU free compute' : /cpu/i.test(hardware) ? 'Hosted CPU inference' : 'Hosted GPU inference';

  const p1 = shortDesc
    ? shortDesc.length > 78
      ? shortDesc.slice(0, 75).trim() + '…'
      : shortDesc
    : `Interactive ${category.toLowerCase()} demo built by ${s.id.split('/')[0]}`;
  const p2 = `${sdkLabel} on Hugging Face (${likesStr} community likes)`;
  const p3 = `${hwLabel}; free public access with no subscription`;

  return {
    id: slug,
    name: title,
    url: `https://huggingface.co/spaces/${s.id}`,
    category,
    freeAllowance: '100% free · Public Space',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: [p1, p2, p3],
    sourceType: 'space',
    likes: s.likes || 0,
    hfThumb: `https://cdn-thumbnails.huggingface.co/social-thumbnails/spaces/${s.id}.png`,
  };
}

async function fetchDiverseSpaces() {
  const endpoints = [
    'https://huggingface.co/api/spaces?sort=likes&limit=250&full=true',
    'https://huggingface.co/api/spaces?sort=trendingScore&limit=180&full=true',
    'https://huggingface.co/api/spaces?search=music&sort=likes&limit=80&full=true',
    'https://huggingface.co/api/spaces?search=tts&sort=likes&limit=80&full=true',
    'https://huggingface.co/api/spaces?search=voice&sort=likes&limit=80&full=true',
    'https://huggingface.co/api/spaces?search=video&sort=likes&limit=80&full=true',
    'https://huggingface.co/api/spaces?search=3d&sort=likes&limit=90&full=true',
    'https://huggingface.co/api/spaces?search=mesh&sort=likes&limit=60&full=true',
    'https://huggingface.co/api/spaces?search=code&sort=likes&limit=90&full=true',
    'https://huggingface.co/api/spaces?search=python&sort=likes&limit=60&full=true',
    'https://huggingface.co/api/spaces?search=sql&sort=likes&limit=60&full=true',
    'https://huggingface.co/api/spaces?search=agent&sort=likes&limit=80&full=true',
    'https://huggingface.co/api/spaces?search=education&sort=likes&limit=80&full=true',
    'https://huggingface.co/api/spaces?search=math&sort=likes&limit=80&full=true',
    'https://huggingface.co/api/spaces?search=tutor&sort=likes&limit=60&full=true',
    'https://huggingface.co/api/spaces?search=science&sort=likes&limit=80&full=true',
    'https://huggingface.co/api/spaces?search=biology&sort=likes&limit=60&full=true',
    'https://huggingface.co/api/spaces?search=chemistry&sort=likes&limit=60&full=true',
    'https://huggingface.co/api/spaces?search=arxiv&sort=likes&limit=80&full=true',
    'https://huggingface.co/api/spaces?search=pdf&sort=likes&limit=80&full=true',
    'https://huggingface.co/api/spaces?search=ocr&sort=likes&limit=80&full=true',
    'https://huggingface.co/api/spaces?search=rag&sort=likes&limit=80&full=true',
    'https://huggingface.co/api/spaces?search=story&sort=likes&limit=80&full=true',
    'https://huggingface.co/api/spaces?search=writing&sort=likes&limit=70&full=true',
    'https://huggingface.co/api/spaces?search=translate&sort=likes&limit=70&full=true',
    'https://huggingface.co/api/spaces?search=diagram&sort=likes&limit=70&full=true',
    'https://huggingface.co/api/spaces?search=chart&sort=likes&limit=70&full=true',
    'https://huggingface.co/api/spaces?search=summarize&sort=likes&limit=70&full=true',
    'https://huggingface.co/api/spaces?search=svg&sort=likes&limit=60&full=true',
    'https://huggingface.co/api/spaces?search=upscale&sort=likes&limit=70&full=true',
    'https://huggingface.co/api/spaces?search=whisper&sort=likes&limit=70&full=true',
    'https://huggingface.co/api/spaces?search=webgpu&sort=likes&limit=60&full=true',
    'https://huggingface.co/api/spaces?search=chat&sort=likes&limit=90&full=true',
    'https://huggingface.co/api/spaces?search=flux&sort=likes&limit=90&full=true',
    'https://huggingface.co/api/spaces?search=segmentation&sort=likes&limit=60&full=true',
    'https://huggingface.co/api/spaces?search=podcast&sort=likes&limit=60&full=true',
  ];

  const batches = [];
  for (let i = 0; i < endpoints.length; i += 8) {
    const slice = endpoints.slice(i, i + 8);
    const chunk = await Promise.all(
      slice.map(async (ep) => {
        try {
          const res = await fetch(ep, { signal: AbortSignal.timeout(15000) });
          return res.ok ? await res.json() : [];
        } catch {
          return [];
        }
      })
    );
    batches.push(...chunk);
  }

  const seen = new Set();
  const filtered = [];
  for (const batch of batches) {
    for (const s of batch) {
      if (!s || s.private || seen.has(s.id)) continue;
      seen.add(s.id);
      const stage = s.runtime?.stage || '';
      if (/ERROR|STOPPED|PAUSED|BUILDING|RUNTIME_ERROR|CONFIG_ERROR/i.test(stage)) continue;
      if (/leaderboard|arena-leaderboard|eval|benchmark|mteb|open_llm|duplicator|clone/i.test(s.id)) continue;
      if (!s.likes || s.likes < 14) continue;
      filtered.push(buildSpaceEntry(s));
    }
  }
  return filtered;
}

async function processPool(items, concurrency, worker) {
  const results = new Array(items.length);
  let idx = 0;
  async function next() {
    while (idx < items.length) {
      const i = idx++;
      results[i] = await worker(items[i], i);
    }
  }
  await Promise.all(Array.from({ length: concurrency }, next));
  return results;
}

async function verifyItem(item) {
  const cached = existingPreview(item.id);
  if (cached) {
    return { ...item, previewImage: cached, status: 'cached' };
  }

  if (item.sourceType === 'space') {
    const thumb = await downloadImage(item.hfThumb, item.id);
    if (thumb) {
      return { ...item, previewImage: thumb, status: 'ok-hf' };
    }
    return { ...item, status: 'no-hf-thumb' };
  }

  try {
    const res = await fetch(item.url, {
      redirect: 'follow',
      signal: AbortSignal.timeout(8000),
      headers: HEADERS,
    });
    const html = await res.text();
    const isCf = /Just a moment\.\.\.|Attention Required! \| Cloudflare/i.test(html);
    if (res.status >= 400 && isCf) {
      return { ...item, status: 'cf-blocked', httpStatus: res.status };
    }
    const ogImg = extractMetaImage(html, res.url || item.url);
    if (ogImg) {
      const saved = await downloadImage(ogImg, item.id);
      if (saved) {
        return { ...item, previewImage: saved, status: 'ok-og' };
      }
    }
    if (res.status < 400 && !isCf) {
      return { ...item, status: 'needs-screenshot', httpStatus: res.status };
    }
    return { ...item, status: 'needs-screenshot-maybe', httpStatus: res.status };
  } catch (err) {
    return { ...item, status: 'err', error: err.message };
  }
}

async function main() {
  const standaloneRaw = [
    ...STANDALONE_APPS,
    ...EXTRA_STANDALONE_APPS,
    ...EXTRA_STANDALONE_1000,
  ].filter((a) => !a.skip && !/\?|No —|Add Superlist/.test(a.name));

  const seenUrls = new Set();
  const seenIds = new Set();
  const standalone = [];
  for (const raw of standaloneRaw) {
    const a = { ...raw, name: NAME_FIXES[raw.id] || raw.name };
    const normUrl = a.url.replace(/\/$/, '').toLowerCase();
    if (seenUrls.has(normUrl) || seenIds.has(a.id)) continue;
    seenUrls.add(normUrl);
    seenIds.add(a.id);
    standalone.push({ ...a, sourceType: 'standalone' });
  }
  console.log(`Standalone curated candidates: ${standalone.length}`);

  const spaces = await fetchDiverseSpaces();
  console.log(`Fetched diverse interactive HF Spaces: ${spaces.length}`);

  const combined = [...standalone, ...spaces];
  console.log(`Verifying ${combined.length} candidates...`);

  const verified = await processPool(combined, 32, verifyItem);
  const ok = verified.filter((x) => x.previewImage);

  console.log(`Ready with verified local preview image: ${ok.length}`);
  fs.writeFileSync(
    path.resolve('scripts/verify-1000-report.json'),
    JSON.stringify({ okCount: ok.length, ok }, null, 2)
  );
}

main();
