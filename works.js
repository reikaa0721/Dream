const m=document.querySelector('main'), n=+location.pathname.split('/')[1], $=s=>m.querySelector(s)
const active=()=>document.body.dataset.active='yes'
function scene(html){m.innerHTML=html}
function drag(el,fn){
 el.onpointerdown=e=>{
 el.setPointerCapture(e.pointerId)
 const move=v=>{active();fn(v.clientX,v.clientY,v.clientX-e.clientX,v.clientY-e.clientY)}
 move(e);el.onpointermove=move;el.onlostpointercapture=()=>el.onpointermove=null
 }
}
function spark(x,y,style,frames,duration){
 let s=document.createElement('i');m.append(s);s.style.cssText='left:'+x+'px;top:'+y+'px;'+style
 s.animate(frames,duration).onfinish=()=>s.remove()
}
switch(n){
case 1:
 scene('<div class="lines"></div><b>Dream<br>Index.</b><div class="key">＋</div><output>03:36<br>REM / 04</output>')
 drag($('.key'),x=>{
 let t=Math.min(.85,Math.max(.15,x/innerWidth)),v=Math.round(360*t)
 $('.key').style.left=t*100+'%';$('.lines').style.backgroundSize=12+t*40+'px 100%'
 $('output').innerHTML='0'+Math.floor(v/60)+':'+String(v%60).padStart(2,'0')+'<br>REM / 0'+Math.ceil(v/60)
 });break
case 2:
 scene('<div>夢 の 余 白<small>雨音に　山は眠る</small><b>眠</b></div>')
 m.onpointerdown=e=>{active();for(let i=1;i<=3;i++)spark(e.clientX,e.clientY,'border:1px solid #514838;border-radius:50%;width:100px;height:40px;margin:-20px -50px',[{transform:'scale(.1)'},{transform:'scale(3)',opacity:0}],1400*i)}
 break
case 3:
 scene('<div></div><h2>Lilium</h2><em>✧　 F L O R E A T　 ✧</em>')
 m.onpointermove=m.onpointerdown=e=>{active();for(let j=0;j<2;j++)spark(e.clientX,e.clientY,'background:#ffe19c;width:6px;height:6px;box-shadow:0 0 10px gold;border-radius:0 100%',[{}, {transform:'translate('+(Math.random()-.5)*180+'px,-130px) rotate(300deg)',opacity:0}],1500)}
 break
case 4:
 scene('<b>raum<br>spiel</b><label>04　/　BAUHAUS<br>FORMSTUDIE　1923</label>'+['#e83b24','#143c99','#f7b609','#181817'].map((c,i)=>'<div class="key" style="background:'+c+';left:'+ [46,32,57,32][i]+'%;top:'+ [18,45,45,68][i]+'%"></div>').join(''))
 m.querySelectorAll('.key').forEach(el=>drag(el,(x,y)=>{el.style.left=Math.max(0,Math.min(innerWidth-el.offsetWidth,x-el.offsetWidth/2))+'px';el.style.top=Math.max(50,Math.min(innerHeight-el.offsetHeight-50,y-el.offsetHeight/2))+'px'}))
 break
case 5:
 scene('<div></div><h2>Vigilia</h2><em>La notte custodisce i sogni.</em>')
 m.onpointermove=m.onpointerdown=e=>{active();$('div').style.maskImage='radial-gradient(circle at '+e.clientX+'px '+e.clientY+'px,black 5%,#0002 55%)'}
 break
case 6:
 scene('<b>POP!</b>'+['◉','✸','▲','☻','✿','〰'].map((s,i)=>'<button class="key" style="left:'+ [8,40,73,15,48,77][i]+'%;top:'+ [14,10,22,64,67,60][i]+'%">'+s+'</button>').join(''))
 m.onclick=e=>{active();m.querySelectorAll('button').forEach((el,i)=>{el.style.transform='rotate('+Math.random()*360+'deg)';el.style.left=(i%3*29+Math.random()*12)+'%';el.style.top=(i<3?10:60)+Math.random()*12+'%';el.style.color='hsl('+Math.random()*360+' 95% 60%)'});$('b').textContent=['BOP!','ZAP!','POP!'][++m.k%3]};m.k=0;break
case 7:
 scene('<h2>Soft Core</h2><div></div><label>♡　SYNC <input aria-label="频率" class="key" type="range" value="42"><output>42 Hz</output></label>')
 $('input').oninput=e=>{active();let v=e.target.value;$('output').value=v+' Hz';$('div').style.filter='hue-rotate('+v*4+'deg) contrast('+(1+v/100)+')';$('div').style.animationDuration=6-v*.055+'s'}
 break
case 8:{
 scene('<b>DREAM<br>_DUMP</b><pre></pre><button class="key">[ HOLD TO DELETE ]</button>')
 let k=100,down=false
 $('.key').onpointerdown=e=>{active();down=true;e.target.setPointerCapture(e.pointerId)}
 $('.key').onlostpointercapture=()=>down=false
 function render(){ $('pre').textContent='MEMORY '+k+'%\n'+'▓'.repeat(k/4)+'\n'+Array.from({length:k/5},(_,i)=>'0x'+(i*1359).toString(16).padStart(4,0)+' // '+Math.random().toString(36).slice(2)).join('\n');$('b').style.clipPath='inset(0 0 '+(100-k)+'% 0)'}
 render();setInterval(()=>{if(down?k>0:k<100){k+=down?-2:1;render()}},50);break}
case 9:
 scene('<div></div><h2>Elsewhere</h2><em>I　/　岸</em>')
 m.onclick=()=>{active();$('em').textContent=m.classList.toggle('other')?'II　/　彼岸':'I　/　岸'}
 break
case 10:
 scene('<div><i></i></div><h2>NOCTURNE</h2><output>00 : 00</output>')
 drag(m,(x,y)=>{let a=(Math.atan2(y-innerHeight*.5,x-innerWidth*.5)*180/Math.PI+450)%360; $('i').style.transform='rotate('+a+'deg)';$('div').style.filter='brightness('+(.65+a/300)+')';$('output').value=String(Math.floor(a/30)).padStart(2,0)+' : '+String(Math.floor(a%30*2)).padStart(2,0)})
 break
case 11:{
 const msgs=['还醒着吗？','我在梦里捡到了一只耳机。','里面放着明天的天气预报。','说是……粉色的雨！','晚安，明天见 ♡'];let k=0
 scene('<div></div><b>ねむい！</b><label>★ NIGHT CALL　//　01</label><button class="key">'+msgs[0]+'　▼</button>')
 $('button').onclick=()=>{active();k=(k+1)%msgs.length;$('button').textContent=msgs[k]+'　▼';$('label').textContent='★ NIGHT CALL　//　0'+(k+1);$('div').style.transform='scale('+(1+k*.08)+') rotate('+k*2+'deg)'}
 break}
case 12:{
 scene('<canvas></canvas><b>潮 忆 谱</b><label>T I D A L　 S C R I P T</label>')
 const c=$('canvas'),g=c.getContext('2d'),knots=[]
 function size(){c.width=innerWidth;c.height=innerHeight}
 size();onresize=size
 let start
 m.addEventListener('pointerdown',()=>start=performance.now())
 drag(m,(x,y)=>{knots.push({x,y,t:performance.now(),l:Math.min(240,50+(performance.now()-start)/8)});if(knots.length>48)knots.shift()})
 let held=false;m.addEventListener('pointerdown',()=>held=true);m.addEventListener('lostpointercapture',()=>held=false)
 setInterval(()=>{
 let now=performance.now();g.clearRect(0,0,c.width,c.height)
 if(held&&knots.length){let a=knots.at(-1);a.l=Math.min(260,a.l+4);a.t=now}
 while(knots.length&&now-knots[0].t>8000)knots.shift()
 for(let {x,y,l,t} of [...knots,{x:c.width*.52,y:c.height*.42,l:c.height*.36,t:now-1000}]){
 for(let j=-12;j<=12;j++){
 let p=(now-t)/(5400+j*180);if(p>1)continue
 let w=Math.sin(now/900+j*.18)*l*.26
 g.strokeStyle='rgba(134,255,223,'+(1-p)*.43+')';g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+j*l*.09,y+l*.32,x-w,y+l*.65,x+j*l*.03+w,y+l*(1-p*.33));g.stroke()
 }}
 },40)
}}
