const J=(o={})=>({id:'june',x:-2.3,f:0.3,pose:'phone',hr:'phone',expr:'worried',...o});
const S=(o={})=>({id:'slick',x:-2.1,f:0.3,pose:'rub',expr:'smug',...o});
const peek=(o={})=>({id:'slick',x:4.0,z:-0.4,f:-0.45,pose:'rub',expr:'grin',look:[-0.5,0],...o});
const L=(phone,...who)=>({set:'living',phone,who});
const D=(phone,...who)=>({set:'lair',phone,who});
export const guides={
 'toll-text':L('toll-text:2',J(),peek()),
 'voice-clone':L('voice-clone:5',J({expr:'shocked'})),
 'safe-word':{...L('safe-word:5',J({pose:'hips',hr:undefined,expr:'happy'})),tag:false},
 'safe-account':L('safe-account:0',J(),peek()),
 'zelle':D('zelle:1',S({pose:'hold',hr:'money',expr:'grin'})),
 'pig-butchering':D('pig:6',S({pose:'arms-up',expr:'grin',hr:'money',hl:'money'})),
 'likes':L('likes:4',J({expr:'happy'}),peek()),
 'overpay':L('overpay:0',J({pose:'shrug',hr:undefined})),
 'qr-meter':{set:'street',phone:'qr-meter:2',prop:'meter',who:[J({x:-1.7})]},
 'pay-methods':L('pay-methods:0',J({pose:'hold',hr:'gift'})),
 'popup':{set:'living',prop:'popup',who:[J({pose:'arms-up',hr:undefined,expr:'shocked'})]},
 'amazon-call':L('amazon-call:0',J({expr:'shocked'})),
 'skimmers':{set:'station',prop:'pump',who:[S({pose:'hold',hr:'card',expr:'grin'})]},
 'sim-swap':D('sim-swap:3',S({pose:'phone',hr:'phone',expr:'grin'})),
 'paypal-invoice':L('paypal-invoice:0',J()),
 'is-this-you':L('is-this-you:0',J({expr:'shocked'})),
 'hmrc-refund':L('hmrc-refund:0',J({expr:'smile'}),peek()),
 'cra-call':L('cra-call:0',J({expr:'shocked'})),
 'hi-mum':L('hi-mum:11',J()),
 'mygov-email':D('mygov:0',S()),
 'parcel-redelivery-fee':L('redelivery:2',J(),peek()),
 'romance-red-flags':D('romance-flags:3',S({pose:'phone',hr:'phone',expr:'grin'})),
 'juice-jacking':{set:'airport',phone:'juice-jacking:4',who:[J({pose:'shrug',hr:undefined,expr:'neutral'})],tag:false},
 'can-you-hear-me':L('hear-me:0',J({expr:'smile'})),
 'phone-security-settings':{...L('phone-settings:8',J({pose:'arms-up',hr:undefined,expr:'happy'})),tag:false},
 'fake-bank-number-search':L('bank-search:1',J(),peek()),
 'how-scammers-get-your-voice':{...D('voice-source:0',S({pose:'phone',hr:'phone',expr:'grin'})),prop:'mic'},
 'fake-bank-fraud-alert-text':L('fraud-text:0',J()),
 'bitcoin-atm':L('bitcoin-atm:6',J({hl:'money'})),
 'grandchild-call':L('grandkid-call:6',J({expr:'shocked'})),
 'social-security-call':L('ssa-call:3',J()),
 'jury-duty-call':L('jury-duty:7',J({expr:'shocked'})),
 'utility-shutoff-call':L('utility-shutoff:4',J()),
 'celebrity-investment-ads':D('celeb-ad:0',S({pose:'hold',hr:'money',expr:'grin'})),
 'bail-money-courier':L('bail-courier:7',J({hl:'money'}),peek()),
 'verification-code-request':D('code-ask:4',S({pose:'phone',hr:'phone'})),
 'medicare-card-call':L('medicare-card:7',J({hl:'card'})),
 'accidental-payment-scam':L('wrong-payment:7',J({pose:'shrug',hr:undefined})),
 'irs-call':L('irs-call:7',J({hl:'gift'})),
 'fake-invoice-callback':L('sub-invoice:7',J(),peek()),
 'cloud-storage-full-text':L('cloud-full:4',J({expr:'shocked'})),
 'password-blackmail-email':D('pw-blackmail:4',S({pose:'hips'})),
 'prize-fee-scam':L('prize-fee:7',J({expr:'happy'}),peek()),
 'traffic-ticket-text':L('dmv-text:4',J()),
 'facebook-copyright-scam':D('fb-copyright:4',S({pose:'phone',hr:'phone'})),
 'fake-charity-call':D('fake-charity:7',S({pose:'phone',hr:'phone',hl:'gift',expr:'grin'})),
 'credit-card-rate-robocall':L('card-rate:7',J({hl:'card',expr:'smile'})),
 'debt-collector-impostor-call':L('debt-collector:7',J({expr:'shocked'})),
 'gift-card-tampering':{set:'lair',prop:'cards',who:[S({pose:'hold',hr:'gift',expr:'grin'})]},
 'fake-event-tickets':D('fake-tickets:4',S({pose:'hold',hr:'money'})),
 'vacation-rental-scam':L('rental-listing:4',J({expr:'happy'}),peek()),
 'student-loan-forgiveness-call':L('student-loan:7',J()),
 'fake-video-call':L('face-call:0',J({expr:'shocked'}),peek()),
 'mystery-package-qr':L('mystery-package:0',J()),
 'friend-gift-card-favor':D('friend-favor:0',S({pose:'hold',hr:'gift',expr:'grin'})),
 'virtual-kidnapping-call':L('we-have-her:0',J({expr:'shocked'})),
 'one-ring-call':D('one-ring:0',S({pose:'phone',hr:'phone',expr:'grin'})),
 'screen-sharing-scam':L('share-screen:0',J({expr:'worried'}),peek()),
 'lost-pet-scam':D('lost-dog:0',S({pose:'hold',hr:'money'})),
};
export const topics={
 'family-and-friends':{set:'living',phone:'voice-source:2',phone2:'hi-mum:11',who:[J({x:-2.4})]},
 'texts-about-bills-and-deliveries':{set:'living',phone:'redelivery:2',phone2:'toll-text:2',who:[J({x:-2.4})]},
 'payments-scammers-ask-for':{set:'lair',prop:'cards',who:[S({x:-1.9,pose:'arms-up',hr:'money',hl:'money',expr:'grin'})]},
 'fake-bank-store-and-tech-support':{set:'living',phone:'amazon-call:0',phone2:'safe-account:0',who:[J({x:-2.4,expr:'shocked'})]},
 'fake-tax-office-and-government':{set:'living',phone:'cra-call:0',phone2:'mygov:0',who:[J({x:-2.4,pose:'shrug',hr:undefined})]},
 'romance-investment-and-job-scams':{set:'lair',phone:'romance-flags:3',phone2:'pig:6',who:[S({x:-2.4,pose:'hips',expr:'grin'})]},
 'card-and-phone-number-theft':{set:'lair',phone:'sim-swap:3',prop:'bigcard',px:2.7,who:[S({x:-2.2})]},
};
const hc={pos:[0,3.75,11.6],target:[0,3.0,0],fov:32};
export const extra={
 'hero-scam':{set:'living',phone:'toll-text:2',prop:'none',cam:hc,tag:false,who:[J({x:-1.25,z:0.4,f:0.15,expr:'worried',look:[0.2,-0.5]}),{id:'slick',x:1.6,z:-0.6,f:-0.35,pose:'rub',expr:'grin',look:[-0.5,0]}]},
 'hero-safe':{set:'living',phone:'toll-text:8',prop:'none',cam:hc,tag:false,who:[J({x:-1.25,z:0.4,f:0.15,pose:'arms-up',hr:undefined,expr:'happy',look:[0.4,0]}),{id:'slick',x:1.5,z:-0.5,f:-0.35,action:'fall',expr:'o',t:0.34}]},
 'cast':{set:'living',tag:false,cam:{pos:[0,3.5,11.5],target:[0,2.95,0],fov:30},who:[J({x:-1.7,f:0.1,pose:'hips',hr:undefined,expr:'smile',look:[0,0]}),S({x:1.7,f:-0.1,look:[0,0]})]},
};
const cut=(w,o={})=>({cut:true,who:[{...w,x:0,f:o.f??0,look:o.look??[0,0]}]});
export const cuts={
 'june-smile':cut(J({pose:'hips',hr:undefined,expr:'smile'})),
 'june-happy':cut(J({pose:'arms-up',hr:undefined,expr:'happy'})),
 'june-worried':cut(J({expr:'worried'}),{look:[0.3,-0.4]}),
 'slick-smug':cut(S()),
 'slick-grin':cut(S({pose:'hold',hr:'money',expr:'grin'})),
 'slick-phone':cut({...S({pose:'phone',expr:'grin'})}),
 'slick-caught':cut({id:'slick',action:'fall',expr:'o',t:0.34}),
};

// every other guide is mirrored, so lists of pictures don't all look the same
Object.values(guides).forEach((g,i)=>{ if(i%2 && !['meter','pump'].includes(g.prop)){ g.flip=true; g.who=g.who.map(a=>({...a,x:-a.x,f:-a.f,look:a.look?[-a.look[0],a.look[1]]:[-0.5,0]})); } });
