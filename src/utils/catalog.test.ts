import test from 'node:test';
import assert from 'node:assert/strict';
import rawApps from '../data/apps.json';
import {
  buildBriefStack,
  buildDeckOrder,
  buildGoalMatchKit,
  countByCategory,
  createCustomStack,
  CREATIVE_BRIEFS,
  exportSavedMarkdown,
  filterApps,
  formatCardMeta,
  formatToolSummaryText,
  getComplementaryTools,
  getCreativePrompt,
  getDomain,
  getRelatedApps,
  isNoSignUp,
  pickRandomApp,
  pickSlotAlternative,
  pickStackAppAlternative,
  PROJECT_STACKS,
} from './catalog';
import type { AiApp } from '../types/app';

const REAL_APPS = rawApps as AiApp[];

const SAMPLE: AiApp[] = [
  {
    id: 'notebooklm',
    name: 'NotebookLM',
    url: 'https://notebooklm.google.com',
    category: 'Learning & Study',
    freeAllowance: '100% free',
    accountRequired: 'Google account',
    hasOptionalPro: true,
    points: ['Grounds answers in PDFs', 'Audio Overviews', 'Inline citations'],
    previewImage: '/previews/notebooklm.jpg',
    kind: 'Web App',
    tasks: ['Learn & Study', 'Read Papers & PDFs'],
    modality: 'PDF/Docs',
  },
  {
    id: 'excalidraw',
    name: 'Excalidraw',
    url: 'https://www.excalidraw.com',
    category: 'Visual & Design',
    freeAllowance: '100% free core',
    accountRequired: 'None',
    hasOptionalPro: false,
    points: ['Hand-drawn canvas', 'Text-to-diagram AI', 'Zero login'],
    previewImage: '/previews/excalidraw.png',
    kind: 'Web App',
    tasks: ['Images & Vector', 'Notes & Decks'],
    modality: 'Image',
  },
  {
    id: 'perplexity',
    name: 'Perplexity',
    url: 'https://www.perplexity.ai',
    category: 'Research',
    freeAllowance: 'Unlimited search',
    accountRequired: 'Optional',
    hasOptionalPro: true,
    points: ['Cited web answers', 'Focus modes', 'No login needed'],
    previewImage: '/previews/perplexity.jpg',
    kind: 'Web App',
    tasks: ['Read Papers & PDFs'],
    modality: 'Text',
  },
  {
    id: 'anki-ai',
    name: 'Knowt',
    url: 'https://knowt.com',
    category: 'Learning & Study',
    freeAllowance: 'Unlimited flashcards',
    accountRequired: 'Free account',
    hasOptionalPro: true,
    points: ['Note to flashcards', 'Spaced repetition', 'Free Learn mode'],
    previewImage: '/previews/knowt.jpg',
    kind: 'Web App',
    tasks: ['Learn & Study'],
    modality: 'PDF/Docs',
  },
];

test('catalog contains 1,000 verified diverse entries and valid project stacks', () => {
  assert.equal(REAL_APPS.length, 1000);
  const byId = new Set(REAL_APPS.map((a) => a.id));
  assert.equal(byId.size, 1000);
  for (const stack of PROJECT_STACKS) {
    for (const id of stack.appIds) {
      assert.equal(byId.has(id), true, `Missing stack app id: ${id}`);
    }
  }
});

test('getDomain strips protocol and www prefix cleanly', () => {
  assert.equal(getDomain('https://www.excalidraw.com/room/1'), 'excalidraw.com');
  assert.equal(getDomain('https://notebooklm.google.com'), 'notebooklm.google.com');
});

test('isNoSignUp matches None and Optional account requirements', () => {
  assert.equal(isNoSignUp(SAMPLE[0]), false);
  assert.equal(isNoSignUp(SAMPLE[1]), true);
  assert.equal(isNoSignUp(SAMPLE[2]), true);
});

test('filterApps filters by category, task, modality, access, saved set, and search query', () => {
  const saved = new Set(['notebooklm']);
  assert.equal(
    filterApps(SAMPLE, {
      query: '',
      category: 'Learning & Study',
      task: 'All',
      modality: 'All',
      access: 'all',
      savedIds: saved,
      sort: 'curated',
    }).length,
    2
  );

  assert.deepEqual(
    filterApps(SAMPLE, {
      query: '',
      category: 'All',
      task: 'Read Papers & PDFs',
      modality: 'PDF/Docs',
      access: 'all',
      savedIds: saved,
      sort: 'curated',
    }).map((a) => a.id),
    ['notebooklm']
  );

  assert.deepEqual(
    filterApps(SAMPLE, {
      query: '',
      category: 'All',
      task: 'All',
      modality: 'All',
      access: 'no-signup',
      savedIds: saved,
      sort: 'curated',
    }).map((a) => a.id),
    ['excalidraw', 'perplexity']
  );

  assert.deepEqual(
    filterApps(SAMPLE, {
      query: '',
      category: 'All',
      task: 'All',
      modality: 'All',
      access: 'fully-free',
      savedIds: saved,
      sort: 'curated',
    }).map((a) => a.id),
    ['excalidraw']
  );

  assert.deepEqual(
    filterApps(SAMPLE, {
      query: 'citations',
      category: 'All',
      task: 'All',
      modality: 'All',
      access: 'all',
      savedIds: saved,
      sort: 'curated',
    }).map((a) => a.id),
    ['notebooklm']
  );

  assert.deepEqual(
    filterApps(SAMPLE, {
      query: '',
      category: 'All',
      task: 'All',
      modality: 'All',
      access: 'saved',
      savedIds: saved,
      sort: 'curated',
    }).map((a) => a.id),
    ['notebooklm']
  );
});

test('filterApps sorts alphabetically and no-signup-first', () => {
  const alpha = filterApps(SAMPLE, {
    query: '',
    category: 'All',
    task: 'All',
    modality: 'All',
    access: 'all',
    savedIds: new Set(),
    sort: 'name-asc',
  });
  assert.deepEqual(
    alpha.map((a) => a.name),
    ['Excalidraw', 'Knowt', 'NotebookLM', 'Perplexity']
  );

  const noLogin = filterApps(SAMPLE, {
    query: '',
    category: 'All',
    task: 'All',
    modality: 'All',
    access: 'all',
    savedIds: new Set(),
    sort: 'no-signup-first',
  });
  assert.equal(isNoSignUp(noLogin[0]), true);
  assert.equal(isNoSignUp(noLogin[1]), true);
});

test('countByCategory, getRelatedApps, pickRandomApp, and formatCardMeta work accurately', () => {
  const counts = countByCategory(SAMPLE);
  assert.equal(counts.All, 4);
  assert.equal(counts['Learning & Study'], 2);

  const related = getRelatedApps(SAMPLE, SAMPLE[0]);
  assert.equal(related[0]?.id, 'anki-ai');
  assert.equal(related.includes(SAMPLE[2]), true);

  const picked = pickRandomApp(SAMPLE, 'notebooklm', () => 0);
  assert.notEqual(picked?.id, 'notebooklm');
  assert.equal(pickRandomApp([]), null);

  assert.equal(formatCardMeta(SAMPLE[0]), 'Learning & Study · 100% free · Google');
  assert.equal(
    formatCardMeta({ ...SAMPLE[1], freeAllowance: '100% free · No login' }),
    'Visual & Design · 100% free · No login'
  );
});

test('buildGoalMatchKit and pickSlotAlternative build and cycle 4-step workflows without duplicates', () => {
  const kit = buildGoalMatchKit(REAL_APPS, {
    goal: 'study',
    access: 'no-signup',
    modality: 'All',
  });
  assert.equal(kit.length, 4);
  const ids = new Set(kit.map((s) => s.app.id));
  assert.equal(ids.size, 4);
  for (const slot of kit) {
    assert.equal(isNoSignUp(slot.app), true);
  }

  const alt = pickSlotAlternative(REAL_APPS, {
    goal: 'study',
    slotIndex: 0,
    currentSlots: kit,
    access: 'no-signup',
    modality: 'All',
  });
  assert.ok(alt);
  assert.notEqual(alt.id, kit[0].app.id);
  for (let i = 1; i < kit.length; i++) {
    assert.notEqual(alt.id, kit[i].app.id);
  }
});

test('exportSavedMarkdown uses Vault AI branding and includes URLs and personal notes', () => {
  const md = exportSavedMarkdown(SAMPLE.slice(0, 2), {
    notebooklm: 'Use for thesis literature review',
  });
  assert.match(md, /^# Vault AI — Saved Free AI Tools/);
  assert.doesNotMatch(md, /2\.0/);
  assert.match(md, /NotebookLM/);
  assert.match(md, /https:\/\/notebooklm\.google\.com/);
  assert.match(md, /Excalidraw/);
  assert.match(md, /Note: Use for thesis literature review/);
});

test('createCustomStack deduplicates apps and validates non-empty title with Vault AI branding', () => {
  assert.equal(createCustomStack('   ', SAMPLE), null);
  assert.equal(createCustomStack('Empty', []), null);
  const stack = createCustomStack('My Study Kit', [SAMPLE[0], SAMPLE[0], SAMPLE[1]]);
  assert.ok(stack);
  assert.equal(stack.title, 'My Study Kit');
  assert.match(stack.goal, /Vault AI/);
  assert.deepEqual(stack.appIds, ['notebooklm', 'excalidraw']);
  assert.equal(
    formatToolSummaryText(SAMPLE[1]),
    'Excalidraw (https://www.excalidraw.com) — Visual & Design · 100% free core · 100% Free'
  );
});

test('getComplementaryTools, getCreativePrompt, buildDeckOrder, buildBriefStack, and pickStackAppAlternative work properly', () => {
  const partners = getComplementaryTools(REAL_APPS, REAL_APPS[0], 2);
  assert.equal(partners.length, 2);
  for (const partner of partners) {
    assert.notEqual(partner.category, REAL_APPS[0].category);
  }

  const prompt = getCreativePrompt(SAMPLE[0]);
  assert.match(prompt, /NotebookLM/);

  const gems = buildDeckOrder(REAL_APPS, {
    category: 'All',
    noLoginOnly: true,
    mode: 'gems',
    shuffleSeed: 0,
  });
  assert.ok(gems.length > 0);
  assert.notEqual(gems[0].id, REAL_APPS[0].id);

  const brief = CREATIVE_BRIEFS[0];
  const briefKit = buildBriefStack(REAL_APPS, brief, 1);
  assert.equal(briefKit.length, 3);
  assert.equal(new Set(briefKit.map((s) => s.app.id)).size, 3);

  const swap = pickStackAppAlternative(REAL_APPS, PROJECT_STACKS[0].appIds, 0);
  assert.ok(swap);
  assert.equal(PROJECT_STACKS[0].appIds.includes(swap.id), false);
});

