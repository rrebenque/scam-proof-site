// Groups of related guides. Each guide page lists the other guides in its group
// ("More guides like this") plus the group's help pages, so readers (and search
// engines) can move between guides on the same kind of scam.
// Add every new guide to one group.
export interface Cluster {
  id: string;
  slug: string; // topic page: /topics/<slug>/
  name: string;
  intro: string; // one or two plain sentences for the topic page; no facts beyond the guides
  guides: string[];
  pages: { href: string; label: string }[];
}

export const clusters: Cluster[] = [
  {
    id: 'family',
    slug: 'family-and-friends',
    intro: "Scammers pretend to be someone you love: a child with a new number, a relative in trouble, or a friend whose account was hacked. These guides show the tricks and how to check who you're really talking to.",
    name: 'Fake family and friends',
    guides: ['hi-mum', 'voice-clone', 'how-scammers-get-your-voice', 'safe-word', 'is-this-you', 'grandchild-call', 'fake-video-call', 'friend-gift-card-favor', 'virtual-kidnapping-call'],
    pages: [{ href: '/family-kit/', label: 'Family Protection Kit (free printables)' }],
  },
  {
    id: 'texts',
    slug: 'texts-about-bills-and-deliveries',
    intro: 'Texts about unpaid tolls, parcels on hold and parking fees push you to tap a link and pay a small amount. These guides show the giveaways and where to check instead.',
    name: 'Scam texts about bills and deliveries',
    guides: ['toll-text', 'parcel-redelivery-fee', 'qr-meter', 'cloud-storage-full-text', 'mystery-package-qr'],
    pages: [
      { href: '/examples/', label: 'Scam text examples, with the warning signs marked' },
      { href: '/holiday-scams/', label: 'Holiday scams' },
    ],
  },
  {
    id: 'payments',
    slug: 'payments-scammers-ask-for',
    intro: "How someone asks you to pay can tell you it's a scam. These guides cover the payment methods scammers prefer, and the payment tricks that catch buyers and sellers.",
    name: 'Payments scammers ask for',
    guides: ['pay-methods', 'zelle', 'overpay', 'paypal-invoice', 'lost-pet-scam'],
    pages: [{ href: '/how-to-pay-safely/', label: 'Which payments protect you' }],
  },
  {
    id: 'fake-companies',
    slug: 'fake-bank-store-and-tech-support',
    intro: 'Calls, pop-ups and invoices that look like they come from your bank, a big store or tech support. These guides show how the fake ones work and how to reach the real company yourself.',
    name: 'Fake bank, store and tech support calls',
    guides: ['safe-account', 'bitcoin-atm', 'amazon-call', 'popup', 'paypal-invoice', 'can-you-hear-me', 'fake-bank-number-search', 'fake-bank-fraud-alert-text', 'utility-shutoff-call', 'bail-money-courier', 'verification-code-request', 'accidental-payment-scam', 'fake-invoice-callback', 'prize-fee-scam', 'password-blackmail-email', 'fake-charity-call', 'credit-card-rate-robocall', 'fake-event-tickets', 'vacation-rental-scam', 'screen-sharing-scam'],
    pages: [{ href: '/what-scammers-say/', label: 'What scammers say, and what to say back' }],
  },
  {
    id: 'government',
    slug: 'fake-tax-office-and-government',
    intro: 'Messages that claim to be from a tax office or government service, offering a refund or threatening a penalty. These guides show what the real agencies never do.',
    name: 'Fake tax office and government messages',
    guides: ['hmrc-refund', 'cra-call', 'mygov-email', 'social-security-call', 'jury-duty-call', 'medicare-card-call', 'irs-call', 'traffic-ticket-text', 'facebook-copyright-scam', 'debt-collector-impostor-call', 'student-loan-forgiveness-call'],
    pages: [{ href: '/what-scammers-say/', label: 'What scammers say, and what to say back' }],
  },
  {
    id: 'romance-money',
    slug: 'romance-investment-and-job-scams',
    intro: 'Scams that build trust slowly: an online match, a friendly wrong-number text, or an easy job offer. These guides show the signs before money changes hands.',
    name: 'Romance, investment and job scams',
    guides: ['pig-butchering', 'romance-red-flags', 'likes', 'celebrity-investment-ads'],
    pages: [{ href: '/help-someone-scammed/', label: 'Help someone who was scammed' }],
  },
  {
    id: 'card-phone',
    slug: 'card-and-phone-number-theft',
    intro: 'Ways scammers get hold of your card details or your phone number, and the simple settings and habits that stop them.',
    name: 'Card and phone number theft',
    guides: ['skimmers', 'sim-swap', 'qr-meter', 'juice-jacking', 'phone-security-settings', 'gift-card-tampering', 'one-ring-call'],
    pages: [{ href: '/phone-checklist/', label: 'Scam-proof a phone in 10 minutes' }],
  },
];

// How the scam usually reaches you, for the filter on /scams/. A guide can have several.
export const channels = [
  { id: 'text', label: 'Text or chat' },
  { id: 'call', label: 'Phone call' },
  { id: 'email', label: 'Email' },
  { id: 'online', label: 'Website, app or social media' },
  { id: 'in-person', label: 'In person' },
] as const;
export type ChannelId = (typeof channels)[number]['id'];

export const guideChannels: Record<string, ChannelId[]> = {
  'amazon-call': ['call'],
  'bitcoin-atm': ['call', 'in-person'],
  'grandchild-call': ['call'],
  'social-security-call': ['call'],
  'jury-duty-call': ['call', 'text'],
  'bail-money-courier': ['call', 'in-person'],
  'verification-code-request': ['text', 'online'],
  'accidental-payment-scam': ['online', 'text'],
  'irs-call': ['call'],
  'prize-fee-scam': ['call', 'text', 'email'],
  'password-blackmail-email': ['email'],
  'traffic-ticket-text': ['text'],
  'facebook-copyright-scam': ['text', 'online'],
  'fake-charity-call': ['call', 'text'],
  'credit-card-rate-robocall': ['call'],
  'debt-collector-impostor-call': ['call', 'text'],
  'gift-card-tampering': ['in-person'],
  'fake-event-tickets': ['online', 'text'],
  'vacation-rental-scam': ['online', 'text'],
  'student-loan-forgiveness-call': ['call', 'text', 'email'],
  'fake-invoice-callback': ['email', 'call'],
  'cloud-storage-full-text': ['text', 'email'],
  'medicare-card-call': ['call'],
  'utility-shutoff-call': ['call'],
  'celebrity-investment-ads': ['online'],
  'can-you-hear-me': ['call'],
  'fake-bank-fraud-alert-text': ['text', 'call'],
  'fake-bank-number-search': ['online', 'call'],
  'how-scammers-get-your-voice': ['call', 'online'],
  'cra-call': ['call'],
  'hi-mum': ['text'],
  'hmrc-refund': ['text', 'email'],
  'is-this-you': ['online', 'text'],
  'juice-jacking': ['in-person'],
  likes: ['text', 'online'],
  'mygov-email': ['email', 'text'],
  overpay: ['online'],
  'parcel-redelivery-fee': ['text'],
  'pay-methods': ['call', 'text', 'email', 'online'],
  'paypal-invoice': ['email'],
  'phone-security-settings': ['call', 'text'],
  'pig-butchering': ['text', 'online'],
  popup: ['online'],
  'qr-meter': ['in-person'],
  'romance-red-flags': ['online'],
  'safe-account': ['call', 'text'],
  'safe-word': ['call'],
  'sim-swap': [], // the scammer calls your phone company, not you: shown under "Any way" only
  skimmers: ['in-person'],
  'toll-text': ['text'],
  'voice-clone': ['call'],
  zelle: ['online'],
  'fake-video-call': ['call', 'online'],
  'mystery-package-qr': ['in-person', 'online'],
  'friend-gift-card-favor': ['email', 'text', 'online'],
  'virtual-kidnapping-call': ['call'],
  'one-ring-call': ['call'],
  'screen-sharing-scam': ['call', 'online'],
  'lost-pet-scam': ['text', 'call'],
};

export const clusterBySlug = (slug: string) => clusters.find((c) => c.slug === slug);
export const clustersFor = (guide: string) => clusters.filter((c) => c.guides.includes(guide));
