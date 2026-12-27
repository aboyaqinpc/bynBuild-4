
// التحكم بريموت التلفزيون (الأسهم و OK و رجوع)
(function(){
var SEL='button,summary,a[href],[tabindex="0"],#find';
function scope(){return document.querySelector('#hello:not([hidden])')||document.querySelector('.fgrp:not([hidden])')||document.body}
function items(){return [].filter.call(scope().querySelectorAll(SEL),function(e){return e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden'})}
function focusEl(e){if(!e)return;e.focus({preventScroll:true});e.scrollIntoView({block:'center',inline:'nearest'})}
document.addEventListener('keydown',function(ev){
  if(ev.key==='Escape'||ev.key==='GoBack'){var x=document.querySelector('.fgrp:not([hidden]) .fclose');if(x){ev.preventDefault();x.click()}return}
  var d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[ev.key];
  if(!d)return;
  var all=items(),cur=document.activeElement;
  ev.preventDefault();
  if(all.indexOf(cur)<0){focusEl(all[0]);return}
  var a=cur.getBoundingClientRect(),best=null,score=1e9;
  all.forEach(function(e){
    if(e===cur)return;
    var b=e.getBoundingClientRect(),dx=b.left+b.width/2-a.left-a.width/2,dy=b.top+b.height/2-a.top-a.height/2;
    var along=dx*d[0]+dy*d[1],side=Math.abs(d[0]?dy:dx);
    if(along<=5||(d[0]&&side>a.height/2))return;
    var n=along+side*3;if(n<score){score=n;best=e}
  });
  if(best)focusEl(best);
  else if(d[1])scrollBy(0,d[1]*200);
});
})();
