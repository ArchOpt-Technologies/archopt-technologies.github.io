/* "Why us?" pictures on the Overview, EnergyFront, EPCalibration and PareVia pages.
   Drawn in code (SVG), no image files. Needs pictures.js. All values are teaching illustrations, not program results. */
(function(){
'use strict';
var A=window.ArchPic,root=document.querySelector('[data-why]');if(!A||!root)return;
var small=window.matchMedia('(max-width:1000px)'),phone=window.matchMedia('(max-width:560px)').matches;
var house=A.house,sun=A.sun,ground=A.ground,arrow=A.arrow,clamp=A.clamp;
function T(x,y,t,c,a,s){return '<text x="'+x+'" y="'+y+'" font-family="Inter,sans-serif" font-size="'+(s||(phone?18:15))+'" font-weight="600" fill="'+(c||'#c8d6ea')+'" text-anchor="'+(a||'middle')+'">'+t+'</text>';}
function at(x,y,k,s,op){return '<g transform="translate('+x+' '+y+') scale('+k+')"'+(op?' opacity="'+op+'"':'')+'>'+s+'</g>';}
function box(x,y,w,h,f,st){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="10" fill="'+(f||'#142747')+'"'+(st?' stroke="'+st+'" stroke-width="2"':'')+'/>';}
function dot(x,y,r,f,o){return '<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+r+'" fill="'+f+'"'+(o||'')+'/>';}
function line(p,c,w,o){return '<path d="M'+p.map(function(q){return q[0].toFixed(1)+' '+q[1].toFixed(1);}).join('L')+'" fill="none" stroke="'+c+'" stroke-width="'+(w||4)+'" stroke-linejoin="round" stroke-linecap="round"'+(o||'')+'/>';}
var BOLT='<path d="M10 0L-6 24H5L0 44 19 16H8L14 0Z" fill="#5ee0b5"/>';
function rand(seed){return function(){seed=(seed*16807)%2147483647;return seed/2147483647;};}
function lamp(w){return clamp(1-w*1.1,.05,.9);}
/* example designs used by the PareVia pictures */
function designs(n,seed){var r=rand(seed),D=[];for(var i=0;i<n;i++){var o={ins:r(),pv:r(),wwr:.12+.83*r()};o.day=clamp(o.wwr*1.1,0,1);
  o.e=160-45*(1-Math.exp(-2.5*o.ins))-50*o.pv+130*Math.pow(o.wwr-.35,2);o.c=300+70*o.ins+80*o.pv+60*o.wwr;o.k=100+30*o.ins+55*o.pv+45*o.wwr;D.push(o);}return D;}
function hs(d){return house({pv:d.pv,wwr:d.wwr,ins:d.ins,day:clamp(d.wwr*1.1,.1,1),lamp:lamp(d.wwr)});}

var PIC={
/* ===== Overview ===== */
ov:[
 {t:'One building, drawn once',seg:['Separate programs','One ArchOpt model'],v:1,fine:'Illustration of the workflow.',
  draw:function(s){var g='<rect x="0" y="180" width="480" height="28" fill="#0f2140"/>';
   if(!s.v){[{wwr:.9,ins:0,day:.9,lamp:.1},{wwr:.3,ins:1,day:.3,lamp:.7},{wwr:.6,ins:.3,pv:.6}].forEach(function(o,i){g+=at(-82+i*168,48,.56,house(o));});
    [152,320].forEach(function(x){g+='<path d="M'+(x-9)+' 116l18 18m0 -18l-18 18" stroke="#ff8a6d" stroke-width="5" stroke-linecap="round"/>';});
    return{say:'Every program needs its own model. Three models can drift into three different buildings.',svg:g+T(72,236,'Simulate')+T(240,236,'Calibrate')+T(408,236,'Optimize')};}
   g+=at(28,3,.76,house({pv:.8,wwr:.55,ins:.6,day:.7}));
   [['EnergyFront',72,'#ffa24d'],['EPCalibration',240,'#2fd4c8'],['PareVia',408,'#ff8a6d']].forEach(function(b,i){g+=box(b[1]-66,216,132,40,'#142747',b[2])+T(b[1],241,b[0],'#fff');if(i)g+=arrow(b[1]-101,236,b[1]-69,236,3,'#c8d6ea');});
   return{say:'Build it in EnergyFront. Calibrate and optimize that same model, without drawing it again.',svg:g};}},
 {t:'Plug in what is yours',multi:['My Python script','My existing IDF','My own metric','My country\'s code'],v:[0,2],fine:'Scripts, metrics and IDF files work in the programs today. A national code or a new method is custom development.',
  draw:function(s){var L=['Python script','Existing IDF','Own metric','Country code'],C=['#ffa24d','#8fc0ff','#5ee0b5','#a5a0ff'],g=ground()+at(-128,17,.93,house({pv:s.v.length/4,wwr:.6,ins:.5}));
   L.forEach(function(l,i){var on=s.v.indexOf(i)>=0,y=22+i*52;g+=on?line([[226,104+i*34],[290,y+20],[312,y+20]],C[i],3)+dot(226,104+i*34,6,C[i])+box(312,y,156,40,'#1b2f56',C[i])+T(390,y+25,l,'#fff'):'<rect x="312" y="'+y+'" width="156" height="40" rx="10" fill="none" stroke="#3c5480" stroke-width="2" stroke-dasharray="5 5"/>'+T(390,y+25,l,'#8ea2c4');});
   return{say:s.v.indexOf(3)>=0?'Your country\'s code can become a version of the software that we develop for you.':s.v.length?'The programs stay open to your own work.':'Pick something of yours and connect it.',svg:g};}},
 {t:'Pick a question your client asks',seg:['Does PV glass darken the room?','Is thick insulation worth its carbon?','Will the rooms overheat?','Why is the real bill higher?'],v:0,wide:1,fine:'Illustration, not a simulation result.',
  draw:function(s){var g=ground();
   if(s.v===0)return{say:'EnergyFront 4.0 solves electricity, daylight and heat in one run.',svg:g+sun()+house({cells:.8,wwr:.8,day:.3,lamp:.8})+arrow(92,66,160,120,3,'#ffb65c')+at(420,96,1.2,BOLT)};
   if(s.v===1){for(var i=0;i<5;i++)g+=box(408,206-i*30,54,24,i>2?'#a5a0ff':'#5b6fae');return{say:'PareVia weighs the energy saved against the embodied carbon added.',svg:g+T(435,66,'carbon')+at(-40,0,1,house({ins:1.6,wwr:.5}))};}
   if(s.v===2)return{say:'EnergyFront counts overheating hours with four criteria, zone by zone.',svg:g+sun()+house({wwr:.95,ins:.3,day:1,lamp:.05})+'<rect x="182" y="98" width="188" height="64" fill="#ff5a3c" opacity=".42"/><rect x="182" y="168" width="188" height="66" fill="#ff5a3c" opacity=".2"/><rect x="422" y="70" width="16" height="116" rx="8" fill="#1f3358"/><rect x="426" y="96" width="8" height="100" fill="#ff5a3c"/>'+dot(430,200,16,'#ff5a3c')};
   return{say:'EPCalibration pulls the model onto the measured data, so you can see what differs.',svg:g+at(-128,17,.93,house({wwr:.6}))+box(312,120,54,115,'#2fd4c8')+box(392,60,54,175,'#fff')+T(339,110,'model')+T(419,50,'meter')};}}
],
/* ===== EnergyFront ===== */
ef:[
 {t:'One number in the glass changes three results',rng:['PV cells in glass',0,90,35],bars:1,fine:'Illustration of the coupling, not a simulation result.',
  draw:function(s){var c=s.v/100,g='',q=Math.sqrt(c);g+=dot(56,64,34,'#ffb347',' opacity=".22"')+dot(56,64,21,'#ffd37a')+arrow(84,82,148,116,6,'#ffb65c');
   g+='<rect x="160" y="26" width="150" height="218" rx="6" fill="#6f86ac"/><rect x="170" y="36" width="130" height="198" fill="#bfe0ff"/>';
   for(var i=0;i<4;i++)for(var j=0;j<6;j++){var w=31*q;g+='<rect x="'+(170+i*32.5+16.2-w/2)+'" y="'+(36+j*33+16.5-w/2)+'" width="'+w+'" height="'+w+'" fill="#2258c4"/>';}
   var v=.75*(1-c),h=.62*(1-.8*c);
   g+=arrow(322,74,336+70*(.25+v),74,2+14*v,'#ffd98a')+T(322,48,'light','#ffd98a','start')+arrow(322,146,336+70*(.25+h),146,2+14*h,'#ff7f61')+T(322,120,'heat','#ff7f61','start')+T(322,196,'electricity','#5ee0b5','start')+at(338,204,.3+.75*c,BOLT);
   return{say:'More cells: more electricity, less light, less solar heat. All from the same ratio, in the same run.',svg:g,bars:[['Visible light',v/.75,'#ffd98a'],['Solar heat',h/.62,'#ff7f61'],['Electricity',c,'#5ee0b5']]};}},
 {t:'Every floor can be its own building',acts:['Change the top floor','Change the middle floor','Change the ground floor'],v:[1,2,0],fine:'Drawn plans, plan editor for every level, windows on each individual wall.',
  draw:function(s){var S=[[[0,0],[10,0],[10,8],[0,8]],[[0,0],[10,0],[10,4],[5,4],[5,8],[0,8]],[[0,0],[10,0],[10,8],[7,8],[7,3],[3,3],[3,8],[0,8]],[[0,0],[6,0],[6,8],[0,8]]],N=['rectangle','L shape','courtyard','slim block'],C=[['#8fc0ff','#3d62a0','#2c4a80'],['#ffc48a','#b5702e','#8d5520'],['#b9b4ff','#6660b8','#4c4793']],g='';
   function P(x,y,z){return[190+(x-y)*13.5,66+(x+y)*7-z+130];}
   function poly(a,f,o){return '<polygon points="'+a.map(function(p){return p[0].toFixed(1)+','+p[1].toFixed(1);}).join(' ')+'" fill="'+f+'"'+(o||'')+'/>';}
   g+=poly([P(-1.5,-1.5,0),P(11.5,-1.5,0),P(11.5,9.5,0),P(-1.5,9.5,0)],'#0f2140');
   for(var f=0;f<3;f++){var k=s.v[2-f],a=S[k],z=f*50,h=44,E=[];
    a.forEach(function(p,i){var q=a[(i+1)%a.length],dx=q[0]-p[0],dy=q[1]-p[1];if(dy>0||dx<0)E.push([p,q,dy>0]);});
    E.sort(function(m,n){return(m[0][0]+m[0][1]+m[1][0]+m[1][1])-(n[0][0]+n[0][1]+n[1][0]+n[1][1]);}).forEach(function(e){var p=e[0],q=e[1];g+=poly([P(p[0],p[1],z),P(q[0],q[1],z),P(q[0],q[1],z+h),P(p[0],p[1],z+h)],C[f][e[2]?1:2]);
     var n=Math.max(1,Math.round((Math.abs(q[0]-p[0])+Math.abs(q[1]-p[1]))/2));for(var i=0;i<n;i++){var u=(i+.22)/n,w=(i+.78)/n,mx=function(t){return p[0]+(q[0]-p[0])*t;},my=function(t){return p[1]+(q[1]-p[1])*t;};g+=poly([P(mx(u),my(u),z+13),P(mx(w),my(w),z+13),P(mx(w),my(w),z+33),P(mx(u),my(u),z+33)],'#dcefff',' opacity=".85"');}});
    g+=poly(a.map(function(p){return P(p[0],p[1],z+h);}),C[f][0]);
    g+=T(356,236-f*50,N[k],C[f][0],'start',phone?20:17);}
   return{say:'Shops below, offices above, flats on top: each level keeps its own plan, windows and use.',svg:'<g transform="translate(28 -40) scale(.86)">'+g+'</g>'};}},
 {t:'Test a smart building before it exists',seg:['Fixed schedule','Your control script'],v:0,fine:'Illustration, not a simulation result.',
  draw:function(s){var g=box(16,14,448,220),p=[],hi=[];function X(h){return 40+h*17;}function Y(t){return 214-(t-20)*21;}function G(h,m,w){return Math.exp(-Math.pow((h-m)/w,2));}
   g+='<rect x="'+X(8)+'" y="14" width="'+(X(18)-X(8))+'" height="220" fill="#1d3560"/><line x1="16" x2="464" y1="'+Y(26)+'" y2="'+Y(26)+'" stroke="#ffd98a" stroke-width="2" stroke-dasharray="6 6"/>'+T(26,Y(26)-8,'comfort limit','#ffd98a','start');
   for(var h=0;h<=24;h+=.5){var t=s.v?24-1.7*G(h,7,2.3)+1.6*G(h,15.5,3.6):24.2+4*G(h,15.3,3.6);p.push([X(h),Y(t)]);if(t>26)hi.push([X(h),Y(t)]);}
   g+=line(p,s.v?'#5ee0b5':'#8fc0ff',4)+(hi.length?line(hi,'#ff7f61',6):'');
   if(s.v)g+=dot(X(6),Y(22.6),7,'#fff')+T(X(6.4),Y(21.2),'pre-cool','#fff')+dot(X(12.5),Y(24.8),7,'#fff')+T(X(13.4),Y(22.2),'change setpoint','#fff');
   [0,6,12,18,24].forEach(function(h){g+=T(X(h),256,h+':00','#93a5c2','middle',14);});
   return{say:s.v?'The script reads the building at every time step, decides and acts. Each decision is logged.':'The same rule every day. In the afternoon the rooms pass the comfort limit.',svg:g};}}
],
/* ===== EPCalibration ===== */
epc:[
 {t:'Let every guess improve the next',rng:['Generation',1,20,1],fine:'Illustration of the search, not a program result.',
  draw:function(s){var r=rand(7),k=1-Math.pow((s.v-1)/19,.6),g=box(16,10,448,226);
   for(var i=0;i<60;i++){var u=(i%20)/19,fx=.07+.62*u,fy=.06+.055/(u+.1),a=.25+.72*r(),b=.25+.72*r(),j=(i<20?0:.05+.16*r())*(1-.35*(1-k)),x=(fx+j)*(1-k)+a*k,y=(fy+j)*(1-k)+b*k;g+=dot(30+x*420,222-y*200,i<20&&s.v>12?6.5:4.5,i<20&&s.v>12?'#2fd4c8':'#6f8fc0');}
   return{say:s.v>12?'The best answers form a front. You choose the balanced one, and you see what it gives up.':s.v>4?'Each generation keeps what worked and tries again nearby.':'The first guesses are spread widely over the inputs you allowed to change.',svg:g+T(240,260,'error in energy, smaller to the left')+'<text transform="translate(38 206) rotate(-90)" font-family="Inter,sans-serif" font-size="15" font-weight="600" fill="#c8d6ea">error in temperature</text>'};}},
 {t:'Bring the measurements you have',multi:['Utility bills','Room temperature','Electricity meter'],v:[0],fine:'Measured data is loaded as CSV files, with a time filter.',
  draw:function(s){var g='<rect x="0" y="235" width="480" height="35" fill="#0f2140"/>'+at(82,17,.93,house({wwr:.6})),C=['#ffd98a','#ff8a6d','#2fd4c8'],N=['Bills','Temperature','Meter'];
   for(var i=0;i<3;i++){var on=s.v.indexOf(i)>=0,y=10+i*74,p=[],m='';
    if(i===0)for(var b=0;b<9;b++){var h=8+16*Math.pow(Math.sin((b+1)/10*Math.PI),2);m+='<rect x="'+(24+b*15)+'" y="'+(y+58-h)+'" width="10" height="'+h+'" fill="'+C[0]+'"/>';}
    else{for(var x=0;x<=33;x++)p.push([24+x*4,y+46-(i===1?9*Math.sin(x/5):(x%8>2&&x%8<6?14:-6))]);m=line(p,C[i],3);}
    g+='<g opacity="'+(on?1:.38)+'">'+box(12,y,162,66,'#142747',on?C[i]:'#2c4570')+T(24,y+20,N[i],'#fff','start')+m+'</g>'+(on?arrow(178,y+33,236,120+i*36,3,C[i]):'');}
   var n=s.v.length;return{say:n?n+(n>1?' datasets, '+n+' objectives: the model has to match all of them at once.':' dataset, 1 objective. Add another and the model has to match both.'):'Choose at least one measurement.',svg:g};}},
 {t:'The yearly total can hide a wrong model',seg:['Yearly total','Month by month'],v:0,fine:'Example data. NMBE and CV(RMSE) are calculated from the 12 months shown; the monthly limits of ASHRAE Guideline 14 are 5% and 15%.',
  draw:function(s){var M=[52,50,56,68,86,102,112,114,98,76,58,52],D=[26,24,20,8,-12,-26,-32,-30,-14,6,16,17],S=M.map(function(m,i){return m+D[i];}),sum=function(a){return a.reduce(function(x,y){return x+y;},0);},mean=sum(M)/12,
    nb=(sum(M)-sum(S))/(11*mean)*100,cv=Math.sqrt(sum(D.map(function(d){return d*d;}))/11)/mean*100,g=box(16,10,448,226);
   if(!s.v){var h=150;g+='<rect x="120" y="'+(222-h)+'" width="90" height="'+h+'" fill="#fff"/><rect x="270" y="'+(222-h*sum(S)/sum(M))+'" width="90" height="'+(h*sum(S)/sum(M))+'" fill="#2fd4c8"/>'+T(165,58,'meter')+T(315,58,'model');
    return{say:'Meter and model agree for the year. NMBE is '+Math.abs(nb).toFixed(1)+'%. It looks finished.',svg:g};}
   M.forEach(function(m,i){var x=30+i*36;g+='<rect x="'+x+'" y="'+(222-m*1.6)+'" width="13" height="'+(m*1.6)+'" fill="#fff"/><rect x="'+(x+14)+'" y="'+(222-S[i]*1.6)+'" width="13" height="'+(S[i]*1.6)+'" fill="#2fd4c8"/>'+T(x+14,258,'JFMAMJJASOND'[i],'#93a5c2');});
   g+=T(40,32,'meter','#fff','start')+T(phone?98:90,32,'model','#2fd4c8','start');
   return{say:'Too high in winter, too low in summer. CV(RMSE) is '+cv.toFixed(0)+'%, over the 15% limit. EPCalibration reports both.',svg:g};}}
],
/* ===== PareVia ===== */
pv:[
 {t:'A prediction is not a result',seg:['Predicted by AI','Checked by simulation'],v:0,fine:'Illustration of the PareVia 4.0 loop, not a program result.',
  draw:function(s){var g=box(16,10,448,226),R=[[.06,.86,.02,.02],[.14,.68,.03,.03],[.22,.53,.12,.2],[.31,.42,.01,.03],[.41,.33,.02,-.02],[.52,.26,.1,.17],[.63,.2,.02,.02],[.76,.15,.02,.03],[.9,.12,.01,.01]],r=rand(5),ok=[];function X(v){return 40+v*400;}function Y(v){return 222-v*196;}
   for(var i=0;i<34;i++){var a=.12+.85*r(),b=.12/(a+.1)+.12+.6*r();if(b<.98)g+=dot(X(a),Y(b),4,'#47608c');}
   R.forEach(function(p,i){var x=p[0]+p[2],y=p[1]+p[3],bad=p[2]>.05;if(!s.v)g+='<circle cx="'+X(p[0])+'" cy="'+Y(p[1])+'" r="8" fill="none" stroke="#ffb9a6" stroke-width="3" stroke-dasharray="4 3"/>';
    else{g+=line([[X(p[0]),Y(p[1])],[X(x),Y(y)]],bad?'#93a5c2':'#ff8a6d',2)+(bad?'<path d="M'+(X(x)-7)+' '+(Y(y)-7)+'l14 14m0 -14l-14 14" stroke="#c8d6ea" stroke-width="4" stroke-linecap="round"/>':'');if(!bad)ok.push([X(x),Y(y)]);}});
   if(s.v){g+=line(ok,'#ff8a6d',3);ok.forEach(function(p){g+=dot(p[0],p[1],8,'#ff8a6d');});}
   return{say:s.v?'PareVia 4.0 runs the real simulation. Designs that do not hold up leave the front.':'The surrogate model is fast and shows where to look. Some of its favourites are too good to be true.',svg:g+T(240,260,'embodied carbon across, energy use up')};}},
 {t:'Change the goals, get a different building',multi:['Energy','Embodied carbon','Cost','Daylight','Renewables'],v:[0,3],bars:1,fine:'Illustration: the best balance among 400 example designs.',
  draw:function(s){var D=PIC.D||(PIC.D=designs(400,23)),F=[function(d){return-d.e;},function(d){return-d.c;},function(d){return-d.k;},function(d){return d.day;},function(d){return d.pv;}],
    Z=F.map(function(f){var a=D.map(f),lo=Math.min.apply(0,a),hi=Math.max.apply(0,a);return function(d){return(f(d)-lo)/(hi-lo);};}),best=D[0],bs=-1;
   if(!s.v.length)return{say:'Choose at least one goal.',svg:ground()+sun()+house({line:true})};
   D.forEach(function(d){var m=1,t=0;s.v.forEach(function(i){var z=Z[i](d);m=Math.min(m,z);t+=z;});var q=m+.3*t/s.v.length;if(q>bs){bs=q;best=d;}});
   return{say:'Best balance for '+(s.v.length>1?'these goals':'this goal')+': '+(best.ins>.6?'thick':best.ins>.3?'medium':'thin')+' insulation, '+(best.wwr>.6?'large':best.wwr>.3?'medium':'small')+' windows, '+(best.pv>.6?'a full PV roof.':best.pv>.25?'some PV.':'little PV.'),svg:ground()+sun()+hs(best),
    bars:s.v.map(function(i){return[['Low energy','Low carbon','Low cost','Daylight','Renewables'][i],Z[i](best),['#ffd98a','#b9a6ff','#8fc0ff','#ffe7ad','#5ee0b5'][i]];})};}},
 {t:'Ask for daylight and watch the winner change',rng:['Minimum daylight',0,95,10],fine:'Illustration with 120 example designs. Brighter rooms are to the right, more energy is higher.',
  draw:function(s){var D=PIC.E||(PIC.E=designs(120,31)),m=s.v/100,g=box(12,14,250,222),es=D.map(function(d){return d.e;}),lo=Math.min.apply(0,es),hi=Math.max.apply(0,es),w=null;function X(d){return 26+d.day*222;}function Y(d){return 222-(d.e-lo)/(hi-lo)*194;}
   D.forEach(function(d){if(d.day>=m&&(!w||d.e<w.e))w=d;});g+='<rect x="12" y="14" width="'+(14+m*222)+'" height="222" rx="10" fill="#0b1a33" opacity=".7"/>'+line([[26+m*222,18],[26+m*222,232]],'#ffd98a',3);
   D.forEach(function(d){g+=dot(X(d),Y(d),d.day>=m?4.5:3.5,d.day>=m?'#ff8a6d':'#3c5480');});if(w)g+=dot(X(w),Y(w),9,'#fff')+at(158,56,.8,hs(w));
   return{say:w?'White dot: the lowest energy design that still meets your limit.'+(w.wwr>.6?' The windows had to grow.':''):'No example design reaches this limit.',svg:g+T(137,260,'daylight')};}}
]};

function mount(el,d){
  var s={v:Array.isArray(d.v)?d.v.slice():d.rng?d.rng[3]:d.v},opts=d.seg||d.multi||d.acts,h='<h4>'+d.t+'</h4><p class="say" aria-live="polite"></p><div class="sv"></div><div class="bars"></div>';
  if(opts)h+='<div class="why-ch'+(d.wide?' wide':'')+'" role="group" aria-label="'+d.t+'">'+opts.map(function(o){return '<button type="button">'+o+'</button>';}).join('')+'</div>';
  if(d.rng)h+='<label class="rng">'+d.rng[0]+'<input type="range" min="'+d.rng[1]+'" max="'+d.rng[2]+'" value="'+d.rng[3]+'"></label>';
  el.innerHTML=h+'<p class="fine">'+d.fine+'</p>';
  var B=el.querySelectorAll('.why-ch button');
  function up(){var r=d.draw(s);el.querySelector('.say').textContent=r.say;el.querySelector('.sv').innerHTML=A.svg(r.svg,d.t);
    el.querySelector('.bars').innerHTML=(r.bars||[]).map(function(x){return '<div>'+x[0]+'<i><u style="width:'+Math.round(clamp(x[1],0,1)*100)+'%;background:'+x[2]+'"></u></i></div>';}).join('');
    if(!d.acts)B.forEach(function(b,i){b.setAttribute('aria-pressed',d.multi?s.v.indexOf(i)>=0:s.v===i);});}
  B.forEach(function(b,i){b.addEventListener('click',function(){
    if(d.acts)s.v[i]=(s.v[i]+1)%4;else if(d.multi){var k=s.v.indexOf(i);if(k>=0)s.v.splice(k,1);else s.v.push(i);s.v.sort();}else s.v=i;up();});});
  var r=el.querySelector('input');if(r)r.addEventListener('input',function(){s.v=+r.value;up();});up();
}
var set=PIC[root.getAttribute('data-why')],Q=root.querySelectorAll('.wq'),pic=root.querySelector('.why-pic'),grid=root.querySelector('.why-grid'),cur=0;
function place(){if(small.matches)Q[cur].appendChild(pic);else grid.appendChild(pic);}
function show(i){cur=i;Q.forEach(function(q,k){q.classList.toggle('on',k===i);q.querySelector('button').setAttribute('aria-pressed',k===i);});mount(pic,set[i]);place();}
Q.forEach(function(q,i){q.querySelector('button').addEventListener('click',function(){show(i);if(small.matches)q.scrollIntoView({block:'start',behavior:'smooth'});});});
if(small.addEventListener)small.addEventListener('change',place);show(0);
})();
