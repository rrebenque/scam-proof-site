# Extra downloads: the Spot the scam quiz and the talk kit (facilitator guide + 16:9 slides).
# Run by gen.py at the end (exec), so it uses gen.py's helpers and data (head, step, rule,
# sheet, doc, SIGNS, LINES, LINES2, NEVER, CTY, SLICK, JUNE, SHIELD, SITE).
# Wording rule: nothing new. Messages come from src/data/examples.ts, right moves are each
# guide's rightMove, warning signs are shortened from each guide's redFlags.

QUIZ = [
  ('Text message', '+1 (555) 017-2049', ['State Toll Svcs: You have an unpaid toll balance of $6.99. Pay today to avoid a late fee: tolls-pay-now[.]com'],
   ['Tap the link and pay the $6.99 before the late fee.', 'Call the number the text came from to ask about it.', 'Don’t tap the link. Open your real toll app yourself, then forward the text to 7726.'], 2,
   ['A toll text you weren’t expecting', 'Pressure to pay today', 'A link you didn’t open yourself'], 'toll-text'),
  ('Chat message', '+1 (555) 013-8862', ['Hi Mum, I dropped my phone. This is my new number. Save this one and delete the old one x', 'I can’t call yet, the mic is broken. Can you pay a bill for me? It’s $800. Pay it to R. Mendez, he’s my flatmate. Today please x'],
   ['Call your child on the number you already have. Then block and report the new number.', 'Pay the bill. It’s due today.', 'Save the new number and delete the old one, like they asked.'], 0,
   ['A new number saying it’s your child', 'A reason they can’t call', 'Payment to someone else’s account'], 'hi-mum'),
  ('Phone call', 'Unknown number', ['“Grandma? It’s me. I’ve been in a car accident and I need money for a lawyer right now.”', '“Please don’t tell Mom and Dad. The lawyer says you can pay with gift cards from the store.”'],
   ['Buy the gift cards, and tell Mom and Dad later.', 'Hang up. Call them back on the number you already have.', 'Ask the lawyer for his number and call him.'], 1,
   ['A relative in an emergency', 'Keep it secret', 'Pay with gift cards'], 'voice-clone'),
  ('Phone call', 'Caller ID: Your Bank Fraud Team', ['“We’ve stopped a suspicious payment. We need to act in the next few minutes.”', '“Read me the code we just texted you. Then we’ll move your savings to a new safe account. Don’t tell the branch staff.”'],
   ['Read out the code so they can confirm it’s you.', 'Call back the number that called you, to check.', 'Hang up. Call the number on the back of your card, not the number that called you.'], 2,
   ['Move your money to keep it safe', 'Read out a texted code', 'Keep it secret, act now'], 'safe-account'),
  ('Email', 'An invoice sent through a real payment service', ['Invoice from Tech Store: Laptop, $499.00 due.', 'Note from seller: Didn’t order this? Call 1-888-555-0147 now to cancel.'],
   ['Don’t call any number in an invoice note. Open the PayPal app or website yourself and report it there.', 'Call the number in the note to cancel it.', 'Pay it now and ask for a refund later.'], 0,
   ['A bill for something you never bought', 'A note with a phone number to call'], 'paypal-invoice'),
  ('Pop-up on a computer', 'A web page in your browser', ['⚠ VIRUS DETECTED! Your computer is locked. Do not close this window.', 'Call Support Tech now: 1-888-555-0143'],
   ['Call the number before the damage spreads.', 'Don’t call. Close the browser and restart your computer.', 'Click the pop-up to find out more.'], 1,
   ['A pop-up with a phone number', 'Alarms and “don’t close this window”'], 'popup'),
  ('Text message', '+1 (555) 019-3346', ['Parcel Service: We were unable to deliver your package. A $1.99 redelivery fee is due. Pay and update your address here: parcel-redeliver[.]info', 'Unpaid parcels are returned after 24 hours.'],
   ['Pay the $1.99. It’s only a small fee.', 'Tap the link just to update your address, without paying.', 'Don’t tap the link. Check your tracking in the courier’s own app or website, and forward the text to 7726.'], 2,
   ['A fee before delivery', 'A link to pay', 'A 24-hour deadline'], 'parcel-redelivery-fee'),
  ('Text message', '+1 (555) 019-3307', ['First Hometown Bank: Did you attempt a purchase of $1,200.00 at ElectroMart? Reply YES or NO.', 'Thank you. A fraud specialist will call you shortly to protect your account.'],
   ['Don’t reply to the text. Call the number on the back of your card, or check your account in your bank’s app.', 'Reply NO so the bank blocks the purchase.', 'Wait for the fraud specialist to call.'], 0,
   ['A big purchase you didn’t make, reply YES or NO', 'A “fraud department” that calls you next'], 'fake-bank-fraud-alert-text'),
]
L3 = 'ABC'

QCSS = """<style>.qz .head{margin:0 0 10pt;padding-bottom:8pt}.qz .head img{height:62pt}.qz h1{font-size:23pt}.qz .sub{font-size:11.5pt}
.qz .qs{display:grid;grid-template-columns:1fr 1fr;gap:10pt 12pt}
.qz .q{border:1.2pt solid #d7dde3;border-radius:10pt;padding:10pt 12pt;font-size:11.2pt;line-height:1.32}
.qz .qh{display:flex;gap:7pt;align-items:center;margin-bottom:6pt}.qz .qh .n{width:22pt;height:22pt;font-size:12pt}
.qz .ch{font-size:7.5pt;letter-spacing:.12em;text-transform:uppercase;font-weight:700;color:#6b7885;line-height:1.2}.qz .ch b{display:block;color:#12283F;letter-spacing:0;text-transform:none;font-size:9.8pt}
.qz .msg{background:#EEF1F5;border-radius:9pt 9pt 9pt 2pt;padding:5pt 8pt;margin:0 0 4pt;color:#17212B}
.qz .ask{font-weight:700;color:#12283F;margin:7pt 0 3pt}
.qz .op{display:flex;gap:6pt;margin:3pt 0}.qz .op i{flex:none;font-style:normal;font-weight:700;width:14pt;height:14pt;border:1.3pt solid #12283F;border-radius:50%;font-size:8pt;display:flex;align-items:center;justify-content:center;margin-top:0}
.qz .an{display:flex;gap:10pt;align-items:flex-start;border-bottom:1pt dotted #b9c2cb;padding:7.5pt 0;font-size:11.5pt;line-height:1.3}.qz .an .n{width:32pt;height:28pt;border-radius:14pt;font-size:12pt;background:#12663D}
.qz .an .w{color:#B81D27;font-size:10.3pt;margin-top:2pt}.qz .rule{margin:10pt 0 0;padding:10pt 16pt}.qz .rule .big{font-size:17pt}</style>"""

def qcard(i, q):
    ch, frm, msgs, opts = q[:4]
    return (f'<div class="q"><div class="qh"><div class="n">{i+1}</div><div class="ch">{ch}<b>{frm}</b></div></div>' + ''.join(f'<div class="msg">{m}</div>' for m in msgs)
            + '<div class="ask">What’s the right move?</div>' + ''.join(f'<div class="op"><i>{L3[k]}</i><span>{o}</span></div>' for k, o in enumerate(opts)) + '</div>')

def quiz_pages():
    p1 = QCSS + '<div class="qz">' + head('Quiz', 'Spot the scam', 'Read each message and pick the right move. Answers on page 3. All names, numbers and links are made up.', SLICK) + '<div class="qs">' + ''.join(qcard(i, q) for i, q in enumerate(QUIZ[:4])) + '</div></div>'
    p2 = QCSS + '<div class="qz">' + head('Quiz', 'Spot the scam (2 of 2)', 'Four more. Then turn the page for the answers.', SLICK) + '<div class="qs">' + ''.join(qcard(i + 4, q) for i, q in enumerate(QUIZ[4:])) + '</div></div>'
    ans = ''.join(f'<div class="an"><div class="n">{i+1}{L3[q[4]]}</div><div><b>{q[3][q[4]]}</b><div class="w">Warning signs: {" · ".join(q[5])}</div></div></div>' for i, q in enumerate(QUIZ))
    p3 = QCSS + '<div class="qz">' + head('Answers', 'Answers', 'Every one of these was a scam. The right move is always to stop, and check for yourself.', JUNE) + ans + rule('The pattern never changes', 'Hang up. Call back on a number you already have.') + '</div>'
    L = 'Spot the scam quiz'
    return [sheet(p1, run_left=L, run_right='Questions 1–4', pn='1'), sheet(p2, run_left=L, run_right='Questions 5–8', pn='2'), sheet(p3, run_left=L, run_right='Answers', pn='3')]

def guide_pages():
    plan = [('0–3 min', 'Welcome', 'Slides 1–2. Say up front that anyone can be fooled, because scammers are professionals.'),
            ('3–8 min', 'The one rule', 'Slide 3. Have the room say it out loud together: “Hang up. Call back on a number you already have.”'),
            ('8–15 min', 'Warning signs, how scammers ask to be paid, who never asks', 'Slides 4–6. Ask: “Has anyone had a call or text like this?” Let people tell stories if they want to.'),
            ('15–22 min', 'Practice', 'Slides 7–12. Ask the room for the right move before you show the answer. Or hand out the Spot the scam quiz.'),
            ('22–27 min', 'What to say back, safe word, if it already happened', 'Slides 13–16.'),
            ('27–30 min', 'Questions and take-home sheets', 'Slide 17. Hand out the wallet cards and the fridge poster.')]
    rows = ''.join(f'<div class="step"><div class="n" style="width:62pt;border-radius:12pt;font-size:10pt;font-family:A,sans-serif">{t}</div><div><span class="st" style="font-size:13pt">{a}</span>{b}</div></div>' for t, a, b in plan)
    g1 = '<style>.fg .head img{height:76pt}.fg .ck{margin-bottom:5pt}</style><div class="fg">' + head('Talk kit', 'How to run a 30-minute scam talk', 'For libraries, senior centres, churches, clubs and family get-togethers. No expertise needed: everything you say is on the slides.', JUNE) + \
      '<h2 style="margin-top:0">Before the talk</h2><div class="panel">' + ''.join(f'<div class="ck"><span class="bx"></span><span>{t}</span></div>' for t in ['Download the slides (talk-kit-slides.pdf). Show them on a screen, or print them as a flip book.', 'Print one copy per person of the fridge poster, the wallet cards and the Spot the scam quiz.', 'The “Where to report” slide lists the US, UK, Canada and Australia. Point to your own country.', 'Bring pens, and scissors for the wallet cards.']) + '</div>' + \
      f'<h2>Running order</h2><div class="steps" style="gap:7pt">{rows}</div></div>'
    g2 = head('Talk kit', 'Tips for the room', 'Keep it kind, short and practical.', SLICK) + '<div class="steps">' + \
      step(1, 'No shame', 'Say it can happen to anyone. People who feel judged stay quiet, and silence helps scammers.') + \
      step(2, 'Don’t ask anyone to share losses', 'Let people tell a story if they choose to. Never put anyone on the spot.') + \
      step(3, 'Repeat the one rule', 'Start with it, come back to it after each example, and end with it.') + \
      step(4, 'Don’t guess', 'For a question about a specific scam, point people to the free guides at ' + SITE + '. Each one lists its sources.') + \
      step(5, 'If someone says it already happened', 'Say “Thank you for telling me.” Stay calm and kind. Help them call their bank using the number on the back of their card, then report it. The steps are on the “If it already happened” slide.', 'green') + '</div>' + \
      rule('End with the one rule', 'Hang up. Call back on a number you already have.') + \
      '<p class="small">Free to use for any non-commercial talk. Please don’t edit the slides or sheets, or sell them. General information only, not legal or financial advice.</p>'
    return [sheet(g1, run_left='Talk kit', run_right='Facilitator guide', pn='1'), sheet(g2, run_left='Talk kit', run_right='Facilitator guide', pn='2')]

SCSS = """<style>
.slide{padding:0.6in 0.8in 0.75in;font-size:20pt;line-height:1.3}
.slide .run{left:0.8in;right:0.8in;font-size:10pt}
.slide .foot{left:0.8in;right:0.8in;font-size:10pt}
.slide h1{font-size:38pt}.slide .sub{font-size:19pt;max-width:9in}
.slide .head{margin:0 0 16pt}.slide .head img{height:105pt}
.slide .st{font-size:22pt}.slide .n{width:38pt;height:38pt;font-size:18pt}
.slide .sign{padding:12pt 16pt;font-size:15pt}.slide .sign b{font-size:19pt}.slide .ic{width:32pt;height:32pt}
.slide .rule{margin:16pt 0 0}.slide .rule .big{font-size:30pt}.slide .rule .k{font-size:12pt}
.slide .pair{font-size:16.5pt}.slide .pair i{font-size:11pt}.slide .pair .t,.slide .pair .y{padding:9pt 14pt}
.slide .country{font-size:17pt;padding:14pt 16pt}.slide .country b{font-size:21pt}
.slide.cover{padding:0.7in 0.9in}.slide.cover h1{font-size:64pt;max-width:8in}.slide.cover .lead{font-size:22pt;max-width:7in}
.slide.cover .chars img{height:3.2in}.slide.cover .chars img.s{height:2.9in}
.slide .msg{background:#EEF1F5;border-radius:14pt 14pt 14pt 3pt;padding:11pt 16pt;margin:0 0 10pt;font-size:22pt;max-width:11in}
.slide .chl{font-size:11pt;letter-spacing:.14em;text-transform:uppercase;font-weight:700;color:#6b7885;margin-bottom:6pt}
.slide .big1{font-family:S,serif;font-weight:700;font-size:58pt;line-height:1.05;color:#12283F}
</style>"""

def slide(body, n, total, cls=''):
    if cls == 'cover':
        return f'<section class="sheet slide cover">{body}</section>'
    return f'<section class="sheet slide {cls}"><div class="run"><span>Scam-Proof Money · Talk kit</span><b>{n} / {total}</b></div>{body}<div class="foot"><span>Free to use and share. Please don’t edit or sell. General information only.</span><span>{SITE}</span></div></section>'

def slides():
    S = []
    S.append(('cover', '<div class="frame"></div><div class="glow"></div><div class="brand">' + SHIELD + 'Scam-Proof Money</div>'
              '<div style="margin-top:0.6in" class="ed">A 30-minute talk</div><h1>Spot the scam</h1>'
              '<p class="lead">The warning signs, the one right move, and what to do if it already happened.</p>'
              '<div class="chars" style="bottom:0.9in"><img class="s" src="' + SLICK + '" alt=""><img src="' + JUNE + '" alt=""></div>'
              '<div class="bot"><span>' + SITE + '</span><span class="free">Free to use and share</span></div>'))
    S.append(('', head('', 'It can happen to anyone', 'Smart, careful people get caught, because scammers are professionals.', JUNE) + '<div class="steps">' + step(1, 'The story changes', 'Your bank, a grandchild, a parcel, a toll, a virus warning.') + step(2, 'The tricks repeat', 'Rushing you, scaring you, secrecy, and a strange way to pay.', 'red') + step(3, 'So one rule works every time', 'That’s what today is about.', 'green') + '</div>'))
    S.append(('', '<div style="margin-top:0.5in"><div class="eyebrow" style="font-size:14pt">If you remember one thing</div><div class="big1">Hang up.<br>Call back on a number<br>you already have.</div><p class="sub" style="margin-top:18pt">The number on the back of your card, or one saved in your phone. Never the number they gave you.</p></div>'))
    S.append(('', '<style>.slide .t6 .sign{padding:11pt 14pt;font-size:15.5pt;line-height:1.25}.slide .t6 .sign b{font-size:19pt}</style><div class="t6">' + head('', 'The six warning signs', 'The signs repeat. Each one has a right move.', None) + '<div class="grid2" style="grid-template-columns:1fr 1fr 1fr;gap:10pt">' + ''.join(f'<div class="sign">{ic(i)}<div><b>{a}</b>{b}</div></div>' for i, a, b in SIGNS) + '</div></div>'))
    S.append(('', head('', 'Never pay this way', 'Real banks and agencies never ask for these.', SLICK) + '<div class="grid2" style="gap:14pt 30pt">' + ''.join(step('✕', t, '', 'red') for t in ['Gift cards', 'Cryptocurrency or a Bitcoin machine', 'Cash handed to a courier', 'Moving your money to a “safe account”', 'Reading out a code that was texted to you']) + '</div>'))
    S.append(('', '<style>.slide .t7 .sign{padding:9pt 14pt;font-size:15pt;line-height:1.25}</style><div class="t7">' + head('', 'Who never asks for what', 'If anyone says they are one of these and asks for it, it’s a scam.', None) + '<div class="grid2" style="gap:8pt 12pt">' + ''.join(f'<div class="sign"><div><b style="color:#B81D27;display:inline;font-size:17pt">{a}</b> never {b.replace("never ", "", 1)}</div></div>' for a, b in NEVER) + '</div></div>'))
    for k, q in enumerate([QUIZ[0], QUIZ[2], QUIZ[3]]):
        ch, frm, msgs, opts, a, flags = q[:6]
        S.append(('', head('', f'Practice {k+1} of 3', 'What’s the right move?', None) + f'<div class="chl">{ch} · {frm}</div>' + ''.join(f'<div class="msg">{m}</div>' for m in msgs) + '<div style="margin-top:14pt;font-size:21pt">' + ''.join(f'<div style="margin:3pt 0"><b>{L3[j]}.</b> {o}</div>' for j, o in enumerate(opts)) + '</div>'))
        S.append(('', head('', f'Practice {k+1}: the answer is {L3[a]}', opts[a], None) + '<div class="eyebrow" style="font-size:13pt;color:#B81D27;margin-top:6pt">The warning signs</div><div class="steps" style="gap:12pt">' + ''.join(step('!', f, '', 'red') for f in flags) + '</div>' + rule('Every time', 'Hang up. Call back on a number you already have.')))
    S.append(('', head('', 'What to say back', 'Four lines scammers use, and a reply for each.', SLICK) + pairs([LINES[0], LINES2[1], LINES2[6], LINES2[4]], 2)))
    S.append(('', head('', 'Set a family safe word', 'It can stop a fake emergency call.', JUNE) + '<div class="steps">' + step(1, 'Make it random', 'Two unrelated words, like “purple tractor”.') + step(2, 'Share it face to face', 'Never by text, email or social media.') + step(3, 'No safe word, no money', 'If the caller can’t say it, hang up and call them back.', 'green') + '</div>'))
    S.append(('', head('', 'If it already happened', 'Act fast. It can happen to anyone.', JUNE) + '<div class="grid2" style="gap:12pt 30pt">' + step(1, 'Stop.', 'Stop paying and stop replying.', 'red') + step(2, 'Call your bank now.', 'Use the number on the back of your card.', 'red') + step(3, 'Lock your accounts.', 'Change any password you shared.') + step(4, 'Report it.', 'Reporting helps even if you lost nothing.') + step(5, 'Watch for the second scam.', 'Anyone offering to get your money back for a fee is a scammer too.', 'green') + '</div>'))
    S.append(('', head('', 'Where to report', 'Call your bank first, then report it.', None) + '<div class="grid2" style="grid-template-columns:repeat(4,1fr);gap:12pt">' + ''.join(f'<div class="country"><b>{n}</b>' + '<br>'.join(xs[1:]) + '</div>' for n, xs in CTY) + '</div>'))
    S.append(('', head('', 'Take it home', 'Free to print and share at ' + SITE + '/family-kit/', SLICK) + '<div class="steps">' + step(1, 'Wallet cards', 'One for everyone’s wallet.') + step(2, 'Fridge poster', 'The one rule and the six warning signs.') + step(3, 'The Family Protection Kit', 'Including a large-print edition.') + '</div>' + rule('Remember', 'Hang up. Call back on a number you already have.')))
    total = len(S)
    return [slide(b, i + 1, total, c) for i, (c, b) in enumerate(S)]

for size, w, h in [('letter', '8.5in', '11in'), ('a4', '210mm', '297mm')]:
    open(f'/tmp/kit/{size}/spot-the-scam-quiz.html', 'w').write(doc(quiz_pages(), w, h))
    open(f'/tmp/kit/{size}/talk-kit-facilitator-guide.html', 'w').write(doc(guide_pages(), w, h))
os.makedirs('/tmp/kit/slides', exist_ok=True)
open('/tmp/kit/slides/talk-kit-slides.html', 'w').write(doc(slides(), '13.333in', '7.5in').replace('</style></head>', '</style>' + SCSS + '</head>'))
print('extras ok')
