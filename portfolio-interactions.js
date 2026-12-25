/* Premium portfolio interactions — December 2026 */
(()=>{
'use strict';
const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const icons={
 home:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1Z"/>',
 briefcase:'<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2"/>',
 code:'<path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14"/>',
 layers:'<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>',
 wrench:'<path d="M14.7 6.3a5 5 0 0 0-6.4 6.4L3 18l3 3 5.3-5.3a5 5 0 0 0 6.4-6.4L14 12l-2-2Z"/>',
 award:'<circle cx="12" cy="8" r="6"/><path d="m8.2 13-1.1 8 4.9-2.5 4.9 2.5-1.1-8M9.5 8l1.7 1.7L14.8 6"/>',
 mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
 'shopping-bag':'<path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 8a3 3 0 0 1 6 0"/>',
 search:'<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5"/>',
 table:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 4v16M15 10v10"/>',
 clipboard:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M8 10h8M8 14h8M8 18h4"/>',
 database:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
 smartphone:'<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M10 18h4"/>',
 'pen-tool':'<path d="m12 3 8 8-8 10-8-10 8-8Z"/><circle cx="12" cy="11" r="2"/><path d="m7 6 10 10"/>',
 package:'<path d="m12 3 8 4.3v9.4L12 21l-8-4.3V7.3L12 3Z"/><path d="m4.5 7.5 7.5 4 7.5-4M12 12v9"/>',
 messages:'<path d="M20 11.5a7.5 7.5 0 0 1-11.2 6.5L4 19l1-4.1a7.5 7.5 0 1 1 15-3.4Z"/><path d="M8 10h8M8 13h5"/>',
 sparkles:'<path d="m12 3 1.6 5.4L19 10l-5.4 1.6L12 17l-1.6-5.4L5 10l5.4-1.6L12 3Z"/><path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15ZM5 2l.7 2.3L8 5l-2.3.7L5 8l-.7-2.3L2 5l2.3-.7L5 2Z"/>',
 'heart-pulse':'<path d="M20.8 8.5c0 5.2-8.8 11-8.8 11s-8.8-5.8-8.8-11A4.8 4.8 0 0 1 12 6.1a4.8 4.8 0 0 1 8.8 2.4Z"/><path d="M4 12h4l2-3 3.1 6 1.8-3H20"/>',
 calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18M8 14h3M8 17h7"/>',
 heart:'<path d="M20.8 8.5c0 5.2-8.8 11-8.8 11s-8.8-5.8-8.8-11A4.8 4.8 0 0 1 12 6.1a4.8 4.8 0 0 1 8.8 2.4Z"/>',
 graduation:'<path d="m2 9 10-5 10 5-10 5L2 9Z"/><path d="M6 11v5c3.8 2.4 8.2 2.4 12 0v-5M22 9v6"/>',
 github:'<path d="M9 19c-4.3 1.3-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3-.3 6.2-1.5 6.2-6.8A5.3 5.3 0 0 0 19 5a4.9 4.9 0 0 0-.1-3S17.7 1.6 15 3a13.2 13.2 0 0 0-6 0C6.3 1.6 5.1 2 5.1 2A4.9 4.9 0 0 0 5 5a5.3 5.3 0 0 0-1.3 3.7c0 5.3 3.2 6.5 6.2 6.8A3.4 3.4 0 0 0 9 18.1V22"/>',
 refresh:'<path d="M20 7v5h-5M4 17v-5h5"/><path d="M5.5 9A7 7 0 0 1 18 6l2 2M4 16l2 2a7 7 0 0 0 12.5-3"/>',
 arrow:'<path d="M12 19V5M6 11l6-6 6 6"/>',
 send:'<path d="m22 2-7 20-4-9-9-4 20-7Z"/><path d="M22 2 11 13"/>',
 copy:'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h3"/>'
};
const icon=(name)=>{
 const span=document.createElement('span');span.className='ui-premium-icon';span.setAttribute('aria-hidden','true');
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('focusable','false');svg.innerHTML=icons[name]||icons.sparkles;span.append(svg);return span
};
const mapTitle=(title)=>{
 const t=(title||'').toLowerCase();
 if(t.includes('virtual assistant'))return 'briefcase';
 if(t.includes('software development'))return 'code';
 if(t.includes('project'))return 'layers';
 if(t.includes('toolkit')||t.includes('research and scraping'))return 'wrench';
 if(t.includes('achievement')||t.includes('certificate'))return 'award';
 if(t.includes('e-commerce operations')||t==='e-commerce')return 'shopping-bag';
 if(t.includes('lead generation')||t.includes('research'))return 'search';
 if(t.includes('data entry')||t.includes('data and office'))return 'table';
 if(t.includes('administrative'))return 'clipboard';
 if(t.includes('web development'))return 'code';
 if(t.includes('mobile development'))return 'smartphone';
 if(t.includes('backend')||t.includes('database'))return 'database';
 if(t.includes('ui/ux')||t.includes('design'))return 'pen-tool';
 if(t.includes('communication'))return 'messages';
 if(t.includes('ai'))return 'sparkles';
 if(t.includes('ebhealth'))return 'heart-pulse';
 if(t.includes('eventease'))return 'calendar';
 if(t.includes('hopegive'))return 'heart';
 return 'sparkles'
};
const toast=(message)=>{
 let box=document.getElementById('premiumToast');if(!box){box=document.createElement('div');box.id='premiumToast';box.setAttribute('role','status');box.setAttribute('aria-live','polite');document.body.append(box)}
 box.textContent=message;box.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>box.classList.remove('show'),2200)
};
// Loader
if(!reduce&&!document.querySelector('.portfolio-loader')){
 const loader=document.createElement('div');loader.className='portfolio-loader';loader.setAttribute('role','status');loader.setAttribute('aria-label','Loading portfolio');
 const inner=document.createElement('div');inner.className='loader-inner';
 const mark=document.createElement('div');mark.className='loader-mark';mark.textContent='AV';
 const ring=document.createElement('div');ring.className='loader-ring';
 const label=document.createElement('div');label.className='loader-label';label.textContent='Preparing portfolio';
 inner.append(mark,ring,label);loader.append(inner);document.body.append(loader);
 const start=performance.now();let closed=false;const hide=()=>{if(closed)return;closed=true;const delay=Math.max(0,520-(performance.now()-start));setTimeout(()=>loader.classList.add('is-hidden'),delay)};
 if(document.readyState==='complete')hide();else window.addEventListener('load',hide,{once:true});
 setTimeout(hide,2600)
}
// Header icons
document.querySelectorAll('#main-nav a').forEach(a=>{
 if(a.dataset.iconReady)return;
 const label=a.textContent.trim().toLowerCase();
 const name=label==='home'?'home':label.includes('virtual assistant')?'briefcase':label.includes('software')?'code':label==='projects'?'layers':label==='toolkit'?'wrench':label.includes('achievement')?'award':label==='contact'?'mail':label==='github'?'github':'';
 if(name){a.prepend(icon(name));a.dataset.iconReady='1'}
});
// Icons on section/service/project/achievement titles
document.querySelectorAll('#va .card h3,#software .card h3,#toolkit .card h3,#projects-grid .prj-card h3,#ach-grid .card h3,.edu h3').forEach(h=>{
 if(h.dataset.premiumIcon)return;
 h.prepend(icon(mapTitle(h.textContent)));h.dataset.premiumIcon='1'
});
// Add interactive flipping to toolkit cards only. The existing project card flip and walkthrough logic remain untouched.
document.querySelectorAll('#toolkit .cols>.card').forEach((card,index)=>{
 if(card.classList.contains('is-flippable'))return;
 const title=card.querySelector('h3')?.textContent.trim()||'Toolkit';
 const description='Tools and technologies used across remote operations and software development.';
 const original=[...card.childNodes];
 const inner=document.createElement('div');inner.className='tool-flip-inner';
 const front=document.createElement('div');front.className='tool-face tool-front';
 original.forEach(node=>front.append(node));
 const heading=front.querySelector('h3');if(heading)heading.prepend(icon(mapTitle(title)));
 const frontButton=document.createElement('button');frontButton.type='button';frontButton.className='flip-trigger';frontButton.append(icon('refresh'),document.createTextNode('Flip for details'));frontButton.setAttribute('aria-pressed','false');
 front.append(frontButton);
 const back=document.createElement('div');back.className='tool-face tool-back';
 const kicker=document.createElement('span');kicker.className='project-back-kicker';kicker.textContent='TOOLKIT SNAPSHOT';
 const backTitle=document.createElement('h3');backTitle.append(icon(mapTitle(title)),document.createTextNode(title));
 const copy=document.createElement('p');copy.textContent=description;
 const chips=front.querySelector('.chips');back.append(kicker,backTitle,copy);if(chips)back.append(chips.cloneNode(true));
 const backButton=document.createElement('button');backButton.type='button';backButton.className='flip-trigger';backButton.append(icon('refresh'),document.createTextNode('Back to toolkit'));backButton.setAttribute('aria-pressed','true');back.append(backButton);
 inner.append(front,back);card.replaceChildren(inner);card.classList.add('is-flippable');backButton.tabIndex=-1;
 const flip=()=>{const active=card.classList.toggle('is-flipped');frontButton.setAttribute('aria-pressed',String(active));backButton.setAttribute('aria-pressed',String(active));frontButton.tabIndex=active?-1:0;backButton.tabIndex=active?0:-1};
 frontButton.addEventListener('click',flip);backButton.addEventListener('click',flip)
});
// Make existing project buttons visually consistent and add subtle pointer light to cards.
document.querySelectorAll('.prj-card,.job,.stat,.card,.edu').forEach(card=>{
 card.addEventListener('pointermove',event=>{
  if(reduce||!window.matchMedia('(hover:hover)').matches)return;
  const r=card.getBoundingClientRect();card.style.setProperty('--mx',((event.clientX-r.left)/r.width*100)+'%');card.style.setProperty('--my',((event.clientY-r.top)/r.height*100)+'%')
 })
});
// Copy email action next to the existing direct-contact link.
const emailLink=document.querySelector('.links a[href*="allenmoronivillegas%40gmail.com"],.links a[href*="allenmoronivillegas@gmail.com"]');
if(emailLink&&!document.querySelector('[data-premium-copy-email]')){
 const button=document.createElement('button');button.type='button';button.className='gh';button.dataset.premiumCopyEmail='1';button.append(icon('copy'),document.createTextNode('Copy email address'));button.addEventListener('click',async()=>{
  const value='allenmoronivillegas@gmail.com';
  try{if(navigator.clipboard&&window.isSecureContext)await navigator.clipboard.writeText(value);else{const field=document.createElement('textarea');field.value=value;field.style.position='fixed';field.style.opacity='0';document.body.append(field);field.select();const ok=document.execCommand('copy');field.remove();if(!ok)throw new Error('copy failed')}toast('Email address copied')}
  catch(error){toast('Copy is unavailable in this browser')}
 });emailLink.parentNode.append(button)
}
// Back-to-top
const topButton=document.createElement('button');topButton.type='button';topButton.id='premiumBackTop';topButton.setAttribute('aria-label','Back to top');
const topSvg=document.createElementNS('http://www.w3.org/2000/svg','svg');topSvg.setAttribute('viewBox','0 0 24 24');topSvg.innerHTML=icons.arrow;topButton.append(topSvg);document.body.append(topButton);
let scrollQueued=false;const updateScroll=()=>{topButton.classList.toggle('visible',window.scrollY>520);scrollQueued=false};
window.addEventListener('scroll',()=>{if(!scrollQueued){scrollQueued=true;requestAnimationFrame(updateScroll)}},{passive:true});
topButton.addEventListener('click',()=>window.scrollTo({top:0,behavior:reduce?'auto':'smooth'}));updateScroll();
// Ripple feedback for buttons and project actions.
document.addEventListener('click',event=>{
 const target=event.target.closest('.btn,.gh,.flip-trigger,.project-link,.project-walkthrough-link,.walkthrough-close,.nav-toggle,form button');
 if(!target||reduce||target.disabled)return;
 const rect=target.getBoundingClientRect(),ripple=document.createElement('span');ripple.className='ripple';ripple.style.left=(event.clientX-rect.left)+'px';ripple.style.top=(event.clientY-rect.top)+'px';target.append(ripple);setTimeout(()=>ripple.remove(),680)
});
// Smoothly reveal dialogs as they open.
document.querySelectorAll('dialog.hope-walkthrough-modal,dialog.walkthrough-image-lightbox').forEach(dialog=>{
 dialog.addEventListener('close',()=>{dialog.scrollTop=0})
});
// Active nav state
const navLinks=[...document.querySelectorAll('#main-nav a[href^="#"]')];
if('IntersectionObserver'in window&&navLinks.length){
 const sections=navLinks.map(a=>document.querySelector(a.getAttribute('href'))).filter(Boolean);
 const navObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting){navLinks.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+entry.target.id))}
 }),{rootMargin:'-32% 0px -58% 0px'});
 sections.forEach(section=>navObserver.observe(section))
}
})();