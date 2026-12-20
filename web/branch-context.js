'use strict';
const here=new URL(window.location.href);
const current=here.pathname.split('/').pop().replace(/\.html$/,'');
const routeSlugs=['delhi-to-manali','delhi-to-haridwar-rishikesh','delhi-to-dehradun'];
const airportslug='delhi-airport-pickup-drop';
const vehiclePages=['cars-with-driver','tempo-travellers','force-urbania'];
const branches={janakpuri:'Janakpuri',vikaspuri:'Vikaspuri','subhash-nagar':'Subhash Nagar'};
const allowedVehicles=['20-Seater Tempo Traveller','26-Seater Tempo Traveller','12-Seater Maharaja Tempo Traveller','16-Seater Tempo Traveller','12-Seater Maharaja Urbania','16-Seater Force Urbania','Kia Carens','Toyota Innova Crysta','Maruti Invicto','Sedan / Ertiga','Premium MUV (Innova Hycross)','Mini Bus (27–33 seats)','Luxury Coach (45–53 seats)'];
const pick=(allowed,value)=>allowed.includes(value)?value:'';
const branch=pick(Object.keys(branches),current)||pick(Object.keys(branches),here.searchParams.get('branch'));
const vehicle=pick(allowedVehicles,here.searchParams.get('vehicle'));
const route=pick(routeSlugs,current)||pick(routeSlugs,here.searchParams.get('route'));
const airport=current===airportslug||here.searchParams.get('trip')==='airport';
const direction=here.searchParams.get('airport')==='drop'?'drop':'pickup';
const stamp=document.querySelector('#planned-enquiry');
if(stamp&&(vehicle||branch)){
 stamp.textContent=(vehicle?'Selected vehicle: '+vehicle:'')+(vehicle&&branch?' · ':'')+(branch?'Office: '+branches[branch]:'');
 stamp.hidden=false;
}
for(const a of document.querySelectorAll('a[href]')){
 const raw=a.getAttribute('href');
 if(!/^(?:index|cars-with-driver|tempo-travellers|force-urbania|delhi-to-manali|delhi-to-haridwar-rishikesh|delhi-to-dehradun|delhi-airport-pickup-drop|janakpuri|vikaspuri|subhash-nagar)\.html(?:[?#]|$)/.test(raw))continue;
 const url=new URL(raw,here);
 const page=url.pathname.split('/').pop().replace(/\.html$/,'');
 const quote=page==='index'&&url.hash==='#quote';
 if(page==='index'&&!quote)continue;
 const pageBranch=pick(Object.keys(branches),page);
 const bookingBranch=pageBranch||pick(Object.keys(branches),url.searchParams.get('branch'))||branch;
 if(bookingBranch)url.searchParams.set('branch',bookingBranch);
 if(vehicle&&!url.searchParams.has('vehicle'))url.searchParams.set('vehicle',vehicle);
 if(quote||vehiclePages.includes(page)||pageBranch){
  if(!url.searchParams.has('route')&&!url.searchParams.has('trip')){
   if(airport){url.searchParams.set('trip','airport');url.searchParams.set('airport',direction);}
   else if(route)url.searchParams.set('route',route);
  }
 }
 a.href=url.href;
}
