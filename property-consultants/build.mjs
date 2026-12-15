import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
const {head,logo,enquiry,areas,dialog} = JSON.parse(readFileSync('partials.json','utf8'));
const phone = '<a href="tel:+441217983198">0121 798 3198</a>';
const mail = '<a href="mailto:info@seashorehousing.co.uk">info@seashorehousing.co.uk</a>';
const nav = [['find-housing','Find housing'],['accommodation','Accommodation'],['landlords','Landlords'],['refer-someone','Refer someone'],['residents','I live here'],['contact','Contact us']];
const info = [['about','About us'],['support','Support'],['faqs','Questions and answers'],['policies','Policies and procedures'],['privacy','Privacy notice'],['cookies','Cookies'],['accessibility','Accessibility'],['photo-credits','Photo credits']];
const links = rows => rows.map(([slug,label])=>`<a href="/${slug}/">${label}</a>`).join('');
const button = (url,text) => `<a class="pill" href="${url}">${text}</a>`;
const callback = button('/request-a-callback/','Request a callback');
const contact = `<div class="actions">${button(enquiry,'Open enquiry form')}${phone}</div>`;
const header = `<a class="skip" href="#main">Skip to content</a><header class="wrap">
<a href="/" aria-label="Sea Shore Property Consultants home">${logo}
<button id="menu" aria-controls="links" aria-expanded="false">Menu</button>
<nav id="links">${links(nav)}${callback}</nav></header>`;
const footer = `<footer><div class="wrap foot"><div><a href="/">${logo}${phone}${mail}</div>
<div><strong>Housing</strong>${links(nav)}<a href="/request-a-callback/">Request a callback</a></div>
<div><strong>Information</strong>${links(info)}</div></div></footer>`;
const questions = [
 ['Who can apply?', 'Our shared homes are for adults looking for supported housing in Birmingham. Call us to discuss your circumstances and whether a home could suit you.'],
 ['How much will I pay?', 'The cost depends on the room and your circumstances. Ask the team to explain the charges and what Housing Benefit may cover.'],
 ['Can I view a room?', 'Tell us where you would like to live. A member of the team will discuss availability and confirm any viewing with you.'],
 ['How long can I stay?', 'Ask about the agreement for the home you are considering, including the length of stay and plans for moving on.'],
 ['Can I refer someone else?', 'Yes. <a href="/refer-someone/">Contact the referrals team</a> to agree a secure way to share information.']
];
const faq = questions.map(([title,body])=>`<details><summary>${title}</summary><p>${body}</p></details>`).join('');
const gallery = `<section class="vista" aria-label="Inside our homes"><img id="room" src="/0.jpg" alt="Shared lounge in Hodge Hill" fetchpriority="high">
<div class="tide"><canvas aria-label="Tidal Field"></canvas><script src="/tidal.js"></script></div>
<svg class="edge" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true"><path fill="white" d="M0 65 Q360 0 720 54 T1440 30 V90 H0Z"/></svg>
<div class="wrap scene"><div class="label">Supported housing in Birmingham</div>
<h1>A place to live.<br><i>Room to grow.</i></h1>
<p>Find a shared home across eight Birmingham neighbourhoods, with a named person to talk to from your first enquiry.</p>
<div class="actions">${button('/find-housing/','Find a home')}<a href="/refer-someone/">Make a referral</a></div>
<div class="switcher"><span id="caption" aria-live="polite">Hodge Hill · Shared lounge</span>
<div class="controls"><button aria-label="Previous photo" id="prev">‹</button><button aria-label="Next photo" id="next">›</button></div></div></div></section>`;
const routes = `<div class="wrap paths">${[['find-housing','Find a home','Costs, viewings and how to apply'],['refer-someone','Refer someone','For professionals and support workers'],['residents','Resident help','Repairs, safety and complaints']].map(([slug,title,text])=>`<a href="/${slug}/"><strong>${title}</strong><span>${text}</span></a>`).join('')}</div>`;
const section = (title,body,id='') => `<section class="wrap row" id="${id}"><h2>${title}</h2><div>${body}</div></section>`;
const steps = section('From enquiry<br>to <em>viewing</em>',`<h3>Tell us what you need</h3><p>Choose an area and give us a safe time to contact you.</p><h3>Talk it through</h3><p>A named member of staff will discuss your housing needs, support and costs.</p><h3>Arrange a visit</h3><p>If a suitable room is available, agree a viewing with the team before travelling.</p>${callback}`);
const why = section('Why <em>Sea Shore?</em>',`<p>Our homes are spread across eight areas of Birmingham. You can ask about staying near your family, your work or the services you use.</p><p>Every room pictured here is one of ours. We keep exact addresses and vacancies private.</p><a href="/about/">About the team</a>`);
const photos = `<div class="wrap rooms">${['Hodge Hill · Lounge','Hall Green · Bedroom','Hall Green · Kitchen','Harborne · Bedroom','Hall Green · Lounge'].map((name,i)=>`<figure><button class="expand" aria-label="View ${name}"><img loading="lazy" src="/${i}.jpg" alt="${name}"></button><figcaption>${name}</figcaption></figure>`).join('')}</div><dialog id="lightbox"><form method="dialog"><button aria-label="Close photograph">×</button></form><img alt=""></dialog>`;
const help = section('Support at <em>home</em>',`<p>What would make managing a tenancy easier for you? Talk to us about rent, bills, appointments or settling into a shared house.</p><a href="/support/">Discuss support</a>`);
const referral = section('Make a <em>referral</em>',`<p>Support workers, probation teams and local authorities can contact us to discuss a referral. Please keep case details and documents out of the online enquiry.</p>${button('/request-a-callback/?type=professional','Arrange a referral call')}`);
const getInTouch = section('Talk to <em>Sea Shore</em>',`<div class="contact">${phone}${mail}${callback}</div>`);
const handbook = '<a href="/documents/customer-handbook.pdf">Customer handbook (PDF)</a>';
const policy = '<a href="/documents/referral-initial-assessment-and-allocation-policy.pdf">Referral, assessment and allocation policy (PDF)</a>';
const stages = [
 ['Get in touch','Ask about a room for yourself or start a referral for someone else. Tell us when it’s safe to call.',0,'contact'],
 ['Understanding your needs','Talk with a named member of staff about the support you need and where you would like to live.',4,'find-housing'],
 ['Finding your home','Explore bedrooms and shared spaces. Discuss costs and arrange a viewing with the team.',1,'accommodation'],
 ['Supporting you','Agree what would help you settle in, from managing bills to sharing a kitchen.',2,'support'],
 ['Moving forward','Talk about the skills you want to build and the next steps towards living independently.',3,'residents']
];
const journey = `<section class="wrap journey"><aside><div class="label">Your housing journey</div><h2>Step by <em>step.</em></h2>
<nav aria-label="Your housing journey">${stages.map(([label],i)=>`<a href="#stage-${i}">${label}</a>`).join('')}</nav></aside>
<div>${stages.map(([label,text,image,slug],i)=>`<article id="stage-${i}" style="--step:${i}"><img loading="lazy" src="/${image}.jpg" alt=""><h3>${label}</h3><p>${text}</p><a href="/${slug}/">${[...nav,...info].find(item=>item[0]===slug)[1]}</a></article>`).join('')}</div></section>`;
const compare = `<div class="wrap comparison"><h2>Two rooms in <em>Hall Green</em></h2><p>Slide to compare the shared kitchen and lounge in the same home.</p>
<div class="slider"><img src="/2.jpg" alt="Kitchen"><img src="/4.jpg" alt="Lounge"><input aria-label="Compare lounge and kitchen" type="range" min="0" max="100" value="50"></div></div>`;
const pages = {
 '':['Sea Shore Property Consultants','',gallery+routes+why+photos+areas+journey+help+referral+section('Common <em>questions</em>',faq)+getInTouch],
 landlords:['Landlords','Considering a property for shared housing in Birmingham? Talk to our team about the area, layout and condition.',compare+section('Discuss a property',`<p>Start with the neighbourhood, number of rooms and the work you’re considering. Please leave tenant details out of your enquiry.</p><div class="actions">${phone}<a href="mailto:info@seashorehousing.co.uk?subject=Landlord%20enquiry">Email the team</a></div>`)],
 'find-housing':['Find housing','Looking for a room in Birmingham? Start with the area you know and tell us what would help you settle in.',section('Who we help',questions[0][1]+contact)+areas+section('Costs and Housing Benefit',questions[1][1])+steps+section('Questions about moving in',faq)],
 accommodation:['Accommodation','Explore real bedrooms, kitchens and shared lounges. Ask us for current room availability.',photos+areas+section('Ask about a home',contact)],
 'refer-someone':['Refer someone','For support workers, probation teams, local authorities and other professionals.',referral+section('Referral criteria',`<p>Check the assessment process, eligibility and how decisions are made in our published policy.</p>${policy}`)+section('Share details securely','Phone '+phone+' first. We’ll agree how to share referral information and discuss the next steps.')],
 residents:['I live here','Quick access to help, repairs and the policies for your home.',section('Urgent help','If someone is in immediate danger, call 999. For housing concerns, contact Sea Shore on '+phone+'.','urgent')+section('Report a repair','Call '+phone+' to describe the problem and the room affected. For more information, see the '+handbook+'.','repairs')+section('Worried about someone?',`<p>Speak to the team by phone. Our <a href="/documents/safeguarding-policy.pdf">safeguarding policy</a> lists contacts and explains how to raise a concern.</p>`,'safeguarding')+section('Make a complaint',`Read the <a href="/documents/complaints-policy-and-procedure.pdf">complaints procedure</a> for the stages, timescales and independent advice. Contact ${mail} to raise a concern.`,'complaints')],
 contact:['Contact us','Choose a safe way for us to reach you.',getInTouch+section('Send an enquiry',contact)+section('Already living here?',links([['residents','Repairs, safety and complaints']]))],
 'request-a-callback':['Request a callback','Use our existing enquiry form or email the team with a safe number and time to call.',section('Ask for a call',`<p id="purpose">Tell us whether you’re looking for housing or making a professional referral. Keep case details and sensitive documents out of your message.</p>${contact}<p><a href="mailto:info@seashorehousing.co.uk?subject=Callback%20request">Request a callback by email</a></p>`)],
 policies:['Policies and procedures','Read or download the 12 documents below. Contact us to ask about large print, another language or another format.',`<div class="wrap library">${readFileSync('policies.html','utf8')}</div>`],
 about:['About us','Sea Shore provides shared supported housing for adults in Birmingham.',why+section('How we work','A named member of staff follows up each enquiry. Our <a href="/policies/">published policies</a> cover referrals, repairs, safeguarding and complaints.')+getInTouch],
 support:['Support','Talk to us about the help you need to manage everyday life in a shared home.',journey+section('Living in a shared house','The '+handbook+' covers moving in, house rules, rent, repairs and moving on.')+getInTouch],
 faqs:['Questions and answers','Housing, referrals and viewings.',section('Before you apply',faq)+getInTouch],
 privacy:['Privacy notice','How to find out about the handling of your personal information.',section('Your information','Read the <a href="/documents/data-protection-policy.pdf">data protection policy</a> or contact '+mail+' about your information. Our enquiry form opens on Microsoft Forms.')],
 cookies:['Cookies','Information about this website and external services.',section('Website settings','The website code does not set tracking cookies. ChatGPT handles private preview access. The external enquiry form uses Microsoft Forms and its own settings.')],
 accessibility:['Accessibility','Ask us for help using the site or accessing a document.',section('Using the website','Use Tab to move between links and controls. The moving background has a pause control. For another format, contact '+mail+' or call '+phone+'.')],
 'photo-credits':['Photo credits','Sea Shore photographed the rooms shown on this site in its Birmingham homes.',photos],
 holding:['Sea Shore Property Consultants','For housing enquiries, contact the team.',getInTouch],
 '404':['Page not found','The page you requested could not be found.',routes]
};
for (const [slug,[title,description,content]] of Object.entries(pages)) {
  const dir = slug && slug !== '404' ? 'dist/'+slug : 'dist';
  mkdirSync(dir,{recursive:true});
  const scene = ['accommodation','landlords','support','about'].includes(slug) ? 'light-caustics' : 'mesh-gradient';
  const intro = slug ? `<section class="mast">
  <div class="water"><canvas aria-label="Coastal light"></canvas><script src="/forma.js" data-scene="${scene}"></script></div>
  <div class="wrap"><a href="/">Home</a><h1>${title}</h1><p>${description}</p></div></section>` : '';
  const html = head+`<base href="/"><title>${title}${slug?' | Sea Shore Property Consultants':''}</title>
<link rel="icon" href="/brand/logo-icon.webp"><link rel="stylesheet" href="/site.css"><link rel="stylesheet" href="/collection.css"><script defer src="/site.js"></script><script defer src="/experience.js"></script></head>
<body>${header}<main id="main">${intro}${content}</main>${footer}${dialog}</body></html>`;
  writeFileSync(dir+(slug==='404'?'/404.html':'/index.html'), html.replaceAll('href="#','href="/'+(slug==='404'?'404.html':slug?slug+'/':'')+'#'));
}


