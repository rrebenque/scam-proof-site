import type { APIRoute } from 'astro';
import { clusters } from '../data/clusters';
import { getCollection } from 'astro:content';

// Plain-text summary of the site for AI assistants (llms.txt convention).
// Built from the guides, so new episodes appear automatically.
export const GET: APIRoute = async ({ site }) => {
  const u = (p: string) => new URL(p, site).href;
  const guides = (await getCollection('scams')).sort((a, b) => a.data.episode - b.data.episode);

  const lines = [
    '# Scam-Proof Money',
    '',
    '> Scam-Proof Money is a free, plain-language website about the scams that target ordinary people in the US, UK, Canada and Australia. Each guide explains how one scam works, its warning signs, and the one right move, with links to official sources (FTC, FBI IC3, FCC, CFPB, GOV.UK, CRA, Scamwatch and others) and the date it was last reviewed. Each guide matches a Scam-Proof Money video on YouTube and Facebook.',
    '',
    `Written and edited by Randy Rebenque, founder (${u('/about/#randy')}). Every guide is checked against official sources and re-reviewed every month.`,
    '',
    'General information only, not legal or financial advice. Scam-Proof Money cannot confirm whether a specific message is real.',
    '',
    '## Scam guides',
    '',
    ...guides.map((g) => `- [${g.data.pageTitle}](${u(`/scams/${g.id}/`)}): ${g.data.answer} Right move: ${g.data.rightMove} (Markets: ${g.data.markets.join(', ')}; reviewed ${g.data.reviewed})`),
    '',
    '## Help and tools',
    '',
    `- [Is it a scam? Quick answers](${u('/questions/')}): short answers to the scam questions people ask most`,
    `- [Scam text examples](${u('/examples/')}): example scam texts, chats, emails, pop-ups and calls with each warning sign marked`,
    `- [Scams in the United States](${u('/us/')}): where to report and the scams aimed at people in the US`,
    `- [Scams in the United Kingdom](${u('/uk/')}): where to report and the scams aimed at people in the UK`,
    `- [Scams in Canada](${u('/canada/')}): where to report and the scams aimed at people in Canada`,
    `- [Scams in Australia](${u('/australia/')}): where to report and the scams aimed at people in Australia`,
    `- [Is it a scam? 3-question checker](${u('/check/')}): answer three questions about a message or call`,
    `- [Just clicked, paid or shared something?](${u('/already-clicked/')}): first steps for what happened (clicked a link, gave a code, paid by card, transfer, gift card or crypto, gave remote access, shared ID details)`,
    `- [Check a message](${u('/message-check/')}): paste a message to highlight common scam warning signs (runs in the browser; never says a message is safe)`,
    `- [Is this way of paying normal?](${u('/payment-check/')}): who is asking and how they want to be paid, with a plain verdict`,
    `- [Help and tools](${u('/tools/')}): every help page and tool, grouped`,
    `- [Types of scam](${u('/topics/')}): the guides grouped by type of scam`,
    ...clusters.map((c) => `- [${c.name}](${u(`/topics/${c.slug}/`)}): ${c.intro}`),
    `- [I've been scammed: what now?](${u('/been-scammed/')}): first steps and where to report in the US, UK, Canada and Australia`,
    `- [Help someone who was scammed](${u('/help-someone-scammed/')})`,
    `- [Warning signs](${u('/red-flags/')}): red flags grouped by what the scammer is doing`,
    `- [What scammers say](${u('/what-scammers-say/')}): common scam lines and what they really mean`,
    `- [Safe ways to pay](${u('/how-to-pay-safely/')}): which payments can be reversed and which only scammers ask for`,
    `- [Scam-proof a phone](${u('/phone-checklist/')})`,
    `- [Check a website](${u('/check-a-website/')})`,
    `- [Holiday scams](${u('/holiday-scams/')})`,
    `- [Scam words explained](${u('/glossary/')})`,
    `- [Family Protection Kit](${u('/family-kit/')}): free printable 18-page booklet (warning signs, what to say back, who never asks for what, family safe word, family plan, important numbers, phone checklist, wallet cards, fridge poster), each page also as its own PDF, plus a large-print edition, a Spot the scam quiz, and a talk kit for community groups (17 slides and a facilitator guide)`,
    '',
    '## Paid guides',
    '',
    '- [Step-by-step recovery guides](https://scamproofmoney.com/guides/): optional step-by-step recovery guides (PDF) for the US, UK, Canada and Australia. Sold through Payhip. All other pages and downloads on this website are free.',
    '',
    '## About',
    '',
    `- [About Scam-Proof Money](${u('/about/')})`,
    `- [Contact](${u('/contact/')}): hello@scamproofmoney.com`,
    `- [Disclaimer](${u('/disclaimer/')})`,
    '',
  ];

  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
