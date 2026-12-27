
(function(){
var t=document.getElementById('clockTime'),d=document.getElementById('clockDate');
function tick(){var n=new Date(),h=n.getHours();
function p(x){return (x<10?'0':'')+x}
t.textContent=(h%12||12)+':'+p(n.getMinutes())+' '+(h<12?'AM':'PM');
var o=function(x){return n.toLocaleDateString('ar-IQ-u-nu-latn-ca-gregory',x)};d.innerText=o({weekday:'long'})+'\n'+'\u200E'+p(n.getDate())+'/'+p(n.getMonth()+1)+'/'+n.getFullYear();}
tick();setInterval(tick,1000);
})();
