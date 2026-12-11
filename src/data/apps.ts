import { SITE } from '../config';

export interface AppFeature {
  title: string;
  description: string;
}

/** a third-party service named in the auto-generated privacy policy */
export interface AppProcessor {
  name: string;
  purpose: string;
}

export interface AppLegal {
  /** "Last updated" date shown on both legal pages, e.g. "2026-12-11" */
  updated?: string;
  /** third-party processors listed in the privacy policy */
  processors?: AppProcessor[];
  /** extra bullets appended to the privacy policy's "Data we collect" */
  collects?: string[];
  /** governing law named in the terms (defaults to "Bangladesh") */
  governingLaw?: string;
}

export interface App {
  name: string;
  /** one or two sentences — shown on the card */
  description: string;
  /** where to send people — an external URL, an internal path like "/tools/jest-error-viewer/", or a mailto */
  url: string;
  /** optional screenshot — drop the file in public/images/apps/ and reference it as "/images/apps/<file>" */
  image?: string;
  /** multiple screenshots for the landing-page gallery; the first doubles as the card image */
  images?: string[];
  /** URL segment for the dedicated pages; defaults to the name kebab-cased ("MyDokan" → "mydokan") */
  slug?: string;
  /** generate /apps/<slug>/ with privacy-policy and tos pages; without it the /apps grid links straight to `url` */
  dedicatedPage?: boolean;
  /** hero line on the landing page */
  tagline?: string;
  /** status chip, e.g. "Live" */
  status?: string;
  /** platform chips, e.g. ["Android"] */
  platforms?: string[];
  /** "About" paragraphs on the landing page */
  about?: string[];
  /** "Highlights" feature grid on the landing page */
  features?: AppFeature[];
  /** CTA buttons on the landing page; defaults to one button built from `url` */
  links?: { label: string; url: string }[];
  /** per-app overrides for the auto-generated privacy policy and terms —
   *  or drop full documents at src/data/legal/<slug>/{privacy-policy,terms-of-service}.md */
  legal?: AppLegal;
}

/** the URL segment for an app's dedicated pages — one source of truth for every route */
export function getAppSlug(app: App): string {
  return (
    app.slug ??
    app.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
  );
}

/**
 * The single file to edit when apps change:
 * - every entry appears on the /apps grid;
 * - entries with `dedicatedPage: true` additionally get /apps/<slug>/,
 *   /apps/<slug>/privacy-policy/ and /apps/<slug>/tos/ — generated for you,
 *   personalized with the app name and contact email below.
 * Screenshots are optional: without one the card shows a monogram tile.
 */
export const apps: App[] = [
  {
    name: 'Cool Couple',
    dedicatedPage: true,
    description:
      'A private, end-to-end encrypted space for married couples — chat, memories, letters and gentle daily rituals, built for two.',
    url: `mailto:${SITE.email}?subject=Cool%20Couple`,
    images: [
      '/images/apps/cool-couple/01-hero.png',
      '/images/apps/cool-couple/02-chat.png',
      '/images/apps/cool-couple/03-us-hub.png',
      '/images/apps/cool-couple/04-letters.png',
      '/images/apps/cool-couple/05-memories.png',
      '/images/apps/cool-couple/06-pulse.png',
    ],
    tagline:
      'A safe and special space for the special relationship — your private world, for two.',
    status: 'Live',
    platforms: ['Android'],
    about: [
      'Cool Couple is a private space for married couples: one place to talk, share and remember — without anyone else in the room. Chat with voice notes and photos, 24-hour stories, a shared memories album, handwritten-style letters and gentle daily rituals.',
      'Built privacy-first: every shared word, photo and voice note is end-to-end encrypted, the server is a courier that forgets, and the app works offline — your device is the archive. Distributed privately; email me if you would like to try it.',
    ],
    features: [
      {
        title: 'Private by design',
        description:
          'End-to-end encryption (X25519 + AES-256-GCM) for everything the couple shares, with one-time pairing via QR code and a safety code you compare out loud.',
      },
      {
        title: 'Chat, stories & memories',
        description:
          'Text, voice notes and photos with reactions and drafts; 24-hour stories; and a month-spined memories album that keeps it all.',
      },
      {
        title: 'Rituals & keepsakes',
        description:
          'A Daily Question that reveals only when you both answer, handwritten-style Letters with timed delivery, a shared calendar and reminders.',
      },
      {
        title: 'The Pulse',
        description:
          'The small things you do most days — morning coffee together — tracked as a shared rhythm that stays strong, and never dies when days are missed.',
      },
    ],
    links: [{ label: 'Ask about Cool Couple', url: `mailto:${SITE.email}?subject=Cool%20Couple` }],
    legal: {
      updated: '2026-12-11',
      processors: [
        {
          name: 'Supabase',
          purpose: 'authentication and ephemeral message relay — content stays end-to-end encrypted',
        },
        { name: 'Google Firebase', purpose: 'content-free push notifications ("knocks")' },
      ],
      collects: [
        'Content you share with your partner — messages, photos, voice notes, letters and memories — end-to-end encrypted on your device before it leaves it.',
        'An email address for your account, used only for sign-in and pairing.',
      ],
    },
  },
  {
    name: 'Zikr',
    dedicatedPage: true,
    description:
      'An Islamic dhikr practice tracker — customizable zikr lists, routines for set times, and goals with progress — built as a calm, installable web app.',
    url: 'https://zikr.shafi.me',
    images: [
      '/images/apps/zikr/home.png',
      '/images/apps/zikr/tasbeeh.png',
      '/images/apps/zikr/progress.png',
      '/images/apps/zikr/welcome.png',
    ],
    tagline: 'A sanctuary for your spiritual practice — track your dhikr with simplicity and focus.',
    status: 'Live',
    platforms: ['Web', 'PWA'],
    about: [
      'Zikr is a quiet place for daily remembrance. It keeps your practice organized: a library of adhkar with Arabic, transliteration and translation, routines that come up at the right times, and a full-screen tasbeeh counter that stays out of your way.',
      'It is an installable web app — add it to your home screen and it behaves like a native app, with your practice data kept on your device.',
    ],
    features: [
      {
        title: 'Zikr library',
        description:
          'A curated library of adhkar — SubhanAllah, Alhamdulillah, Ayat al-Kursi, Salawat and more — with Arabic, transliteration and translation, plus your own custom lists.',
      },
      {
        title: 'Routines & after-salah adhkar',
        description:
          'Adhkar to follow at set times, including the after-salah set (Ayat al-Kursi · 33 · 33 · 34 · istighfar) from each prayer until the next.',
      },
      {
        title: 'Tasbeeh counter',
        description: 'A focused full-screen counter with a large tap target and a target count for every zikr.',
      },
      {
        title: 'Plans & progress',
        description: 'Build your daily practice one day at a time — personalized plans, streaks and weekly progress.',
      },
    ],
    links: [{ label: 'Open Zikr', url: 'https://zikr.shafi.me' }],
    legal: {
      updated: '2026-12-11',
      collects: [
        'Practice data you enter — dhikr counts, routines and plans — which is stored locally on your device.',
      ],
    },
  },
  {
    name: 'Pulse',
    dedicatedPage: true,
    description:
      'An offline-first exercise plan app — build workout plans, run guided sessions with voice announcements, and track your weekly rhythm. Installable PWA.',
    url: 'https://pulse.shafi100.workers.dev',
    images: [
      '/images/apps/pulse/01-home.png',
      '/images/apps/pulse/02-workout.png',
      '/images/apps/pulse/03-editor.png',
      '/images/apps/pulse/04-settings.png',
    ],
    tagline:
      'Your workout plans, offline-first — build a plan, press start, and follow along stage by stage.',
    status: 'Live',
    platforms: ['Web', 'PWA'],
    about: [
      'Pulse is a small, focused exercise app: plan your workouts as a sequence of timed stages, then run a session that walks you through each move with a countdown, rest breaks and optional voice announcements. HIIT, Strength and Yoga starter plans come built in — or build your own from scratch.',
      'It works offline and installs to your home screen. Plans, history and settings live on your device, with plan import/export for moving between browsers. It is open source — the code is on GitHub.',
    ],
    features: [
      {
        title: 'Plans & starter library',
        description:
          'Starter HIIT, strength and yoga plans, plus a plan builder: name it, pick the workout type, set rest between stages and drag stages into order — or start from a template.',
      },
      {
        title: 'Guided sessions',
        description:
          'A stage-by-stage player with a big countdown ring, rest screens that dim to give your eyes a break, and skip / previous controls.',
      },
      {
        title: 'Voice guidance',
        description:
          'Spoken stage names, start/stop cues, rest announcements and a 3-2-1 countdown — with a choice of voices, speech rate and volume.',
      },
      {
        title: 'Weekly rhythm',
        description:
          'Set a weekly workout goal and see workouts, minutes and day streaks at a glance — all offline, all on your device.',
      },
    ],
    links: [
      { label: 'Open Pulse', url: 'https://pulse.shafi100.workers.dev' },
      { label: 'Source on GitHub', url: 'https://github.com/shafi-/gym' },
    ],
    legal: {
      updated: '2026-12-11',
      collects: [
        'Workout plans, history and settings you create, which are stored locally in your browser.',
      ],
    },
  },
  {
    name: 'MyDokan',
    dedicatedPage: true,
    description:
      'A Flutter/Android product I own end to end — from user conversations to code, deployment, support and marketing. Distributed privately.',
    url: `mailto:${SITE.email}?subject=MyDokan%20access`,
    tagline:
      'A Flutter/Android product built and operated end to end by a single person — from user conversations to code, deployment, support and marketing.',
    status: 'Live',
    platforms: ['Android'],
    about: [
      'MyDokan is a product where I operate as CEO / Chief of Everything, owning the complete product lifecycle: talking directly with users, identifying problems and opportunities, planning and prioritizing features, designing and implementing solutions, and running the day-to-day operation.',
      'It is built with Flutter and Dart on Android, backed by Supabase for authentication and data, and is distributed privately — if you would like a walkthrough or access, just ask.',
    ],
    features: [
      {
        title: 'Owned end to end',
        description:
          'Product discovery, architecture, development, deployment, support and marketing — the whole loop, run by one person.',
      },
      {
        title: 'Modern stack',
        description: 'Flutter and Dart on Android, with Supabase handling authentication, data and hosting.',
      },
      {
        title: 'Distributed privately',
        description: 'Access is granted individually. Email me for a walkthrough or an invite.',
      },
    ],
    links: [{ label: 'Request access', url: `mailto:${SITE.email}?subject=MyDokan%20access` }],
    legal: {
      updated: '2026-12-11',
      processors: [{ name: 'Supabase', purpose: 'authentication, data storage and hosting' }],
    },
  },
  {
    name: 'Jest Error Viewer',
    description:
      'A web tool that turns Jest failure output into a readable, filterable view — no more squinting at walls of red terminal text.',
    url: '/tools/jest-error-viewer/',
  },
];
