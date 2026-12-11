// Compte à rebours décoratif
const t=document.getElementById('timer');let n=0;
const iv=setInterval(()=>{n++;t.textContent=n;if(n>=6)clearInterval(iv)},350);
// Auto-diagnostic
const qs=[...document.querySelectorAll('.quiz input')];
const sc=document.getElementById('score');
function diag(){const k=qs.filter(i=>i.checked).length;sc.style.display='block';
sc.innerHTML=k===0?'<b>Bonne base.</b> Aucun des 4 facteurs de risque cochés : passez au plan d\'action pour verrouiller le reste.':
k<=2?`<b>${k} facteur(s) de risque.</b> Vous êtes dans la norme, donc exposé. Le plan ci-dessous corrige cela en moins d'une heure.`:
`<b>${k} facteurs sur 4.</b> Un seul compte détient presque toute votre vie numérique. Commencez par l'étape 2 : c'est la plus rentable.`}
qs.forEach(i=>i.addEventListener('change',diag));
// Liste de contrôle locale (aucune donnée envoyée)
const steps=[...document.querySelectorAll('.step input')];
const bar=document.querySelector('.bar i'),cnt=document.getElementById('cnt');
let saved={};try{saved=JSON.parse(localStorage.getItem('six-s')||'{}')}catch(e){}
function upd(){const d=steps.filter(s=>s.checked).length;bar.style.width=d/steps.length*100+'%';
cnt.textContent=d+' / '+steps.length+(d===steps.length?' — bravo, vous êtes sorti de la zone rouge.':'');
steps.forEach(s=>s.closest('.step').classList.toggle('done',s.checked));
try{localStorage.setItem('six-s',JSON.stringify(Object.fromEntries(steps.map(s=>[s.id,s.checked]))))}catch(e){}}
steps.forEach(s=>{s.checked=!!saved[s.id];s.addEventListener('change',upd)});upd();

// Cartes réflexes : bonus au verso
const rcards=[...document.querySelectorAll('.reflex')],seen=new Set(),bc=document.getElementById('bonuscount');
function setFlip(card,on){card.classList.toggle('flipped',on);
 card.querySelector('.rf-front').toggleAttribute('inert',on);card.querySelector('.rf-back').toggleAttribute('inert',!on);
 card.querySelector('.bonus-btn').setAttribute('aria-expanded',on);
 if(on){card.classList.remove('burst');void card.offsetWidth;card.classList.add('burst');seen.add(card.dataset.n);
  bc.textContent='Bonus découverts : '+seen.size+' / 5'+(seen.size===5?' — collection complète, bravo.':'');bc.classList.toggle('all',seen.size===5);
  setTimeout(()=>card.querySelector('.back-btn').focus({preventScroll:true}),450)}
 else setTimeout(()=>card.querySelector('.bonus-btn').focus({preventScroll:true}),450)}
rcards.forEach(c=>{c.querySelector('.bonus-btn').addEventListener('click',()=>setFlip(c,true));
 c.querySelector('.back-btn').addEventListener('click',()=>setFlip(c,false))});

// Sticker promo : masquable pour la session
const stk=document.getElementById('sticker'),stc=document.getElementById('stClose');
try{if(sessionStorage.getItem('six-st')){stk.classList.add('st-hide');stc.classList.add('st-hide')}}catch(e){}
stc.addEventListener('click',()=>{stk.classList.add('st-hide');stc.classList.add('st-hide');try{sessionStorage.setItem('six-st','1')}catch(e){}});
