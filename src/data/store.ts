// Everything sold on our Payhip store, grouped by situation. Used by /guides/ and the home page.
// Prices must match Payhip (US dollars). The five guides in packs.ts take their price and link from there.
import { packs, type PackId } from './packs';

export interface Product { id: string; title: string; edition?: string; text: string; price: string; url: string; img: string }
export interface ProductGroup { id: string; name: string; intro: string; items: Product[] }

const buy = (code: string) => `https://payhip.com/b/${code}`;
const fromPack = (pack: PackId, market: string, text: string): Product => {
  const p = packs[pack];
  const e = p.editions.find((x) => x.market === market)!;
  return { id: `${pack}-${market.toLowerCase()}`, title: p.title, edition: `${e.label} edition`, text, price: e.price, url: e.url, img: e.img };
};

const scammedUS = fromPack('scammed', 'US', 'You sent money or gave away your details. Who to call first, what to say, letters to send, and what to do for each way you paid. 45 pages.');
const hacked = fromPack('hacked', 'US', 'Someone is in your email, phone, social media or bank login. How to get back in, in the right order, and lock them out. 33 pages.');
const identity = fromPack('identity', 'US', 'Someone is using your name or Social Security number. Freeze your credit, dispute accounts, and answer debt collectors. 37 pages.');
const family = fromPack('family', 'US', 'How to stop it, talk about it without blame, call the bank together, and set up a family safety plan. 28 pages.');

const investment = fromPack('investment', 'US', 'A trading site, crypto platform or online friend took your money, or wants a "tax" before you can withdraw. What to do first, what to say, and an honest look at your chances. 47 pages.');

export const featured = [scammedUS, hacked, identity, family];

export const productGroups: ProductGroup[] = [
  {
    id: 'scammed', name: 'You were scammed', intro: 'Pick your country. Each edition uses that country\'s banks, rules and places to report.',
    items: [
      scammedUS,
      fromPack('scammed', 'UK', 'What to say to your bank, how UK bank transfer refund rules work, Section 75 and chargeback, and how to complain. 40 pages.'),
      fromPack('scammed', 'Canada', 'Steps for Interac e-Transfer, card, wire, gift card, crypto or cash, where to report, and how to complain. 40 pages.'),
      fromPack('scammed', 'Australia', 'Steps for bank transfer, PayID, card, gift card, crypto or cash, where to report, and how to complain. 40 pages.'),
    ],
  },
  {
    id: 'investment', name: 'You put money into a fake investment', intro: 'Stop paying, even if they say it\'s a tax or a fee. For people in the United States.',
    items: [investment],
  },
  {
    id: 'hacked', name: 'You were hacked, or your identity was stolen', intro: 'For people in the United States.',
    items: [
      hacked,
      identity,
      { id: 'tax', title: 'Tax Identity Theft? Act Now.', edition: 'US edition', text: 'Someone filed a tax return in your name, or the IRS sent a letter you don\'t understand. What each letter means and what to do. 32 pages.', price: '$19', url: buy('4dBMR'), img: '/img/packs/tax.webp' },
      { id: 'library', title: 'Complete Recovery Library', edition: 'US edition', text: 'All five US guides for families: Scammed, Hacked, Identity Stolen, Tax Identity Theft, and Mom or Dad Got Scammed. $126 if you buy them one by one.', price: '$79', url: buy('g5QrE'), img: '/img/packs/library.webp' },
    ],
  },
  {
    id: 'home-business', name: 'A home purchase or a business payment', intro: 'Call your bank first and ask it to recall the payment. Then open the guide. For people in the United States.',
    items: [
      { id: 'closing', title: 'Closing Funds Stolen? Act Now.', edition: 'US edition', text: 'You wired your down payment or closing money to a criminal. How to ask for a wire recall, who to call next, and how to keep the purchase on track. 25 pages.', price: '$37', url: buy('78MXc'), img: '/img/packs/closing.webp' },
      { id: 'business', title: 'Business Payment Fraud? Act Now.', edition: 'US edition', text: 'Your business paid a fake invoice or a changed bank account. Recall steps, notices to send, and a payment check so it doesn\'t happen again. 31 pages.', price: '$47', url: buy('hEvID'), img: '/img/packs/business.webp' },
    ],
  },
  {
    id: 'family', name: 'Helping and protecting your family', intro: 'For after a scam, and for before one.',
    items: [
      family,
      { id: 'caregiver', title: 'Caregiver Money Binder', edition: 'US edition', text: 'For anyone looking after a relative\'s money: your duties, clean records, and the warning signs to watch for. 20 pages.', price: '$17', url: buy('LarlT'), img: '/img/packs/caregiver.webp' },
      { id: 'organizer', title: 'Household Money Organizer', text: 'Large print. Every account, bill, contact and document in one place. It never asks for passwords. 24 pages.', price: '$14.99', url: buy('gNEuP'), img: '/img/packs/organizer.webp' },
      { id: 'activity', title: 'Grandma June vs. Slick', text: 'A scam-safety activity book for ages 6 to 12: puzzles, coloring, a maze and a family password plan. 18 pages.', price: '$6.99', url: buy('3efc8'), img: '/img/packs/activity.webp' },
      { id: 'protection', title: 'Family Protection Bundle', edition: 'US edition', text: 'The organizer, the caregiver binder and the activity book together. $38.98 if you buy them one by one.', price: '$29', url: buy('C6QXk'), img: '/img/packs/protection.webp' },
    ],
  },
  {
    id: 'groups', name: 'For libraries, churches, senior centers and workplaces', intro: 'With permission to print and use at your own organization.',
    items: [
      { id: 'workshop', title: 'Scam-Smart Workshop Kit', edition: 'US edition', text: 'Run a 60-minute scam workshop without being an expert: word-for-word script, 23 slides, handouts, quiz and certificate.', price: '$79', url: buy('9QMzf'), img: '/img/packs/workshop.webp' },
      { id: 'posters', title: 'Scam Awareness Posters', edition: 'US edition', text: 'Eight easy-to-read posters in 11x17 and Letter size, with a line for your organization\'s name.', price: '$19.99', url: buy('r1p9V'), img: '/img/packs/posters.webp' },
      { id: 'community', title: 'Community Awareness Kit', edition: 'US edition', text: 'The workshop kit, the slides and all eight posters. $98.99 if you buy them one by one.', price: '$89', url: buy('OahzJ'), img: '/img/packs/community.webp' },
    ],
  },
];
