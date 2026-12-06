/* Fictional fixed display rates, not live exchange rates. No accounting changes. */
(function(root){
 'use strict';
 const rates=Object.freeze({EUR:1,GBP:0.85,USD:1.10,BRL:6,JPY:160,RON:5});
 const key='mf.global.currency.v1';
 const valid=c=>Object.prototype.hasOwnProperty.call(rates,c)?c:'EUR';
 let code='EUR';try{code=valid(root.localStorage.getItem(key));}catch(_){}
 function setCurrency(c){code=valid(c);try{root.localStorage.setItem(key,code);}catch(_){}return code;}
 function display(n,base,c=code){c=valid(c);if(c==='EUR'||!Number.isFinite(n))return base;const locale=root.MFI18n?.getLanguage()==='en'?'en-GB':'ro-RO';return base+' (~'+new Intl.NumberFormat(locale,{maximumFractionDigits:2,notation:'compact'}).format(n*rates[c])+' '+c+')';}
 root.MFMoney=Object.freeze({rates,key,display,setCurrency,getCurrency:()=>code});
 if(typeof module!=='undefined'&&module.exports)module.exports=root.MFMoney;
 if(!root.document)return;
 function boot(){const el=root.document.getElementById('mf-currency');if(!el)return;el.value=code;el.title='Approximate fixed game rates / Cursuri fixe orientative. EUR accounting and inputs.';el.addEventListener('change',()=>{setCurrency(el.value);if(typeof root.render==='function')root.render();});}
 if(root.document.readyState==='loading')root.document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})(typeof window==='undefined'?globalThis:window);
