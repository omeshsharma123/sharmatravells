(function(){
 'use strict';
 const phone='https://wa.me/918826712431?text=';
 const params=new URLSearchParams(window.location.search);
 const branches={janakpuri:'Janakpuri',vikaspuri:'Vikaspuri','subhash-nagar':'Subhash Nagar'};
 const routes={'delhi-to-manali':'Delhi to Manali','delhi-to-dehradun':'Delhi to Dehradun','delhi-to-haridwar-rishikesh':'Delhi to Haridwar / Rishikesh'};
 const page=location.pathname.split('/').pop().replace(/\.html$/,'');
 const branch=[page,params.get('branch')].map(x=>Object.hasOwn(branches,x)?branches[x]:'').find(Boolean)||'';
 const routeKey=params.get('route');
 const contextRoute=Object.hasOwn(routes,routeKey)?routes[routeKey]:
   params.get('trip')==='airport'?(params.get('airport')==='drop'?'Delhi Airport drop':'Delhi Airport pickup'):'';
 const allowedSources=['Google Maps','Instagram Reel','Instagram Post','Instagram (unsure)','Website','Referral','Repeat customer','Travel Agent','Other','Unknown'];
 const leadSource=allowedSources.includes(window.staLeadSource)?window.staLeadSource:'Website';
 function whatsapp(vehicle,route='',pickupDate=''){
  const lines=['Hello Sharma Travel Agents, I’d like a vehicle quote.'];
  if(branch)lines.push('Branch: '+branch);
  lines.push('Vehicle: '+(vehicle||'Please recommend one'));
  if(route)lines.push('Pickup / destination: '+route);
  if(pickupDate)lines.push('Pickup date: '+pickupDate.split('-').reverse().join('/'));
  lines.push('Lead source: '+leadSource,'Please confirm availability and what is included.');
  return phone+encodeURIComponent(lines.join('\n'));
 }
 window.staVehicleWhatsApp=vehicle=>whatsapp(vehicle,contextRoute);
 document.querySelectorAll('[data-vehicle-enquiry]').forEach(a=>{a.href=window.staVehicleWhatsApp(a.dataset.vehicleEnquiry);});
 const quick=document.querySelector('#quick-enquiry-form');
 if(!quick)return;
 const vehicle=quick.elements.vehicle, pickup=quick.elements.pickupDate, route=quick.elements.route;
 const selected=params.get('vehicle');
 if(Array.from(vehicle.options).some(o=>o.value===selected))vehicle.value=selected;
 if(contextRoute)route.value=contextRoute;
 const parts=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()).map(x=>[x.type,x.value]));
 pickup.min=parts.year+'-'+parts.month+'-'+parts.day;
 pickup.addEventListener('input',()=>pickup.setCustomValidity(''));
 quick.addEventListener('submit',e=>{
  e.preventDefault();
  if(pickup.value&&pickup.value<pickup.min){
   pickup.setCustomValidity('Pickup date must be today or later.');pickup.reportValidity();return;
  }
  window.staTrack?.('quick_enquiry_whatsapp_continue',{vehicle:vehicle.value||'Please recommend one',branch:branch||'Unselected',lead_source:leadSource});
  window.location.assign(whatsapp(vehicle.value,route.value.trim(),pickup.value));
 });
 quick.hidden=false;
})();
