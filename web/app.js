'use strict';
const fleet = [
 [
  "Kia Carens",
  "cars",
  "Car with driver",
  "Family rides, airport transfers and short breaks.",
  "carens",
  "carens_in",
  true
 ],
 [
  "Toyota Innova Crysta",
  "cars",
  "Car with driver",
  "Comfortable outstation journeys and airport transfers.",
  "crysta",
  "",
  true
 ],
 [
  "Maruti Invicto",
  "cars",
  "Car with driver",
  "Premium family and business travel.",
  "invicto",
  "",
  true
 ],
 [
  "12-Seater Maharaja Tempo Traveller",
  "travellers",
  "Tempo Traveller",
  "Maharaja seats for smaller groups. Confirm luggage fit.",
  "maharaja",
  "maharaja_in",
  true
 ],
 [
  "16-Seater Tempo Traveller",
  "travellers",
  "Tempo Traveller",
  "Medium-sized family and office groups.",
  "tt16",
  "tt16_in",
  true
 ],
 [
  "20-Seater Tempo Traveller",
  "travellers",
  "Tempo Traveller",
  "Group tours, functions and multi-day trips.",
  "tt20",
  "tt20_in",
  true
 ],
 [
  "26-Seater Tempo Traveller",
  "travellers",
  "Tempo Traveller",
  "Large family groups and wedding transport.",
  "tt26",
  "tt26_in",
  true
 ],
 [
  "16-Seater Force Urbania",
  "urbania",
  "Force Urbania",
  "Premium cabin for group airport or outstation travel.",
  "urbania",
  "urbania_in",
  true
 ],
 [
  "12-Seater Maharaja Urbania",
  "urbania",
  "On request",
  "Distinct from our Maharaja Tempo Traveller. Ask us to confirm vehicle and availability.",
  "",
  "",
  false
 ],
 [
  "Sedan / Ertiga",
  "cars",
  "On request",
  "Ask about options for your passengers and bags.",
  "",
  "",
  false
 ],
 [
  "Premium MUV (Innova Hycross)",
  "cars",
  "On request",
  "Subject to availability and an individual quotation.",
  "",
  "",
  false
 ],
 [
  "Mini Bus (27–33 seats)",
  "coaches",
  "On request",
  "Ask us about a larger group vehicle.",
  "",
  "",
  false
 ],
 [
  "Luxury Coach (45–53 seats)",
  "coaches",
  "On request",
  "Ask us about options for large events.",
  "",
  "",
  false
 ]
];
const $ = (s) => document.querySelector(s), grid = $('#fleet-grid'), form = $('#quote-form'), select = $('#vehicle-select');
for(const [name] of fleet) select.add(new Option(name,name));
function fleetPhoto(name,file,label){
 const fig=document.createElement('figure'), img=document.createElement('img'), cap=document.createElement('figcaption');
 img.src='assets/fleet/'+file+'.webp';img.alt=name+' actual '+label.toLowerCase();img.loading='lazy';img.decoding='async';cap.textContent='Actual '+label.toLowerCase();
 fig.append(img,cap);return fig;
}
function showFleet(type){
 const items = fleet.filter(x=>type==='all'||(type==='request'&&!x[6])||x[1]===type);
 grid.replaceChildren();
 for(const [name,,category,description,exterior,interior,owned] of items){
  const card=document.createElement('article');card.className='vehicle';
  const visual=document.createElement('div');
  if(owned){visual.className='photo-pair'+(interior?'':' single');visual.append(fleetPhoto(name,exterior,'Exterior'));if(interior)visual.append(fleetPhoto(name,interior,'Cabin'));}
  else {visual.className='on-request-panel';const badge=document.createElement('span');badge.textContent='ON REQUEST';const note=document.createElement('p');note.textContent='Photo and availability confirmed in your quote.';visual.append(badge,note);}
  card.append(visual);
  const content=document.createElement('div');content.className='vehicle-content';
  const label=document.createElement('p');label.className='small';label.textContent=category+(owned?' · STA fleet':'');
  const h=document.createElement('h3');h.textContent=name;
  const text=document.createElement('p');text.textContent=description;
  const a=document.createElement('a');a.className='btn outline';a.href='#quote';a.textContent='Get a quote';a.setAttribute('aria-label','Get a quote for '+name);a.addEventListener('click',()=>{select.value=name;});
  const contacts=document.createElement('div');contacts.className='vehicle-contact';
  const call=document.createElement('a');call.className='btn outline';call.href='tel:+918826712431';call.textContent='Call';call.setAttribute('aria-label','Call about '+name);
  const wa=document.createElement('a');wa.className='btn whatsapp';wa.href=window.staVehicleWhatsApp?.(name)||'https://wa.me/918826712431?text='+encodeURIComponent('Hello Sharma Travel Agents, I’d like a vehicle quote.\nVehicle: '+name+'\nLead source: Website\nPlease confirm availability and what is included.');wa.textContent='WhatsApp';wa.setAttribute('aria-label','WhatsApp about '+name);
  contacts.append(call,wa);content.append(label,h,text,a,contacts);card.append(content);grid.append(card);
 }
 const owned=items.filter(x=>x[6]).length;$('#fleet-count').textContent=owned+' STA fleet options · '+(items.length-owned)+' on request';
}
document.querySelectorAll('[data-filter]').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));showFleet(btn.dataset.filter);}));
const start=form.elements.pickupDate,end=form.elements.returnDate;
const parts=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()).map(x=>[x.type,x.value]));
const todayIST=parts.year+'-'+parts.month+'-'+parts.day;
start.min=todayIST;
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
const sourceField=document.querySelector('#lead-source');
const sourceOptions=['Google Maps','Instagram Reel','Instagram Post','Instagram (unsure)','Website','Referral','Repeat customer','Travel Agent','Other','Unknown'];
if(sourceField&&window.staLeadSource&&sourceOptions.includes(window.staLeadSource))sourceField.value=window.staLeadSource;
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
leadNotice.textContent='Your details open in WhatsApp. Tap Send there to share them with us. The form does not save to our enquiry register automatically.';
form.addEventListener('submit',e=>{
 e.preventDefault();
 const data=Object.fromEntries(new FormData(form));
 const raw=(data.mobile||'').trim(), digits=raw.replace(/[^0-9]/g,'');
 const mobile=/^[6-9][0-9]{9}$/.test(digits)?'+91'+digits:/^91[6-9][0-9]{9}$/.test(digits)?'+'+digits:raw.startsWith('+')&&/^[1-9][0-9]{7,14}$/.test(digits)?'+'+digits:'';
 if(!mobile){const f=form.elements.mobile;f.setCustomValidity('Enter a mobile number, including the country code if outside India.');f.reportValidity();f.addEventListener('input',()=>f.setCustomValidity(''),{once:true});return;}

 if(start.value&&start.value<todayIST){start.setCustomValidity('Pickup date must be today or later.');start.reportValidity();start.addEventListener('input',()=>start.setCustomValidity(''),{once:true});return;}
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
 const leadSource=sourceOptions.includes(data.leadSource)?data.leadSource:(sourceOptions.includes(window.staLeadSource)?window.staLeadSource:'Website');
 lines.push('Lead source: '+leadSource,'My mobile: '+mobile);
 const wa='https://wa.me/918826712431?text='+encodeURIComponent(lines.join('\n'));
 window.staTrack?.('quote_whatsapp_continue',{trip_type:data.tripType,vehicle:data.vehicle||'Please recommend one',branch:quoteBranch||'Unselected',lead_source:leadSource});
 window.location.assign(wa);
});
syncTrip();
showFleet('all');
