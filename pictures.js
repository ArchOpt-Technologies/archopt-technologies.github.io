/* Interactive pictures of the Pricing page. Each picture is drawn here as SVG: no image files.
   The same small building is used in every picture. Values are teaching illustrations, not results of the programs. */
(function(){
'use strict';
function $(s,r){return (r||document).querySelector(s);}
function clamp(v,a,b){return Math.max(a,Math.min(b,v));}
function money(n){return '$'+Math.round(n).toLocaleString('en-US');}
function put(id,html){var e=document.getElementById(id);if(e)e.innerHTML=html;return e;}

/* ---------- the building (section, sun on the left) ---------- */
function house(o){
  o=Object.assign({pv:0,cells:0,bipv:false,wwr:.6,ins:.4,day:.8,lamp:.2,flow:false,line:false},o);
  var L=170,R=380,T=95,M=165,G=235,t=7+o.ins*13,s='',wall=o.line?'none':'#6f86ac',st=o.line?' stroke="#8fc0ff" stroke-width="2" class="draw"':'';
  s+='<rect x="'+L+'" y="'+T+'" width="'+(R-L)+'" height="'+(G-T)+'" fill="'+(o.line?'none':'#17305a')+'"'+st+'/>';
  [[T,M],[M,G]].forEach(function(f){
    var h=o.wwr*50,c=(f[0]+f[1])/2+2,a=c-h/2,b=c+h/2,x=L+t;
    if(!o.line){
      s+='<polygon points="'+x+','+a+' '+x+','+b+' '+(x+70+60*o.day)+','+(f[1]-3)+' '+(x+100+70*o.day)+','+(f[1]-3)+'" fill="#ffd98a" opacity="'+(.08+.5*o.day)+'"/>';
      s+='<rect x="'+(R-110)+'" y="'+(f[0]+9)+'" width="46" height="5" rx="2" fill="#ffe7ad" opacity="'+(.25+.75*o.lamp)+'"/><polygon points="'+(R-110)+','+(f[0]+14)+' '+(R-64)+','+(f[0]+14)+' '+(R-34)+','+(f[1]-3)+' '+(R-140)+','+(f[1]-3)+'" fill="#ffe7ad" opacity="'+(.32*o.lamp)+'"/>';
    }
    s+='<rect x="'+L+'" y="'+f[0]+'" width="'+t+'" height="'+(a-f[0])+'" fill="'+wall+'"'+st+'/><rect x="'+L+'" y="'+b+'" width="'+t+'" height="'+(f[1]-b)+'" fill="'+wall+'"'+st+'/>';
    s+='<rect x="'+(L+t/2-2.5)+'" y="'+a+'" width="5" height="'+h+'" fill="#bfe0ff"/>';
    for(var k=0,n=Math.round(o.cells*5);k<n;k++)s+='<rect x="'+(L+t/2-4)+'" y="'+(a+2+k*(h-4)/5)+'" width="8" height="'+((h-4)/5-1.5)+'" fill="#2f6fe0"/>';
    if(o.bipv)s+='<rect x="'+(L-7)+'" y="'+(f[0]+1)+'" width="6" height="'+Math.max(2,a-f[0]-2)+'" fill="#2f6fe0"/><rect x="'+(L-7)+'" y="'+(b+1)+'" width="6" height="'+Math.max(2,f[1]-b-2)+'" fill="#2f6fe0"/>';
  });
  s+='<rect x="'+(R-t)+'" y="'+T+'" width="'+t+'" height="'+(G-T)+'" fill="'+wall+'"'+st+'/><rect x="'+L+'" y="'+(T-t*.8)+'" width="'+(R-L)+'" height="'+(t*.8)+'" fill="'+wall+'"'+st+'/><rect x="'+L+'" y="'+(M-3)+'" width="'+(R-L)+'" height="5" fill="'+wall+'"/>';
  for(var i=0,p=Math.round(o.pv*5);i<p;i++){var x=L+8+i*41,y=T-t*.8;
    s+='<path d="M'+(x+4)+' '+y+'v-7M'+(x+27)+' '+y+'v-17" stroke="#9fb2cf" stroke-width="2"/><path d="M'+x+' '+(y-6)+'l31 -14" stroke="#3f83f5" stroke-width="6" stroke-linecap="round"/>';}
  return s;
}
function sun(){return '<circle cx="62" cy="52" r="34" fill="#ffb347" opacity=".22"/><circle cx="62" cy="52" r="21" fill="#ffd37a"/>';}
function ground(){return '<rect x="0" y="235" width="480" height="35" fill="#0f2140"/>';}
function svg(inner,label,h){return '<svg viewBox="0 0 480 '+(h||270)+'" role="img" aria-label="'+label+'">'+inner+'</svg>';}
function arrow(x1,y1,x2,y2,w,c,op){var a=Math.atan2(y2-y1,x2-x1),k=5+w*1.4;return '<g opacity="'+(op==null?1:op)+'"><line x1="'+x1+'" y1="'+y1+'" x2="'+(x2-Math.cos(a)*k)+'" y2="'+(y2-Math.sin(a)*k)+'" stroke="'+c+'" stroke-width="'+w+'"/><polygon fill="'+c+'" points="'+x2+','+y2+' '+(x2-Math.cos(a-.45)*k*1.5)+','+(y2-Math.sin(a-.45)*k*1.5)+' '+(x2-Math.cos(a+.45)*k*1.5)+','+(y2-Math.sin(a+.45)*k*1.5)+'"/></g>';}
function rng(id,label,v,min,max,step){return '<label class="rng" for="'+id+'">'+label+'<input type="range" id="'+id+'" min="'+(min||0)+'" max="'+(max||100)+'" step="'+(step||1)+'" value="'+v+'"></label>';}

window.ArchPic={house:house,sun:sun,ground:ground,svg:svg,arrow:arrow,clamp:clamp};

/* ---------- Suite: one building, four questions ---------- */
(function(){
  var root=put('pic-suite','<h4 id="su-q"></h4><p class="say" id="su-a"></p><div id="su-s"></div><div class="steps4" role="group" aria-label="Steps of the workflow"><button type="button">Model</button><button type="button">Calibrate</button><button type="button">Optimize</button><button type="button">Operate</button></div><p class="fine">Illustration. The Suite includes EnergyFront, EPCalibration and PareVia. OpTwin, for operation, is planned for 2027 and is not part of the Suite.</p>');
  if(!root)return;
  var S=[
    ['What will this building use?','EnergyFront turns your inputs into a working energy model.',function(){return ground()+sun()+house({})+'<g>'+house({line:true})+'</g>';}],
    ['Can I trust the model?','EPCalibration pulls the model onto your meter readings.',function(){
      var m=[70,64,58,44,30,22,18,20,30,46,60,68],d='',e='',c='';m.forEach(function(v,i){var x=214+i*21,y=70+v*1.6;d+=(i?'L':'M')+x+' '+(y+(i%2?2:-2));e+=(i?'L':'M')+x+' '+(y+26-i*1.5);c+='<circle cx="'+x+'" cy="'+y+'" r="5" fill="#fff"/>';});
      return ground()+'<g transform="translate(-122 59) scale(.75)">'+house({})+'</g><rect x="196" y="42" width="268" height="170" rx="12" fill="#142747"/><path d="'+e+'" fill="none" stroke="#7088ad" stroke-width="2" stroke-dasharray="5 5"/><path class="draw" d="'+d+'" fill="none" stroke="#2fd4c8" stroke-width="4"/>'+c;}],
    ['What is the best version of it?','PareVia tests many designs and keeps the ones no other design beats.',function(){
      var a=[{pv:0,wwr:.9,ins:0,day:.9,lamp:.1},{pv:.4,wwr:.35,ins:.9,day:.35,lamp:.6},{pv:1,wwr:.55,ins:.6,day:.7,lamp:.2}],s=ground();
      a.forEach(function(o,i){var x=[-92,58,208][i];s+=(i===2?'<rect x="316" y="92" width="158" height="156" rx="12" fill="#1b2f63" stroke="#a5a0ff" stroke-width="3"/>':'')+'<g transform="translate('+(x+(i===2?26:0))+' 100) scale(.58)" opacity="'+(i===2?1:.5)+'">'+house(o)+'</g>';});
      return s+'<path d="M372 62l14 14 26 -30" fill="none" stroke="#a5a0ff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>';}],
    ['Is it still working as designed?','OpTwin, planned for 2027, will keep the calibrated model running beside the meters.',function(){
      return ground()+sun()+house({pv:.8,wwr:.55,ins:.6,day:.7,lamp:.2})+'<path class="draw" d="M396 120h16l8 -22 12 44 10 -32 6 10h24" fill="none" stroke="#5ee0b5" stroke-width="4" stroke-linejoin="round"/>';}]
  ];
  var b=root.querySelectorAll('.steps4 button');
  function show(i){$('#su-q').textContent=S[i][0];$('#su-a').textContent=S[i][1];$('#su-s').innerHTML='<div class="fade">'+svg(S[i][2](),S[i][0])+'</div>';b.forEach(function(x,k){x.setAttribute('aria-pressed',k===i);});}
  b.forEach(function(x,i){x.addEventListener('click',function(){show(i);});});show(0);
})();

/* ---------- EnergyFront: move one thing, everything answers ---------- */
(function(){
  if(!put('pic-ef','<h4>Move the PV. Watch the whole building answer.</h4><p class="say">Panels make electricity, but they also shade the roof, dim the room and change the cooling.</p><div id="ef-s"></div><div class="bars" id="ef-b"></div><div class="ctl">'+rng('ef-pv','Rooftop PV',40)+rng('ef-c','PV cells in glass',20)+rng('ef-b1','PV on the facade',0,0,1)+'</div><p class="fine">Illustration of the coupling, not a simulation result.</p>'))return;
  function up(){
    var pv=$('#ef-pv').value/100,c=$('#ef-c').value/100,bi=+$('#ef-b1').value;
    var day=.9*(1-.8*c),lamp=1-day,gain=1-.7*c,roof=1-.65*pv,wall=bi?.55:1,el=(.55*pv+.25*c+.2*bi),cool=.3*roof+.15*wall+.38*gain+.17*lamp;
    $('#ef-s').innerHTML=svg(ground()+sun()+house({pv:pv,cells:c,bipv:!!bi,wwr:.75,day:day,lamp:lamp})
      +arrow(92,66,160,120,2+5*gain,'#ffb65c')+arrow(268,54,268,128,1.5+6*roof,'#ff7f61',.9)
      +(el>.02?'<path d="M392 88c40 0 48 22 48 46" fill="none" stroke="#5ee0b5" stroke-width="'+(2+7*el)+'"/><path d="M446 140l-16 24h11l-5 20 19 -28h-11l6 -16z" fill="#5ee0b5"/>':''),'Section of a building with rooftop PV, PV glazing and facade PV');
    $('#ef-b').innerHTML=[['Electricity made',el,'#5ee0b5'],['Cooling needed',cool,'#ff7f61'],['Daylight in the room',day,'#ffd98a'],['Electric light needed',lamp,'#b9a6ff']].map(function(x){return '<div>'+x[0]+'<i><u style="width:'+Math.round(clamp(x[1],0,1)*100)+'%;background:'+x[2]+'"></u></i></div>';}).join('');
  }
  ['ef-pv','ef-c','ef-b1'].forEach(function(i){document.getElementById(i).addEventListener('input',up);});up();
})();

/* ---------- PareVia: every dot is a building ---------- */
(function(){
  if(!put('pic-pv','<h4>Every dot is a building. Pick yours.</h4><p class="say" id="pv-t" aria-live="polite"></p><div id="pv-s"></div><div class="bars" id="pv-b"></div><div class="ctl">'+rng('pv-r','Walk along the front',4,0,8)+'</div><p class="fine">Illustration with '+'90 example designs. The bright dots are the designs that no other design beats on both goals.</p>'))return;
  var seed=11,D=[];function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647;}
  for(var i=0;i<90;i++){var o=i<14?{ins:i/13,pv:i/13,wwr:.32+.06*(i%2)}:{ins:rnd(),pv:rnd(),wwr:.15+.8*rnd()};
    o.e=160-45*(1-Math.exp(-2.5*o.ins))-50*o.pv+130*Math.pow(o.wwr-.35,2);o.c=300+70*o.ins+80*o.pv+60*o.wwr;D.push(o);}
  var F=D.filter(function(a){return !D.some(function(b){return b!==a&&b.e<=a.e&&b.c<=a.c&&(b.e<a.e||b.c<a.c);});}).sort(function(a,b){return a.c-b.c;});
  var es=D.map(function(d){return d.e;}),cs=D.map(function(d){return d.c;}),e0=Math.min.apply(0,es),e1=Math.max.apply(0,es),c0=Math.min.apply(0,cs),c1=Math.max.apply(0,cs);
  function X(d){return 34+(d.c-c0)/(c1-c0)*196;}function Y(d){return 238-(d.e-e0)/(e1-e0)*200;}
  var r=$('#pv-r'),cur;r.max=F.length-1;r.value=Math.floor(F.length/2);
  function draw(d){cur=d;var on=F.indexOf(d)>=0,s='<rect x="16" y="18" width="232" height="238" rx="12" fill="#142747"/><path d="M'+F.map(function(f){return X(f)+' '+Y(f);}).join('L')+'" fill="none" stroke="#ff8a6d" stroke-width="2" opacity=".7"/>';
    D.forEach(function(p,k){var f=F.indexOf(p)>=0;s+='<circle data-k="'+k+'" cx="'+X(p).toFixed(1)+'" cy="'+Y(p).toFixed(1)+'" r="'+(p===d?9:f?5.5:4)+'" fill="'+(p===d?'#fff':f?'#ff8a6d':'#5d76a0')+'" style="cursor:pointer"/>';});
    s+='<g transform="translate(152 62) scale(.8)">'+house({pv:d.pv,wwr:d.wwr,ins:d.ins,day:clamp(d.wwr*1.1,.1,1),lamp:clamp(1-d.wwr*1.1,.05,.9)})+'</g>';
    $('#pv-s').innerHTML=svg(s,'Scatter of example designs, embodied carbon across and energy use up, with the building of the selected design');
    var pc=function(v,a,b){return Math.round(8+(v-a)/(b-a)*92);};
    $('#pv-b').innerHTML=[['Energy use',pc(d.e,e0,e1),'#ffd98a'],['Embodied carbon',pc(d.c,c0,c1),'#b9a6ff'],['Insulation',Math.round(d.ins*100),'#6f86ac'],['Rooftop PV',Math.round(d.pv*100),'#3f83f5']].map(function(x){return '<div>'+x[0]+'<i><u style="width:'+x[1]+'%;background:'+x[2]+'"></u></i></div>';}).join('');
    $('#pv-t').textContent=(on?'On the front: ':'Beaten by a brighter dot: ')+(d.ins>.6?'thick':d.ins>.3?'medium':'thin')+' insulation, '+(d.wwr>.6?'large':d.wwr>.3?'medium':'small')+' windows, '+(d.pv>.6?'a roof full of PV':d.pv>.25?'some PV':'little or no PV')+'. Up means more energy, right means more embodied carbon.';}
  r.addEventListener('input',function(){draw(F[r.value]);});
  $('#pv-s').addEventListener('click',function(e){var k=e.target.getAttribute&&e.target.getAttribute('data-k');if(k===null||k===undefined)return;var d=D[k],i=F.indexOf(d);if(i>=0)r.value=i;draw(d);});
  draw(F[r.value]);
})();

/* ---------- EPCalibration: pull the line onto the dots ---------- */
(function(){
  if(!put('pic-epc','<h4>Pull the model onto the meter.</h4><p class="say">Dots are the electricity bills, the line is the model. Try it by hand, then let the software do it.</p><div id="ec-s"></div><div class="verdict" id="ec-v" aria-live="polite"></div><div class="ctl">'+rng('ec-a','Equipment left on',10)+rng('ec-b','Cooling setpoint',255,200,260)+'<div><button type="button" class="sm" id="ec-go">Calibrate it for me</button></div></div><p class="fine">Example data. CV(RMSE) and NMBE are calculated live from the 12 points; the limits are those of ASHRAE Guideline 14 for monthly data (15% and 5%).</p>'))return;
  var se=[8,10,18,34,52,66,76,78,62,42,20,10],ns=[2,-3,3,-2,3,-3,2,3,-3,2,-2,3];
  function f(a,b){return se.map(function(v){return 30+.35*a+v*(1+.09*(24-b/10));});}
  var ME=f(62,225).map(function(v,i){return v+ns[i];}),mean=ME.reduce(function(a,b){return a+b;})/12;
  var A=$('#ec-a'),B=$('#ec-b'),raf;
  function up(){var m=f(+A.value,+B.value),d=0,q=0,l='',c='';
    m.forEach(function(v,i){var x=30+i*38,y=250-v*1.45,z=250-ME[i]*1.45;d+=ME[i]-v;q+=Math.pow(ME[i]-v,2);l+=(i?'L':'M')+x+' '+y.toFixed(1);c+='<line x1="'+x+'" x2="'+x+'" y1="'+y+'" y2="'+z+'" stroke="#ff8a6d" stroke-width="3" opacity=".75"/><circle cx="'+x+'" cy="'+z+'" r="6" fill="#fff"/><text x="'+x+'" y="266" text-anchor="middle" font-size="14" fill="#93a5c2" font-family="Inter,sans-serif">'+'JFMAMJJASOND'[i]+'</text>';});
    var cv=Math.sqrt(q/11)/mean*100,nb=d/(11*mean)*100,ok=cv<=15&&Math.abs(nb)<=5;
    $('#ec-s').innerHTML=svg('<line x1="16" x2="464" y1="250" y2="250" stroke="#2c4570"/>'+c+'<path d="'+l+'" fill="none" stroke="#2fd4c8" stroke-width="4" stroke-linejoin="round"/>','Monthly electricity: measured points and the model line',274);
    $('#ec-v').innerHTML='<span>CV(RMSE) <b>'+cv.toFixed(1)+'%</b> &nbsp; NMBE <b>'+(nb<0?'\u2212':'')+Math.abs(nb).toFixed(1)+'%</b></span>'+(ok?'<span class="ok">Within the limits</span>':'<span class="no">Not calibrated yet</span>');
    A.setAttribute('aria-valuetext',A.value+' of 100');B.setAttribute('aria-valuetext',(B.value/10).toFixed(1)+' degrees');}
  function stop(){cancelAnimationFrame(raf);}
  [A,B].forEach(function(x){x.addEventListener('input',function(){stop();up();});});
  $('#ec-go').addEventListener('click',function(){stop();var a=+A.value,b=+B.value,t0;
    if(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches){A.value=62;B.value=225;up();return;}
    (function go(t){t0=t0||t||performance.now();var k=clamp(((t||t0)-t0)/1300,0,1),w=1-Math.pow(1-k,3);A.value=a+(62-a)*w;B.value=b+(225-b)*w;up();if(k<1)raf=requestAnimationFrame(go);})();});
  up();
})();

/* ---------- teams and classes ---------- */
var PC='<svg viewBox="0 0 24 20" class="CL" aria-hidden="true"><rect x="2" y="1" width="20" height="13" rx="2" fill="#4f46e5"/><rect x="9" y="14" width="6" height="3" fill="#4f46e5"/><rect x="6" y="17" width="12" height="2" rx="1" fill="#4f46e5"/></svg>';
var ST='<svg viewBox="0 0 24 24" class="CL" aria-hidden="true"><circle cx="12" cy="8" r="5" fill="#0ea5a0"/><path d="M2 23c0-6 4-9 10-9s10 3 10 9z" fill="#0ea5a0"/></svg>';
function seats(n,max,ic){var s='';for(var i=0;i<max;i++)s+=ic.replace('CL',i<n?'':'off');return s;}
(function(){
  var P={suite:['ArchOpt Suite',1390],ef:['EnergyFront Annual',500],pv:['PareVia Annual',850],epc:['EPCalibration Annual',200]};
  if(!put('count-team','<div><h4>Count your computers</h4><label for="tm-p">Annual plan<select id="tm-p">'+Object.keys(P).map(function(k){return '<option value="'+k+'">'+P[k][0]+', '+money(P[k][1])+'</option>';}).join('')+'</select></label><label for="tm-n">Computers: <output id="tm-o"></output></label><input type="range" id="tm-n" min="1" max="40" value="10"><div class="seats" id="tm-s" aria-hidden="true"></div></div><div class="res" aria-live="polite"><p id="tm-d"></p><div class="big" id="tm-t"></div><p id="tm-e"></p><button type="button" class="btn btn-primary" id="tm-q" data-request="Enterprise / multi-seat">Request this quote</button></div>'))return;
  function up(){var n=+$('#tm-n').value,p=P[$('#tm-p').value],d=n>=20?30:n>=10?20:n>=5?10:0,u=p[1]*(100-d)/100,t=u*n;
    $('#tm-o').textContent=n;$('#tm-s').innerHTML=seats(n,40,PC);
    $('#tm-d').textContent=d?d+'% team discount':'No team discount yet. It starts at 5 computers.';$('#tm-t').textContent=money(t)+' / year';
    $('#tm-e').textContent=money(u)+' per computer'+(d?', '+money(p[1]*n-t)+' less than the list price.':'.');
    $('#tm-q').setAttribute('data-text','Team quote: '+n+' x '+p[0]+', '+money(t)+' per year with '+d+'% discount. Company: . Country: .');}
  $('#tm-n').addEventListener('input',up);$('#tm-p').addEventListener('change',up);up();
})();
(function(){
  if(!put('count-class','<div><h4>How many students are in your class?</h4><label for="cl-n">Students: <output id="cl-o"></output></label><input type="range" id="cl-n" min="1" max="50" value="25"><div class="seats" id="cl-s" aria-hidden="true"></div></div><div class="res" aria-live="polite"><p id="cl-w"></p><div class="big" id="cl-t"></div><p id="cl-e"></p></div>'))return;
  function up(){var n=+$('#cl-n').value,big=n>25;
    $('#cl-o').textContent=n;$('#cl-s').innerHTML=seats(n,50,ST);$('#cl-w').textContent=big?'Large class pack, up to 50 students':'Class pack, up to 25 students';$('#cl-t').textContent=big?'$2,999 / year':'$1,999 / year';
    $('#cl-e').textContent='All three tools, every feature. '+(big?'$60':'$80')+' per student in a full class.';}
  $('#cl-n').addEventListener('input',up);up();
})();

/* ---------- built for you ---------- */
(function(){
  var N={
    'Master\'s or PhD student':['A new calculation method','My own metric or objective','Link to my measurements','Batch runs for my study','Charts for my thesis'],
    'Company':['Our templates and materials','Our report format','Our in-house method','Link to our BIM or Excel files','Our name and logo'],
    'Country or authority':['National energy code check','Local rating system','Local climate and materials','Interface in our language','Compliance report'],
    'University':['Exercises for our course','Our lab equipment data','Our research method','Interface in our language']};
  var W={'Master\'s or PhD student':'Your research idea, in a tool you can show at your defence.','Company':'Your way of working, in one program for the whole team.','Country or authority':'Your codes and standards, checked the same way in every project.','University':'Your course and your lab, in the software your students open.'};
  var who='Master\'s or PhD student',base='EnergyFront',need=['A new calculation method','Charts for my thesis'];
  function chips(id,list,sel,fn){var e=document.getElementById(id);e.innerHTML=list.map(function(x){return '<button type="button" aria-pressed="'+(sel.indexOf(x)>=0)+'">'+x+'</button>';}).join('');
    e.querySelectorAll('button').forEach(function(b,i){b.addEventListener('click',function(){fn(list[i]);var n=e.querySelectorAll('button')[i];if(n)n.focus();});});}
  if(!put('maker','<div><fieldset><legend>Who is it for?</legend><div class="chips" id="mk-w"></div></fieldset><fieldset><legend>Where do we start from?</legend><div class="chips" id="mk-b"></div></fieldset><fieldset><legend>What should it do for you?</legend><div class="chips" id="mk-n"></div></fieldset><fieldset><legend><label for="mk-name">Give it a name</label></legend><input type="text" id="mk-name" maxlength="28" placeholder="For example: MyThesisTool"></fieldset><fieldset><legend><label for="mk-idea">Your idea in one or two sentences</label></legend><textarea id="mk-idea" maxlength="600" placeholder="What would you like the software to do that no tool does today?"></textarea></fieldset><button type="button" class="btn btn-primary" id="mk-go" data-request="Custom software">Send my idea</button></div><div class="win"><div class="win-bar"><b id="mk-t"></b><span id="mk-from"></span></div><div class="win-body"><ul class="win-nav" id="mk-l"></ul><div class="win-main"><div id="mk-s"></div><p id="mk-p" aria-live="polite"></p></div></div></div>'))return;
  function up(){
    chips('mk-w',Object.keys(N),[who],function(x){who=x;need=N[x].slice(0,2);up();});
    chips('mk-b',['EnergyFront','PareVia','EPCalibration','A new tool'],[base],function(x){base=x;up();});
    chips('mk-n',N[who],need,function(x){var i=need.indexOf(x);if(i>=0)need.splice(i,1);else need.push(x);up();});
    $('#mk-l').innerHTML=(base==='A new tool'?['Project','Results']:['Project','Building model','Results']).map(function(x){return '<li>'+x+'</li>';}).join('')+need.map(function(x){return '<li class="new">'+x.replace(/^(A|An) /,'').replace(/^./,function(c){return c.toUpperCase();})+'</li>';}).join('');
    var k=need.length;$('#mk-s').innerHTML=svg(ground()+sun()+house({pv:k/5,wwr:.6,bipv:k>2,ins:.3+.12*k,day:.75,lamp:.2,line:base==='A new tool'}),'Preview of your own software with a building model');
    $('#mk-p').textContent=W[who];text();}
  function text(){var n=$('#mk-name').value.trim(),i=$('#mk-idea').value.trim();$('#mk-t').textContent=n||'Your software';$('#mk-from').textContent=base==='A new tool'?'new tool':'built on '+base;
    $('#mk-go').setAttribute('data-text','Custom software request\nFor: '+who+'\nStart from: '+base+'\nIt should include: '+(need.join('; ')||'to be discussed')+(n?'\nName: '+n:'')+'\nIdea: '+(i||'')+'\nCountry and codes or standards: \nWhen I need it: ');}
  $('#mk-name').addEventListener('input',text);$('#mk-idea').addEventListener('input',text);up();
})();
})();
