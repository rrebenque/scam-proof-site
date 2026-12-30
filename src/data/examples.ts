// Example scam messages, modelled on the screens in each Scam-Proof Money episode.
// Everything in a message is made up: names, amounts, phone numbers (555-01xx numbers
// are reserved for fiction) and web addresses (shown "defanged" with [.] so they
// can never be tapped).
//
// Marks: write [[n:text]] in a message to highlight text and tie it to warning sign n.
// n is a 1-based index into that guide's own redFlags list, so every annotation
// shown on the page is the guide's own wording. Build fails on a bad index.
export interface Example {
  guide: string;
  channel: 'Text message' | 'Chat message' | 'Email' | 'Phone call' | 'Pop-up on a computer' | 'Web page' | 'Phone screen';
  from: string;
  market?: string;
  messages: string[];
  flags: number[]; // which of the guide's redFlags to list (1-based), in order
}

export const examples: Example[] = [
  {
    guide: 'toll-text',
    channel: 'Text message',
    from: '+1 (555) 017-2049',
    market: 'US',
    messages: [
      '[[1:State Toll Svcs: You have an unpaid toll balance of $6.99.]] [[2:Pay today to avoid a late fee:]] [[3:tolls-pay-now[.]com]]',
    ],
    flags: [1, 2, 3],
  },
  {
    guide: 'hmrc-refund',
    channel: 'Text message',
    from: 'TaxRefund',
    market: 'UK',
    messages: [
      '[[1:Tax Office: You are owed a tax refund of £248.40.]] [[2:Claim it before midnight:]] [[3:tax-refund-claim[.]co]]',
    ],
    flags: [1, 2, 3, 4],
  },
  {
    guide: 'hi-mum',
    channel: 'Chat message',
    from: '+1 (555) 013-8862',
    messages: [
      '[[1:Hi Mum, I dropped my phone. This is my new number.]] [[2:Save this one and delete the old one x]]',
      '[[3:I can\'t call yet, the mic is broken.]] Can you pay a bill for me? It\'s due today x',
      '[[4:It\'s $800. Pay it to R. Mendez, he\'s my flatmate.]] Today please x',
    ],
    flags: [1, 2, 3, 4],
  },
  {
    guide: 'pig-butchering',
    channel: 'Text message',
    from: '+1 (555) 014-2271',
    messages: [
      'Hi Linda, are we still on for lunch?',
      '[[1:Oh sorry, wrong number! You seem really nice though. Where are you from?]]',
      '[[2:I made great money trading crypto this year. I could show you how.]]',
    ],
    flags: [1, 2, 3, 4],
  },
  {
    guide: 'likes',
    channel: 'Text message',
    from: '+1 (555) 019-3384',
    messages: [
      '[[1:Hi! We are hiring now for remote work.]] [[2:Earn $300 a day just liking videos on LikeLoop 365.]] No experience needed.',
      '[[4:Your balance: $600.]] [[3:To unlock it, make a deposit of $200 first.]]',
    ],
    flags: [1, 2, 3, 4],
  },
  {
    guide: 'is-this-you',
    channel: 'Chat message',
    from: 'Carol (a friend)',
    messages: [
      '[[1:Is this you in this video?? 😮 watch-myclip[.]co/v/8812]]',
    ],
    flags: [1, 2, 3],
  },
  {
    guide: 'overpay',
    channel: 'Email',
    from: 'QuickSend <alerts@quicksend-notice[.]co>',
    messages: [
      '[[2:Payment received: $500.00 from Mike B.]]',
      '[[1:Note from buyer: Sorry, I sent $300 too much by mistake.]] [[4:Please send the difference back to me today.]]',
    ],
    flags: [1, 2, 4],
  },
  {
    guide: 'paypal-invoice',
    channel: 'Email',
    from: 'An invoice sent through a real payment service',
    messages: [
      '[[1:Invoice from Tech Store: Laptop, $499.00 due.]]',
      '[[2:Note from seller: Didn\'t order this? Call 1-888-555-0147 now to cancel.]]',
    ],
    flags: [1, 2, 3],
  },
  {
    guide: 'popup',
    channel: 'Pop-up on a computer',
    from: 'A web page in your browser',
    messages: [
      '[[2:⚠ VIRUS DETECTED! Your computer is locked. Do not close this window.]]',
      '[[1:Call Support Tech now: 1-888-555-0143]]',
    ],
    flags: [1, 2, 3, 4],
  },
  {
    guide: 'amazon-call',
    channel: 'Phone call',
    from: 'Caller ID: Store Support',
    market: 'US, UK, Canada',
    messages: [
      '[[1:This is Store Support. A charge of $1,499.00 for a laptop was placed on your account.]] [[2:If you did not make this purchase, press 1.]]',
    ],
    flags: [1, 2, 3, 4],
  },
  {
    guide: 'cra-call',
    channel: 'Phone call',
    from: 'Caller ID: Tax Agency',
    market: 'Canada',
    messages: [
      'This is the tax agency. You owe $4,280 in back taxes.',
      '[[1:The police are on the way.]] [[2:You must pay right now]] [[3:at a Bitcoin machine.]] [[4:Stay on the line while you pay.]]',
    ],
    flags: [1, 2, 3, 4],
  },
  {
    guide: 'voice-clone',
    channel: 'Phone call',
    from: 'Unknown number: (555) 014-7731',
    messages: [
      '[[1:Grandma? It\'s me. I\'ve been in a car accident and I need money for a lawyer right now.]]',
      '[[2:Please don\'t tell Mom and Dad, they\'ll be so angry.]] [[3:The lawyer says you can pay with gift cards from the store.]]',
    ],
    flags: [1, 2, 3],
  },
  {
    guide: 'safe-word',
    channel: 'Phone call',
    from: 'Unknown number: (555) 016-2290',
    messages: [
      '[[1:Dad, it\'s me. My phone died, I\'m calling from a friend\'s.]] [[2:I need $2,000 sent today or I\'m in real trouble.]]',
      'You: "What\'s our safe word?" Caller: [[3:"I can\'t remember right now, just please send it!"]]',
    ],
    flags: [1, 2, 3],
  },
  {
    guide: 'safe-account',
    channel: 'Phone call',
    from: 'Caller ID: Your Bank Fraud Team',
    messages: [
      'We\'ve stopped a suspicious payment and your account is at risk. [[4:We need to act in the next few minutes.]]',
      '[[2:Please read me the code we just texted you to confirm it\'s you.]] [[1:Then we\'ll move your savings to a new safe account.]] [[3:Don\'t tell the branch staff; they may be involved.]]',
    ],
    flags: [1, 2, 3, 4, 5],
  },
  {
    guide: 'zelle',
    channel: 'Chat message',
    from: 'Marketplace seller: "TixDeals"',
    market: 'US',
    messages: [
      'Hi! Yes, 2 floor seats still available. [[2:$150 each, cheaper than the box office.]]',
      '[[1:Zelle only, no cards. Send it now and I\'ll transfer the tickets straight away.]]',
    ],
    flags: [1, 2],
  },
  {
    guide: 'pay-methods',
    channel: 'Phone call',
    from: 'Caller ID: Fines Office',
    messages: [
      'You have an unpaid fine and a warrant has been issued. [[5:To clear it you must pay today, and don\'t discuss this with anyone.]]',
      '[[1:Buy $500 in gift cards and read me the numbers on the back,]] [[2:or take cash to the Bitcoin machine at the gas station.]]',
    ],
    flags: [1, 2, 3, 4, 5],
  },
  {
    guide: 'qr-meter',
    channel: 'Web page',
    from: 'Page opened by scanning a sticker on a parking meter',
    messages: [
      '[[2:city-parkpay[.]info]] City Parking: Pay for your parking. Zone 214, 2 hours $4.50.',
      '[[3:Enter card number, expiry, CVV, date of birth and online banking password to continue.]]',
    ],
    flags: [1, 2, 3],
  },
  {
    guide: 'parcel-redelivery-fee',
    channel: 'Text message',
    from: '+1 (555) 019-3346',
    messages: [
      '[[3:Parcel Service: We were unable to deliver your package.]] [[1:A $1.99 redelivery fee is due.]]',
      '[[2:Pay and update your address here: parcel-redeliver[.]info]] [[4:Unpaid parcels are returned after 24 hours.]]',
    ],
    flags: [1, 2, 3, 4],
  },
  {
    guide: 'mygov-email',
    channel: 'Email',
    from: 'myGov Notifications <no-reply@mygov-account-update[.]com>',
    market: 'Australia',
    messages: [
      'You have a new message in your myGov inbox. [[2:Your account is on hold until you confirm your details.]]',
      '[[1:Sign in now to view your message (button: "Sign in to myGov")]] [[3:mygov-secure-login[.]com]]',
    ],
    flags: [1, 2, 3, 4],
  },
  {
    guide: 'romance-red-flags',
    channel: 'Chat message',
    from: 'Daniel, matched 9 days ago',
    messages: [
      '[[1:I\'ve never felt this way about anyone. I think I\'m falling in love with you.]] [[2:Let\'s talk on WhatsApp instead, I\'m rarely on this app.]]',
      '[[4:My camera is broken again, sorry.]] [[5:My daughter is in hospital overseas and my bank cards are frozen.]] [[6:Could you help with $3,000?]] [[7:Gift cards or crypto is fastest.]]',
    ],
    flags: [1, 2, 4, 5, 6, 7],
  },
  {
    guide: 'juice-jacking',
    channel: 'Phone screen',
    from: 'Pop-up after plugging into a public charging port',
    messages: [
      '[[1:Allow accessory to access phone data?]] Buttons: Allow / Don\'t Allow',
    ],
    flags: [1, 3],
  },
  {
    guide: 'can-you-hear-me',
    channel: 'Phone call',
    from: 'Unknown number: (555) 012-8874',
    market: 'US, Canada',
    messages: [
      '[[1:Hello? Can you hear me?]]',
      '[[2:Great! You\'ve been selected for a free cruise.]] [[4:I just need your card number to cover the port fees.]]',
    ],
    flags: [1, 2, 4],
  },
  {
    guide: 'sim-swap',
    channel: 'Text message',
    from: 'Your phone company',
    messages: [
      '[[2:Your SIM has been activated on a new device. If you did not request this, contact us.]]',
      '[[3:Your bank sign-in code is 482913. Didn\'t request it? Ignore this message.]]',
    ],
    flags: [1, 2, 3],
  },
  {
    guide: 'phone-security-settings',
    channel: 'Email',
    from: 'Your email provider',
    messages: [
      '[[2:Your password was changed.]] If this wasn\'t you, secure your account now.',
      '[[1:New sign-in code requested: 731 205.]]',
    ],
    flags: [1, 2, 3, 4],
  },
  {
    guide: 'fake-bank-number-search',
    channel: 'Web page',
    from: 'Search results for "First Hometown Bank phone number"',
    market: 'US, UK, Canada, Australia',
    messages: [
      '[[1:Sponsored · First Hometown Bank Customer Service. Call 24/7: 1-888-555-0162]]',
      '[[2:firsthometown-bank-help[.]com]] Official support for card problems, locked accounts and fraud.',
    ],
    flags: [1, 2, 3, 4, 5],
  },
  {
    guide: 'how-scammers-get-your-voice',
    channel: 'Phone call',
    from: 'Caller ID: Tommy',
    market: 'US, UK, Canada, Australia',
    messages: [
      '[[1:Grandma, it\'s me. I crashed the car and I\'m in trouble. I need $2,500 today.]]',
      '[[2:Please don\'t tell Mom and Dad.]] [[3:A man will come to your house to pick up the cash.]]',
      '[[4:Thank you, Grandmother. I owe you one.]]',
    ],
    flags: [1, 2, 3, 4],
  },
  {
    guide: 'fake-bank-fraud-alert-text',
    channel: 'Text message',
    from: '+1 (555) 019-3307',
    market: 'US, UK, Canada, Australia',
    messages: [
      '[[1:First Hometown Bank: Did you attempt a purchase of $1,200.00 at ElectroMart? Reply YES or NO.]]',
      '[[2:Thank you. A fraud specialist will call you shortly to protect your account.]]',
    ],
    flags: [1, 2, 3, 4],
  },
  {
    guide: 'jury-duty-call',
    channel: 'Phone call',
    from: 'Caller ID: Sheriff\u2019s Office',
    market: 'US',
    messages: [
      'This is Deputy Ray Collins. [[1:You failed to appear for jury duty, and there\u2019s a $1,500 fine.]]',
      '[[4:If you hang up, officers will come to arrest you today.]] [[2:I\u2019m texting you the warrant now.]] [[3:You can clear it with gift cards, or at a crypto payment kiosk.]]',
    ],
    flags: [1, 2, 3, 4],
  },
  {
    guide: 'utility-shutoff-call',
    channel: 'Text message',
    from: '+1 (555) 016-4471',
    market: 'US, Canada',
    messages: [
      '[[1:City Power: Your account is past due. Service will be disconnected TODAY at 2:00 PM.]] [[4:This is your final notice.]]',
      '[[3:Scan the attached QR code]] [[2:at any Bitcoin ATM]] to pay $386.20 and keep your power on.',
    ],
    flags: [1, 2, 3, 4],
  },
  {
    guide: 'bail-money-courier',
    channel: 'Phone call',
    from: 'Unknown number: (555) 018-2265',
    market: 'US',
    messages: [
      'Grandma, it\u2019s me. I was in a car crash and they arrested me. Please don\u2019t be mad.',
      'This is attorney Greene. [[1:Bail is $9,000, in cash, in an envelope.]] [[4:The bank closes at five, so please go now.]]',
      '[[2:A courier will come to your house at six to collect it.]] [[3:There\u2019s a gag order on the case, so you can\u2019t tell anyone.]]',
    ],
    flags: [1, 2, 3, 4],
  },
  {
    guide: 'medicare-card-call',
    channel: 'Phone call',
    from: 'Caller ID: Medicare Services',
    market: 'US',
    messages: [
      '[[1:Your Medicare card is expiring, and we\u2019re sending your new plastic card.]] [[2:There\u2019s a $19.95 processing fee.]]',
      '[[3:First I need to verify your Medicare number and Social Security number.]] [[4:If we can\u2019t verify it today, your benefits will be cancelled.]]',
    ],
    flags: [1, 2, 3, 4],
  },
  {
    guide: 'verification-code-request',
    channel: 'Chat message',
    from: 'A buyer on a marketplace app',
    messages: [
      'Hi, is the bike still for sale? [[4:Text me at (555) 012-6604, I\u2019m not on here much.]]',
      '[[2:Before I pay, I need to make sure you\u2019re a real seller.]] [[1:I sent a code to your phone. Can you read it to me?]] [[3:Quick please, I\u2019m leaving now to come get it.]]',
    ],
    flags: [1, 2, 3, 4],
  },
  {
    guide: 'accidental-payment-scam',
    channel: 'Chat message',
    from: 'Payment app: Jordan M.',
    messages: [
      '[[1:Jordan M. sent you $480.00]]',
      'OMG I\u2019m so sorry, that was meant for my landlord!! [[2:Can you send it back right now? Cash App is easier for me.]]',
      '[[3:Please, that\u2019s my rent and I\u2019ll be evicted. Why are you ignoring me??]] [[4:Or just buy a gift card and send me the code.]]',
    ],
    flags: [1, 2, 3, 4],
  },
  {
    guide: 'celebrity-investment-ads',
    channel: 'Web page',
    from: 'A sponsored post in your social media feed',
    market: 'US, UK, Australia',
    messages: [
      'Sponsored \u00b7 [[1:\u201cThis is the platform I use to grow my savings,\u201d says famous TV host in leaked interview]]',
      '[[2:Deposit $250 and get guaranteed returns of $1,000 a week. No risk.]] [[3:Only 12 spots left today!]]',
      '[[4:Your account: $250 \u2192 $1,940 in 3 days]] Register now: quick-profit-ai[.]com',
    ],
    flags: [1, 2, 3, 4],
  },
  {
    guide: 'bitcoin-atm',
    channel: 'Phone call',
    from: 'Caller ID: Fraud Department',
    market: 'US, UK, Canada, Australia',
    messages: [
      '[[1:We\u2019ve detected unauthorized charges on your account, and your identity is linked to a money laundering case.]]',
      '[[2:Go to your bank and withdraw $9,000 in cash.]] [[3:I\u2019ll text you a QR code for a secure safety locker at the gas station on Main Street.]] [[4:Stay on the line, and don\u2019t tell the bank staff why.]]',
    ],
    flags: [1, 2, 3, 4],
  },
  {
    guide: 'grandchild-call',
    channel: 'Phone call',
    from: 'Unknown number: (555) 011-7742',
    market: 'US, UK, Canada, Australia',
    messages: [
      '[[1:Grandpa? It\u2019s me. I got arrested after a car accident and I\u2019m really scared.]] [[2:Please don\u2019t tell Mom, she\u2019ll freak out.]]',
      '[[4:This is Officer Daniels.]] [[3:Bail is $4,000, and it has to be sent by wire transfer today.]]',
    ],
    flags: [1, 2, 3, 4],
  },
  {
    guide: 'social-security-call',
    channel: 'Phone call',
    from: 'Caller ID: Social Security Administration',
    market: 'US',
    messages: [
      '[[1:Your Social Security number has been suspended because it was used in a crime in Texas.]]',
      '[[4:I\u2019m Agent Morris, badge number 4471. I\u2019m emailing you the case report.]] [[2:To avoid arrest today, you must pay a $2,500 fine]] [[3:with gift cards from any store.]]',
    ],
    flags: [1, 2, 3, 4],
  },
  {
    guide: 'irs-call',
    channel: 'Phone call',
    from: 'Caller ID: IRS Washington DC',
    market: 'US',
    messages: [
      '[[1:This is an important message from the IRS about your back taxes. Press 1 to speak to an officer.]]',
      '[[2:You owe $4,860. If you don\u2019t pay today, a warrant will be issued for your arrest.]] [[3:Buy Apple gift cards at the nearest store]] [[4:and stay on the line while you buy them.]]',
    ],
    flags: [1, 2, 3, 4],
  },
  {
    guide: 'fake-invoice-callback',
    channel: 'Email',
    from: 'Tech Support Billing <billing@renewal-center[.]net>',
    messages: [
      '[[1:Your 2-year Tech Protection plan has been renewed. Thank you for your order!]]',
      '[[2:Amount charged: $399.99. If you did not authorize this, call 1-888-555-0129]] [[4:within 24 hours to cancel and get a refund.]]',
      '[[3:Our agent will connect to your computer to process the refund.]]',
    ],
    flags: [1, 2, 3, 4],
  },
  {
    guide: 'cloud-storage-full-text',
    channel: 'Text message',
    from: '+1 (555) 014-9921',
    messages: [
      '[[1:iCloud: Your storage is full. Your photos and videos will be deleted]] [[4:on 24 Dec.]]',
      'Upgrade now for $0.99 at 80% off: [[2:icloud-storage-help[.]com]] [[3:Sign in and add your card to keep your photos.]]',
    ],
    flags: [1, 2, 3, 4],
  },
  {
    guide: 'password-blackmail-email',
    channel: 'Email',
    from: 'Unknown sender <no-reply@secure-mail[.]xyz>',
    messages: [
      'Subject: [[1:Your password is sunshine2019]]',
      'I hacked your computer and recorded you through your webcam. [[2:I will send the video to everyone in your contacts]]',
      'unless you send [[3:$1,500 in Bitcoin to the wallet below.]] [[4:You have 48 hours.]]',
    ],
    flags: [1, 2, 3, 4],
  },
  {
    guide: 'prize-fee-scam',
    channel: 'Text message',
    from: '+1 (555) 017-3380',
    messages: [
      '[[1:CONGRATULATIONS! You have won $850,000 and a new car in our national sweepstakes!]]',
      '[[2:To release your prize, a $499 tax and delivery fee is required.]] [[3:Pay with gift cards or wire transfer.]] [[4:Reply within 24 hours or your prize goes to the next winner.]]',
    ],
    flags: [1, 2, 3, 4],
  },
  {
    guide: 'traffic-ticket-text',
    channel: 'Text message',
    from: '+1 (555) 018-3340',
    market: 'US',
    messages: [
      '[[1:State DMV Final Notice: our records show an unpaid traffic ticket.]] [[2:Pay today]] [[4:or your license will be suspended and a 35% fee added.]] [[3:dmv-ticket-pay[.]co]]',
    ],
    flags: [1, 2, 3, 4],
  },
  {
    guide: 'facebook-copyright-scam',
    channel: 'Chat message',
    from: 'Page Support Center',
    messages: [
      '[[4:This is the Page Support team.]] [[1:Your account broke our copyright rules and will be permanently disabled.]] [[2:You have 24 hours to appeal.]]',
      '[[3:Confirm your account and password here: page-appeal-form[.]co]]',
    ],
    flags: [1, 2, 3, 4],
  },
  {
    guide: 'fake-charity-call',
    channel: 'Phone call',
    from: 'Caller ID: Children\u2019s Relief',
    messages: [
      '[[3:Hello, I\u2019m calling about the $200 you pledged last month for the children.]] [[1:We need it today, families are waiting.]]',
      '[[2:You can pay with gift cards. Just read me the numbers.]] [[4:I don\u2019t have our address in front of me.]]',
    ],
    flags: [1, 2, 3, 4],
  },
  {
    guide: 'credit-card-rate-robocall',
    channel: 'Phone call',
    from: 'Caller ID: Card Services',
    messages: [
      '[[1:This is Card Services. You qualify for a lower interest rate on your credit card.]] [[2:Press 1 to speak to an agent now.]]',
      '[[4:I just need your card number and the code on the back.]] [[3:There\u2019s a one-time fee of $995, and you\u2019ll save thousands.]]',
    ],
    flags: [1, 2, 3, 4],
  },
  {
    guide: 'debt-collector-impostor-call',
    channel: 'Phone call',
    from: 'Caller ID: Unknown',
    messages: [
      '[[1:You owe $1,960 on an old store card.]] [[2:If you don\u2019t pay, a warrant goes out for your arrest this afternoon.]]',
      '[[3:No, I can\u2019t give you our address.]] [[4:You need to settle this right now, on this call.]]',
    ],
    flags: [1, 2, 3, 4],
  },
  {
    guide: 'fake-event-tickets',
    channel: 'Chat message',
    from: 'Chris T.',
    messages: [
      '[[1:Hi! Saw you\u2019re looking for tickets to Saturday. I have 2, can\u2019t go anymore.]] [[4:Floor seats, $90 each, what I paid.]]',
      '[[2:Payment app only please, the ticket site isn\u2019t working for me.]] [[3:Three other people are asking, so send it now and I\u2019ll hold them.]]',
    ],
    flags: [1, 2, 3, 4],
  },
  {
    guide: 'vacation-rental-scam',
    channel: 'Chat message',
    from: 'Beach House Owner',
    messages: [
      '[[1:Yes, the 3-bedroom beach house is free that week. $480 for all 7 nights.]] [[4:Let\u2019s book directly and skip the site\u2019s fees.]]',
      '[[2:Just wire the full amount to my account.]] [[3:Another family wants the same dates, so I need it by tonight.]] I\u2019ll send the door code after.',
    ],
    flags: [1, 2, 3, 4],
  },
  {
    guide: 'student-loan-forgiveness-call',
    channel: 'Phone call',
    from: 'Caller ID: Loan Relief Center',
    market: 'US',
    messages: [
      '[[4:I\u2019m calling from the Department of Education.]] [[2:You\u2019ve been approved to have your student loans forgiven this week.]]',
      '[[1:There\u2019s a $599 fee to start.]] [[3:And I\u2019ll need your FSA ID and password to file it for you.]]',
    ],
    flags: [1, 2, 3, 4],
  },
  {
    guide: 'fake-video-call',
    channel: 'Phone call',
    from: 'Video call from an unknown account',
    messages: [
      '[[1:Grandma, it\u2019s Tommy. I crashed the car and I need $2,000 right now.]] [[2:My phone broke, so I\u2019m on a friend\u2019s account.]]',
      '[[3:(The picture freezes, then jumps.)]] [[4:Safe word? There\u2019s no time for that! And don\u2019t call my old number.]]',
    ],
    flags: [1, 2, 3, 4],
  },
  {
    guide: 'mystery-package-qr',
    channel: 'Web page',
    from: 'Page opened by the code on the box',
    market: 'US',
    messages: [
      '[[1:A package has been delivered to you.]] [[2:The sender has chosen not to show their name.]]',
      '[[3:To see who sent this gift, please confirm your details.]] [[4:Name, card number and bank login are required.]]',
    ],
    flags: [1, 2, 3, 4],
  },
  {
    guide: 'friend-gift-card-favor',
    channel: 'Email',
    from: 'Carol (your friend\u2019s real email address)',
    messages: [
      '[[1:Are you busy? Can you do me a quick favor?]]',
      '[[2:It\u2019s my niece\u2019s birthday and I need two $100 gift cards, but my card isn\u2019t working. I\u2019ll pay you back tomorrow.]]',
      '[[3:Please scratch off the back and send me photos of the numbers.]] [[4:I can\u2019t talk right now, just email me.]]',
    ],
    flags: [1, 2, 3, 4],
  },
  {
    guide: 'virtual-kidnapping-call',
    channel: 'Phone call',
    from: 'Unknown caller',
    messages: [
      '[[1:Listen carefully. We have your daughter.]] (Someone is crying in the background.)',
      '[[2:Don\u2019t hang up, and don\u2019t call anyone.]] [[3:No, you can\u2019t talk to her.]] [[4:Send $5,000 through the app right now.]]',
    ],
    flags: [1, 2, 3, 4],
  },
  {
    guide: 'one-ring-call',
    channel: 'Phone screen',
    from: 'Missed call from an unknown number',
    market: 'US',
    messages: [
      '[[1:Missed call (1). Rang for 1 second.]] [[2:Number not in your contacts.]]',
      '[[3:Voicemail: Please call us back today about your delivery.]]',
      'When you call back: [[4:Thank you for calling. Please hold for the next agent.]]',
    ],
    flags: [1, 2, 3, 4],
  },
  {
    guide: 'screen-sharing-scam',
    channel: 'Phone call',
    from: 'Caller ID: Your Bank',
    messages: [
      '[[1:Hello, I\u2019m calling from your bank about a problem with your account.]] [[2:Let\u2019s move to a video call. Tap Share Screen and I\u2019ll fix it for you.]]',
      '[[4:Now open your bank app so I can check it.]] [[5:Please don\u2019t mention this to your family yet.]]',
    ],
    flags: [1, 2, 4, 5],
  },
  {
    guide: 'lost-pet-scam',
    channel: 'Text message',
    from: '+1 (555) 014-3372',
    messages: [
      'Hi, is this Buddy\u2019s owner? We found your dog. [[2:He\u2019s hurt and the vet won\u2019t treat him until it\u2019s paid.]]',
      '[[1:Send $300 first and I\u2019ll give you the address.]] [[3:My camera is broken so I can\u2019t send a video.]]',
      '[[4:Also, read me the code I just sent, so I know you\u2019re the real owner.]]',
    ],
    flags: [1, 2, 3, 4],
  },
];
