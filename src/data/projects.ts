export interface ProjectMedia {
  src: string;
  caption: string;
  type?: 'image' | 'video';
  poster?: string;
  fit?: 'cover' | 'contain';
}

export interface ProjectItem {
  id: string;
  slug: string;
  index: string;
  wireframeCode: string;
  title: string;
  subtitle?: string;
  category: string;
  year: string;
  role: string;
  stack?: string[];
  cardSummary?: string;
  summary: string;
  deliverables: string[];
  metrics: string;
  coverImage?: string;
  previewVideo?: string;
  liveUrl?: string;
  gallery?: ProjectMedia[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: '01',
    slug: 'beverlyline',
    index: '01',
    wireframeCode: 'p.01',
    title: 'BeverlyLine',
    category: 'Music / Interactive Web',
    year: '2026',
    role: 'Art Direction & Creative Dev',
    summary:
      'Interactive fan-made artist site for Semarang indie-shoegaze quintet BeverlyLine—pairing a full-bleed "WHY YOU SO" video opener, scroll-choreographed photo archive, Soirée Dansante 2027 concert triptych, and tactile merch showcase.',
    deliverables: ['Art Direction', 'Scroll Choreography', 'Interactive Showcase'],
    metrics: '60fps Lenis + GSAP motion · Full-bleed video hero & merch drop',
    liveUrl: 'https://beverly-line.vercel.app/',
    coverImage: '/projects/beverlyline/cover.jpg',
    previewVideo: '/projects/beverlyline/preview.mp4',
    gallery: [
      {
        src: '/projects/beverlyline/preview.mp4',
        poster: '/projects/beverlyline/hero.jpg',
        caption: 'FIG. 01 / FULL SCROLL WALKTHROUGH',
        type: 'video',
      },
      {
        src: '/projects/beverlyline/archive.jpg',
        caption: 'FIG. 02 / BAND ARCHIVE & 3×3 COLLAGE',
        type: 'image',
      },
      {
        src: '/projects/beverlyline/concert.jpg',
        caption: 'FIG. 03 / SOIRÉE DANSANTE 2027 CONCERT',
        type: 'image',
      },
      {
        src: '/projects/beverlyline/merch.jpg',
        caption: 'FIG. 04 / BOX LOGO MERCHANDISE DROP',
        type: 'image',
      },
    ],
  },
  {
    id: '02',
    slug: 'cat-o-cafe',
    index: '02',
    wireframeCode: 'p.02',
    title: "Cat'o Cafe",
    category: 'F&B / Brand Web',
    year: '2026',
    role: 'Web Design & Front-End Dev',
    summary:
      "Playful brand and digital menu website for Balikpapan's cozy cat cafe—combining a curved live-footage hero with real-time open status, hand-illustrated watercolor treats with speech-bubble price tags, a pun-filled two-column menu, and a custom cat-eared footer.",
    deliverables: ['Brand Web Design', 'Illustrated Menu UI', 'Interactive Landing'],
    metrics: 'Custom Batolah display type · Live open-hours badge & full F&B menu',
    liveUrl: 'https://catocafe.vercel.app/',
    coverImage: '/projects/catocafe/hero.jpg',
    previewVideo: '/projects/catocafe/preview.mp4',
    gallery: [
      {
        src: '/projects/catocafe/preview.mp4',
        poster: '/projects/catocafe/hero.jpg',
        caption: 'FIG. 01 / CURVED VIDEO HERO & SCROLL FLOW',
        type: 'video',
      },
      {
        src: '/projects/catocafe/treats.jpg',
        caption: 'FIG. 02 / ILLUSTRATED FAV TREATS',
        type: 'image',
      },
      {
        src: '/projects/catocafe/menu.png',
        caption: 'FIG. 03 / TWO-COLUMN FULL MENU',
        type: 'image',
      },
      {
        src: '/projects/catocafe/footer.png',
        caption: 'FIG. 04 / CAT-EARED PAW-PRINT FOOTER',
        type: 'image',
      },
    ],
  },
  {
    id: '03',
    slug: 'mizuki',
    index: '03',
    wireframeCode: 'p.03',
    title: 'MIZUKI',
    subtitle: 'Scrapbook-style artist site & interactive single drop',
    category: 'Music / Artist Web',
    year: '2026',
    role: 'Design & Development',
    stack: ['React', 'TypeScript', 'Tailwind CSS v4', 'Framer Motion', 'Lenis', 'React Router'],
    liveUrl: 'https://mizukis.vercel.app/',
    summary:
      'An anti-corporate, scrapbook-inspired concept website for Aussie-Japanese indie singer Mizuki. Built from minimal assets by pairing a full-bleed NEW DROP interactive audio Polaroid, a thought-bubble discography collage, and a 3-panel editorial track spread.',
    deliverables: ['Scrapbook Art Direction', 'Interactive Audio Polaroid', '3-Panel Track Spread'],
    metrics:
      'With only a handful of cover photos available, the goal was to drop generic agency grids and let her soft, whimsical mood carry the layout through tactile Polaroids, giant display typography, and short one-shot motion.',
    coverImage: '/projects/mizuki/mizuki-new-drop.jpg',
    gallery: [
      {
        src: '/projects/mizuki/mizuki-new-drop.jpg',
        caption: 'FIG. 01 / NEW DROP HERO & AUDIO POLAROID',
        type: 'image',
      },
      {
        src: '/projects/mizuki/mizuki-bubble.jpg',
        caption: 'FIG. 02 / THOUGHT-BUBBLE DISCOGRAPHY COLLAGE',
        type: 'image',
      },
      {
        src: '/projects/mizuki/mizuki-footer.jpg',
        caption: 'FIG. 03 / NEON PORTRAIT & EDITORIAL FOOTER',
        type: 'image',
      },
      {
        src: '/projects/mizuki/mizuki-track-spread.jpg',
        caption: 'FIG. 04 / 3-PANEL "LIS / TEN / IN" TRACK SPREAD',
        type: 'image',
      },
    ],
  },
  {
    id: '04',
    slug: 'roberto-vaquero',
    index: '04',
    wireframeCode: 'p.04',
    title: 'Roberto Vaquero',
    subtitle: 'Editorial single-release site for "Out of the Blue"',
    category: 'Music / Artist Web',
    year: '2026',
    role: 'Web Design & Frontend Development',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Lenis'],
    cardSummary:
      'A custom editorial music release site designed for indie musician Roberto Vaquero, translating his sound into a clean, motion-driven web experience.',
    summary:
      "Built from a direct request by the artist's father, this single-release site gives Roberto Vaquero a dedicated digital space beyond standard streaming links. Designed with an editorial layout, smooth scrolling, and subtle motion choreography to match the mood of the track.",
    deliverables: ['Editorial Web Design', 'Motion Choreography', 'Single-Release Showcase'],
    metrics:
      'Commissioned single-release showcase for "Out of the Blue" featuring a cobalt-framed hero with interactive streaming overlay, radiating starburst manifesto, 3×3 documentary photo grid, and monumental serif footer.',
    liveUrl: 'https://roberto-vaquero.vercel.app/',
    coverImage: '/assets/aistudio/image_5d5e085d.png',
    previewVideo: '/assets/aistudio/roberto_vaquero_324a5ca0.mp4',
    gallery: [
      {
        src: '/assets/aistudio/roberto_vaquero_324a5ca0.mp4',
        poster: '/assets/aistudio/image_5d5e085d.png',
        caption: 'FIG. 01 / FULL SCROLL WALKTHROUGH',
        type: 'video',
      },
      {
        src: '/assets/aistudio/image_3e57b635.png',
        caption: 'FIG. 02 / EDITORIAL MANIFESTO & STARBURST',
        type: 'image',
        fit: 'contain',
      },
      {
        src: '/assets/aistudio/image_c327a02e.png',
        caption: 'FIG. 03 / 3×3 DOCUMENTARY PHOTO COLLAGE',
        type: 'image',
      },
      {
        src: '/assets/aistudio/image_f495235d.png',
        caption: 'FIG. 04 / MONUMENTAL SERIF FOOTER & LINKS',
        type: 'image',
        fit: 'contain',
      },
    ],
  },
  {
    id: '05',
    slug: 'rekabags',
    index: '05',
    wireframeCode: 'p.05',
    title: 'Rekabags',
    subtitle: 'Editorial digital catalog & lookbook storefront',
    category: 'E-Commerce / Lookbook',
    year: '2026',
    role: 'Web Design & Frontend Development',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    cardSummary:
      'A minimalist, editorial-style digital catalog and storefront concept designed to bridge brand storytelling with direct marketplace shopping.',
    summary:
      'Designed as a clean alternative to cluttered online stores, Rekabags treats product browsing like a lookbook. Built with a focus on typography, breathing room, and smooth interactions that guide visitors straight from product discovery to checkout or marketplace links.',
    deliverables: ['Editorial Catalog UI', 'Storefront Concept', 'Motion & Filtering'],
    metrics:
      'Lookbook-driven storefront pairing full-bleed campaign photography, filterable silhouette catalog, seasonal capsule banners, and direct marketplace handoff.',
    liveUrl: 'https://rekabags-dsite.vercel.app/',
    coverImage: '/assets/aistudio/image_25ed1004.png',
    previewVideo: '/assets/aistudio/relabags_120d174e.mp4',
    gallery: [
      {
        src: '/assets/aistudio/relabags_120d174e.mp4',
        poster: '/assets/aistudio/image_25ed1004.png',
        caption: 'FIG. 01 / FULL STOREFRONT WALKTHROUGH',
        type: 'video',
      },
      {
        src: '/assets/aistudio/image_f5e5563a.png',
        caption: 'FIG. 02 / HIGHLIGHT PRODUCTS LOOKBOOK',
        type: 'image',
      },
      {
        src: '/assets/aistudio/image_3f789e0d.png',
        caption: 'FIG. 03 / SEASONAL COLLECTION BENTO',
        type: 'image',
      },
      {
        src: '/assets/aistudio/image_cdd5ef5f.png',
        caption: 'FIG. 04 / ATELIER MANIFESTO & STORYTELLING',
        type: 'image',
      },
    ],
  },
];

export function getProjectBySlug(
  slug: string | undefined,
  projects: readonly ProjectItem[] = PROJECTS,
): ProjectItem | undefined {
  if (!slug) return undefined;
  return projects.find((project) => project.slug === slug);
}

export function getProjectCardSummary(project: ProjectItem): string {
  return project.cardSummary ?? project.summary;
}

export function getRelatedProjects(
  current: ProjectItem,
  count = 3,
  projects: readonly ProjectItem[] = PROJECTS,
): ProjectItem[] {
  const others = projects.filter((project) => project.slug !== current.slug);
  if (others.length === 0) {
    return Array.from({ length: count }, () => current);
  }
  return Array.from({ length: count }, (_, idx) => others[idx % others.length]);
}

