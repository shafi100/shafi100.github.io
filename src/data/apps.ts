export interface App {
  name: string;
  /** one or two sentences — shown on the card */
  description: string;
  /** where to send people — an external URL or an internal path like "/tools/jest-error-viewer/" */
  url: string;
  /** optional screenshot — drop the file in public/images/apps/ and reference it as "/images/apps/<file>" */
  image?: string;
}

/**
 * The Apps page (/apps/) renders this list top to bottom — add an entry here
 * and it appears on the site; no page edits needed. Screenshots are optional:
 * without one the card shows a monogram tile instead.
 */
export const apps: App[] = [
  {
    name: 'MyDokan',
    description:
      'A Flutter/Android product I own end to end — from user conversations to code, deployment, support and marketing. Distributed privately.',
    url: '/products/',
  },
  {
    name: 'Jest Error Viewer',
    description:
      'A web tool that turns Jest failure output into a readable, filterable view — no more squinting at walls of red terminal text.',
    url: '/tools/jest-error-viewer/',
  },
];
