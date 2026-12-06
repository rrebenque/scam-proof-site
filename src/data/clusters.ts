// Groups of related guides. Each guide page lists the other guides in its group
// ("More guides like this") plus the group's help pages, so readers (and search
// engines) can move between guides on the same kind of scam.
// Add every new guide to one group.
export interface Cluster {
  id: string;
  name: string;
  guides: string[];
  pages: { href: string; label: string }[];
}

export const clusters: Cluster[] = [
  {
    id: 'family',
    name: 'Fake family and friends',
    guides: ['hi-mum', 'voice-clone', 'safe-word', 'is-this-you'],
    pages: [{ href: '/family-kit/', label: 'Family Protection Kit (free printables)' }],
  },
  {
    id: 'texts',
    name: 'Scam texts about bills and deliveries',
    guides: ['toll-text', 'parcel-redelivery-fee', 'qr-meter'],
    pages: [
      { href: '/examples/', label: 'Scam text examples, with the warning signs marked' },
      { href: '/holiday-scams/', label: 'Holiday scams' },
    ],
  },
  {
    id: 'payments',
    name: 'Payments scammers ask for',
    guides: ['pay-methods', 'zelle', 'overpay', 'paypal-invoice'],
    pages: [{ href: '/how-to-pay-safely/', label: 'Which payments protect you' }],
  },
  {
    id: 'fake-companies',
    name: 'Fake bank, store and tech support calls',
    guides: ['safe-account', 'amazon-call', 'popup', 'paypal-invoice', 'can-you-hear-me'],
    pages: [{ href: '/what-scammers-say/', label: 'What scammers say, and what to say back' }],
  },
  {
    id: 'government',
    name: 'Fake tax office and government messages',
    guides: ['hmrc-refund', 'cra-call', 'mygov-email'],
    pages: [{ href: '/what-scammers-say/', label: 'What scammers say, and what to say back' }],
  },
  {
    id: 'romance-money',
    name: 'Romance, investment and job scams',
    guides: ['pig-butchering', 'romance-red-flags', 'likes'],
    pages: [{ href: '/help-someone-scammed/', label: 'Help someone who was scammed' }],
  },
  {
    id: 'card-phone',
    name: 'Card and phone number theft',
    guides: ['skimmers', 'sim-swap', 'qr-meter', 'juice-jacking', 'phone-security-settings'],
    pages: [{ href: '/phone-checklist/', label: 'Scam-proof a phone in 10 minutes' }],
  },
];

export const clustersFor = (guide: string) => clusters.filter((c) => c.guides.includes(guide));
