// Reporting agencies, phone numbers and after-a-scam steps, by country.
// Shared by /been-scammed/ and the country pages (/us/, /uk/, /canada/, /australia/).
// Last checked: see `lastChecked` below, and the sources list. Change facts here only.
export interface Agency { name: string; url: string; note: string }
// `alert` is a temporary notice (e.g. a report form that is down). It disappears at the first build after `until`.
export interface Alert { text: string; until: string }
export interface Country { id: string; name: string; agencies: Agency[]; notes: string[]; alert?: Alert }
export interface Step { text: string; countries?: string[] }
export interface Situation { id: string; label: string; steps: Step[] }
export interface Source { label: string; url: string; countries?: string[] }

export const lastChecked = '2026-12-28';
export const activeAlert = (c: Country) => (c.alert && Date.now() < Date.parse(c.alert.until) ? c.alert.text : undefined);

export const countries: Country[] = [
  {
    id: 'us',
    name: 'United States',
    agencies: [
      { name: 'FTC: ReportFraud.ftc.gov', url: 'https://reportfraud.ftc.gov', note: 'Report any scam, even if you lost no money.' },
      { name: 'FBI Internet Crime Complaint Center (IC3)', url: 'https://www.ic3.gov', note: 'For online fraud, especially if you lost money.' },
      { name: 'IdentityTheft.gov', url: 'https://www.identitytheft.gov', note: 'If a scammer has your personal details, to get a step-by-step recovery plan.' },
    ],
    notes: ['Scam texts: forward the message to 7726, then delete it.'],
  },
  {
    id: 'uk',
    name: 'United Kingdom',
    agencies: [
      { name: 'Report Fraud (formerly Action Fraud)', url: 'https://www.reportfraud.police.uk/', note: 'England, Wales and Northern Ireland. Report online, or call 0300 123 2040. In Scotland, call Police Scotland on 101.' },
      { name: 'Call 159 to reach your bank safely', url: 'https://www.stopscamsuk.org.uk/159', note: 'Stop, hang up, call 159. Scammers can keep a phone line open after you hang up, so use a different phone, or wait at least 10 to 15 minutes first.' },
    ],
    notes: [
      'Scam texts: forward the message to 7726, then delete it.',
      'Bank transfer scams: since 7 October 2024, UK banks and payment firms must reimburse eligible victims of authorised push payment scams, up to £85,000 per claim. Ask your bank about your claim, and do it quickly.',
    ],
  },
  {
    id: 'ca',
    name: 'Canada',
    agencies: [
      { name: 'Canadian Anti-Fraud Centre', url: 'https://antifraudcentre-centreantifraude.ca/scams-fraudes/victim-victime-eng.htm', note: 'Report online, or call toll-free 1-888-495-8501 (Monday to Friday, 10 am to 4:45 pm Eastern, closed on holidays). Whether you were a victim or a witness, you can report.' },
      { name: 'Your local police', url: '', note: 'Report it and get a file number to keep for your bank and credit bureaus.' },
    ],
    notes: ['Scam texts: forward the message to 7726, then delete it.'],
  },
  {
    id: 'au',
    name: 'Australia',
    agencies: [
      { name: 'Scamwatch (National Anti-Scam Centre)', url: 'https://www.scamwatch.gov.au', note: 'Report every scam, even if you lost nothing.' },
      { name: 'ReportCyber (Australian Cyber Security Centre)', url: 'https://www.cyber.gov.au/report-and-recover', note: 'If you lost money or personal information to an online scam.' },
      { name: 'IDCARE', url: 'https://www.idcare.org', note: 'Free national identity and cyber support. Call 1800 595 160, Monday to Friday.' },
      { name: 'Police', url: '', note: 'If you are the victim of a crime, call the Police Assistance Line on 131 444, or report online scams through ReportCyber. In an emergency, call 000.' },
    ],
    notes: ['Cyber security help, day or night: the Australian Cyber Security Hotline, 1300 292 371.'],
    alert: {
      text: 'Scamwatch\'s online report form is closed until 12 noon (AEDT) on 4 January 2027. Until then, email your report to ScamwatchInterimReporting@accc.gov.au. Say what type of scam it was, what happened, who they pretended to be, and any phone numbers, email addresses or websites they used. If you lost money, call your bank first and report it through ReportCyber.',
      until: '2027-01-04T01:00:00Z',
    },
  },
];

export const situations: Situation[] = [
  {
    id: 'clicked',
    label: 'I clicked a link or opened a file',
    steps: [
      { text: 'Change the passwords for your important accounts, starting with email and banking. Do it from a different, trusted device if you can.' },
      { text: 'Update your phone or computer and run a security scan.' },
      { text: 'Watch your bank and card statements closely for the next few months.' },
    ],
  },
  {
    id: 'code',
    label: 'I gave a password or a code from a text message',
    steps: [
      { text: 'Reset the password for that account first, then any other account that uses the same password.' },
      { text: 'Turn on two-step sign-in (a code sent to your phone each time you log in), and check that the recovery email and phone number are still yours.' },
      { text: 'Call your bank right away if it was a banking code. A texted code can be the key to your online banking.' },
    ],
  },
  {
    id: 'bank',
    label: 'I paid by card or bank transfer',
    steps: [
      { text: 'Call your bank or card company using the number on the back of your card. Say it was fraud and ask them to stop or recall the payment.' },
      { text: 'Ask about disputing a card payment, or recalling a bank transfer. The sooner you ask, the better the chance.' },
      { text: 'In the UK, ask your bank to assess your claim under the rules that require banks to pay back some scam victims.', countries: ['uk'] },
    ],
  },
  {
    id: 'gift',
    label: 'I paid with gift cards, cryptocurrency (such as Bitcoin) or a payment app',
    steps: [
      { text: 'Report it right away inside the app, or to the company that issued the card or runs the cryptocurrency exchange.' },
      { text: 'Money sent this way is hard to get back, so be ready for that. Reporting is still worth doing, because it can stop the scammer reaching others.' },
    ],
  },
  {
    id: 'remote',
    label: 'I let someone into my computer or phone (remote access)',
    steps: [
      { text: 'Turn off the device\'s internet connection (Wi-Fi off, or unplug the cable).' },
      { text: 'Update your security software, run a scan and delete anything it flags. If you need help, ask the device maker or someone you trust.' },
      { text: 'Change your passwords from a different device and turn on two-step sign-in. If they could see your banking, call your bank on the number on your card.' },
    ],
  },
  {
    id: 'info',
    label: 'I shared an ID or personal details',
    steps: [
      { text: 'Report it at IdentityTheft.gov and follow the recovery plan.', countries: ['us'] },
      { text: 'Consider a free credit freeze with Equifax, Experian and TransUnion.', countries: ['us'] },
      { text: 'Contact IDCARE for free help securing your identity.', countries: ['au'] },
      { text: 'Contact both Canadian credit bureaus, Equifax and TransUnion, and ask about flagging your file.', countries: ['ca'] },
      { text: 'Tell your bank, and check your credit report for accounts you don’t recognise.', countries: ['uk'] },
    ],
  },
];

export const sources: Source[] = [
  { countries: ['us'], label: 'FTC: What to do if you were scammed', url: 'https://consumer.ftc.gov/articles/what-do-if-you-were-scammed' },
  { countries: ['ca'], label: 'Canadian Anti-Fraud Centre: What to do if you’re a victim of fraud', url: 'https://antifraudcentre-centreantifraude.ca/scams-fraudes/victim-victime-eng.htm' },
  { countries: ['ca'], label: 'Get Cyber Safe (Government of Canada): Reporting spam text messages to 7726', url: 'https://www.getcybersafe.gc.ca/en/blogs/reporting-spam-text-messages-7726' },
  { countries: ['au'], label: 'Australian Cyber Security Centre: Recover from scams', url: 'https://www.cyber.gov.au/report-and-recover/recover-from/scams' },
  { countries: ['uk'], label: 'City of London Police: Report Fraud service goes live', url: 'https://www.cityoflondon.police.uk/news/city-of-london/news/2025/december/report-fraud-service-goes-live-with-full-public-launch-in-january-2026/' },
  { countries: ['uk'], label: 'Stop Scams UK: Call 159', url: 'https://www.stopscamsuk.org.uk/159' },
  { countries: ['uk'], label: 'Age UK: Phone scams', url: 'https://www.ageuk.org.uk/information-advice/money-legal/scams-fraud/phone-scams/' },
  { countries: ['uk'], label: 'Payment Systems Regulator: decision on APP scams reimbursement (£85,000 limit)', url: 'https://www.psr.org.uk/news-and-updates/latest-news/news/psr-confirms-its-decision-on-app-scams-reimbursement/' },
  { countries: ['ca'], label: 'Canadian Anti-Fraud Centre: Report fraud', url: 'https://antifraudcentre-centreantifraude.ca/report-signalez-eng.htm' },
  { countries: ['au'], label: 'Scamwatch: Report a scam', url: 'https://www.scamwatch.gov.au/report-a-scam' },
  { countries: ['au'], label: 'Australian Institute of Criminology: Report crime (Police Assistance Line)', url: 'https://aic.gov.au/contact-us/report-crime' },
  { countries: ['au'], label: 'MoneySmart (Australia): What to do if you’ve been scammed', url: 'https://moneysmart.gov.au/check-and-report-scams/what-to-do-if-youve-been-scammed' },
];
