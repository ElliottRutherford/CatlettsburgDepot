(function(){
var here=location.pathname.split('/').pop()||'index.html';
document.querySelectorAll('nav a').forEach(function(a){if(a.getAttribute('href')===here)a.setAttribute('aria-current','page')});
// Photo slots: shows a photo only if the file exists in /images
document.querySelectorAll('figure[data-src]').forEach(function(f){
 var i=new Image();i.alt=f.dataset.alt||'';i.onload=function(){f.prepend(i);f.hidden=false};i.src=f.dataset.src;});
// Timeline filter
var bar=document.getElementById('eras');
if(bar)bar.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
 bar.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});
 document.querySelectorAll('.tl li').forEach(function(li){li.hidden=b.dataset.era!=='all'&&li.dataset.era!==b.dataset.era})});
// Track-raising diagram
var t=document.getElementById('raise');
if(t)t.addEventListener('click',function(){var d=document.getElementById('elev'),on=d.classList.toggle('raised');
 t.setAttribute('aria-pressed',on);t.textContent=on?'Show track before 1927–30':'Raise the track (1927–30)'});
// Tabs
var tabs=document.querySelectorAll('[role=tab]');
tabs.forEach(function(tab){tab.addEventListener('click',function(){tabs.forEach(function(x){
 var on=x===tab;x.setAttribute('aria-selected',on);document.getElementById(x.getAttribute('aria-controls')).hidden=!on})})});
// Style compare
var sc=document.getElementById('styles');
if(sc)sc.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
 sc.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});
 document.getElementById('styleout').textContent=b.dataset.text});
})();
