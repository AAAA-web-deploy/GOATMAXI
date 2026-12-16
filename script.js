'use strict';
const config = window.GOAT_CONFIG;
const $ = (s, parent = document) => parent.querySelector(s);
const $$ = (s, parent = document) => [...parent.querySelectorAll(s)];
const dialog = $('#detail-dialog');
const content = $('#dialog-content');
let previousFocus;
let toastTimer;
const socialNames = {x:'X',discord:'Discord',telegram:'Telegram'};
function safeUrl(value){try{const u=new URL(value);return u.protocol==='https:'?u.href:null;}catch{return null;}}
function element(tag,text,cls){const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n;}
function paragraph(text){content.append(element('p',text));}
function external(label,url){const href=safeUrl(url);if(!href)return;const a=element('a',label,'btn');a.href=href;a.target='_blank';a.rel='noopener noreferrer';content.append(a);}
function toast(message){const el=$('#toast');el.textContent=message;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),3000);}
async function copyText(text){try{await navigator.clipboard.writeText(text);toast('Contract address copied.');}catch{toast('Copy unavailable. Select and copy the address manually.');}}
function openDetails(key){
 previousFocus=document.activeElement;content.replaceChildren();
 const details={david:["DAVID'S GOAT","Three People. One Goat."],hegota:['HEGOTÁ','The Goat Enters Ethereum.'],sightings:['GOAT ARCHIVE','Community Sightings'],future:['GOAT ARCHIVE','Future Entries'],communities:['COMMUNITY','More Communities'],token:['TOKEN','Crypto Goat / $GOATMAXI']};
 const heading=details[key]||['COMMUNITY',socialNames[key]||'Community'];
 $('#dialog-label').textContent=heading[0];$('#dialog-title').textContent=heading[1];
 switch(key){
 case 'david':
  content.append(element('blockquote','Satoshi Nakamoto is three people and a goat.'));
  paragraph('David Schwartz, known online as JoelKatz, made this humorous statement amid renewed speculation about Satoshi Nakamoto. The joke is not evidence of Satoshi’s identity. The anonymous silhouettes are artistic interpretations, not identified individuals.');
  paragraph('Original discussion: December 15, 2026. Consult the source for subsequent updates.');external('View original X post ↗',config.sources.david);break;
 case 'hegota':
  paragraph('The Ethereum Magicians community discussed mascot candidates for the Hegotá network upgrade. Goat was one proposed candidate, alongside other suggestions. The proposal is not an official designation or endorsement of this token.');
  paragraph('This is an independent story, separate from David Schwartz’s joke. Consult the original discussion for current developments.');external('View original mascot discussion ↗',config.sources.hegota);break;
 case 'sightings':paragraph('This archive is reserved for documented Goat-related mentions, memes and discussions. No additional sightings have been published yet.');paragraph('Community submissions will be available once official channels are configured.');break;
 case 'future':paragraph('New entries will be added after their original sources have been checked. This section does not imply any upcoming announcement or guaranteed event.');break;
 case 'communities':{const active=Object.entries(config.socials).filter(([,url])=>safeUrl(url));if(!active.length)paragraph('Official community links have not been announced yet.');else for(const [name,url] of active)external('Join '+socialNames[name]+' ↗',url);break;}
 case 'token':{
  paragraph('Network: '+(config.network||'To be announced'));
  if(config.contract){content.append(element('p',config.contract,'contract-full'));const b=element('button','Copy contract address','btn');b.type='button';b.addEventListener('click',()=>copyText(config.contract));content.append(b);external('View on explorer ↗',config.explorerUrl);}else paragraph('Contract address: to be announced. No purchase or trading link is published until official details are verified.');
  paragraph('Independent community project. No official affiliation with David Schwartz, Ripple or Ethereum is implied.');break;}
 default:paragraph('The official '+(socialNames[key]||'community')+' link has not been announced yet.');
 }
 if(!dialog.open)dialog.showModal();$('.dialog-close').focus();
}
$$('[data-open]').forEach(b=>b.addEventListener('click',()=>openDetails(b.dataset.open)));
$$('[data-social]').forEach(b=>b.addEventListener('click',()=>{const key=b.dataset.social;const href=safeUrl(config.socials[key]);if(href)window.open(href,'_blank','noopener,noreferrer');else openDetails(key);}));
$('.dialog-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
dialog.addEventListener('close',()=>{if(previousFocus instanceof HTMLElement)previousFocus.focus({preventScroll:true});});
$('#network').textContent=config.network||'TBA';
$('#contract-short').textContent=config.contract?(config.contract.length>14?config.contract.slice(0,6)+'…'+config.contract.slice(-4):config.contract):'TBA';
const copyContract=$('#copy-contract');
if(config.contract){copyContract.hidden=false;copyContract.addEventListener('click',()=>copyText(config.contract));}
const toggle=$('.menu-toggle'),nav=$('#navigation');
function closeMenu(){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Open navigation');}
toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');});
$$('nav a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
const sections=$$('main > section, main > footer');
function updateNav(){const offset=$('.site-header').offsetHeight+Math.min(innerHeight*.22,160);let id=sections[0].id;for(const s of sections){if(s.getBoundingClientRect().top<=offset)id=s.id;}if(window.scrollY>0 && window.scrollY+innerHeight>=document.documentElement.scrollHeight-3)id='token';$$('nav a').forEach(a=>{const active=a.hash==='#'+id;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});}
let ticking=false;addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(()=>{updateNav();ticking=false;});ticking=true;}},{passive:true});addEventListener('resize',updateNav);updateNav();
