
(function(){
var B=document.body,find=document.getElementById('find'),base=window.ALL||[],mode='';
function cat(i){var n=(i.name||'')+' '+(i.folder||'');
  if(/movie|film|cinema|bollywood|mbc ?2\b|أفلام|افلام|سينما/i.test(n))return 'movies';
  if(/series|drama|مسلسل|دراما/i.test(n))return 'series';
  if(/sport|bein|alwan|رياض/i.test(n))return 'sport';
  return 'other'}
function render(){
  var q=find.value.trim().toLowerCase();
  var l=(window.ALL||[]).filter(function(i){var n=(i.name||'')+' '+(i.folder||'');return (!mode||cat(i)===mode)&&n.toLowerCase().indexOf(q)>-1});
  window._filt=1;showList(l);window._filt=0;
  say(l.length?'':'لا توجد قنوات مطابقة في هذه القائمة.');
}
function count(){document.getElementById('cnt').textContent='عدد القنوات: '+(window.ALL||[]).length}
function home(){B.classList.add('home');count();say('');scrollTo(0,0);var f=document.querySelector('#home .tl');if(f)f.focus()}
function open(id){var e=document.getElementById(id);if(e)e.scrollIntoView({block:'start'})}
document.addEventListener('click',function(e){
  var b=e.target.closest('[data-go]');if(!b)return;var g=b.dataset.go;
  if(g==='home')return home();
  if(g==='reload')return location.reload();
  B.classList.remove('home');scrollTo(0,0);
  if(g==='sport'||g==='movies'||g==='series'||g==='other'){mode=g;find.value='';render()}
  if(g==='find'){mode='live';render();find.focus()}
  if(g==='sch'){document.getElementById('sch').open=true;open('sch')}
  if(g==='set')open('lib');
  if(g==='lib')open('lib');
});
find.addEventListener('input',render);
(function(){
var base=(window.ALL||[]).slice(),input=document.getElementById('myFile'),del=document.getElementById('delM3u'),KEY='my-m3u';
function parse(t){return parseM3U(t).filter(function(i){return /^https?:\/\//i.test(i.url)})}
function apply(name,items){
  window.ALL=base.concat(items.map(function(i){return Object.assign({},i,{folder:name})}));
  del.hidden=!items.length;del.querySelector('small').textContent=name;
  mode='';find.value='';render();count();
}
document.getElementById('addM3u').addEventListener('click',function(){input.click()});
input.addEventListener('change',function(){
  var f=input.files[0];input.value='';if(!f)return;
  f.text().then(function(t){
    var items=parse(t);
    if(!/\.m3u8?$/i.test(f.name)||!items.length){alert('لم أجد قنوات في هذا الملف. اختر ملف m3u أو m3u8.');return}
    var name=f.name.replace(/\.m3u8?$/i,'');
    try{localStorage.setItem(KEY,JSON.stringify({n:name,t:t}))}catch(_){alert('الملف كبير، سيعمل الآن لكنه لن يُحفظ.')}
    B.classList.remove('home');scrollTo(0,0);apply(name,items);
  });
});
del.addEventListener('click',function(){try{localStorage.removeItem(KEY)}catch(_){}apply('',[])});
try{var s=JSON.parse(localStorage.getItem(KEY));if(s)apply(s.n,parse(s.t))}catch(_){}
})();
document.addEventListener('keydown',function(e){if((e.key==='Escape'||e.key==='GoBack')&&!document.querySelector('.fgrp:not([hidden])'))home()});
home();
})();
