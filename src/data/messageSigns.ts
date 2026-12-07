// Warning signs the "Check a message" tool looks for. Each sign has plain-language
// patterns (case-insensitive regular expressions), a short explanation, and the guide
// that explains it. Wording must stay within what the linked guides already say.
// The tool must never tell anyone a message is safe.
export interface MessageSign {
  id: string;
  label: string;
  why: string;
  guide: { href: string; text: string };
  patterns: string[];
}

export const messageSigns: MessageSign[] = [
  {
    id: 'urgent',
    label: 'Pressure to act right now',
    why: 'Scammers rush you so you act before you think. Real companies and agencies give you time to check.',
    guide: { href: '/red-flags/', text: 'Warning signs' },
    patterns: [
      '\\burgent(ly)?\\b', '\\bimmediately\\b', '\\bright away\\b', '\\bact now\\b', '\\btoday\\b',
      '\\bwithin (24|48) hours\\b', '\\bbefore midnight\\b', '\\bfinal (notice|warning|reminder)\\b',
      '\\blast chance\\b', '\\bexpires?\\b', '\\blate fee\\b', '\\bas soon as possible\\b', '\\basap\\b',
    ],
  },
  {
    id: 'threat',
    label: 'Threats of arrest, police or account closure',
    why: 'Real tax offices, banks and police don\'t threaten you by text or phone to make you pay. The CRA, for example, says it won\'t threaten you with arrest.',
    guide: { href: '/scams/cra-call/', text: 'The fake tax office call' },
    patterns: [
      '\\barrest(ed)?\\b', '\\bwarrant\\b', '\\bpolice\\b', '\\blegal action\\b', '\\blawsuit\\b',
      '\\bsuspend(ed)?\\b', '\\b(locked|frozen|closed|blocked)\\b', '\\bpenalt(y|ies)\\b',
    ],
  },
  {
    id: 'link',
    label: 'A link to tap',
    why: 'A link in an unexpected message can open a fake page that copies whatever you type. Go to the company\'s app or website yourself instead.',
    guide: { href: '/scams/toll-text/', text: 'The unpaid toll text' },
    patterns: [
      'https?:\\/\\/\\S+', '\\bwww\\.\\S+', '\\b[a-z0-9-]+(\\.|\\[\\.\\])(com|net|org|info|co|io|xyz|top|online|site|link|live|help|cloud|app|me|uk|ca|au)\\b\\S*',
      '\\b(click|tap|follow|open) (the|this|on the) link\\b', '\\bbit\\.ly\\S*',
    ],
  },
  {
    id: 'small-fee',
    label: 'A small fee or unpaid balance',
    why: 'A small amount feels too little to be a scam. Fake toll, parcel and tax texts use small fees to get your card details.',
    guide: { href: '/scams/parcel-redelivery-fee/', text: 'The redelivery fee text' },
    patterns: [
      '\\b(unpaid|outstanding|overdue)\\b', '\\b(redelivery|shipping|delivery|customs|processing) fee\\b',
      '\\bbalance (due|owed)\\b', '\\bpay (now|today|here)\\b',
    ],
  },
  {
    id: 'parcel',
    label: 'A parcel problem you weren\'t expecting',
    why: 'Fake delivery texts were the most reported text scam in the US in 2024, according to the FTC. Check tracking in the courier\'s own app instead.',
    guide: { href: '/scams/parcel-redelivery-fee/', text: 'The redelivery fee text' },
    patterns: [
      '\\b(parcel|package|shipment)\\b', '\\bredeliver(y)?\\b', '\\bdelivery (attempt|failed|unsuccessful)\\b',
      '\\b(incomplete|invalid) (address|postcode|zip)\\b',
    ],
  },
  {
    id: 'refund',
    label: 'Money you\'re supposedly owed',
    why: 'Offers of a refund, rebate or prize are bait. Check any refund yourself in your real account or the official app.',
    guide: { href: '/scams/hmrc-refund/', text: 'The fake tax refund text' },
    patterns: [
      '\\b(tax )?refund\\b', '\\brebate\\b', '\\byou(\'ve| have)? won\\b', '\\bwinner\\b', '\\bprize\\b',
      '\\bclaim (it|your|now)\\b', '\\bowed\\b', '\\bcompensation\\b',
    ],
  },
  {
    id: 'new-number',
    label: '"New number" or "lost my phone"',
    why: 'A message saying it\'s a family member on a new number is the "Hi Mum" scam. Call them on the number you already have.',
    guide: { href: '/scams/hi-mum/', text: 'The "Hi Mum" new number scam' },
    patterns: [
      '\\bnew (phone )?number\\b', '\\b(lost|dropped|broke|broken|smashed) (my )?phone\\b', '\\bdelete (the|my) old (one|number)\\b',
      '\\bsave (this|my) (new )?number\\b', '\\bhi (mum|mom|dad)\\b',
    ],
  },
  {
    id: 'cant-talk',
    label: 'A reason they can\'t call or talk',
    why: 'Scammers avoid live calls because you\'d hear it isn\'t your relative or friend. A real person can pick up the phone.',
    guide: { href: '/scams/hi-mum/', text: 'The "Hi Mum" new number scam' },
    patterns: [
      '\\bcan\'?t (call|talk|speak)\\b', '\\b(mic|microphone|camera) (is )?(broken|not working)\\b', '\\bin a meeting\\b',
      '\\bvideo (call )?(isn\'?t|doesn\'?t|won\'?t) work\\b',
    ],
  },
  {
    id: 'secret',
    label: 'A request to keep it secret',
    why: 'No real bank, agency or family member needs you to hide a payment from the people around you. Secrecy is how scammers stop you checking.',
    guide: { href: '/scams/safe-account/', text: 'The "safe account" scam' },
    patterns: [
      '\\bdon\'?t tell\\b', '\\bkeep (this|it) (between us|secret|quiet)\\b', '\\b(secret|confidential)\\b', '\\bdon\'?t mention\\b',
    ],
  },
  {
    id: 'pay-method',
    label: 'Gift cards, crypto, wire transfer or a payment app',
    why: 'The FTC says anyone who insists you pay by gift card, cryptocurrency, wire transfer, a payment app or a bank transfer is a scammer.',
    guide: { href: '/scams/pay-methods/', text: 'Payment methods only scammers ask for' },
    patterns: [
      '\\bgift ?cards?\\b', '\\b(itunes|google play|steam|apple) cards?\\b', '\\bbitcoin\\b', '\\bcrypto(currency)?\\b', '\\b(usdt|tether)\\b',
      '\\bbitcoin (atm|machine)\\b', '\\bwire (transfer|the money)\\b', '\\bwestern union\\b', '\\bmoneygram\\b',
      '\\bzelle\\b', '\\bvenmo\\b', '\\bcash ?app\\b', '\\bgold bars?\\b', '\\bcourier\\b',
    ],
  },
  {
    id: 'move-money',
    label: 'A request to move your money "to keep it safe"',
    why: 'Your bank will never ask you to move your money. A "safe account" belongs to the scammer.',
    guide: { href: '/scams/safe-account/', text: 'The "safe account" scam' },
    patterns: [
      '\\bsafe account\\b', '\\bsecure account\\b', '\\bmove (your|the|all your) (money|funds|savings)\\b', '\\bprotect your (money|funds|savings)\\b',
      '\\btransfer (your|the) (money|funds|savings)\\b',
    ],
  },
  {
    id: 'code',
    label: 'A request for a code or password',
    why: 'A code sent to your phone is the key to your account. The FTC says no real caller, even a fraud team, will ask you for it.',
    guide: { href: '/scams/safe-account/', text: 'The "safe account" scam' },
    patterns: [
      '\\b(verification|security|one[- ]time|login|sign[- ]in|confirmation) code\\b', '\\botp\\b', '\\bpin\\b', '\\bpassword\\b',
      '\\b(read|send|give|tell) (me|us) the code\\b', '\\bthe code (we|I) (sent|texted)\\b',
    ],
  },
  {
    id: 'call-number',
    label: 'A phone number to call',
    why: 'Scammers put their own number in texts, emails, invoices and pop-ups. Look up the real number yourself, on your card or the official website.',
    guide: { href: '/scams/paypal-invoice/', text: 'The PayPal invoice scam' },
    patterns: [
      '\\b(call|ring|contact) (us|me|our|the|this)\\b[^.\\n]{0,40}\\d', '\\+?\\d[\\d\\s().-]{8,}\\d', '\\bcustomer (support|service) (number|line)\\b',
      '\\b(press|dial) 1\\b',
    ],
  },
  {
    id: 'charge',
    label: 'A big charge you don\'t recognise',
    why: 'Fake purchase alerts scare you into calling. Check your orders and statements yourself in the real app or website.',
    guide: { href: '/scams/amazon-call/', text: 'The fake Amazon charge call' },
    patterns: [
      '\\b(suspicious|unusual|unauthori[sz]ed) (charge|purchase|activity|transaction|login)\\b', '\\border (confirmation|placed)\\b',
      '\\b(did you|didn\'?t) (make|order|authori[sz]e)\\b', '\\binvoice\\b', '\\bsubscription (renewal|renewed)\\b',
    ],
  },
  {
    id: 'remote',
    label: 'A request to install an app or let them into your device',
    why: 'Real tech companies won\'t contact you about a virus or ask to control your computer. Remote access lets scammers into your banking.',
    guide: { href: '/scams/popup/', text: 'The fake virus pop-up' },
    patterns: [
      '\\b(anydesk|teamviewer|quick ?support|remote (access|desktop|support))\\b', '\\b(virus|malware|infected|hacked)\\b',
      '\\binstall (this|the|an) app\\b', '\\bdownload (this|the) (app|software)\\b',
    ],
  },
  {
    id: 'overpaid',
    label: '"I paid too much, please send the difference"',
    why: 'If a buyer pays too much and wants the difference back, it\'s a scam. The payment is fake or will bounce.',
    guide: { href: '/scams/overpay/', text: 'The overpayment scam' },
    patterns: [
      '\\boverpa(id|yment)\\b', '\\bpaid (you )?too much\\b', '\\bsend (back )?the (difference|extra|balance)\\b', '\\brefund the (difference|extra)\\b',
    ],
  },
  {
    id: 'job',
    label: 'Easy money for simple online tasks',
    why: 'A real job never makes you pay to get paid. "Like videos" and "rate products" offers are task scams.',
    guide: { href: '/scams/likes/', text: 'The "paid to like videos" task scam' },
    patterns: [
      '\\b(like|rate|review)(ing)? (videos|products|apps)\\b', '\\bwork from home\\b', '\\bpart[- ]time (job|work)\\b',
      '\\b(earn|make) \\$?\\d+', '\\bcommission\\b', '\\bproduct boosting\\b', '\\boptimi[sz]ation\\b', '\\brecruit(er|ing)\\b',
    ],
  },
  {
    id: 'wrong-number',
    label: 'A "wrong number" that keeps chatting',
    why: 'A friendly stranger who keeps talking after a "wrong number" is how many investment scams begin.',
    guide: { href: '/scams/pig-butchering/', text: 'The wrong-number text scam' },
    patterns: [
      '\\bwrong number\\b', '\\bsorry,? (I )?(must have|have the wrong)\\b', '\\bare we still on\\b', '\\byou seem (really )?nice\\b',
    ],
  },
  {
    id: 'invest',
    label: 'An investment tip or guaranteed returns',
    why: 'Don\'t invest on the advice of someone who contacted you first. Fake trading apps show profits you can never withdraw.',
    guide: { href: '/scams/pig-butchering/', text: 'The wrong-number text scam' },
    patterns: [
      '\\binvest(ment|ing)?\\b', '\\btrading (app|platform)\\b', '\\bguaranteed (returns?|profit)\\b', '\\b(profits?|returns?) of \\d', '\\bdouble your money\\b',
    ],
  },
  {
    id: 'video',
    label: '"Is this you in this video?"',
    why: 'This message comes from a friend\'s hacked account. The link opens a fake login page that steals your password.',
    guide: { href: '/scams/is-this-you/', text: 'The "Is this you?" video scam' },
    patterns: ['\\bis (this|that|it) you\\b', '\\byou in (this|the) video\\b', '\\blook (at this|who)\\b'],
  },
  {
    id: 'love-money',
    label: 'Someone you\'ve never met asking for money',
    why: 'Never send money or gifts to someone you haven\'t met in person, whatever the story.',
    guide: { href: '/scams/romance-red-flags/', text: '7 signs your online match is a scammer' },
    patterns: [
      '\\b(my love|darling|sweetheart|honey|babe)\\b', '\\b(hospital|medical) (bill|fees)\\b', '\\b(plane|flight) ticket\\b', '\\bvisa (fee|fees)\\b',
      '\\b(lend|loan) me\\b', '\\bpay you back\\b',
    ],
  },
];
