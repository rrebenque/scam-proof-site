// Every help page and tool on the site, grouped. Used by /tools/.
// The footer has its own short list (footCols below): keep it short, /tools/ is the full index.
// Add new help pages here (and to the "Help and tools" list in src/pages/llms.txt.ts).
export interface ToolLink { href: string; label: string; blurb: string }
export interface ToolGroup { id: string; name: string; links: ToolLink[] }

export const toolGroups: ToolGroup[] = [
  {
    id: 'check',
    name: 'Check something now',
    links: [
      { href: '/check/', label: 'Is it a scam?', blurb: 'Answer 3 quick questions about a message, call or request.' },
      { href: '/message-check/', label: 'Check a message', blurb: 'Paste a text or email and see its warning signs highlighted. Nothing is sent anywhere.' },
      { href: '/payment-check/', label: 'Is this way of paying normal?', blurb: 'Pick who is asking and how they want paying, and see if that\'s how scams work.' },
      { href: '/check-a-website/', label: 'Check a website', blurb: 'Five quick checks for a shop you don\'t know.' },
      { href: '/search/', label: 'Search the guides', blurb: 'Type a word from the message, like "toll" or "gift card".' },
    ],
  },
  {
    id: 'learn',
    name: 'Learn the warning signs',
    links: [
      { href: '/red-flags/', label: 'Warning signs', blurb: 'The signs that show up in almost every scam.' },
      { href: '/examples/', label: 'Scam text examples', blurb: 'Real-looking scam messages with every warning sign marked.' },
      { href: '/what-scammers-say/', label: 'What scammers say', blurb: 'The lines they use, and what to say back.' },
      { href: '/quiz/', label: 'Spot the scam quiz', blurb: 'Five quick questions. See the right move straight away.' },
      { href: '/questions/', label: 'Quick answers', blurb: 'The scam questions people ask most, answered in a few lines.' },
      { href: '/glossary/', label: 'Scam words explained', blurb: 'Phishing, spoofing and more, in plain English.' },
      { href: '/watch/', label: 'Watch our videos', blurb: 'Every episode, with its written guide.' },
    ],
  },
  {
    id: 'protect',
    name: 'Protect yourself and your family',
    links: [
      { href: '/family-kit/', label: 'Family Protection Kit', blurb: 'Free 18-page printable booklet: warning signs, safe word, family plan, wallet cards, fridge poster. Large print, a quiz and a talk kit for groups too.' },
      { href: '/phone-checklist/', label: 'Scam-proof a phone', blurb: 'A 10-minute checklist for calls, texts and accounts.' },
      { href: '/how-to-pay-safely/', label: 'Safe ways to pay', blurb: 'Which payments protect you, and which only scammers ask for.' },
      { href: '/holiday-scams/', label: 'Holiday scams', blurb: 'Fake delivery texts, fake shops and gift card tricks.' },
    ],
  },
  {
    id: 'after',
    name: 'After a scam',
    links: [
      { href: '/already-clicked/', label: 'Just clicked, paid or shared something?', blurb: 'Pick what happened and get the steps for that, right now.' },
      { href: '/been-scammed/', label: "I've been scammed: what now?", blurb: 'Who to call and where to report, by country.' },
      { href: '/help-someone-scammed/', label: 'Help someone who was scammed', blurb: 'What to say, and what to do together today.' },
    ],
  },
];

export const countryLinks = [
  { href: '/us/', label: 'United States' },
  { href: '/uk/', label: 'United Kingdom' },
  { href: '/canada/', label: 'Canada' },
  { href: '/australia/', label: 'Australia' },
];

export const footCols = [
  {
    name: 'Get help',
    links: [
      { href: '/check/', label: 'Is it a scam?' },
      { href: '/scams/', label: 'All scam guides' },
      { href: '/been-scammed/', label: "I've been scammed: what now?" },
      { href: '/tools/', label: 'All help and tools' },
    ],
  },
  {
    name: 'Guides to keep',
    links: [
      { href: '/family-kit/', label: 'Free Family Protection Kit' },
      { href: '/guides/', label: 'Store: paid guides' },
    ],
  },
  { name: 'By country', links: countryLinks },
  {
    name: 'About this site',
    links: [
      { href: '/about/', label: 'About' },
      { href: '/contact/', label: 'Contact' },
      { href: '/privacy/', label: 'Privacy' },
      { href: '/disclaimer/', label: 'Disclaimer' },
    ],
  },
];
