'use strict';
const fleet = [
 ['20-Seater Tempo Traveller','travellers','Tempo Traveller','Groups travelling together on outstation routes.','traveller.webp'],
 ['26-Seater Tempo Traveller','travellers','Tempo Traveller','A larger option for family groups and events.','traveller.webp'],
 ['12-Seater Maharaja Urbania','urbania','Force Urbania','Maharaja seating for smaller groups. Ask us to confirm availability.','traveller.webp'],
 ['16-Seater Force Urbania','urbania','Force Urbania','For groups that want a premium cabin.','traveller.webp'],
 ['Kia Carens','cars','Car with driver','For family rides, airport transfers and short breaks.','sedan.webp'],
 ['Toyota Innova Crysta','cars','Car with driver','A comfortable option for outstation journeys.','sedan.webp'],
 ['Maruti Invicto','cars','Car with driver','A premium option for family and business travel.','sedan.webp'],
 ['12-Seater Maharaja Tempo Traveller','travellers','Tempo Traveller','Maharaja seating for smaller groups.','traveller.webp'],
 ['16-Seater Tempo Traveller','travellers','Tempo Traveller','For medium-sized groups and family trips.','traveller.webp'],
 ['Sedan / Ertiga','cars','Car with driver','Ask us for a match based on passengers and bags.','sedan.webp'],
 ['Premium MUV (Innova Hycross)','cars','On request','Subject to availability. Ask us for a quote.','sedan.webp'],
 ['Mini Bus (27–33 seats)','coaches','On request','For larger groups, functions and organized trips.','bus.webp'],
 ['Luxury Coach (45–53 seats)','coaches','On request','For large groups and events.','bus.webp']
];
const $ = (s) => document.querySelector(s), grid = $('#fleet-grid'), form = $('#quote-form'), select = $('#vehicle-select');
for(const [name] of fleet) select.add(new Option(name,name));
function showFleet(type){
 const items = fleet.filter(x=>type==='all'||x[1]===type);
 grid.replaceChildren();
 for(const [name,,category,description,image] of items){
  const card=document.createElement('article');card.className='vehicle';
  const visual=document.createElement('div');visual.className='visual';
  const img=document.createElement('img');img.src='assets/'+image;img.alt='';img.loading='lazy';visual.append(img);card.append(visual);
  const content=document.createElement('div');content.className='vehicle-content';
  const label=document.createElement('p');label.className='small';label.textContent=category;
  const h=document.createElement('h3');h.textContent=name;
  const text=document.createElement('p');text.textContent=description;
  const a=document.createElement('a');a.className='btn outline';a.href='#quote';a.textContent='Get a quote';a.setAttribute('aria-label','Get a quote for '+name);a.addEventListener('click',()=>{select.value=name;});
  content.append(label,h,text,a);card.append(content);grid.append(card);
 }
 $('#fleet-count').textContent=items.length+' options · Category images shown';
}
document.querySelectorAll('[data-filter]').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));showFleet(btn.dataset.filter);}));
const start=form.elements.pickupDate,end=form.elements.returnDate;
const trip=form.elements.tripType, journey=form.elements.journey;
const airportDirection=form.elements.airportDirection;
function toggleField(id,input,visible){$(id).hidden=!visible;input.disabled=!visible;}

function syncTrip(){
 const out=trip.value==='Outstation';
 const round=out&&journey.value==='Round trip';
 $('#journey-field').hidden=!out;journey.disabled=!out;
 $('#return-field').hidden=!round;end.disabled=!round;end.required=round;
 end.min=start.value;end.setCustomValidity('');
 const airport=trip.value==='Airport', pickup=airport&&airportDirection.value==='Pickup';
 toggleField('#airport-direction-field',airportDirection,airport);
 toggleField('#airport-terminal-field',form.elements.airportTerminal,airport);
 toggleField('#airport-bags-field',form.elements.airportBags,airport);
 toggleField('#pickup-field',form.elements.pickup,!pickup);
 toggleField('#destination-field',form.elements.destination,!airport||pickup);
 form.elements.pickup.placeholder=airport?'e.g. Hotel name or pickup address':'e.g. Vikaspuri, Delhi';
 form.elements.destination.placeholder=airport?'e.g. Hotel name or drop address':out?'e.g. Shimla, Himachal Pradesh':'e.g. Janakpuri, Delhi';
}
trip.addEventListener('change',syncTrip);journey.addEventListener('change',syncTrip);airportDirection.addEventListener('change',syncTrip);
start.addEventListener('change',syncTrip);end.addEventListener('input',()=>end.setCustomValidity(''));
const params=new URLSearchParams(window.location.search);
const fromPage=params.get('vehicle');
const routeSlug=params.get('route');
const routeDestination=routeSlug==='delhi-to-manali'?'Manali':routeSlug==='delhi-to-haridwar-rishikesh'?'Haridwar / Rishikesh':routeSlug==='delhi-to-dehradun'?'Dehradun':'';
if(routeDestination){trip.value='Outstation';form.elements.destination.value=routeDestination;if(params.get('journey')==='one-way')journey.value='One way';}
if(params.get('trip')==='airport'){trip.value='Airport';airportDirection.value=params.get('airport')==='drop'?'Drop':'Pickup';}

const branchSlug=params.get('branch');
const quoteBranch=branchSlug==='janakpuri'?'Janakpuri':branchSlug==='vikaspuri'?'Vikaspuri':branchSlug==='subhash-nagar'?'Subhash Nagar':'';
if(quoteBranch){const tag=$('#quote-branch');tag.textContent='Enquiry for the '+quoteBranch+' office';tag.hidden=false;}
if(fleet.some(([name])=>name===fromPage))select.value=fromPage;
function date(s){return s.split('-').reverse().join('/');}
function time(s){const [h,m]=s.split(':').map(Number);return (h%12||12)+':'+String(m).padStart(2,'0')+(h<12?' AM':' PM')+' IST';}
const leadNotice=$('#lead-notice'), leadFeedback=$('#lead-feedback'), leadFallback=$('#lead-fallback');
const submitButton=form.querySelector('button[type="submit"]');
let capture=false, attempted=null;
const leadConfig=fetch('/api/enquiries', {cache:'no-store'}).then(r=>r.ok?r.json():{}).then(c=>{
 capture=c.available===true;
 leadNotice.textContent=capture?'We will save your mobile number and trip details so we can reply to this enquiry, then open WhatsApp. Tap Send there to send your message.':'This preview opens WhatsApp only. It does not save your mobile number or trip details to the Enquiries sheet.';
}).catch(()=>{});
form.addEventListener('submit',async e=>{
 e.preventDefault();
 const data=Object.fromEntries(new FormData(form));
 const raw=(data.mobile||'').trim(), digits=raw.replace(/[^0-9]/g,'');
 const mobile=/^[6-9][0-9]{9}$/.test(digits)?'+91'+digits:/^91[6-9][0-9]{9}$/.test(digits)?'+'+digits:raw.startsWith('+')&&/^[1-9][0-9]{7,14}$/.test(digits)?'+'+digits:'';
 if(!mobile){const f=form.elements.mobile;f.setCustomValidity('Enter a mobile number, including the country code if outside India.');f.reportValidity();f.addEventListener('input',()=>f.setCustomValidity(''),{once:true});return;}

 const round=data.tripType==='Outstation'&&data.journey==='Round trip';
 if(round&&(!end.value||end.value<start.value)){end.setCustomValidity('Return date must be on or after pickup date.');end.reportValidity();return;}
 const airport=data.tripType==='Airport', airportPickup=airport&&data.airportDirection==='Pickup';
 const terminal=(data.airportTerminal||'').trim();
 const airportEnd='Delhi Airport (DEL)'+(terminal?' · '+terminal:'');
 const pickup=airportPickup?airportEnd:(data.pickup||'').trim();
 const destination=airport&&!airportPickup?airportEnd:(data.destination||'').trim();
 if(!pickup||!destination){const field=(!pickup?form.elements.pickup:form.elements.destination);field.setCustomValidity('Please enter this part of your route.');field.reportValidity();field.addEventListener('input',()=>field.setCustomValidity(''),{once:true});return;}
 const lines=['Hello Sharma Travel Agents, I’d like a vehicle quote.','Trip type: '+data.tripType+(data.journey?' / '+data.journey:''),'Pickup: '+pickup,'Destination / route: '+destination,'Pickup date: '+date(data.pickupDate),'Pickup time: '+time(data.pickupTime)];
 if(airport){lines.splice(2,0,'Airport transfer: '+data.airportDirection);if(data.airportBags)lines.push('Bags: '+data.airportBags);}
 if(quoteBranch)lines.splice(1,0,'Branch: '+quoteBranch);
 if(round)lines.push('Return date: '+date(data.returnDate));
 lines.push('Passengers: '+data.pax,'Vehicle: '+(data.vehicle||'Please recommend one'),'Please confirm availability and what is included.');
 lines.push('My mobile: '+mobile);
 const wa='https://wa.me/918826712431?text='+encodeURIComponent(lines.join('\n'));
 if(submitButton.disabled)return;
 submitButton.disabled=true;
 leadFallback.hidden=true;leadFeedback.hidden=true;
 await leadConfig;
 if(!capture){submitButton.disabled=false;window.location.assign(wa);return;}
 const quote={mobile,tripType:data.tripType,pickup,destination,pickupDate:data.pickupDate,pickupTime:data.pickupTime,pax:Number(data.pax),vehicle:data.vehicle||'Please recommend one',branch:quoteBranch,query:lines.filter(x=>!x.startsWith('My mobile:')).slice(1).join('\n')};
 const fingerprint=JSON.stringify(quote);
 if(!attempted||attempted.fingerprint!==fingerprint)attempted={fingerprint,id:crypto.randomUUID()};
 leadFeedback.textContent='Saving your enquiry…';leadFeedback.hidden=false;
 try{
  const saved=await fetch('/api/enquiries',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...quote,id:attempted.id}),signal:AbortSignal.timeout(12000)});
  if(!saved.ok||!(await saved.json()).saved)throw Error('not saved');
  leadFeedback.textContent='Enquiry saved. Opening WhatsApp…';window.location.assign(wa);
 }catch{
  leadFeedback.textContent='We couldn’t confirm that your enquiry was saved. Try again, or open WhatsApp directly.';
  leadFallback.href=wa;leadFallback.hidden=false;
 }finally{submitButton.disabled=false;}

});
syncTrip();
showFleet('all');
