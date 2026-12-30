// Questions people type into search engines and AI assistants, each answered
// from the matching guide. Every answer must be supported by that guide's own
// text and sources: no new facts, figures or phone numbers here.
export interface Question {
  q: string;
  a: string;
  guide: string; // guide slug in src/content/scams
}

export const groups: { name: string; items: Question[] }[] = [
  {
    name: 'Texts and messages',
    items: [
      {
        q: 'Is a text saying I owe an unpaid toll a scam?',
        a: 'Treat it as a scam. The link opens a fake toll website, and the card number you type goes straight to the scammers. Don\'t tap the link: open your real toll app yourself, then forward the text to 7726.',
        guide: 'toll-text',
      },
      {
        q: 'My kid texted "Hi Mum, I dropped my phone, this is my new number." Is it really them?',
        a: 'Assume it isn\'t. The "new number" text that ends with a bill to pay is a common scam. Call your child on the number you already have, then block and report the new number.',
        guide: 'hi-mum',
      },
      {
        q: 'Does HMRC send texts about tax refunds?',
        a: 'No. HMRC says it never sends notifications of a tax rebate by text, or asks for personal or payment details that way. Don\'t tap the link: forward the text to 60599 or 7726, and check your tax account yourself in the HMRC app or on GOV.UK.',
        guide: 'hmrc-refund',
      },
      {
        q: 'Does myGov email you a link to sign in?',
        a: 'No. myGov never sends you an email or text with a link to sign in. An email with a sign-in link or button is a scam. Don\'t click: sign in to myGov yourself in the official app or by typing my.gov.au, and report the email to Scamwatch or reportascam@servicesaustralia.gov.au.',
        guide: 'mygov-email',
      },
      {
        q: 'A text says I owe a small fee to redeliver a parcel. Is it real?',
        a: 'Treat it as a scam. USPS says it doesn\'t charge a fee for redelivery, and the link is a trick to get your card details. Don\'t tap the link: check your tracking in the courier\'s own app or website, and forward the text to 7726 (US, UK, Canada).',
        guide: 'parcel-redelivery-fee',
      },
      {
        q: 'Someone I met online asked me for money. Is it a scam?',
        a: 'Yes. If someone you met online but have never met in person asks you for money, it\'s a scam, no matter the story. Never send money or gifts to someone you haven\'t met in person. Talk to someone you trust, and report the profile to the app or site.',
        guide: 'romance-red-flags',
      },
      {
        q: 'A stranger texted me by mistake and wants to chat. Is it a scam?',
        a: 'It can be the start of a "pig butchering" investment scam: weeks of friendly chat, then a fake trading app, often using cryptocurrency. Don\'t reply, block the number, and never invest with someone you met by text.',
        guide: 'pig-butchering',
      },
      {
        q: 'I keep seeing ads with a famous person promoting an investment. Are they real?',
        a: 'Treat them as scams. Regulators say scammers use fake or AI-made videos of famous people and promise guaranteed returns. Don\'t tap the ad, report it, and check any company with your financial regulator.',
        guide: 'celebrity-investment-ads',
      },
      {
        q: 'Is a job that pays you to like videos real?',
        a: 'No. These task scams pay a few small amounts first, then ask you to deposit your own money to "unlock" earnings that aren\'t real. A real job never makes you pay to get paid.',
        guide: 'likes',
      },
      {
        q: 'A friend sent me "Is this you in this video?" Should I click?',
        a: 'No. Your friend\'s account was most likely hacked, and the link opens a fake login page that steals your password. Check with your friend another way, and turn on two-factor login.',
        guide: 'is-this-you',
      },
    ],
  },
  {
    name: 'Calls',
    items: [
      {
        q: 'Will my bank ever call and ask me to move my money to a safe account?',
        a: 'No. Your bank will never ask you to move your money to protect it. Hang up, and call the number on the back of your card, not the number that called you.',
        guide: 'safe-account',
      },
      {
        q: 'I got a call about a big Amazon charge I didn\'t make. Is it real?',
        a: 'It\'s a scam. Hang up, don\'t press 1 and don\'t call back. Open the Amazon app or website yourself and check your orders.',
        guide: 'amazon-call',
      },
      {
        q: 'Does the CRA accept Bitcoin or threaten arrest?',
        a: 'No. The CRA says it will not demand immediate payment by Bitcoin, gift cards or e-transfer, or threaten arrest. Hang up, check your CRA My Account yourself, and report the call to the Canadian Anti-Fraud Centre.',
        guide: 'cra-call',
      },
      {
        q: 'Can scammers fake a family member\'s voice?',
        a: 'Yes. Scammers can clone a voice from a short recording, such as a video posted online. Hang up and call the person back on the number you already have.',
        guide: 'voice-clone',
      },
      {
        q: 'How do I set up a family safe word?',
        a: 'Make it random (no pet names or birthdays), share it face to face rather than by text, and treat no safe word as no money, every time.',
        guide: 'safe-word',
      },
      {
        q: 'Someone told me to put cash into a Bitcoin ATM to protect my money. Is that real?',
        a: 'No. The FTC says real businesses and government agencies never tell you to use a Bitcoin ATM to protect your money or fix a problem. Hang up and contact your bank on a number you know is real, like the one on your card.',
        guide: 'bitcoin-atm',
      },
      {
        q: 'My grandchild called crying and asked for money. What should I do?',
        a: 'Don\'t send money right away. Ask a question only the real person would know, hang up, and call your grandchild on a number you know is correct. Check with another relative too, even if the caller said to keep it secret.',
        guide: 'grandchild-call',
      },
      {
        q: 'A call says my Social Security number has been suspended. Is it real?',
        a: 'No. The Social Security Administration will never suspend your number, threaten you with arrest, or ask you to pay by gift card, wire transfer, internet currency or mailed cash. Hang up and report the call at oig.ssa.gov.',
        guide: 'social-security-call',
      },
      {
        q: 'A call says I missed jury duty and must pay a fine. Is it real?',
        a: 'No, treat it as a scam. The FTC says real law enforcement doesn\'t text or email an arrest warrant, and only scammers demand gift cards, payment apps or crypto. Hang up and call the court yourself.',
        guide: 'jury-duty-call',
      },
      {
        q: 'A call says my power will be cut off in 30 minutes unless I pay. Is it real?',
        a: 'No. Real utilities don\'t demand immediate payment to avoid a same-day shut-off. Hang up and call your utility on the number on your bill.',
        guide: 'utility-shutoff-call',
      },
      {
        q: 'A caller says my grandchild needs bail money and a driver will pick it up. Is it real?',
        a: 'No. The FBI warns scammers send couriers, sometimes ride-share drivers, to collect bail cash from your home. Hang up, call your family member on a number you know is right, and never hand cash to someone at your door.',
        guide: 'bail-money-courier',
      },
      {
        q: 'A call says my Medicare card is expiring and asks for my number. Is it real?',
        a: 'No. The FTC says Medicare won\'t call you to verify your card, and your new card is free. Hang up and call 1-800-MEDICARE yourself.',
        guide: 'medicare-card-call',
      },
      {
        q: 'A buyer wants me to read back a code that was texted to me. Should I?',
        a: 'No. The FTC says never share a verification code with someone you didn\'t contact first. It lets them set up an account using your phone number. Block the buyer.',
        guide: 'verification-code-request',
      },
    ],
  },
  {
    name: 'Paying and getting paid',
    items: [
      {
        q: 'Will my bank refund me if I paid a scammer with Zelle?',
        a: 'Probably not. A payment you sent yourself is hard to get back, and the FTC says a payment app linked to your bank is almost like handing over cash. Use Zelle only for people you know, and buy from strangers with a credit card.',
        guide: 'zelle',
      },
      {
        q: 'Which payment methods do only scammers ask for?',
        a: 'Gift cards, wire transfers, Bitcoin ATMs, a payment app to a stranger, and cash or gold handed to a courier. The FTC says anyone who insists you pay by gift card, crypto, a payment app or wire is a scammer.',
        guide: 'pay-methods',
      },
      {
        q: 'A buyer paid me too much and wants the difference back. Is it a scam?',
        a: 'Yes, it\'s the overpayment scam. Check your real payment app or bank yourself, refund nothing until the money has really cleared, and report the buyer.',
        guide: 'overpay',
      },
      {
        q: 'I got a real PayPal invoice for something I didn\'t buy. Should I call the number on it?',
        a: 'No. The invoice can be real while the phone number in its note was typed by a scammer. Don\'t call it: open the PayPal app or website yourself and report the invoice there.',
        guide: 'paypal-invoice',
      },
    ],
  },
  {
    name: 'Cards, phones and computers',
    items: [
      {
        q: 'Where do scammers hide card skimmers?',
        a: 'Gas pumps, ATMs and self-checkouts. Tug the card reader before you pay, and tap your card or phone instead of swiping or inserting.',
        guide: 'skimmers',
      },
      {
        q: 'Is it safe to scan the QR code on a parking meter?',
        a: 'Look closely first. Cities have found scam stickers placed over or next to the real payment code. Skip any sticker, pay at the meter or in your city\'s official parking app, and report the sticker to the city.',
        guide: 'qr-meter',
      },
      {
        q: 'A pop-up says my computer has a virus and to call a number. Is it real?',
        a: 'No. Real security warnings never ask you to call a number. Don\'t call: close the browser and restart your computer.',
        guide: 'popup',
      },
      {
        q: 'Can someone steal my phone number?',
        a: 'Yes. In a SIM swap, a scammer talks your phone company into moving your number to their SIM, then catches your sign-in codes. Call your phone company and add a PIN or password to your account.',
        guide: 'sim-swap',
      },
      {
        q: 'Can a public USB charger steal my data?',
        a: 'Mostly a myth. Researchers have shown it can work in tests, but no confirmed real attacks have been found. If a charger asks to allow access to your data, tap Don\'t allow, or use your own plug or a power bank.',
        guide: 'juice-jacking',
      },
      {
        q: 'Is it dangerous to say "yes" when a caller asks "Can you hear me?"',
        a: 'There\'s little proof a recorded "yes" gets used for charges. The danger is what comes next: pitches and requests for your card number. Let unknown numbers go to voicemail, and if one gets through, hang up.',
        guide: 'can-you-hear-me',
      },
      {
        q: 'Which phone settings protect me from scammers?',
        a: 'Silence unknown callers, turn on automatic updates, add two-step login to your email and bank, and use a six-digit screen lock.',
        guide: 'phone-security-settings',
      },
      {
        q: 'Is it safe to google my bank\'s phone number?',
        a: 'Not always. Scammers pay for search ads with fake bank help lines, and the person who answers will ask for your codes or login. Call the number on the back of your card or on your statement instead.',
        guide: 'fake-bank-number-search',
      },
      {
        q: 'How do scammers get a recording of my voice?',
        a: 'From your voicemail greeting, public videos, or a short call. A few seconds can be enough to copy it. Use your phone\'s standard greeting and make videos with your voice friends-only.',
        guide: 'how-scammers-get-your-voice',
      },
      {
        q: 'I got a fraud alert text asking me to reply YES or NO. Is it real?',
        a: 'It\'s the most reported text scam. If you reply, a fake fraud department calls and talks you into moving your money. Don\'t reply: call the number on the back of your card or check your bank\'s app.',
        guide: 'fake-bank-fraud-alert-text',
      },
      {
        q: 'A stranger sent me money and says it was a mistake. Should I send it back?',
        a: 'No. Leave the money alone and contact the payment app\'s support. If the original payment came from a stolen card, it can be reversed later, and what you sent back is usually lost.',
        guide: 'accidental-payment-scam',
      },
      {
        q: 'The IRS called and wants gift cards for back taxes. Is that real?',
        a: 'No. The FTC says agencies like the IRS contact people by mail first and never demand gift cards or threaten arrest by phone. Hang up and check your tax account on the official IRS website.',
        guide: 'irs-call',
      },
      {
        q: 'I got an invoice for a $399 renewal I never ordered and it says to call. Should I?',
        a: 'No. The phone number is the trap: the agent will try to get you to install software or give access to your computer. Check your bank or card account yourself and delete the email.',
        guide: 'fake-invoice-callback',
      },
      {
        q: 'A text says my cloud storage is full and my photos will be deleted today. Is it real?',
        a: 'Treat it as a scam. The link leads to a fake sign-in page that steals your password and card details. Check your storage in your phone\'s settings instead, and delete the message.',
        guide: 'cloud-storage-full-text',
      },
      {
        q: 'An email shows my old password and says it has a video of me. Should I pay?',
        a: 'No. The FTC says to stop and not pay anything. A scammer can quote an old password without having your device or any video. Change the password, delete the email and report it.',
        guide: 'password-blackmail-email',
      },
      {
        q: 'I was told I won a prize but must pay a fee first. Is it real?',
        a: 'No. The FTC says real prizes are free, and anyone who asks for a fee, tax or processing charge is a scammer. If you never entered a contest, you did not win.',
        guide: 'prize-fee-scam',
      },
      {
        q: 'A text says I have an overdue traffic ticket and my license will be suspended. Is it real?',
        a: 'Probably not. The FTC says these texts are probably scams. Don\'t click the link. Contact your DMV using a number or website you already know is real.',
        guide: 'traffic-ticket-text',
      },
      {
        q: 'A message says my account will be disabled for a copyright violation. Is it real?',
        a: 'Treat it as a phishing trick. The link leads to a fake page that asks for your password. Don\'t tap it. Open the real app yourself to check your account.',
        guide: 'facebook-copyright-scam',
      },
      {
        q: 'A charity called and asked me to donate with gift cards. Is it real?',
        a: 'No. The FTC says anyone who asks you to donate by gift card, wire transfer, cash or crypto is a scammer. Hang up, research the charity yourself, and pay by credit card or check.',
        guide: 'fake-charity-call',
      },
      {
        q: 'A robocall says I qualify for a lower credit card rate if I press 1. Is it real?',
        a: 'It is a scam. The FTC says these callers charge fees and rarely lower rates. Hang up, and call the number on the back of your card if you want to ask for a lower rate for free.',
        guide: 'credit-card-rate-robocall',
      },
      {
        q: 'A caller says I owe an old debt and will be arrested if I do not pay today. Is it real?',
        a: 'Be very suspicious. The FTC says a caller who threatens arrest should be hung up on and reported. Ask for validation information in writing before you pay anything.',
        guide: 'debt-collector-impostor-call',
      },
      {
        q: 'How can I tell if a gift card in a store has been tampered with?',
        a: 'Check for a scratched-off PIN cover, missing or loose stickers, or packaging that looks opened and resealed. If it looks wrong, tell a cashier or manager and pick another card.',
        guide: 'gift-card-tampering',
      },
      {
        q: 'Is it safe to buy sold-out concert tickets from a stranger online?',
        a: 'No. Buy from the official seller or an established reseller, and pay with a credit card. Fake tickets are easy to make, and payments by app or wire are hard to get back.',
        guide: 'fake-event-tickets',
      },
      {
        q: 'A vacation rental owner wants me to wire the money. Is that safe?',
        a: 'No. The FTC says wiring money is like sending cash, and a request to wire money or pay with gift cards is likely a scam. Book on the real site and pay with a credit card.',
        guide: 'vacation-rental-scam',
      },
      {
        q: 'A caller says my student loans can be forgiven if I pay a fee. Is it real?',
        a: 'No. The FTC says it is illegal for companies to charge you in advance for student loan help. Hang up, and get free help at StudentAid.gov or from your loan servicer.',
        guide: 'student-loan-forgiveness-call',
      },
      {
        q: 'Can scammers fake my grandchild\'s face on a video call?',
        a: 'Yes. A face on a live video call can be faked with AI. If someone who looks like family asks for money, ask for the family safe word, hang up, and call their real number.',
        guide: 'fake-video-call',
      },
      {
        q: 'Should I scan the QR code on a package I didn\'t order?',
        a: 'No. It can open a fake page that steals your card and bank details, or put harmful software on your phone. Check your orders in your own store account instead.',
        guide: 'mystery-package-qr',
      },
      {
        q: 'A friend emailed me asking for gift cards. Is it really them?',
        a: 'Probably not. A scammer may be using your friend\'s email account. Call your friend on a number you already have before you buy anything, and never send gift card numbers or photos.',
        guide: 'friend-gift-card-favor',
      },
      {
        q: 'A caller says they have kidnapped my daughter. What should I do?',
        a: 'Stay calm and use another phone to reach her. It\'s usually a scam, and nobody has been taken. If you can\'t reach her, or you have any doubt, call the police straight away.',
        guide: 'virtual-kidnapping-call',
      },
      {
        q: 'My phone rang once and stopped. Should I call the number back?',
        a: 'No. In the one-ring scam, the missed call is bait. The number can be an international one that charges you by the minute. If it matters, they\'ll leave a message.',
        guide: 'one-ring-call',
      },
      {
        q: 'A caller from my bank wants me to share my screen. Should I?',
        a: 'No. Hang up. They can see almost everything on your screen, including the codes your bank sends you. Call your bank yourself on the number on the back of your card.',
        guide: 'screen-sharing-scam',
      },
      {
        q: 'Someone texted that they found my lost dog and wants money first. Is it a scam?',
        a: 'Very likely. Don\'t pay before you\'ve seen your pet. Ask for live video, and if they say they\'re a shelter, call the shelter yourself.',
        guide: 'lost-pet-scam',
      },
    ],
  },
];
