
(function(){
var rail=document.getElementById('rail');
function go(t){
  [].forEach.call(rail.children,function(b){b.classList.toggle('on',b.dataset.t===t)});
  if(t==='top'){scrollTo({top:0,behavior:'smooth'});return}
  var el=document.getElementById(t);
  if(t==='sch')el.open=true;
  if(t==='list'&&el.hidden)el=document.getElementById('src');
  el.scrollIntoView({behavior:'smooth',block:'start'});
}
rail.addEventListener('click',function(e){var b=e.target.closest('button');if(b)go(b.dataset.t)});
})();
