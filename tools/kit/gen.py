# Family Protection Kit generator (premium edition, Dec 2026).
# Writes HTML to /tmp/kit/<size>/<name>.html for every page, the booklet, the
# large-print edition and the extras. pdf.mjs turns them into PDFs.
# Content: same wording as the Nov 2026 sheets (already fact-checked); new pieces
# (poster, family plan, wallet cards, large print) only reuse that wording.
import base64, os
R = '/home/claude/scam-proof-site'
def b64(p): return base64.b64encode(open(p, 'rb').read()).decode()
F = R + '/node_modules/@fontsource'
fonts = f"""
@font-face{{font-family:S;font-weight:700;src:url(data:font/woff2;base64,{b64(F+'/source-serif-4/files/source-serif-4-latin-700-normal.woff2')})}}
@font-face{{font-family:A;font-weight:400;src:url(data:font/woff2;base64,{b64(F+'/atkinson-hyperlegible/files/atkinson-hyperlegible-latin-400-normal.woff2')})}}
@font-face{{font-family:A;font-weight:700;src:url(data:font/woff2;base64,{b64(F+'/atkinson-hyperlegible/files/atkinson-hyperlegible-latin-700-normal.woff2')})}}
"""
JUNE = 'data:image/png;base64,' + b64(R + '/public/img/june.png')
SLICK = 'data:image/png;base64,' + b64(R + '/public/img/slick.png')
SITE = 'scamproofmoney.com'
EDITION = 'December 2026 edition'

SHIELD = '<svg viewBox="0 0 40 46" class="shield"><path d="M20 2 37 8v13c0 11-7.5 19.5-17 23C10.5 40.5 3 32 3 21V8Z" fill="#12663D" stroke="#fff" stroke-width="2.5"/><path d="m12 23 6 6 11-12" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>'

def ic(name, c='#12283F'):
    p = {
     'clock': f'<circle cx="16" cy="17" r="11" fill="none" stroke="{c}" stroke-width="2.6"/><path d="M16 10v7l5 3" fill="none" stroke="{c}" stroke-width="2.6" stroke-linecap="round"/><path d="M11 3h10" stroke="{c}" stroke-width="2.6" stroke-linecap="round"/>',
     'shh': f'<path d="M5 13a11 11 0 0 1 22 0v5a11 11 0 0 1-22 0Z" fill="none" stroke="{c}" stroke-width="2.6"/><path d="M16 9v15M11 18h10" stroke="{c}" stroke-width="2.6" stroke-linecap="round"/>',
     'card': f'<rect x="3" y="7" width="26" height="18" rx="3" fill="none" stroke="{c}" stroke-width="2.6"/><path d="M3 13h26M8 20h6" stroke="{c}" stroke-width="2.6" stroke-linecap="round"/>',
     'move': f'<path d="M4 11h20l-5-5M28 21H8l5 5" fill="none" stroke="{c}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',
     'msg': f'<path d="M4 6h24v16H13l-6 5v-5H4Z" fill="none" stroke="{c}" stroke-width="2.6" stroke-linejoin="round"/><path d="M10 12h12M10 16h8" stroke="{c}" stroke-width="2.6" stroke-linecap="round"/>',
     'star': f'<path d="m16 3 4 8.5 9 1.2-6.6 6.3 1.7 9L16 23.6 7.9 28l1.7-9L3 12.7l9-1.2Z" fill="none" stroke="{c}" stroke-width="2.6" stroke-linejoin="round"/>',
     'phone': f'<path d="M8 3h6l2 7-4 2.5a17 17 0 0 0 7.5 7.5L22 16l7 2v6c0 2-1.5 3.5-3.5 3.5C14 27 5 18 4.5 6.5 4.5 4.5 6 3 8 3Z" fill="none" stroke="{c}" stroke-width="2.6" stroke-linejoin="round"/>',
     'key': f'<circle cx="10" cy="16" r="6" fill="none" stroke="{c}" stroke-width="2.6"/><path d="M16 16h13M24 16v5M28 16v4" stroke="{c}" stroke-width="2.6" stroke-linecap="round"/>',
    }[name]
    return f'<svg viewBox="0 0 32 32" class="ic">{p}</svg>'

CSS = fonts + """
*{box-sizing:border-box}
html,body{margin:0;padding:0}
body{font-family:A,sans-serif;color:#17212B;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.sheet{width:var(--w);height:var(--h);position:relative;overflow:hidden;break-after:page;background:#fff;font-size:12.5pt;line-height:1.38;padding:0.55in 0.6in 0.75in}
.sheet:last-child{break-after:auto}
.run{position:absolute;top:0.28in;left:0.6in;right:0.6in;display:flex;justify-content:space-between;font-size:8.5pt;letter-spacing:.14em;text-transform:uppercase;color:#6b7885;font-weight:700}
.run b{color:#B8862B}
.foot{position:absolute;bottom:0.3in;left:0.6in;right:0.6in;display:flex;justify-content:space-between;align-items:flex-end;gap:20pt;border-top:1pt solid #d7dde3;padding-top:6pt;font-size:8.5pt;color:#6b7885;line-height:1.3}
.foot .pn{font-family:S,serif;font-size:12pt;color:#12283F;font-weight:700}
.head{display:flex;gap:18pt;align-items:flex-end;justify-content:space-between;margin:6pt 0 16pt;padding-bottom:12pt;border-bottom:2.5pt solid #12283F;position:relative}
.head:after{content:"";position:absolute;left:0;bottom:-2.5pt;width:64pt;height:2.5pt;background:#B8862B}
.eyebrow{font-size:9pt;letter-spacing:.16em;text-transform:uppercase;color:#B8862B;font-weight:700;margin-bottom:4pt}
h1{font-family:S,serif;font-weight:700;font-size:27pt;line-height:1.06;margin:0;color:#12283F;letter-spacing:-.01em}
.sub{font-size:13pt;margin:7pt 0 0;color:#38434D;max-width:5in}
.head img{height:92pt;width:auto;flex:none}
h2{font-family:S,serif;font-weight:700;font-size:15.5pt;margin:14pt 0 6pt;color:#12283F}
.ic{width:24pt;height:24pt;flex:none}
.panel{background:#FAF6EE;border-radius:10pt;padding:12pt 16pt}
.rule{background:#12283F;color:#fff;border-radius:12pt;padding:14pt 18pt;margin:14pt 0;display:flex;gap:14pt;align-items:center}
.rule .k{font-size:9pt;letter-spacing:.14em;text-transform:uppercase;color:#E7C77A;font-weight:700}
.rule .big{font-family:S,serif;font-size:20pt;line-height:1.12;font-weight:700}
.steps{display:flex;flex-direction:column;gap:9pt}
.step{display:flex;gap:13pt;align-items:flex-start}
.n{flex:none;width:28pt;height:28pt;border-radius:50%;background:#12283F;color:#fff;font-family:S,serif;font-weight:700;font-size:14pt;display:flex;align-items:center;justify-content:center}
.n.red{background:#B81D27}.n.green{background:#12663D}
.st{font-family:S,serif;font-weight:700;font-size:15pt;line-height:1.15;color:#12283F;display:block;margin-bottom:2pt}
.grid2{display:grid;grid-template-columns:1fr 1fr;gap:11pt 14pt}
.sign{border:1.5pt solid #d7dde3;border-radius:10pt;padding:11pt 13pt;display:flex;gap:11pt;align-items:flex-start;background:#fff}
.sign b{display:block;font-family:S,serif;font-size:13.5pt;color:#12283F;line-height:1.15;margin-bottom:4pt}
.mv{display:block;color:#12663D;font-weight:700;font-size:9pt;letter-spacing:.1em;text-transform:uppercase;margin-top:2pt}
.pair{border-radius:9pt;overflow:hidden;break-inside:avoid;font-size:11pt;line-height:1.28;border:1pt solid #e3e7eb}
.pair .t{background:#FBEDEE;padding:6pt 10pt;font-weight:700;color:#5d1015}
.pair .y{background:#EAF5EE;padding:6pt 10pt;color:#123d26}
.pair i{display:block;font-style:normal;font-size:8pt;letter-spacing:.14em;text-transform:uppercase;font-weight:700;margin-bottom:1pt}
.pair .t i{color:#B81D27}.pair .y i{color:#12663D}
.lbl{font-weight:700;font-size:10.5pt;color:#38434D;margin-top:10pt}
.line{border-bottom:1.2pt solid #17212B;height:24pt}
.ck{display:flex;gap:11pt;align-items:flex-start;margin-bottom:7pt;line-height:1.28}
.bx{flex:none;width:15pt;height:15pt;border:1.8pt solid #12283F;border-radius:3.5pt;margin-top:1pt;background:#fff}
.country{border-radius:9pt;background:#FAF6EE;padding:9pt 12pt;font-size:10.5pt;line-height:1.32}
.country b{display:block;font-family:S,serif;font-size:12.5pt;color:#12283F;margin-bottom:3pt}
.small{font-size:10.5pt;color:#38434D}
.quote{font-family:S,serif;font-size:13pt;color:#12283F;line-height:1.3}
/* cover */
.cover{background:#12283F;color:#fff;padding:0.7in 0.75in;display:flex;flex-direction:column}
.cover .frame{position:absolute;inset:0.32in;border:1pt solid rgba(231,199,122,.6);border-radius:6pt;pointer-events:none}
.cover .glow{position:absolute;right:-1.5in;top:-1.2in;width:5.5in;height:5.5in;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.12),rgba(255,255,255,0) 65%)}
.brand{display:flex;align-items:center;gap:9pt;font-family:S,serif;font-weight:700;font-size:15pt}
.shield{width:24pt;height:28pt}
.cover .ed{margin-top:auto;font-size:9pt;letter-spacing:.18em;text-transform:uppercase;color:#E7C77A;font-weight:700}
.cover h1{color:#fff;font-size:46pt;line-height:1.0;margin:10pt 0 0;max-width:5.2in}
.cover .lead{font-size:15pt;line-height:1.4;color:#dfe6ee;max-width:4.6in;margin:16pt 0 0}
.cover .chars{position:absolute;right:0.75in;bottom:1.35in;display:flex;align-items:flex-end;gap:6pt}
.cover .chars img{height:2.5in}
.cover .chars img.s{height:2.25in;opacity:.95}
.cover .inside{display:flex;flex-wrap:wrap;gap:6pt;margin:22pt 0 0;max-width:4.4in}
.cover .inside span{border:1pt solid rgba(255,255,255,.35);border-radius:20pt;padding:4pt 10pt;font-size:10pt}
.cover .bot{margin-top:auto;display:flex;justify-content:space-between;align-items:flex-end;border-top:1pt solid rgba(255,255,255,.25);padding-top:10pt;font-size:10pt;color:#dfe6ee}
.cover .free{background:#E7C77A;color:#12283F;font-weight:700;border-radius:20pt;padding:5pt 12pt;font-size:10pt;letter-spacing:.06em;text-transform:uppercase}
/* contents */
.toc{list-style:none;margin:0;padding:0;columns:1}
.toc li{display:flex;align-items:baseline;gap:8pt;padding:3.6pt 0;border-bottom:1pt dotted #b9c2cb;font-size:12.5pt}
.toc li .no{font-family:S,serif;font-weight:700;color:#B8862B;width:20pt}
.toc li .ti{flex:1;font-weight:700;color:#12283F}
.toc li .ds{display:inline;font-weight:400;color:#38434D;font-size:10.5pt}.toc li .ds:before{content:" · "}
/* poster */
.poster{background:#FAF6EE;padding:0.6in 0.6in 0.75in}
.poster .stop{background:#B81D27;color:#fff;border-radius:16pt;padding:20pt 24pt 22pt;text-align:center}
.poster .stop .k{font-size:11pt;letter-spacing:.2em;text-transform:uppercase;font-weight:700;opacity:.9}
.poster .stop .w{font-family:S,serif;font-weight:700;font-size:52pt;line-height:.98;margin-top:6pt}
.poster .tiles{display:grid;grid-template-columns:1fr 1fr;gap:10pt;margin-top:16pt}
.poster .tile{background:#fff;border-radius:12pt;padding:11pt 13pt;display:flex;gap:11pt;align-items:flex-start;border:1pt solid #e6dfd1}
.poster .tile b{display:block;font-family:S,serif;font-size:14pt;color:#12283F;line-height:1.15}
.poster .tile .ic{width:28pt;height:28pt}
.poster .never{margin-top:14pt;background:#12283F;color:#fff;border-radius:12pt;padding:12pt 16pt;font-size:13pt}
.poster .never b{color:#E7C77A}
/* wallet cards */
.wc{display:flex;flex-direction:column;gap:0.17in;align-items:center;margin-top:8pt}
.strip{position:relative;display:flex;width:7in;height:2in}
.strip .f,.strip .b{width:3.5in;height:2in;padding:11pt 13pt;font-size:9pt;line-height:1.3}
.strip .f{background:#12283F;color:#fff}
.strip .b{background:#fff;border:0.6pt solid #c9d1d9;border-left:none}
.strip .fold{position:absolute;left:3.5in;top:-0.16in;bottom:-0.16in;border-left:0.8pt dashed #6b7885}
.strip .cm{position:absolute;width:0.14in;height:0.14in;border-color:#6b7885;border-style:solid;border-width:0}
.cm.tl{left:-0.2in;top:-0.2in;border-right-width:.6pt;border-bottom-width:.6pt}
.cm.tr{right:-0.2in;top:-0.2in;border-left-width:.6pt;border-bottom-width:.6pt}
.cm.bl{left:-0.2in;bottom:-0.2in;border-right-width:.6pt;border-top-width:.6pt}
.cm.br{right:-0.2in;bottom:-0.2in;border-left-width:.6pt;border-top-width:.6pt}
.strip .f .t{font-family:S,serif;font-weight:700;font-size:15pt;line-height:1.05;color:#fff}
.strip .f .t em{font-style:normal;color:#F3B7BB}
.strip .f ul{margin:5pt 0 0;padding-left:12pt}
.strip .f .s{font-size:7pt;color:#c4cfda;margin-top:4pt}
.strip .b .h{font-family:S,serif;font-weight:700;font-size:11pt;color:#12283F}
.strip .b .l{display:flex;gap:6pt;align-items:flex-end;margin-top:6pt;font-weight:700;font-size:8.5pt}
.strip .b .l i{flex:1;border-bottom:0.8pt solid #17212B;height:12pt}
/* large print */
.lp{font-size:17pt;line-height:1.4}
.lp h1{font-size:34pt}
.lp .sub{font-size:16pt}
.lp .st{font-size:20pt}
.lp .n{width:36pt;height:36pt;font-size:18pt}
.lp .sign b{font-size:18pt}
.lp .ic{width:32pt;height:32pt}
.lp .rule .big{font-size:26pt}
.lp .pair{font-size:15pt}
.lp .pair i{font-size:10pt}
.lp .country{font-size:14.5pt}.lp .country b{font-size:17pt}
.lp .lbl{font-size:14pt}.lp .line{height:34pt}
.lp .foot{font-size:10pt}
.lp .head img{height:110pt}
"""

FOOT = 'Scam-Proof Money. Free to print and share. Please don’t edit or sell. General information only, not legal or financial advice.'

def head(no, title, sub, img=None):
    pic = f'<img src="{img}" alt="">' if img else ''
    eb = f'<div class="eyebrow">{no}</div>' if no else ''
    return f'<div class="head"><div>{eb}<h1>{title}</h1><p class="sub">{sub}</p></div>{pic}</div>'

def step(n, t, d='', cls=''):
    return f'<div class="step"><div class="n {cls}">{n}</div><div><span class="st">{t}</span>{d}</div></div>'

def rule(k, big, extra=''):
    return f'<div class="rule"><div><div class="k">{k}</div><div class="big">{big}</div>{extra}</div></div>'

# ---------- content (wording as fact-checked in Nov 2026) ----------
SIGNS = [('clock', 'They rush you', 'Pause. Hang up or close the chat, then contact the real organization yourself.'),
 ('shh', 'They want secrecy', 'Tell someone you trust, and call your bank using the number on your card.'),
 ('card', 'They ask for money in a strange way', 'Never pay a stranger with gift cards, cryptocurrency or cash. A real business takes a card.'),
 ('move', 'They ask you to move money or share a code', 'Hang up. Call the number on the back of your card.'),
 ('msg', 'They contacted you first', 'Don’t tap links or reply. Open the real app or website yourself.'),
 ('star', 'It sounds too good', 'Buy from the official site, and never invest with someone you only know by text.')]

LINES = [('This is your bank’s fraud team. Move your money to a safe account.', 'I’ll hang up and call the number on the back of my card.'),
 ('Don’t tell anyone, not even the bank.', 'Anyone who says keep it secret is a scammer. I’m telling my family.'),
 ('Grandma, it’s me. I’m in trouble. Don’t tell Mom.', 'What is our family safe word? If you can’t say it, I’ll call you back.'),
 ('I need the money now, in gift cards.', 'No. I never pay with gift cards. Goodbye.'),
 ('Your toll balance is overdue. Pay today.', 'Don’t reply. Check my real account. Forward the text to 7726.'),
 ('Hi Linda, are we still on for lunch?', 'Don’t reply. Block the number.'),
 ('To withdraw your profits, pay a fee first.', 'That is how this scam ends. I’m stopping.'),
 ('Zelle only. I don’t take cards.', 'Then no deal. I’ll use a credit card on the official site.'),
 ('Oops, I sent too much. Send back the difference.', 'I refund nothing until the money has cleared in my own account.'),
 ('Read me the code we just texted you.', 'No. A real bank never asks for that code.')]

CHK = [('Calls', ['Turn on call blocking or call labeling (phone settings, phone company, or an app).', 'Don’t trust caller ID. Hang up and call back on a number you already have.', 'US: sign up free at donotcall.gov. Scammers ignore it, so keep blocking on.']),
 ('Texts', ['Filter texts from unknown senders. iPhone: Settings, Apps, Messages, Screen Unknown Senders.', 'Don’t tap links in texts you didn’t expect.', 'US: forward scam texts to 7726 (SPAM), then delete them.']),
 ('Accounts', ['Turn on two-step sign-in: email first, then your bank.', 'Long passwords (15+ characters), different for each account.', 'Keep your phone’s software up to date.']),
 ('Family', ['Choose a family safe word. No safe word, no money.', 'Save your bank’s number from the back of your card in your contacts.'])]

CTY = [('United States', ['Call your bank or card company first.', 'Report: ReportFraud.ftc.gov', 'Online fraud: ic3.gov', 'Personal details stolen: IdentityTheft.gov', 'Scam texts: forward to 7726']),
 ('United Kingdom', ['Call your bank first.', 'England, Wales, N. Ireland: Report Fraud, 0300 123 2040 or reportfraud.police.uk', 'Scotland: Police Scotland, 101']),
 ('Canada', ['Call your bank first.', 'Canadian Anti-Fraud Centre: 1-888-495-8501', 'Then report to your local police and keep the file number']),
 ('Australia', ['Call your bank first.', 'Report: scamwatch.gov.au', 'Lost money online: ReportCyber at cyber.gov.au', 'Free identity help: IDCARE, 1800 595 160'])]

REPORT = [('United States', 'reportfraud.ftc.gov<br>FBI: ic3.gov<br>Identity stolen: identitytheft.gov'),
 ('United Kingdom', 'Report Fraud: reportfraud.police.uk<br>Call 159 to reach your bank<br>Scotland: Police Scotland, 101'),
 ('Canada', 'Canadian Anti-Fraud Centre<br>1-888-495-8501<br>antifraudcentre-centreantifraude.ca'),
 ('Australia', 'Scamwatch: scamwatch.gov.au<br>ReportCyber: cyber.gov.au<br>IDCARE: 1800 595 160')]

def signs_grid(items):
    return '<div class="grid2">' + ''.join(f'<div class="sign">{ic(i)}<div><b>{a}</b><span class="mv">Right move</span>{b}</div></div>' for i, a, b in items) + '</div>'

def pairs(items, cols=2):
    return f'<div class="grid2" style="grid-template-columns:repeat({cols},1fr);gap:8pt 11pt">' + ''.join(f'<div class="pair"><div class="t"><i>They say</i>“{a}”</div><div class="y"><i>You say</i>{b}</div></div>' for a, b in items) + '</div>'

# ---------- pages: (slug, title for contents, desc, html-fn(no)) ----------
P = {}
P['scam-warning-signs'] = ('Scam warning signs', 'The six signs that keep repeating', lambda no: head(no, 'Scam warning signs', 'The signs repeat. Learn the six, and the right move for each.', SLICK) + signs_grid(SIGNS) + rule('If you remember one thing', 'Hang up. Call back on a number you already have.'))
P['what-scammers-say'] = ('What scammers say, and what to say back', 'Ten lines, ten replies', lambda no: head(no, 'What scammers say, and what to say back', 'Keep this by the phone. The wording changes. The tricks don’t.', SLICK) + pairs(LINES))
P['if-someone-calls-asking-for-money'] = ('Someone is calling asking for money?', 'Five steps to keep by the phone', lambda no: head(no, 'Someone is calling asking for money?', 'Keep this by the phone.', SLICK) + '<div class="steps">' + step(1, 'Hang up', 'It’s fine to be rude. A real family member or bank will understand.', 'red') + step(2, 'Call back on a number you already have', 'Use the number saved in your phone, or the one on the back of your card. Never the number the caller gave you.') + step(3, 'Ask for the family safe word', 'No safe word means no money.') + step(4, 'Never pay this way', 'Gift cards, cryptocurrency, cash, or moving your money to a “safe account”. Real banks and agencies never ask.', 'red') + step(5, 'Tell someone you trust', 'Scammers want you to keep it secret. Don’t.', 'green') + '</div>' + rule('The right move is always the same', 'Hang up. Call back on a number you already have.') + '<p class="small">If you already paid or shared a code, call your bank straight away using the number on your card, then see the “I’ve been scammed” guide at Scam-Proof Money.</p>')
P['family-safe-word'] = ('Our family safe word', 'Set it up once in five minutes', lambda no: head(no, 'Our family safe word', 'Set it up once. It can stop a scam call.', JUNE) + '<h2 style="margin-top:0">How to set it up (5 minutes)</h2><div class="steps">' + step(1, 'Make it random', 'Two unrelated words work well, like “purple tractor”. No pet names, no birthdays, nothing anyone could guess.') + step(2, 'Share it face to face', 'Tell everyone in person, at a family dinner. Never by text, email or social media.') + step(3, 'No safe word, no money', 'Every time. If the caller can’t say it, hang up and call them back on the number you already have.', 'green') + '</div>' + rule('When someone calls asking for help', 'Say: “What’s our safe word?”', '<div style="margin-top:4pt;color:#dfe6ee">A real family member knows it. A scammer with a copied voice does not.</div>') + '<h2>Good to know</h2><div class="panel"><div class="ck"><span class="bx"></span><span>Memorize it. Please don’t write the word on this sheet or save it in your phone.</span></div><div class="ck"><span class="bx"></span><span>Change it if someone outside the family may have heard it.</span></div><div class="ck" style="margin:0"><span class="bx"></span><span>Include the grandchildren, and the grandparents.</span></div></div><div class="grid2" style="margin-top:6pt"><div><div class="lbl">Date we set our safe word</div><div class="line"></div></div><div><div class="lbl">Who knows it</div><div class="line"></div></div></div>')

def plan(no):
    rows = [('We chose our family safe word together, face to face.', 'Date'),
            ('Everyone who needs it knows it (grandparents too).', 'Who'),
            ('Our bank’s number, from the back of the card, is saved in each phone.', 'Done by'),
            ('Texts from unknown senders are filtered on each phone.', 'Done by'),
            ('Two-step sign-in is on for email and online banking.', 'Done by'),
            ('Everyone has a phone card by the phone and in their wallet.', 'Done by')]
    return head(no, 'Our family plan', 'Do it together in one sitting. Tick each box, then keep this page with your important papers.', JUNE) + \
      '<div class="panel" style="padding:4pt 16pt">' + ''.join(f'<div style="display:flex;gap:12pt;align-items:flex-end;padding:9pt 0;border-bottom:1pt dotted #b9c2cb"><span class="bx" style="margin-bottom:3pt"></span><span style="flex:1;line-height:1.25">{t}</span><span style="width:1.6in"><span class="small" style="font-size:8.5pt;font-weight:700">{l}</span><span style="display:block;border-bottom:1pt solid #17212B;height:14pt"></span></span></div>' for t, l in rows) + '</div>' + \
      rule('Our family rule', 'If anyone asks you for money, call', '<div style="display:flex;gap:8pt;align-items:flex-end;margin-top:6pt"><span style="flex:1;border-bottom:1.2pt solid #E7C77A;height:22pt"></span><span style="font-family:S,serif;font-size:16pt;font-weight:700">first, even if they say not to.</span></div>') + \
      '<div class="grid2"><div><div class="lbl">Who I call first</div><div class="line"></div></div><div><div class="lbl">Their number</div><div class="line"></div></div><div><div class="lbl">A second person I trust</div><div class="line"></div></div><div><div class="lbl">Their number</div><div class="line"></div></div></div>' + \
      '<p class="small" style="margin-top:12pt">Look at this plan again once a year, and whenever someone gets a new phone.</p>'
P['family-plan'] = ('Our family plan', 'A fill-in worksheet to do together', plan)

P['important-numbers'] = ('Our important numbers', 'Fill in once, plus where to report', lambda no: head(no, 'Our important numbers', 'Fill this in once. Keep it somewhere you can find it fast.', JUNE) + '<div class="grid2" style="gap:2pt 18pt">' + ''.join(f'<div><div class="lbl">{x}</div><div class="line"></div></div>' for x in ['My bank (number from the back of my card)', 'My credit or debit card company', 'My phone company', 'Family member I call first', 'Another person I trust', 'Local police (non-emergency)']) + '</div><h2>Where to report a scam</h2><div class="grid2" style="gap:9pt 12pt">' + ''.join(f'<div class="country"><b>{n}</b>{t}</div>' for n, t in REPORT) + '</div><p class="small" style="margin-top:10pt"><b>Scam texts (US, UK, Canada):</b> forward the message to 7726, then delete it. Only use numbers you wrote down yourself or found on your card. Never a number from a message or caller.</p>')

P['phone-checklist'] = ('Scam-proof a phone in 10 minutes', 'A tick-box checklist', lambda no: head(no, 'Scam-proof a phone in 10 minutes', 'Tick each box. Based on US Federal Trade Commission advice.', JUNE) + '<div class="grid2" style="gap:4pt 18pt">' + ''.join(f'<div><h2 style="display:flex;gap:8pt;align-items:center">{ic(icn)}{g}</h2>' + ''.join(f'<div class="ck"><span class="bx"></span><span>{t}</span></div>' for t in ts) + '</div>' for (g, ts), icn in zip(CHK, ['phone', 'msg', 'key', 'shh'])) + '</div>' + rule('Ten minutes now', 'Do it together with a parent or grandparent.'))

P['talking-with-a-parent-or-grandparent'] = ('Talking with a parent or grandparent', 'Five ways to start without shame', lambda no: head(no, 'Talking with a parent or grandparent about scams', 'Five ways to start the conversation without shame.', JUNE) + '<div class="steps">' + step(1, 'Start with a story, not a warning', '<span class="quote">“I saw a scam where the caller copied someone’s voice. It’s scary how real it sounds.”</span>') + step(2, 'Say it can happen to anyone', 'Smart, careful people get caught, because scammers are professionals.') + step(3, 'Agree on one rule', '<span class="quote">“If anyone asks you for money, call me first, even if they say not to.”</span>') + step(4, 'Set up the family safe word together', 'Do it in person. It takes five minutes.') + step(5, 'Make it safe to tell you', 'If something goes wrong, say “Thank you for telling me.” Shame keeps people quiet, and silence helps scammers.', 'green') + '</div>' + rule('If they have already been scammed', 'Stay calm and kind.', '<div style="margin-top:4pt;color:#dfe6ee">Help them call their bank using the number on the back of their card, then report it. The “I’ve been scammed” guide at Scam-Proof Money has the steps for each country.</div>'))

P['if-it-already-happened'] = ('If it already happened', 'First steps and who to call', lambda no: head(no, 'If it already happened', 'Act fast. Being scammed can happen to anyone.', JUNE) + '<div class="steps">' + step(1, 'Stop.', 'Stop paying and stop replying. Don’t click anything else they send.', 'red') + step(2, 'Call your bank now.', 'Use the number on the back of your card. Say it was fraud and ask them to stop the payment.', 'red') + step(3, 'Lock your accounts.', 'If you shared a password or a code, change that password and turn on two-step sign-in.') + step(4, 'Report it.', 'Find your country below. Reporting helps even if you lost nothing.') + step(5, 'Watch for the second scam.', 'Anyone who offers to get your money back for a fee is a scammer too.', 'green') + '</div><div class="grid2" style="gap:8pt 11pt;margin-top:12pt">' + ''.join(f'<div class="country"><b>{n}</b>' + '<br>'.join(xs) + '</div>' for n, xs in CTY) + '</div>')

def pcard():
    return """<div style="border:2.5pt solid #12283F;border-radius:12pt;padding:12pt 18pt;background:#fff">
<div style="font-family:S,serif;font-weight:700;font-size:23pt;color:#B81D27;line-height:1.05;margin-bottom:6pt">STOP. Hang up. Call back.</div>
<div class="ck"><span class="bx"></span><span>Hang up, even if it sounds like family.</span></div>
<div class="ck"><span class="bx"></span><span>Call back on a number you already have.</span></div>
<div class="ck"><span class="bx"></span><span>Ask for the family safe word. No safe word, no money.</span></div>
<div class="ck"><span class="bx"></span><span>Never pay with gift cards, crypto or a payment app.</span></div>
<div class="ck"><span class="bx"></span><span>Banks never ask you to move your money.</span></div>
<div style="font-weight:700;color:#12283F;margin:4pt 0">Already sent money? Call your bank now.</div>
<div class="grid2" style="gap:0 14pt"><div style="display:flex;gap:6pt;align-items:flex-end;font-weight:700">My bank:<i style="flex:1;border-bottom:1.2pt solid #17212B;height:16pt"></i></div><div style="display:flex;gap:6pt;align-items:flex-end;font-weight:700">Family:<i style="flex:1;border-bottom:1.2pt solid #17212B;height:16pt"></i></div></div></div>"""
P['phone-card'] = ('Phone card', 'Two cut-out cards for the phone and wallet', lambda no: head(no, 'Phone card', 'Print, cut along the dotted line, and keep one by the phone and one in your wallet.', SLICK) + pcard() + '<div style="border-top:1.5pt dashed #6b7885;margin:16pt 0;position:relative"><span style="position:absolute;left:50%;top:-7pt;transform:translateX(-50%);background:#fff;padding:0 8pt;font-size:8.5pt;color:#6b7885;letter-spacing:.14em;text-transform:uppercase">cut here</span></div>' + pcard())

def wallet(no):
    fronts = [('Before you pay anyone', '<em>STOP.</em> Hang up.<br>Call back.', ['Call back on a number you already have.', 'No family safe word, no money.', 'Never gift cards, crypto or cash.']),
              ('Is it really your bank?', 'Banks never ask you to <em>move your money.</em>', ['Never read out a code texted to you.', 'Hang up. Call the number on your card.', 'Never let a caller control your phone.'])]
    def strip(f):
        k, t, b = f
        return f'''<div class="strip"><span class="cm tl"></span><span class="cm tr"></span><span class="cm bl"></span><span class="cm br"></span>
<div class="f"><div style="font-size:7pt;letter-spacing:.16em;text-transform:uppercase;color:#E7C77A;font-weight:700;margin-bottom:3pt">{k}</div><div class="t">{t}</div><ul>{''.join(f"<li>{x}</li>" for x in b)}</ul></div>
<div class="b"><div class="h">Already sent money? Call your bank now.</div>
<div class="l">My bank:<i></i></div><div class="l">I call first:<i></i></div><div class="l">Their number:<i></i></div>
<div style="font-size:7pt;color:#6b7885;margin-top:6pt">Scam-Proof Money · {SITE}</div></div><span class="fold"></span></div>'''
    return '<style>.wallet .head{margin:0 0 4pt;padding-bottom:6pt}.wallet .eyebrow{margin-bottom:1pt}.wallet h1{font-size:22pt}.wallet .sub{font-size:11pt;margin-top:3pt}</style><div class="wallet">' + head(no, 'Wallet cards', 'Cut on the corner marks, fold on the dashed line: a two-sided card for every wallet.') + '<div class="wc">' + ''.join(strip(f) for f in [fronts[0], fronts[1], fronts[0], fronts[1]]) + '</div></div>'
P['wallet-cards'] = ('Wallet cards', 'Fold-over cards with cut marks', wallet)

def poster(no):
    tiles = ''.join(f'<div class="tile">{ic(i, "#B81D27")}<div><b>{a}</b><span style="font-size:11pt">{b}</span></div></div>' for i, a, b in SIGNS)
    return f'''<div class="stop"><div class="k">Before you pay anyone</div><div class="w">STOP. Hang up.<br>Call back.</div><div style="font-size:14pt;margin-top:8pt;opacity:.95">On a number you already have. Never the one they gave you.</div></div>
<div style="font-family:S,serif;font-weight:700;font-size:16pt;color:#12283F;margin:16pt 0 0">The six warning signs</div>
<div class="tiles">{tiles}</div>
<div class="never">No family safe word, <b>no money.</b> Real banks and agencies never ask for gift cards, crypto or cash, and never ask you to move your money.</div>'''
P['fridge-poster'] = ('Fridge poster', 'The one rule and the six signs', poster)


LINES2 = [('Take your cash out and put it in a Bitcoin ATM to keep it safe.', 'No. Real businesses and agencies never tell you to use a Bitcoin ATM. I\u2019ll call my bank on the number on my card.'),
 ('Grandpa, it\u2019s me. I\u2019m in trouble. Please don\u2019t tell anyone.', 'Tell me something only my real grandchild would know. I\u2019ll call you back on the number I have.'),
 ('Your Social Security number has been suspended.', 'Hang up. I\u2019ll check my own Social Security account myself.'),
 ('You missed jury duty. Pay a fine or be arrested.', 'Courts don\u2019t call to demand a fine. I\u2019ll call the court on a number I find myself.'),
 ('Your power will be cut off in 30 minutes unless you pay.', 'I\u2019ll call my utility on the number on my bill.'),
 ('Your grandson is in jail. A driver will pick up the bail cash. Keep it secret.', 'No driver gets cash from me. I\u2019m calling my family on the number I have.'),
 ('I\u2019ll text you a code. Read it back so I know you\u2019re real.', 'No. A code is only for me. Blocked.'),
 ('Your Medicare card is expiring. Read me your number.', 'Medicare won\u2019t call for that. I\u2019ll call 1-800-MEDICARE (1-800-633-4227).'),
 ('I sent you money by mistake. Please send it back.', 'I won\u2019t send anything back. I\u2019ll contact the payment app\u2019s support.'),
 ('Famous face, guaranteed returns. Invest today.', 'A famous face promising easy money is fake. I won\u2019t tap. I\u2019ll report the ad.'),
 ('Thanks for calling your bank. Read me the code we just texted you.', 'I found this number in a search. I\u2019ll hang up and call the number on the back of my card.'),
 ('It\u2019s really me. You know my voice.', 'Voices can be copied. What\u2019s our family safe word?'),
 ('Did you make a $1,200 purchase? Reply YES or NO.', 'I won\u2019t reply. I\u2019ll check my bank\u2019s app or call the number on my card.')]
# Eps 39-52 (wording from each guide's answer / rightMove)
LINES3 = [('This is the IRS. Pay with gift cards today or be arrested.', 'The IRS doesn’t ask for gift cards. I’ll check my tax account on the official website.'),
 ('Donate right now. Gift cards are fastest.', 'Real charities don’t need gift cards. I’ll look you up and give my own way.'),
 ('You qualify for a lower card rate. Press 1.', 'I’ll call the number on the back of my card and ask for it myself, for free.'),
 ('You owe a debt. Pay now or go to jail.', 'Send me the details in writing. Real collectors can’t threaten me with arrest.'),
 ('We can forgive your student loans for a small fee.', 'Real help is free. I’ll go to StudentAid.gov or my loan servicer.')]
LINES4 = [('You’ve been charged $399. Call this number to cancel.', 'I won’t call. I’ll check my bank or card statement myself.'),
 ('Your storage is full. Your photos will be deleted today.', 'I won’t tap. I’ll check my storage in my phone’s own settings.'),
 ('I have your password and a video of you. Send Bitcoin.', 'It’s a bluff. I won’t pay or reply. I’ll change that password and report it.'),
 ('You’ve won! Just pay the fee to claim your prize.', 'Real prizes are free. I won’t pay to collect one.'),
 ('Unpaid traffic ticket. Pay now or lose your license.', 'I won’t tap. I’ll contact the DMV on a number I already know is real.'),
 ('Your account will be disabled. Appeal here.', 'I won’t tap. I’ll open the real app and check my account there.'),
 ('I have two tickets to the sold-out show. Pay me by app.', 'I only buy from the official seller or an established reseller, by credit card.'),
 ('Wire the deposit today to hold the rental.', 'I don’t wire money. I’ll book on the real site and pay by credit card.')]
BY_PHONE = [LINES2[k] for k in (0, 1, 2, 3, 4, 5, 7, 10, 11)] + LINES3
ONLINE = [LINES2[k] for k in (6, 8, 9, 12)] + LINES4
assert len(BY_PHONE) + len(ONLINE) == len(LINES2) + len(LINES3) + len(LINES4)
T2 = '<style>.t2 .head{margin:0 0 8pt;padding-bottom:6pt}.t2 .head img{height:56pt}.t2 h1{font-size:23pt}.t2 .sub{font-size:11pt}.t2 .grid2{gap:6pt 10pt!important}.t2 .pair{font-size:9.8pt;line-height:1.24}.t2 .pair i{font-size:7pt;display:inline;margin-right:5pt}.t2 .pair .t,.t2 .pair .y{padding:4pt 8pt}.t2 .rule{margin:8pt 0 0;padding:8pt 14pt}.t2 .rule .big{font-size:15pt}.t2 .panel{margin-top:8pt;font-size:10.5pt}</style><div class="t2">'
P['more-scammer-lines'] = ('Scam lines on the phone', 'Fourteen more calls, and what to say', lambda no: T2 + head(no, 'Scam lines on the phone', 'Fourteen more calls, and what to say back. Keep this by the phone too.', SLICK) + pairs(BY_PHONE) + rule('The pattern never changes', 'Hang up. Call back on a number you already have.') + '</div>')
P['scam-lines-online'] = ('Scam lines by text, email and online', 'Twelve more messages, and what to do', lambda no: T2 + head(no, 'Scam lines by text, email and online', 'Twelve more messages, and the right answer to each.', SLICK) + pairs(ONLINE) + '<div class="panel"><b style="color:#12283F">Buying a gift card in a store?</b> Check it first. Look for a scratched-off PIN cover, removed stickers or torn packaging. If it looks tampered with, tell a cashier and pick another card.</div>' + rule('Every time', 'Don’t tap, don’t reply. Check it yourself in the real app or website.') + '</div>')

NEVER = [('A court', 'never calls or texts to demand a fine for missed jury duty, and never texts or emails an arrest warrant.'),
 ('Social Security', 'never suspends your number, threatens you with arrest, or asks for gift cards, wire transfers, internet currency or mailed cash.'),
 ('Medicare', 'never calls to verify your card or ask for your number. Your new card is free.'),
 ('A utility company', 'never demands immediate payment to avoid a same-day shut-off, and never asks for gift cards or cryptocurrency.'),
 ('Your bank', 'never asks you to move your money to keep it safe, and never needs the code it just texted you.'),
 ('Any real business or agency', 'never tells you to use a Bitcoin ATM to protect your money or fix a problem.'),
 ('A real court or police officer', 'never sends a driver to your home to collect bail money.'),
 ('A real buyer', 'never needs you to read back a verification code.')]
def never(no):
    rows = ''.join(f'<div class="sign" style="align-items:center"><div style="flex:none;width:21%;font-family:S,serif;font-weight:700;font-size:13pt;color:#B81D27;line-height:1.15">{a}</div><div style="flex:1"><b style="font-family:A,sans-serif;font-size:12.5pt;display:inline;color:#12283F">never</b> {b.replace("never ", "", 1)}</div></div>' for a, b in NEVER)
    return '<style>.t3 .head{margin:0 0 10pt;padding-bottom:8pt}.t3 .head img{height:64pt}.t3 h1{font-size:24pt}.t3 .sub{font-size:11.5pt}.t3 .sign{padding:8pt 12pt}.t3 .rule{margin:10pt 0 0;padding:10pt 16pt}</style><div class="t3">' + head(no, 'Who never asks for what', 'If anyone says they are one of these and asks for the thing on the right, it\u2019s a scam.', JUNE) + f'<div class="steps" style="gap:8pt">{rows}</div>' + rule('Still not sure?', 'Hang up. Call the real number on your card or bill.') + '</div>'
P['who-never-asks'] = ('Who never asks for what', 'What real agencies and businesses never do', never)

ORDER = ['scam-warning-signs', 'what-scammers-say', 'more-scammer-lines', 'scam-lines-online', 'who-never-asks', 'if-someone-calls-asking-for-money', 'family-safe-word', 'family-plan', 'important-numbers', 'phone-checklist', 'talking-with-a-parent-or-grandparent', 'if-it-already-happened', 'phone-card', 'wallet-cards', 'fridge-poster']

def cover(title='The Family Protection Kit', lead='Printable sheets, cards and a fridge poster to help your family spot a scam, and know the one right move.', tags=None, ed=EDITION):
    tags = tags or ['Warning signs', 'What to say back', 'Who never asks', 'Family safe word', 'Family plan', 'Important numbers', 'Phone checklist', 'Wallet cards', 'Fridge poster']
    return f'''<div class="frame"></div><div class="glow"></div>
<div class="brand">{SHIELD}Scam-Proof Money</div>
<div style="margin-top:1.1in" class="ed">{ed}</div>
<h1>{title}</h1>
<p class="lead">{lead}</p>
<div class="inside">{''.join(f"<span>{t}</span>" for t in tags)}</div>
<div class="chars"><img class="s" src="{SLICK}" alt=""><img src="{JUNE}" alt=""></div>
<div class="bot"><span>{SITE}</span><span class="free">Free to print and share</span></div>'''

def contents(order, numbering):
    items = ''.join(f'<li><span class="no">{numbering[s]:02d}</span><span class="ti">{P[s][0]}<span class="ds">{P[s][1]}</span></span><span class="no" style="width:auto">p.{numbering[s]+2}</span></li>' for s in order)
    return head('Welcome', 'Inside this kit', 'Scammers change the story, but the tricks repeat. These pages help your whole family spot them, and know what to do.', JUNE) + \
      f'<ol class="toc">{items}</ol>' + \
      '<div class="grid2" style="margin-top:10pt"><div class="panel"><b style="color:#12283F">How to use it</b><div class="small" style="margin-top:3pt">Print the warning signs for the fridge, the phone card for beside the phone, and the wallet cards for everyone’s wallet. Do the family plan together.</div></div><div class="panel"><b style="color:#12283F">Free to share</b><div class="small" style="margin-top:3pt">Print as many copies as you like for family, friends and neighbours. Please don’t edit or sell them. A large-print edition is free at ' + SITE + '.</div></div></div>'

def back():
    return f'''<div class="frame"></div>
<div class="brand">{SHIELD}Scam-Proof Money</div>
<div style="margin-top:1.2in;font-family:S,serif;font-weight:700;font-size:30pt;line-height:1.1;max-width:5in">Hang up. Call back on a number you already have.</div>
<p class="lead">Scam-Proof Money explains scams in plain language, with the warning signs and the one right move. Every guide lists its sources and the date we last reviewed it.</p>
<p class="lead" style="font-size:12pt">Free guides, tools and short videos at <b style="color:#E7C77A">{SITE}</b></p>
<div class="chars"><img src="{JUNE}" alt=""></div>
<div class="bot"><span style="max-width:4.8in;font-size:8.5pt">{FOOT}</span><span>{EDITION}</span></div>'''

def sheet(body, cls='', run_left='Family Protection Kit', run_right='', pn=''):
    if 'cover' in cls:
        return f'<section class="sheet {cls}">{body}</section>'
    foot = f'<div class="foot"><span>{FOOT}<br>{SITE}</span><span class="pn">{pn}</span></div>'
    return f'<section class="sheet {cls}"><div class="run"><span>Scam-Proof Money · {run_left}</span><b>{run_right}</b></div>{body}{foot}</section>'

def poster_sheet(body, lp=''):
    return f'<section class="sheet poster {lp}">{body}<div class="foot"><span>{FOOT}<br>{SITE}</span><span class="pn"></span></div></section>'

def doc(sheets, w, h):
    return f'<!doctype html><html><head><meta charset="utf-8"><style>@page{{size:{w} {h};margin:0}}:root{{--w:{w};--h:{h}}}{CSS}</style></head><body>{"".join(sheets)}</body></html>'

# ---------- large print ----------
LP = []
LP.append(('lp', head('', 'The one rule', 'If anyone calls, texts or emails asking for money or details:', SLICK) + rule('Every time', 'Hang up. Call back on a number you already have.') + '<div class="steps">' + step(1, 'Hang up', 'Even if it sounds like family or your bank.', 'red') + step(2, 'Call back', 'On the number on your card, or one saved in your phone.') + step(3, 'No safe word, no money', 'Ask for the family safe word.', 'green') + '</div>'))
LP.append(('lp', head('', 'Never pay this way', 'Real banks and agencies never ask for these.', SLICK) + '<div class="steps">' + step('✕', 'Gift cards', '', 'red') + step('✕', 'Cryptocurrency or a Bitcoin machine', '', 'red') + step('✕', 'Cash handed to a courier', '', 'red') + step('✕', 'Moving your money to a “safe account”', '', 'red') + step('✕', 'Reading out a code that was texted to you', '', 'red') + '</div>' + rule('Already sent money?', 'Call your bank now, on the number on your card.')))
LP.append(('lp', head('', 'Who never asks for what', 'If anyone says they are one of these and asks for it, it is a scam.', None) + '<div class="steps" style="gap:12pt">' + ''.join(f'<div class="sign" style="flex-direction:column;gap:2pt"><b style="color:#B81D27">{a}</b>never {b.replace("never ", "", 1)}</div>' for a, b in [NEVER[0], NEVER[1], NEVER[2], NEVER[3], NEVER[4]]) + '</div>'))
LP.append(('lp', head('', 'Warning signs (1 of 2)', 'The signs repeat. Learn them, and the right move.', None) + '<div class="steps" style="gap:16pt">' + ''.join(f'<div class="sign">{ic(i)}<div><b>{a}</b><span class="mv">Right move</span>{b}</div></div>' for i, a, b in SIGNS[:3]) + '</div>'))
LP.append(('lp', head('', 'Warning signs (2 of 2)', 'The signs repeat. Learn them, and the right move.', None) + '<div class="steps" style="gap:16pt">' + ''.join(f'<div class="sign">{ic(i)}<div><b>{a}</b><span class="mv">Right move</span>{b}</div></div>' for i, a, b in SIGNS[3:]) + '</div>'))
LP.append(('lp', head('', 'What to say back (1 of 2)', 'Keep this by the phone.', None) + pairs(LINES[:5], 1)))
LP.append(('lp', head('', 'What to say back (2 of 2)', 'Keep this by the phone.', None) + pairs(LINES[5:], 1)))
LP.append(('lp', head('', 'Our family safe word', 'Set it up once. It can stop a scam call.', JUNE) + '<div class="steps">' + step(1, 'Make it random', 'Two unrelated words, like “purple tractor”.') + step(2, 'Share it face to face', 'Never by text, email or social media.') + step(3, 'No safe word, no money', 'If the caller can’t say it, hang up and call them back.', 'green') + '</div>' + '<p>Memorize it. Please don’t write it down or save it in your phone.</p>'))
LP.append(('lp', head('', 'If it already happened', 'Act fast. It can happen to anyone.', JUNE) + '<div class="steps">' + step(1, 'Stop.', 'Stop paying and stop replying.', 'red') + step(2, 'Call your bank now.', 'Use the number on the back of your card.', 'red') + step(3, 'Lock your accounts.', 'Change any password you shared.') + step(4, 'Report it.', 'See the next page.') + step(5, 'Watch for the second scam.', 'Anyone offering to get your money back for a fee is a scammer too.', 'green') + '</div>'))
LP.append(('lp', head('', 'Who to call', 'Call your bank first, then report it.', None) + '<div class="steps" style="gap:12pt">' + ''.join(f'<div class="country"><b>{n}</b>' + '<br>'.join(xs[1:]) + '</div>' for n, xs in CTY) + '</div>'))
LP.append(('lp', head('', 'Our important numbers', 'Fill this in once.', JUNE) + ''.join(f'<div class="lbl">{x}</div><div class="line"></div>' for x in ['My bank (from the back of my card)', 'My card company', 'Family member I call first', 'Another person I trust', 'My phone company'])))

def build(size, w, h):
    d = f'/tmp/kit/{size}'
    os.makedirs(d, exist_ok=True)
    numbering = {s: i + 1 for i, s in enumerate(ORDER)}
    # single pages (existing file names kept)
    for s in ORDER:
        if s == 'fridge-poster':
            sh = poster_sheet(P[s][2](''))
        else:
            sh = sheet(P[s][2](''), run_right=P[s][0])
        open(f'{d}/{s}.html', 'w').write(doc([sh], w, h))
    # booklet
    pages = [sheet(cover(), 'cover'), sheet(contents(ORDER, numbering), pn='2', run_right='Contents')]
    for s in ORDER:
        no = f'{numbering[s]:02d}'
        if s == 'fridge-poster':
            pages.append(poster_sheet(P[s][2](no)))
        else:
            pages.append(sheet(P[s][2](no), run_right=f'{no} · {P[s][0]}', pn=str(numbering[s] + 2)))
    pages.append(sheet(back(), 'cover'))
    open(f'{d}/family-protection-kit-booklet.html', 'w').write(doc(pages, w, h))
    # large print
    lp = [sheet(cover('The Family Protection Kit', 'Large-print edition. The most important pages, in bigger type.', ['The one rule', 'Never pay this way', 'Warning signs', 'What to say back', 'Who never asks', 'Safe word', 'Who to call', 'Important numbers'], EDITION + ' · Large print'), 'cover')]
    lp += [sheet(b, 'lp', 'Large print', f'Page {i+2}', str(i + 2)) for i, (_, b) in enumerate(LP)]
    open(f'{d}/family-protection-kit-large-print.html', 'w').write(doc(lp, w, h))
    # covers for site images
    open(f'{d}/_cover.html', 'w').write(doc([sheet(cover(), 'cover')], w, h))

build('letter', '8.5in', '11in')
build('a4', '210mm', '297mm')
print('ok', ORDER)
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'extras.py')).read())
