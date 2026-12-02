/* TravelPro luxury travel agency demo — plain JavaScript. */
/* Change this to a real monitored address before using the inquiry form. */
const AGENCY_EMAIL = 'hello@travelpro.example';

const destinations = [
  {id:'maldives',name:'The Maldives',country:'Indian Ocean',style:'island',category:'Private island escape',blurb:'Endless blue lagoons, barefoot luxury, and days that move at your pace.',price:1850,duration:'6 nights',photo:'photo-1514282401047-d79a71a590e8',fallback:'assets/ocean-hero.svg',badge:'Island escape'},
  {id:'amalfi',name:'Amalfi Coast',country:'Italy',style:'culture',category:'Coastal discovery',blurb:'Pastel villages, leisurely boat rides, and the timeless Italian coast.',price:1490,duration:'7 nights',photo:'photo-1533105079780-92b9be482077',fallback:'assets/coast.svg',badge:'Italian summer'},
  {id:'bali',name:'Bali',country:'Indonesia',style:'island',category:'Island sanctuary',blurb:'Lush green landscapes, peaceful mornings, and a beautiful sense of balance.',price:1190,duration:'7 nights',photo:'photo-1537996194471-e657df975ab4',fallback:'assets/tropical.svg',badge:'Slow travel'},
  {id:'santorini',name:'Santorini',country:'Greece',style:'island',category:'Sea & sunsets',blurb:'Whitewashed lanes, volcanic views, and golden evenings above the Aegean.',price:1620,duration:'5 nights',photo:'photo-1613395877344-13d4a8e0d49e',fallback:'assets/coast.svg',badge:'Romantic escape'},
  {id:'kyoto',name:'Kyoto',country:'Japan',style:'culture',category:'Culture & heritage',blurb:'Quiet gardens, historic streets, and traditions worth slowing down for.',price:1790,duration:'8 nights',photo:'photo-1493976040374-85c8e12f0c0e',fallback:'assets/temple.svg',badge:'Cultural journey'},
  {id:'swiss',name:'Swiss Alps',country:'Switzerland',style:'nature',category:'Mountain adventure',blurb:'Alpine lakes, storybook towns, and breathtaking mountain panoramas.',price:2110,duration:'6 nights',photo:'photo-1531366936337-7c912a4589a7',fallback:'assets/mountain.svg',badge:'Into the wild'}
];
const packages = [
  {name:'The Island Edit',destination:'maldives',nights:'6 NIGHTS / 7 DAYS',subtitle:'A slower pace, private island beauty and turquoise seas.',price:1850,tag:'THE OCEAN COLLECTION'},
  {name:'La Dolce Vita',destination:'amalfi',nights:'7 NIGHTS / 8 DAYS',subtitle:'Coastal towns, exceptional food and sunlit Italian days.',price:1490,tag:'THE CULTURE COLLECTION'},
  {name:'The Nature Escape',destination:'swiss',nights:'6 NIGHTS / 7 DAYS',subtitle:'Alpine scenery, fresh mountain air and unhurried exploring.',price:2110,tag:'THE WILD COLLECTION'}
];
const sampleReviews = [
  {initials:'A',name:'Sample Traveler A',detail:'Demo testimonial · Island getaway',quote:'“Every detail felt considered, from the quiet mornings to the little moments we would never have planned ourselves.”'},
  {initials:'B',name:'Sample Traveler B',detail:'Demo testimonial · European coast',quote:'“A lovely balance of discovery and downtime. It felt like a journey designed around us, not a checklist.”'},
  {initials:'C',name:'Sample Traveler C',detail:'Demo testimonial · Nature trip',quote:'“The best part was having the freedom to explore, knowing all the essentials had been thought through.”'}
];
const $ = (selector, root=document) => root.querySelector(selector);
const $$ = (selector, root=document) => Array.from(root.querySelectorAll(selector));
const imageUrl = (id,w=1100) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=82`;
const money = n => `$${n.toLocaleString('en-US')}`;

function makeImageFrame(item, className, photoWidth=900){
  const frame=document.createElement('div');frame.className=className;
  frame.style.backgroundImage=`url("${item.fallback}")`;
  const image=document.createElement('img');image.src=imageUrl(item.photo,photoWidth);image.alt=`${item.name}, ${item.country}`;image.loading='lazy';image.decoding='async';
  image.addEventListener('error',()=>{image.hidden=true});
  frame.append(image);return frame;
}

function renderDestinations(){
  const grid=$('#destination-grid');grid.replaceChildren();
  const search=$('#search-input').value.trim().toLocaleLowerCase();
  const style=$('.filter-chip.is-active')?.dataset.filter||'all';
  const items=destinations.filter(d=> (style==='all'||d.style===style) && (!search || `${d.name} ${d.country} ${d.category} ${d.blurb}`.toLocaleLowerCase().includes(search)));
  for(const d of items){
    const card=document.createElement('article');card.className='destination-card';
    const media=makeImageFrame(d,'destination-image',850);
    const badge=document.createElement('span');badge.className='destination-badge';badge.textContent=d.badge;media.append(badge);
    const info=document.createElement('div');info.className='destination-info';
    const loc=document.createElement('div');loc.className='destination-location';loc.textContent=d.country;
    const title=document.createElement('h3');title.textContent=d.name;
    const desc=document.createElement('p');desc.textContent=d.blurb;
    const bottom=document.createElement('div');bottom.className='destination-meta';
    const price=document.createElement('div');price.className='destination-price';price.append(document.createTextNode(`from · ${d.duration}`));const strong=document.createElement('strong');strong.textContent=`${money(d.price)} USD`;price.append(strong);
    const btn=document.createElement('button');btn.type='button';btn.className='card-link';btn.textContent='Plan this trip ↗';btn.addEventListener('click',()=>chooseDestination(d.id));
    bottom.append(price,btn);info.append(loc,title,desc,bottom);card.append(media,info);grid.append(card);
  }
  $('#result-count').textContent=`Showing ${items.length} destination${items.length===1?'':'s'}`;
  $('#empty-state').hidden=items.length!==0;
}
function setFilter(value){
  $$('.filter-chip').forEach(btn=>{const active=btn.dataset.filter===value;btn.classList.toggle('is-active',active);btn.setAttribute('aria-pressed',String(active));});renderDestinations();
}
$$('.filter-chip').forEach(button=>button.addEventListener('click',()=>setFilter(button.dataset.filter)));
$('#clear-filters').addEventListener('click',()=>{ $('#search-input').value='';$('#style-select').value='all';setFilter('all');});
$('#hero-search').addEventListener('submit',e=>{e.preventDefault();setFilter($('#style-select').value);$('#destinations').scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});});
$('#search-input').addEventListener('input',renderDestinations);
$('#style-select').addEventListener('change',e=>setFilter(e.target.value));

function renderPackages(){
  const grid=$('#package-grid');
  packages.forEach(pkg=>{
    const d=destinations.find(x=>x.id===pkg.destination);
    const card=document.createElement('article');card.className='package-card';
    const media=makeImageFrame(d,'package-picture',940);
    const tag=document.createElement('span');tag.className='package-pill';tag.textContent=pkg.tag;media.append(tag);
    const body=document.createElement('div');body.className='package-body';
    const duration=document.createElement('span');duration.className='package-time';duration.textContent=pkg.nights;
    const heading=document.createElement('h3');heading.textContent=pkg.name;
    const description=document.createElement('p');description.textContent=pkg.subtitle;
    const bottom=document.createElement('div');bottom.className='package-bottom';
    const price=document.createElement('span');price.className='from';price.textContent='STARTING AT';const amount=document.createElement('strong');amount.textContent=`${money(pkg.price)} USD`;price.append(amount);
    const btn=document.createElement('button');btn.type='button';btn.textContent='Inquire ↗';btn.addEventListener('click',()=>chooseDestination(d.id));
    bottom.append(price,btn);body.append(duration,heading,description,bottom);card.append(media,body);grid.append(card);
  });
}
function chooseDestination(id){
  $('#destination-select').value=id;
  $('#booking').scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
  setTimeout(()=>$('#full-name').focus({preventScroll:true}),380);
}
function renderDestinationOptions(){
  const select=$('#destination-select');
  destinations.forEach(d=>{const option=document.createElement('option');option.value=d.id;option.textContent=`${d.name} — ${d.country}`;select.append(option);});
  const custom=document.createElement('option');custom.value='other';custom.textContent='Somewhere else / Not sure yet';select.append(custom);
}

let reviewIndex=0;
function showReview(){
  const r=sampleReviews[reviewIndex];
  $('#review-quote').textContent=r.quote;$('#review-avatar').textContent=r.initials;$('#review-name').textContent=r.name;$('#review-detail').textContent=r.detail;
  $('#review-indicator').textContent=`${String(reviewIndex+1).padStart(2,'0')} / ${String(sampleReviews.length).padStart(2,'0')}`;
}
$('#review-prev').addEventListener('click',()=>{reviewIndex=(reviewIndex+sampleReviews.length-1)%sampleReviews.length;showReview();});
$('#review-next').addEventListener('click',()=>{reviewIndex=(reviewIndex+1)%sampleReviews.length;showReview();});

// Static-site booking workflow: generate a request and let the visitor send it.
// There is NO booking inventory, payment collection or server storage.
const bookingForm=$('#booking-form');
$('#departure-date').min=new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,10);
let inquiryText='';
function inquirySummary(){
  const date=$('#departure-date').value;
  const selected=$('#destination-select').value;
  const destination=destinations.find(d=>d.id===selected)?.name || 'Not sure yet';
  const safeNotes=$('#trip-notes').value.trim()||'None provided';
  return `TravelPro — New Travel Inquiry\n\nName: ${$('#full-name').value.trim()}\nEmail: ${$('#email').value.trim()}\nDestination: ${destination}\nPreferred departure: ${date}\nTravelers: ${$('#guest-count').value}\nTravel style: ${$('#booking-style').value}\nNotes: ${safeNotes}\n\nThis is a travel inquiry, not a confirmed booking.`;
}
bookingForm.addEventListener('submit',e=>{
  e.preventDefault();
  const fields=[...bookingForm.querySelectorAll('[required]')];
  const invalid=fields.find(field=>!field.checkValidity());
  if(invalid){$('#form-error').hidden=false;$('#form-error').textContent=invalid.type==='checkbox'?'Please acknowledge that this is a booking inquiry.':'Please complete the required fields with valid information.';invalid.focus();return;}
  if($('#departure-date').value < $('#departure-date').min){$('#form-error').hidden=false;$('#form-error').textContent='Please select a future departure date.';$('#departure-date').focus();return;}
  $('#form-error').hidden=true;
  inquiryText=inquirySummary();$('#booking-summary').textContent=inquiryText;
  $('#email-inquiry').href=`mailto:${AGENCY_EMAIL}?subject=${encodeURIComponent('TravelPro booking inquiry')}&body=${encodeURIComponent(inquiryText)}`;
  bookingForm.hidden=true;$('#booking-result').hidden=false;$('#booking-result').scrollIntoView({behavior:'smooth',block:'nearest'});
});
$('#edit-inquiry').addEventListener('click',()=>{$('#booking-result').hidden=true;bookingForm.hidden=false;$('#full-name').focus({preventScroll:true});});
$('#copy-inquiry').addEventListener('click',async()=>{
  const btn=$('#copy-inquiry');
  try{await navigator.clipboard.writeText(inquiryText);btn.textContent='Copied ✓';}
  catch{const sel=window.getSelection(),range=document.createRange();range.selectNodeContents($('#booking-summary'));sel.removeAllRanges();sel.addRange(range);btn.textContent='Select & copy details';}
  setTimeout(()=>btn.textContent='Copy details',2300);
});

const launcher=$('#chat-launcher'),panel=$('#chat-panel'),messages=$('#chat-messages');
function openChat(open){panel.hidden=!open;launcher.setAttribute('aria-expanded',String(open));if(open)$('#chat-input').focus();else launcher.focus();}
launcher.addEventListener('click',()=>openChat(panel.hidden));$('#chat-close').addEventListener('click',()=>openChat(false));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden)openChat(false);});
function addChatMessage(text,side){const bubble=document.createElement('div');bubble.className=`chat-bubble ${side}`;const content=document.createElement('span');content.textContent=text;bubble.append(content);messages.append(bubble);messages.scrollTop=messages.scrollHeight;}
function getChatResponse(input){
  const q=input.toLowerCase();
  if(/hello|^hi$|^hey$|good morning/.test(q))return 'Hello! I can help you explore our sample destinations, package prices, and booking inquiry process. What would you like to know?';
  if(/price|cost|cheap|budget|how much|package/.test(q))return 'Our sample journeys start at $1,190 USD for Bali, $1,490 for Amalfi, and $1,850 for the Maldives. These are indicative demo prices, not live offers. See the Signature Itineraries section for more.';
  if(/destination|where|countries|places|travel to/.test(q))return 'Explore the Maldives, Amalfi Coast, Bali, Santorini, Kyoto, and the Swiss Alps. Use the destination filters to find an island, cultural, or nature-focused escape.';
  if(/book|reservation|reserve|inquiry|contact/.test(q))return 'Open “Plan my trip,” choose your destination, and enter your travel details. The form prepares an email inquiry; it does not confirm a booking or collect payment.';
  if(/visa|passport|entry|covid/.test(q))return 'Travel entry rules depend on your passport, destination and travel dates. Please verify the latest requirements with the relevant official government or embassy website before booking.';
  if(/cancel|refund|change/.test(q))return 'Cancellation and refund terms depend on the actual travel provider and your confirmed itinerary. Please request written terms before making any payment.';
  if(/bali/.test(q))return 'Bali is ideal for a relaxed island trip with green landscapes and cultural experiences. The sample 7-night starting price is $1,190 USD.';
  if(/maldives/.test(q))return 'The Maldives is featured for turquoise lagoons and island relaxation. Our demo 6-night itinerary starts at $1,850 USD.';
  if(/italy|amalfi/.test(q))return 'The Amalfi Coast is a lovely choice for coastal villages, boat rides and Italian food. Our demo 7-night journey starts at $1,490 USD.';
  return 'I can help with destinations, sample package prices, booking inquiries, and general trip questions. For anything more specific, use the Plan my trip form. This is a demo assistant, not a live AI service.';
}
function handleChat(text){const clean=text.trim();if(!clean)return;addChatMessage(clean,'user');addChatMessage(getChatResponse(clean),'bot');}
$('#chat-form').addEventListener('submit',e=>{e.preventDefault();const input=$('#chat-input');handleChat(input.value);input.value='';input.focus();});
$$('[data-prompt]').forEach(btn=>btn.addEventListener('click',()=>{handleChat(btn.dataset.prompt);$('#chat-input').focus();}));

const menuBtn=$('#menu-toggle'),nav=$('#site-navigation');
function closeMenu(){nav.classList.remove('open');menuBtn.setAttribute('aria-expanded','false');menuBtn.setAttribute('aria-label','Open navigation');}
menuBtn.addEventListener('click',()=>{const open=!nav.classList.contains('open');nav.classList.toggle('open',open);menuBtn.setAttribute('aria-expanded',String(open));menuBtn.setAttribute('aria-label',open?'Close navigation':'Open navigation');});
$$('.nav-links a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
document.addEventListener('click',e=>{if(!nav.contains(e.target)&&!menuBtn.contains(e.target))closeMenu();});
if('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}})},{threshold:.1});$$('.section-heading,.destination-card,.package-card,.philosophy-copy,.reviews-left,.review-card,.booking-aside').forEach(el=>{el.classList.add('reveal');observer.observe(el);});}
$('#copyright-year').textContent=new Date().getFullYear();
renderDestinationOptions();renderDestinations();renderPackages();showReview();
