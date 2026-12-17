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
  /** optional card-only image (e.g. a 16:9 crop); defaults to the first screenshot */
  cardImage?: string;
  /** optional app icon for the landing-page hero; falls back to a monogram tile */
  icon?: string;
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

/** status chip colours, shared by the /apps grid and each app's landing page */
export const statusStyles: Record<string, string> = {
  Live: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300',
  'In development': 'bg-accent-100 text-accent-800 dark:bg-accent-900/50 dark:text-accent-300',
  'Coming soon': 'bg-zinc-200/70 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400',
};

/** fallback for an unlisted status */
export const statusStyleFallback = 'bg-zinc-200/70 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400';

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
      'A safe, special space for your relationship — a private world for two.',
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
          'End-to-end encryption (X25519 + AES-256-GCM) for everything the couple shares, with one-time pairing via QR code, a safety code you compare out loud, and an optional encrypted backup to a hidden folder in your own Google Drive.',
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
          'The small things you do most days — morning coffee together — tracked as a shared rhythm that stays strong, even when life gets in the way.',
      },
    ],
    links: [{ label: 'Ask about Cool Couple', url: `mailto:${SITE.email}?subject=Cool%20Couple` }],
    legal: {
      updated: '2026-12-16',
      processors: [
        {
          name: 'Supabase',
          purpose:
            'authentication, ephemeral encrypted relay and private storage — content stays end-to-end encrypted',
        },
        { name: 'Google Firebase', purpose: 'Crashlytics crash reports and content-free push notifications ("knocks")' },
        { name: 'Google Drive', purpose: 'optional encrypted backup into a hidden app-data folder on your own Drive' },
        { name: 'Google Play', purpose: 'app distribution' },
      ],
      collects: [
        'Content you share with your partner — messages, photos, voice notes, letters and memories — end-to-end encrypted on your device before it leaves it.',
        'An email address for your account, used only for sign-in and pairing.',
      ],
    },
  },
  {
    name: 'Syncro',
    dedicatedPage: true,
    description:
      'An offline-first, context-aware reminder app — it fires only when your place, time and calendar conditions all match. Private by design, no account.',
    url: `mailto:${SITE.email}?subject=Syncro`,
    cardImage: '/images/apps/syncro/card.png',
    images: [
      '/images/apps/syncro/01-home.png',
      '/images/apps/syncro/02-composer.png',
      '/images/apps/syncro/03-place-picker.png',
      '/images/apps/syncro/04-settings.png',
    ],
    tagline:
      'Not at 3 PM. Not at your office. Only when you can act — Syncro fires when every part of your reminder is actually true.',
    status: 'Live',
    platforms: ['Android'],
    about: [
      'Syncro is a context-aware reminder app: it fires only when every part of your reminder is actually true — you are at Walmart AND the time window is open — instead of buzzing you at your desk at 3 PM. Combine places, recurring time windows and calendar free/busy — OR within a group, AND across groups.',
      'It is private by design: reminders and places live on your phone in an encrypted database, location never leaves the device, and there is no account, no ads and no trackers. The free version keeps up to 5 places and 5 active reminders; Premium (unlimited places, sync, call triggers) is coming soon. v1.0 is out — Play listing coming soon, ask for a build.',
    ],
    features: [
      {
        title: 'Context-aware triggers',
        description:
          'Places, time windows and calendar availability must all match before a reminder fires. OR within a group, AND across groups — done properly.',
      },
      {
        title: 'Natural-language entry',
        description:
          'Type "Remind me to buy milk when I leave work tomorrow at 5" and Syncro builds the reminder — title, place, time and all.',
      },
      {
        title: 'Map-based place picker',
        description:
          'Pick places on an OpenStreetMap map with a live geofence radius preview — from relaxed (fires while driving past) to strict.',
      },
      {
        title: 'Calendar-aware',
        description:
          'Free/busy conditions act as another trigger group — reminders wait out meetings and fire when you are actually free.',
      },
      {
        title: 'Contextual snooze',
        description:
          'Snooze until you get somewhere — “remind me when I get home” — or for a set time. History keeps every past reminder one tap away.',
      },
      {
        title: 'Trust dashboard',
        description:
          'See which saved places are armed, which geofence registrations are failing and why, and control the re-fire cadence yourself.',
      },
      {
        title: 'Reusable templates',
        description:
          'Save places, recurring time windows and whole reminder templates for one-tap creation next time.',
      },
      {
        title: 'Private by design',
        description:
          'SQLCipher-encrypted local database with hardware-backed keys, no account, no ads, no trackers. Optional diagnostics are local, inspectable and off by default.',
      },
    ],
    links: [{ label: 'Ask about Syncro', url: `mailto:${SITE.email}?subject=Syncro` }],
    legal: {
      updated: '2026-12-11',
    },
  },
  {
    name: 'Zikr',
    dedicatedPage: true,
    description:
      'An Islamic dhikr practice tracker — custom adhkar lists, routines for set times, and plans with streaks and weekly progress — built as a calm, installable web app.',
    url: 'https://zikr.shafi.me',
    cardImage: '/images/apps/zikr/card.png',
    images: [
      '/images/apps/zikr/welcome.png',
      '/images/apps/zikr/home.png',
      '/images/apps/zikr/tasbeeh.png',
      '/images/apps/zikr/progress.png',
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
      'An offline-first exercise plan app — build workout plans, run guided sessions with voice announcements, and track your weekly rhythm. Free and open source.',
    url: 'https://pulse.shafi100.workers.dev',
    cardImage: '/images/apps/pulse/card.png',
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
    name: 'Ledger',
    dedicatedPage: true,
    description:
      'A personal transactions tracker — money and goods you lend or borrow with each person, partial repayments, return dates and a full history.',
    url: 'https://ledger.shafi.me',
    cardImage: '/images/apps/ledger/card.png',
    images: [
      '/images/apps/ledger/01-hero.png',
      '/images/apps/ledger/02-features.png',
      '/images/apps/ledger/03-pricing.png',
      '/images/apps/ledger/04-register.png',
    ],
    tagline: 'Never forget who owes what — track what you lend and borrow with each person, in one place.',
    status: 'Live',
    platforms: ['Web', 'PWA'],
    about: [
      'Ledger is a personal transactions tracker: every money or goods exchange you have with each person lives in one place — people, entries, partial returns and reminders, with an optional return-by date. Cash in any currency, or items like books and tools with quantities.',
      'Every record is scoped to your account at the database level (row-level security) — even platform administrators have no read access to your ledger. Free to use, installable as a web app, and available in English and Bengali.',
    ],
    features: [
      {
        title: 'One place per person',
        description:
          'Add the people you transact with — name, phone, notes — and keep every entry with the full history for each person.',
      },
      {
        title: 'Money & goods',
        description: 'Track cash in any currency, or items — books, tools, appliances — with quantities.',
      },
      {
        title: 'Return dates & partial returns',
        description:
          'Set an optional return-by date; overdue entries are flagged automatically. Record partial returns — got 400 of 1,000 back? — and see exactly what remains.',
      },
      {
        title: 'One-tap reminders',
        description:
          'Pro sends polite WhatsApp or SMS reminders through your own phone with one tap, and keeps a reminder history per entry.',
      },
    ],
    links: [{ label: 'Open Ledger', url: 'https://ledger.shafi.me' }],
    legal: {},
  },
  {
    name: 'Efficient BCS Prostuti',
    slug: 'bcs-prostuti',
    dedicatedPage: true,
    description:
      'BCS preliminary preparation in Bangla — subject and chapter-wise MCQ practice, explanations and performance analytics, with no ads.',
    url: `mailto:${SITE.email}?subject=Efficient%20BCS%20Prostuti`,
    icon: '/images/apps/bcs-prostuti/icon.png',
    cardImage: '/images/apps/bcs-prostuti/card.png',
    images: [
      '/images/apps/bcs-prostuti/01-home.png',
      '/images/apps/bcs-prostuti/02-practice.png',
      '/images/apps/bcs-prostuti/04-quiz-intro.png',
      '/images/apps/bcs-prostuti/05-quiz-play.png',
      '/images/apps/bcs-prostuti/06-result.png',
      '/images/apps/bcs-prostuti/07-review.png',
      '/images/apps/bcs-prostuti/08-performance.png',
    ],
    tagline:
      'The full BCS preliminary journey in one app — practice by subject and chapter, learn from every explanation, and watch your weak areas turn into strengths.',
    status: 'In development',
    platforms: ['Android'],
    about: [
      'Efficient BCS Prostuti is a Bangla-first preparation app for the Bangladesh Civil Service exam. Practice MCQs by subject and chapter, review the reasoning behind every answer, and let your accuracy, timing and chapter-level progress build up into a clear picture of where you stand.',
      'Build your own quiz from any subject, chapter and question count, or follow the recommended order. The app also keeps the full preliminary syllabus and a recommended book list, along with notices and scheduled tests from your coaching centre.',
      'There are no ads or tracking SDKs. Sign in to keep your progress, and delete your account at any time in the app or by email. It is an independent study aid — not affiliated with the Bangladesh Public Service Commission (BPSC).',
    ],
    features: [
      {
        title: 'Subject & chapter practice',
        description:
          'Work through English, English literature, mathematics, general science, Bangladesh affairs, international affairs, geography, computer & IT, and mental ability — chapter by chapter.',
      },
      {
        title: 'Custom quizzes',
        description:
          'Choose a subject, chapters and question count to build a practice set that fits the time you have.',
      },
      {
        title: 'Answer explanations',
        description:
          'Review every question with the reasoning — why the right answer is right and where the wrong options go wrong.',
      },
      {
        title: 'Performance analytics',
        description:
          'Accuracy, time per question, weak subjects and chapter-level progress, tracked across every session.',
      },
      {
        title: 'Syllabus & books',
        description:
          'The complete preliminary syllabus, chapter topics and a recommended reading list in one place.',
      },
      {
        title: 'Tests & notices',
        description:
          'Scheduled and model tests where your coaching centre runs them, plus notices with read receipts.',
      },
    ],
    links: [{ label: 'Ask about BCS Prostuti', url: `mailto:${SITE.email}?subject=Efficient%20BCS%20Prostuti` }],
    legal: { updated: '2026-12-15' },
  },
  {
    name: 'Efficient HSC Prostuti',
    slug: 'hsc-prostuti',
    dedicatedPage: true,
    description:
      'HSC (classes 11–12) preparation in Bangla — subject and chapter-wise MCQ practice, explanations and performance analytics, with no ads.',
    url: `mailto:${SITE.email}?subject=Efficient%20HSC%20Prostuti`,
    icon: '/images/apps/hsc-prostuti/icon.png',
    cardImage: '/images/apps/hsc-prostuti/card.png',
    images: [
      '/images/apps/hsc-prostuti/01-home.png',
      '/images/apps/hsc-prostuti/02-practice.png',
      '/images/apps/hsc-prostuti/04-quiz-intro.png',
      '/images/apps/hsc-prostuti/05-quiz-play.png',
      '/images/apps/hsc-prostuti/06-result.png',
      '/images/apps/hsc-prostuti/07-review.png',
      '/images/apps/hsc-prostuti/08-performance.png',
    ],
    tagline:
      'From subject-wise practice to fixing weak chapters — the whole HSC preparation journey in one app.',
    status: 'In development',
    platforms: ['Android'],
    about: [
      'Efficient HSC Prostuti is a Bangla-first preparation app for the HSC (classes 11–12) exams. Practice MCQs by subject and chapter, review the reasoning behind every answer, and let your accuracy, timing and chapter-level progress build up into a clear picture of where you stand.',
      'Build your own quiz from any subject, chapter and question count — Bangla 2nd Paper, ICT, Physics (both papers) and Biology (both papers). Chapter-level results show which chapters need another pass, so revision time goes where it matters.',
      'There are no ads or tracking SDKs. Sign in to keep your progress, and delete your account at any time in the app or by email. It is an independent study aid — not affiliated with the NCTB, the Ministry of Education, or any education board.',
    ],
    features: [
      {
        title: 'Subject & chapter practice',
        description:
          'Work through Bangla 2nd Paper, ICT, Physics (both papers) and Biology (both papers) — chapter by chapter.',
      },
      {
        title: 'Custom quizzes',
        description:
          'Choose a subject, chapters and question count to build a practice set that fits the time you have.',
      },
      {
        title: 'Answer explanations',
        description:
          'Review every question with the reasoning — why the right answer is right and where the wrong options go wrong.',
      },
      {
        title: 'Performance analytics',
        description:
          'Accuracy, time per question, weak subjects and chapter-level progress, tracked across every session.',
      },
      {
        title: 'Chapter-level results',
        description:
          'See which chapters are weakest and which are solid, at a glance, and revise the ones that need it.',
      },
      {
        title: 'No ads',
        description:
          'No advertising or third-party tracking SDKs, and no ad ID, location or contact permissions.',
      },
    ],
    links: [{ label: 'Ask about HSC Prostuti', url: `mailto:${SITE.email}?subject=Efficient%20HSC%20Prostuti` }],
    legal: { updated: '2026-12-16' },
  },
  {
    name: 'MyDokan',
    dedicatedPage: true,
    description:
      'An offline-first POS and inventory app for small shops — billing, stock, customer dues and daily expenses, synced when you are back online.',
    url: `mailto:${SITE.email}?subject=MyDokan%20access`,
    icon: '/images/apps/mydokan/icon.png',
    cardImage: '/images/apps/mydokan/card.png',
    images: [
      '/images/apps/mydokan/01-sell.png',
      '/images/apps/mydokan/02-cart.png',
      '/images/apps/mydokan/03-payment.png',
    ],
    tagline:
      'Run your shop with or without the internet — billing, stock, dues and expenses in one offline-first app.',
    status: 'Live',
    platforms: ['Android'],
    about: [
      'MyDokan is an offline-first point-of-sale and inventory app for small retail shops, pharmacies and wholesalers. Ring up a sale in seconds, track stock with low-stock alerts, record customer dues (baki), log daily expenses and see how the day actually went — all without a connection.',
      'Sync happens automatically when the internet returns, so the shop keeps running on one phone and still reaches the cloud. Products support English and Bangla names, and owners and sales staff work from the same store with role-based access.',
      'I own the whole product: talking to shopkeepers, deciding what to build, designing and shipping it in Flutter/Dart on Android with Supabase behind it. It is distributed privately — ask if you would like a walkthrough or access.',
    ],
    features: [
      {
        title: 'Fast point of sale',
        description:
          'Search by name, code or barcode, adjust price and discount, take cash or bKash, and share a clean receipt. Unfinished sales stay as drafts.',
      },
      {
        title: 'Inventory & low stock',
        description:
          'Track products with purchase and selling prices, stock in, low-stock thresholds and out-of-stock filters — with stock history and soft-delete recovery.',
      },
      {
        title: 'Customer dues (baki)',
        description:
          'See every customer’s balance and purchase history, and record full or partial due collections in a tap.',
      },
      {
        title: 'Expenses & reports',
        description:
          'Log daily expenses, suppliers and returns, then review daily and monthly sales, profit and your best-selling items.',
      },
      {
        title: 'Offline-first sync',
        description:
          'Everything works on-device first; changes sync to the cloud whenever a connection returns, with export/import backups in Settings.',
      },
      {
        title: 'Owned end to end',
        description:
          'Product discovery, design, Flutter development, deployment, support and marketing — the whole loop, run by one person.',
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
      'Paste a Jest assertion error and get expected vs. received parsed, pretty-printed and diffed — no more squinting at a wall of red terminal text.',
    url: '/tools/jest-error-viewer/',
    cardImage: '/images/apps/jest-error-viewer/card.png',
    status: 'Live',
    platforms: ['Web'],
  },
];
