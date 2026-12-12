import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PROJECTS,
  getProjectBySlug,
  getProjectCardSummary,
  getRelatedProjects,
} from '../src/data/projects';

test('catalog includes Roberto Vaquero with exact requested copy, role, stack, and media', () => {
  const roberto = getProjectBySlug('roberto-vaquero');
  assert.ok(roberto, 'Expected roberto-vaquero project to exist');
  assert.equal(roberto.title, 'Roberto Vaquero');
  assert.equal(roberto.wireframeCode, 'p.04');
  assert.equal(roberto.role, 'Web Design & Frontend Development');
  assert.deepEqual(roberto.stack, [
    'React',
    'TypeScript',
    'Tailwind CSS',
    'Framer Motion',
    'Lenis',
  ]);
  assert.equal(
    getProjectCardSummary(roberto),
    'A custom editorial music release site designed for indie musician Roberto Vaquero, translating his sound into a clean, motion-driven web experience.',
  );
  assert.equal(
    roberto.summary,
    "Built from a direct request by the artist's father, this single-release site gives Roberto Vaquero a dedicated digital space beyond standard streaming links. Designed with an editorial layout, smooth scrolling, and subtle motion choreography to match the mood of the track.",
  );
  assert.equal(roberto.coverImage, '/assets/aistudio/image_5d5e085d.png');
  assert.equal(roberto.previewVideo, '/assets/aistudio/roberto_vaquero_324a5ca0.mp4');
  assert.equal(roberto.gallery?.length, 4);
  assert.equal(roberto.gallery?.[0].type, 'video');
  assert.equal(roberto.gallery?.[0].poster, '/assets/aistudio/image_5d5e085d.png');
  assert.deepEqual(
    roberto.gallery?.map((item) => item.src),
    [
      '/assets/aistudio/roberto_vaquero_324a5ca0.mp4',
      '/assets/aistudio/image_3e57b635.png',
      '/assets/aistudio/image_c327a02e.png',
      '/assets/aistudio/image_f495235d.png',
    ],
  );
});

test('all projects have unique slugs, ids, 4-item 2x2 galleries, and fallback card summaries', () => {
  const slugs = new Set(PROJECTS.map((p) => p.slug));
  const ids = new Set(PROJECTS.map((p) => p.id));
  assert.equal(slugs.size, PROJECTS.length);
  assert.equal(ids.size, PROJECTS.length);

  for (const project of PROJECTS) {
    assert.ok(getProjectCardSummary(project).length > 20);
    assert.equal(project.gallery?.length, 4);
  }
});

test('catalog includes Rekabags with exact requested copy, role, stack, and 2x2 video-first gallery', () => {
  const rekabags = getProjectBySlug('rekabags');
  assert.ok(rekabags, 'Expected rekabags project to exist');
  assert.equal(rekabags.title, 'Rekabags');
  assert.equal(rekabags.wireframeCode, 'p.05');
  assert.equal(rekabags.role, 'Web Design & Frontend Development');
  assert.deepEqual(rekabags.stack, [
    'React',
    'TypeScript',
    'Tailwind CSS',
    'Framer Motion',
  ]);
  assert.equal(
    getProjectCardSummary(rekabags),
    'A minimalist, editorial-style digital catalog and storefront concept designed to bridge brand storytelling with direct marketplace shopping.',
  );
  assert.equal(
    rekabags.summary,
    'Designed as a clean alternative to cluttered online stores, Rekabags treats product browsing like a lookbook. Built with a focus on typography, breathing room, and smooth interactions that guide visitors straight from product discovery to checkout or marketplace links.',
  );
  assert.equal(rekabags.coverImage, '/assets/aistudio/image_25ed1004.png');
  assert.equal(rekabags.previewVideo, '/assets/aistudio/relabags_120d174e.mp4');
  assert.equal(rekabags.gallery?.length, 4);
  assert.equal(rekabags.gallery?.[0].type, 'video');
  assert.equal(rekabags.gallery?.[0].poster, '/assets/aistudio/image_25ed1004.png');
  assert.deepEqual(
    rekabags.gallery?.map((item) => item.src),
    [
      '/assets/aistudio/relabags_120d174e.mp4',
      '/assets/aistudio/image_f5e5563a.png',
      '/assets/aistudio/image_3f789e0d.png',
      '/assets/aistudio/image_cdd5ef5f.png',
    ],
  );
});

test('all five projects have their exact live Vercel URLs configured', () => {
  assert.deepEqual(
    Object.fromEntries(PROJECTS.map((p) => [p.slug, p.liveUrl])),
    {
      beverlyline: 'https://beverly-line.vercel.app/',
      'cat-o-cafe': 'https://catocafe.vercel.app/',
      mizuki: 'https://mizukis.vercel.app/',
      'roberto-vaquero': 'https://roberto-vaquero.vercel.app/',
      rekabags: 'https://rekabags-dsite.vercel.app/',
    },
  );
});

test('getRelatedProjects returns 3 unique non-current projects when 4+ projects exist', () => {
  const roberto = getProjectBySlug('roberto-vaquero');
  assert.ok(roberto);
  const related = getRelatedProjects(roberto, 3);
  assert.equal(related.length, 3);
  assert.equal(new Set(related.map((p) => p.slug)).size, 3);
  assert.ok(!related.some((p) => p.slug === roberto.slug));
});
