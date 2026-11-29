import fs from 'node:fs';
import path from 'node:path';
import { STANDALONE_APPS } from './standalone-apps.mjs';

const PREVIEWS_DIR = path.resolve('public/previews');
fs.mkdirSync(PREVIEWS_DIR, { recursive: true });
fs.mkdirSync(path.resolve('src/data'), { recursive: true });

const HEADERS = {
  'User-Agent':
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
  Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
  'Accept-Language': 'en-US,en;q=0.9',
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
    if (buf.length < 3500) return null; // skip tiny 1x1 trackers or broken placeholders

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
  for (const ext of ['jpg', 'jpeg', 'png', 'webp']) {
    const p = path.join(PREVIEWS_DIR, `${slug}.${ext}`);
    if (fs.existsSync(p) && fs.statSync(p).size > 3500) {
      return `/previews/${slug}.${ext}`;
    }
  }
  return null;
}

function categorizeSpace(id, title, shortDesc, tags) {
  const hay = `${id} ${title} ${shortDesc} ${(tags || []).join(' ')}`.toLowerCase();
  if (/music|audio|tts|speech|voice|whisper|video|animate|lip|sound|sing|podcast|bark|kokoro|chatterbox|f5-tts|fish-speech|wan2|ltx|cogvideo/.test(hay)) {
    return 'Audio & Video';
  }
  if (/code|coder|web|html|ui|site|app|sql|python|dev|repo|git|deepsite|svg/.test(hay)) {
    return 'Code & Build';
  }
  if (/3d|mesh|flux|image|photo|paint|draw|diffusion|upscale|remove|bg|background|try-on|portrait|face|depth|segment|controlnet|comic|illusion|lora|sticker|inpaint|restor|ocr|vision/.test(hay)) {
    return 'Visual & Design';
  }
  if (/paper|arxiv|research|science|molecule|protein|biolog|chem|med|search|rag|pdf|doc/.test(hay)) {
    return 'Research';
  }
  if (/tutor|learn|math|study|teach|explain|quiz|translat|language/.test(hay)) {
    return 'Learning & Study';
  }
  if (/story|novel|write|chat|roleplay|comic|prompt|creative/.test(hay)) {
    return 'Creative';
  }
  if (/note|slide|table|excel|csv|summar|workflow|schedule/.test(hay)) {
    return 'Productivity';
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

async function fetchTopSpaces() {
  const all = [];
  for (const sort of ['likes', 'trendingScore']) {
    const res = await fetch(`https://huggingface.co/api/spaces?sort=${sort}&limit=160&full=true`, {
      signal: AbortSignal.timeout(15000),
    });
    if (res.ok) {
      const items = await res.json();
      all.push(...items);
    }
  }
  const seen = new Set();
  const filtered = [];
  for (const s of all) {
    if (!s || s.private || seen.has(s.id)) continue;
    seen.add(s.id);
    const stage = s.runtime?.stage || '';
    if (/ERROR|STOPPED|PAUSED|BUILDING/i.test(stage)) continue;
    if (/leaderboard|arena-leaderboard|eval|benchmark|mteb/i.test(s.id)) continue;
    if (!s.likes || s.likes < 150) continue;
    filtered.push(buildSpaceEntry(s));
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

  // For HF spaces, try official Space page og:image or cdn-thumbnails URL directly
  if (item.sourceType === 'space') {
    const thumb = await downloadImage(item.hfThumb, item.id);
    if (thumb) {
      return { ...item, previewImage: thumb, status: 'ok-hf' };
    }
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
  const standalone = STANDALONE_APPS.filter((a) => !a.skip).map((a) => ({
    ...a,
    sourceType: 'standalone',
  }));
  console.log(`Standalone curated candidates: ${standalone.length}`);

  const spaces = await fetchTopSpaces();
  console.log(`Fetched live interactive HF Spaces: ${spaces.length}`);

  // Verify standalone first, plus enough spaces to comfortably hit 300+ verified apps
  const combined = [...standalone, ...spaces.slice(0, 200)];
  console.log(`Verifying ${combined.length} candidates...`);

  const verified = await processPool(combined, 24, verifyItem);

  const ok = verified.filter((x) => x.previewImage);
  const needShot = verified.filter(
    (x) => !x.previewImage && (x.status === 'needs-screenshot' || x.status === 'needs-screenshot-maybe' || x.status === 'cf-blocked')
  );
  const failed = verified.filter((x) => !x.previewImage && x.status === 'err');

  console.log(`Ready with verified image: ${ok.length}`);
  console.log(`Need browser screenshot: ${needShot.length}`);
  console.log(`Network errors: ${failed.length}`);

  fs.writeFileSync(
    path.resolve('scripts/verify-report.json'),
    JSON.stringify({ okCount: ok.length, needShot, failed, ok }, null, 2)
  );
}

main();
