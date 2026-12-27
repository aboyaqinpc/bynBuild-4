
(function(){
var box=document.getElementById('nx'),loc='ar-IQ-u-nu-latn-ca-gregory';
function el(t,x){var e=document.createElement(t);e.textContent=x;return e}
function fill(){
  var now=Date.now(),l=SCH_ITEMS.filter(function(x){return now<x.t.getTime()+MATCH_MS}).sort(function(a,b){return a.t-b.t}).slice(0,4);
  var cards=l.map(function(x){
    var c=el('div',''),live=x.t.getTime()<=now;
    var team=function(n){var w=el('i','');w.innerHTML=crest(n);w.append(n);return w},m=el('b','');m.append(team(x.h),' × ',team(x.a));
    c.append(m,el('span',(live?'🔴 جارية الآن ':'')+x.t.toLocaleDateString(loc,{weekday:'long'})+' \u2066'+x.t.getDate()+'/'+(x.t.getMonth()+1)+'\u2069 '+x.t.toLocaleTimeString(loc,{hour:'numeric',minute:'2-digit'})));
    return c});
  var win=el('div',''),run=el('div','');win.className='win';run.className='go';run.append.apply(run,cards);win.append(run);
  box.replaceChildren(el('strong','عاجل'),win);box.hidden=!cards.length;
}
fill();setInterval(fill,60000);
})();
