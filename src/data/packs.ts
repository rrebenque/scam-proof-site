// Paid recovery guides sold on our Payhip store, and which free guides link to them.
// Prices must match Payhip (all in US dollars). Change them here only.
export const storeUrl = 'https://payhip.com/ScamProofMoneyShop';

export type PackId = 'scammed' | 'hacked' | 'identity' | 'family' | 'investment';
export interface Edition { market: string; label: string; name?: string; price: string; url: string; img: string }
export interface Pack { title: string; text: string; editions: Edition[] }

const buy = (code: string) => `https://payhip.com/b/${code}`;

export const packs: Record<PackId, Pack> = {
  scammed: {
    title: 'Scammed? Act Now.',
    text: 'If you already paid or shared your details, this guide takes you through it in order: who to call, what to say when they answer, letters to send, and trackers to keep it all straight.',
    editions: [
      { market: 'US', label: 'US', name: 'United States', price: '$27', url: buy('UiAwV'), img: '/img/packs/scammed.webp' },
      { market: 'UK', label: 'UK', name: 'United Kingdom', price: '$27', url: buy('isQUh'), img: '/img/packs/scammed-uk.webp' },
      { market: 'Canada', label: 'Canada', price: '$27', url: buy('JWixK'), img: '/img/packs/scammed-canada.webp' },
      { market: 'Australia', label: 'Australia', price: '$27', url: buy('eIAR0'), img: '/img/packs/scammed-australia.webp' },
    ],
  },
  hacked: {
    title: 'Hacked? Act Now.',
    text: 'If someone is already in your email, phone, social media or bank login, this guide takes you through getting it back in order, starting with the accounts that unlock everything else.',
    editions: [{ market: 'US', label: 'US', price: '$24', url: buy('wG6Rc'), img: '/img/packs/hacked.webp' }],
  },
  identity: {
    title: 'Identity Stolen? Act Now.',
    text: 'If someone is already using your name or Social Security number, this guide takes you through it in order: freezing your credit, disputing accounts you didn\'t open, and dealing with debt collectors.',
    editions: [{ market: 'US', label: 'US', price: '$27', url: buy('6jvQJ'), img: '/img/packs/identity.webp' }],
  },
  investment: {
    title: 'Lost Money to a Fake Investment? Act Now.',
    text: 'If you already put money into a fake trading site or crypto platform, this guide takes you through it in order: what to do first for each way you paid, what to say, how to report it, and what to ask about taxes. It says plainly that most of this money is never recovered.',
    editions: [{ market: 'US', label: 'US', price: '$37', url: buy('GxSCT'), img: '/img/packs/investment.webp' }],
  },
  family: {
    title: 'Mom or Dad Got Scammed?',
    text: 'If a parent has already been scammed, this guide helps you stop it, talk about it without blame, call the bank together, and set up a family safety plan.',
    editions: [{ market: 'US', label: 'US', price: '$29', url: buy('vUrGV'), img: '/img/packs/family.webp' }],
  },
};

// Guides about an account being taken over, or about ID details. Everything else gets "scammed".
const special: Record<string, PackId> = {
  'is-this-you': 'hacked',
  'sim-swap': 'hacked',
  'verification-code-request': 'hacked',
  'facebook-copyright-scam': 'hacked',
  'medicare-card-call': 'identity',
  'social-security-call': 'identity',
  // US only, so the guide page also offers the UK, Canada and Australia editions of "scammed".
  'pig-butchering': 'investment',
  'celebrity-investment-ads': 'investment',
};
// Prevention and myth guides: nobody reading these has lost anything, so no buy link.
const none = new Set(['can-you-hear-me', 'juice-jacking', 'safe-word', 'phone-security-settings', 'how-scammers-get-your-voice', 'gift-card-tampering', 'password-blackmail-email']);

export const packFor = (guide: string): PackId | undefined => (none.has(guide) ? undefined : special[guide] ?? 'scammed');
