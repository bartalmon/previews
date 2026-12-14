(function(){var s=document.createElement('style');s.textContent="\n@media (hover:hover) and (pointer:fine){\nhtml.btcu,html.btcu *{cursor:none!important}\n.bt-vplay span{display:none!important}\n.btc-r,.btc-w{position:fixed;left:0;top:0;pointer-events:none;z-index:2147483600;border-radius:50%;opacity:0;will-change:transform}\n.btc-r{width:34px;height:34px;margin:-17px 0 0 -17px;border:1.5px solid #fff;box-sizing:border-box;mix-blend-mode:difference}\n.btc-r i{position:absolute;inset:-1.5px;border-radius:50%;background:#fff;transform:scale(0);transition:transform .35s cubic-bezier(.2,.8,.2,1)}\n.btc-w{width:104px;height:104px;margin:-52px 0 0 -52px;display:grid;place-items:center;background:rgba(0,0,0,.26);-webkit-backdrop-filter:blur(14px) saturate(1.2);backdrop-filter:blur(14px) saturate(1.2);color:#fff;font:400 13px/1 Arial,\"Helvetica Neue\",Helvetica,sans-serif;letter-spacing:.06em;text-transform:uppercase}\n.btc-w b{display:block;font-weight:inherit}\n}\n";(document.head||document.documentElement).appendChild(s)})();

(function(){if(window.__btCur)return;window.__btCur=1;
if(!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
function boot(){var H=document.documentElement,B=document.body;
 var r=document.createElement('div');r.className='btc-r';r.innerHTML='<i></i>';
 var w=document.createElement('div');w.className='btc-w';w.innerHTML='<b>Watch</b>';
 B.appendChild(r);B.appendChild(w);H.classList.add('btcu');
 var dot=r.querySelector('i');
 var WS='.bw-c,.bt-vplay,.bw-fr,.bt-vhs .vx-it,[data-cursor="watch"]';
 var LS='a,button,[role=button],label,select,summary,input[type=submit],input[type=button],.bw-side,.bw-name,[data-cursor="link"]';
 var mx=-100,my=-100,x=-100,y=-100,raf=0,st='',seen=false,down=false,vis=false,rs=1,ws=.3,wo=0,ro=0;
 var tr=1,tw=.3,two=0,tro=0;
 function apply(){var p=down?.86:1;
  if(st==='watch'){tr=2.6;tro=0;tw=p;two=1;dot.style.transform='scale(0)'}
  else if(st==='link'){tr=.76*p;tro=1;tw=.3;two=0;dot.style.transform='scale(1)'}
  else{tr=p;tro=1;tw=.3;two=0;dot.style.transform='scale(0)'}
  if(!vis){tro=0;two=0}
  go()}
 function set(s){if(s!==st){st=s;apply()}}
 function show(v){if(v!==vis){vis=v;apply()}}
 function step(){raf=0;var k=.24;x+=(mx-x)*k;y+=(my-y)*k;rs+=(tr-rs)*.2;ws+=(tw-ws)*.2;ro+=(tro-ro)*.25;wo+=(two-wo)*.22;
  r.style.transform='translate3d('+x.toFixed(2)+'px,'+y.toFixed(2)+'px,0) scale('+rs.toFixed(4)+')';r.style.opacity=ro.toFixed(3);
  w.style.transform='translate3d('+x.toFixed(2)+'px,'+y.toFixed(2)+'px,0) scale('+ws.toFixed(4)+')';w.style.opacity=wo.toFixed(3);
  if(Math.abs(mx-x)+Math.abs(my-y)>.1||Math.abs(tr-rs)>.002||Math.abs(tw-ws)>.002||Math.abs(tro-ro)>.004||Math.abs(two-wo)>.004)go()}
 function go(){if(!raf)raf=requestAnimationFrame(step)}
 function kind(t){if(!t||!t.closest)return '';if(t.tagName==='IFRAME')return 'off';if(t.closest(WS))return 'watch';if(t.closest(LS))return 'link';return ''}
 addEventListener('mousemove',function(e){mx=e.clientX;my=e.clientY;var k=kind(e.target);if(k==='off'){show(false)}else{set(k);show(true)}if(!seen){seen=true;x=mx;y=my}go()},{passive:true});
 document.addEventListener('mouseover',function(e){var k=kind(e.target);if(k==='off')show(false);else set(k)},{passive:true});
 document.addEventListener('mouseout',function(e){if(!e.relatedTarget)show(false)});
 addEventListener('blur',function(){show(false)});
 addEventListener('mousedown',function(){down=true;apply()});addEventListener('mouseup',function(){down=false;apply()});
 addEventListener('scroll',function(){var el=document.elementFromPoint(mx,my);if(el){var k=kind(el);if(k!=='off')set(k)}},{passive:true});
 setInterval(function(){if(!vis)return;var el=document.elementFromPoint(mx,my);if(el){var k=kind(el);if(k==='off')show(false);else set(k)}},400)}
if(document.body)boot();else document.addEventListener('DOMContentLoaded',boot)})();
