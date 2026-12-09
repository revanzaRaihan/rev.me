export interface ProjectMedia {
  src: string;
  caption: string;
  type?: 'image' | 'video';
  poster?: string;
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
  summary: string;
  deliverables: string[];
  metrics: string;
  coverImage?: string;
  previewVideo?: string;
  primaryVideo?: ProjectMedia;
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
    liveUrl: '[INSERT YOUR VERCEL LINK HERE]',
    summary:
      'An anti-corporate, scrapbook-inspired concept website for Aussie-Japanese indie singer Mizuki. Built from minimal assets by pairing a full-bleed NEW DROP interactive audio Polaroid, a thought-bubble discography collage, and a 3-panel editorial track spread.',
    deliverables: ['Scrapbook Art Direction', 'Interactive Audio Polaroid', '3-Panel Track Spread'],
    metrics:
      'With only a handful of cover photos available, the goal was to drop generic agency grids and let her soft, whimsical mood carry the layout through tactile Polaroids, giant display typography, and short one-shot motion.',
    coverImage: '/projects/mizuki/mizuki-new-drop.jpg',
    previewVideo: '/projects/mizuki/mizuki-walkthrough.mp4',
    primaryVideo: {
      src: '/projects/mizuki/mizuki-walkthrough.mp4',
      poster: '/projects/mizuki/mizuki-new-drop.jpg',
      caption:
        'Live walkthrough — interactive audio Polaroid, thought-bubble discography, and shared layoutId track morph',
      type: 'video',
    },
    gallery: [
      {
        src: '/projects/mizuki/mizuki-new-drop.jpg',
        caption: '01 / NEW DROP hero & flippable waveform audio card',
        type: 'image',
      },
      {
        src: '/projects/mizuki/mizuki-bubble.jpg',
        caption: '02 / Thought-bubble discography collage',
        type: 'image',
      },
      {
        src: '/projects/mizuki/mizuki-footer.jpg',
        caption: '03 / Neon portrait & double-stacked editorial footer',
        type: 'image',
      },
      {
        src: '/projects/mizuki/mizuki-track-spread.jpg',
        caption: '04 / 3-panel "LIS / TEN / IN" streaming spread',
        type: 'image',
      },
    ],
  },
];
