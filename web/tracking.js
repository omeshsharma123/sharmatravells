(function(){
 'use strict'; const p=new URLSearchParams(location.search);
 const allowed=['Google Maps','Instagram Reel','Instagram Post','Instagram (unsure)','Website','Referral','Repeat customer','Travel Agent','Other','Unknown'];
 const u=(p.get('utm_source')||'').toLowerCase(),m=(p.get('utm_medium')||'').toLowerCase(),c=(p.get('utm_content')||'').toLowerCase();
 let source=u==='google_maps'||u==='google-maps'||(u==='google'&&m==='maps')?'Google Maps':u==='instagram'||u==='ig'?(c.includes('reel')?'Instagram Reel':c.includes('post')?'Instagram Post':'Instagram (unsure)'):'';
 if(!source&&document.referrer){try{const host=new URL(document.referrer).hostname;if(host==='instagram.com'||host.endsWith('.instagram.com'))source='Instagram (unsure)';}catch{}}
 try{if(source)sessionStorage.setItem('sta_lead_source',source);else source=sessionStorage.getItem('sta_lead_source')||'';}catch{}
 window.staLeadSource=allowed.includes(source)?source:'Website';
 window.dataLayer=window.dataLayer||[];
 window.staTrack=(event,details={})=>window.dataLayer.push({event,site_page:location.pathname,...details});
 document.addEventListener('click',e=>{const a=e.target.closest?.('a[href]');if(!a)return;const h=a.getAttribute('href')||''; const ctx={lead_source:window.staLeadSource};if(h.startsWith('tel:'))window.staTrack('call_click',ctx);else if(h.startsWith('https://wa.me/'))window.staTrack('whatsapp_click',ctx);});
 window.staTrack('sta_page_view',{lead_source:window.staLeadSource});
})();