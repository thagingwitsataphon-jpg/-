const $=s=>document.querySelector(s),app=$('#app');
const S={score:0,items:{}};
const HOUSES=[
 {id:'khon',name:'บ้านโขน',ico:'👹',reward:['🎭','หน้ากากโขนทองคำ']},
 {id:'proverb',name:'บ้านสุภาษิต',ico:'📖',reward:['📜','ม้วนคัมภีร์ปัญญา']},
 {id:'music',name:'บ้านดนตรีไทย',ico:'🎻',reward:['🔔','ระฆังเสียงทอง']},
 {id:'culture',name:'บ้านวัฒนธรรม',ico:'🏵️',reward:['🏵️','ตราสัญลักษณ์วัฒนธรรมไทย']}];
const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6ec3ff"/><stop offset="1" stop-color="#e6f6ff"/></linearGradient></defs><rect width="300" height="300" fill="url(#g)"/><circle cx="245" cy="45" r="22" fill="#ffe27a"/><rect y="228" width="300" height="72" fill="#6fbf4f"/><path d="M150 18l9 40h-18z" fill="#f6b81a"/><path d="M150 50l18 60h-36z" fill="#e9a20c"/><path d="M150 95l26 70h-52z" fill="#f6b81a"/><rect x="128" y="160" width="44" height="70" fill="#fff1c9"/><path d="M40 230l40-50h140l40 50z" fill="#c8321e"/><rect x="60" y="195" width="180" height="35" fill="#fff8e0"/><rect x="90" y="200" width="22" height="30" fill="#7a3e16"/><rect x="188" y="200" width="22" height="30" fill="#7a3e16"/><path d="M0 250q150 30 300 0v50H0z" fill="#d9b779"/></svg>`;
const IMG='data:image/svg+xml,'+encodeURIComponent(svg);
let clean=[];
function show(h){clean.forEach(f=>f());clean=[];app.innerHTML=h}
function every(f,ms){const i=setInterval(f,ms);clean.push(()=>clearInterval(i))}
function timer(sec,end){let t=sec;const el=$('#t');el.textContent=t;every(()=>{t--;el.textContent=t;if(t<=0)end()},1000);return()=>t}
const shuffle=a=>[...a].sort(()=>Math.random()-.5);
function frame(h,body){return `<div class="bar"><div class="title">${h.ico} ${h.name}</div><div class="timer">⏱ <span id="t"></span></div></div>${body}<div class="reward"><span>${h.reward[0]}</span>ได้รับ ${h.reward[1]}!</div>`}

function title(){show(`<div class="hero">🧒</div><div class="sign"><h1>ภารกิจผจญภัย<br>หมู่บ้านวัฒนธรรมไทย</h1></div><div style="text-align:center"><button class="btn" onclick="map()">▶ เริ่มเกม</button></div>`)}
function map(){
 if(HOUSES.every(h=>S.items[h.id]))return collect();
 const n=HOUSES.filter(h=>S.items[h.id]).length;
 show(`<div class="top"><span>🧒 คะแนนรวม : ${S.score}</span><span>⭐ ${n}/4</span></div>
 <div class="grid">${HOUSES.map(h=>`<button class="house ${S.items[h.id]?'done':''}" onclick="play('${h.id}')"><span class="hi">${h.ico}</span><b>${h.name}</b>${S.items[h.id]?'<i>✔</i>':''}</button>`).join('')}</div>
 <p class="hint">เลือกบ้านเพื่อเริ่มภารกิจ แต่ละบ้านมีเวลา 60 วินาที</p>`)}
function play(id){games[id](HOUSES.find(h=>h.id===id))}
function win(h,left){
 S.items[h.id]=1;const pts=100+left*2;S.score+=pts;
 show(`<div class="panel gold"><div class="big">${h.reward[0]}</div><h2>ได้รับ${h.reward[1]}!</h2><p>+${pts} คะแนน</p><button class="btn" onclick="map()">ต่อไป</button></div>`)}
function lose(h,msg){
 show(`<div class="panel"><div class="big">⏳</div><h2>${msg||'หมดเวลา!'}</h2><button class="btn" onclick="play('${h.id}')">ลองอีกครั้ง</button><button class="btn ghost" onclick="map()">กลับหมู่บ้าน</button></div>`)}

const games={
khon(h){
 const C=[{n:'ทศกัณฐ์',c:'#2e9e5b',e:'👹',q:'ยักษ์หน้าเขียว ราชาแห่งกรุงลงกา'},{n:'อินทรชิต',c:'#9b59d0',e:'👺',q:'ยักษ์หน้าม่วง โอรสของทศกัณฐ์'},{n:'หนุมาน',c:'#f4efe6',e:'🐵',q:'ลิงเผือก ทหารเอกพระราม'}];
 let sel=null,left=3,done=false;
 show(frame(h,`<p class="hint">เลือกหัวโขน แล้วแตะคำใบ้ที่ตรงกับตัวละคร</p>
 <div class="row">${C.map((c,i)=>`<button class="mask" data-i="${i}" style="background:${c.c}">${c.e}<small>${c.n}</small></button>`).join('')}</div>
 <div class="row">${shuffle(C).map(c=>`<button class="slot" data-n="${c.n}">?<small>${c.q}</small></button>`).join('')}</div>`));
 const g=timer(60,()=>lose(h));
 const masks=document.querySelectorAll('.mask');
 masks.forEach(b=>b.onclick=()=>{if(b.disabled)return;masks.forEach(x=>x.classList.remove('sel'));b.classList.add('sel');sel=b});
 document.querySelectorAll('.slot').forEach(b=>b.onclick=()=>{
  if(!sel||b.dataset.done)return;
  if(C[sel.dataset.i].n===b.dataset.n){
   b.dataset.done=1;b.style.background=sel.style.background;b.style.color='#4a2308';b.innerHTML=sel.innerHTML;
   sel.disabled=true;sel.classList.remove('sel');sel=null;
   if(--left===0&&!done){done=true;setTimeout(()=>win(h,g()),500)}
  }else{b.classList.add('shake');setTimeout(()=>b.classList.remove('shake'),400)}});
},
proverb(h){
 const Q=[['รู้จักพอเพียง','ใช้ชีวิตอย่างพอดี พอประมาณ','มีน้ำใจต่อผู้อื่น','ไม่ทำงานหนัก'],
  ['น้ำขึ้นให้รีบตัก','รีบฉวยโอกาสดีที่เข้ามา','เก็บน้ำไว้ใช้ยามแล้ง','ระวังน้ำท่วมบ้าน'],
  ['ล้อมคอกเมื่อวัวหาย','แก้ปัญหาเมื่อสายเกินไป','ดูแลสัตว์เลี้ยงอย่างดี','สร้างรั้วบ้านให้แข็งแรง'],
  ['ผักชีโรยหน้า','ทำดีแต่ภายนอกให้ดูดี','ตกแต่งอาหารให้สวยงาม','ปลูกผักสวนครัว'],
  ['สามัคคีคือพลัง','ร่วมแรงร่วมใจทำให้สำเร็จ','ทำงานคนเดียวดีที่สุด','ออกกำลังกายให้แข็งแรง']];
 let i=0,ok=0;
 show(frame(h,`<div id="qa"></div>`));
 const g=timer(60,()=>lose(h));
 const next=()=>{
  if(i>=Q.length)return ok>=3?win(h,g()):lose(h,`ตอบถูก ${ok}/5 ต้องถูกอย่างน้อย 3 ข้อ`);
  const [p,...o]=Q[i];const L=['ก','ข','ค'];
  $('#qa').innerHTML=`<div class="q">“${p}”<br>หมายถึงข้อใด ? <small>(${i+1}/5)</small></div>`+shuffle(o).map((t,k)=>`<button class="opt" data-c="${t===o[0]?1:0}">${L[k]}. ${t}</button>`).join('');
  document.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{
   document.querySelectorAll('.opt').forEach(x=>{x.onclick=null;if(x.dataset.c==1)x.classList.add('ok')});
   if(b.dataset.c==1)ok++;else b.classList.add('no');
   i++;setTimeout(next,800)});
 };next();
},
music(h){
 let hit=0,cur=-1;
 show(frame(h,`<p class="hint">แตะโน้ตที่เรืองแสงให้ครบ 12 ครั้ง (<b id="c">0</b>/12)</p><div class="row" id="r">${[0,1,2,3].map(()=>`<button class="ring"></button>`).join('')}</div>`));
 const g=timer(60,()=>lose(h));
 const rings=[...document.querySelectorAll('.ring')];
 const off=r=>{r.classList.remove('on');r.textContent=''};
 const light=()=>{rings.forEach(off);cur=Math.floor(Math.random()*4);rings[cur].classList.add('on');rings[cur].textContent=['🎵','🎶','♪','♫'][cur]};
 light();every(light,1000);
 rings.forEach((r,i)=>r.onclick=()=>{if(i!==cur)return;cur=-1;off(r);$('#c').textContent=++hit;if(hit>=12)win(h,g())});
},
culture(h){
 show(frame(h,`<p class="hint">แตะ 2 ชิ้นเพื่อสลับตำแหน่ง ต่อภาพวัดให้สมบูรณ์</p><div id="pz"></div>`));
 const g=timer(60,()=>lose(h));
 let a=[0,1,2,3,4,5,6,7,8],first=null,done=false;
 do{a=shuffle(a)}while(a.every((v,i)=>v===i));
 const draw=()=>{
  const p=$('#pz');p.innerHTML='';
  a.forEach((v,i)=>{
   const d=document.createElement('div');d.className='tile'+(first===i?' sel':'');
   d.style.backgroundImage=`url("${IMG}")`;d.style.backgroundPosition=`${(v%3)*50}% ${Math.floor(v/3)*50}%`;
   d.onclick=()=>{
    if(done)return;
    if(first===null)first=i;else{[a[first],a[i]]=[a[i],a[first]];first=null}
    draw();
    if(a.every((x,j)=>x===j)){done=true;setTimeout(()=>win(h,g()),500)}};
   p.appendChild(d)})};
 draw();
}};

function collect(){show(`<div class="panel"><h2>รวบรวมสมบัติครบทั้ง 4 ชิ้น!</h2><div class="row items">${HOUSES.map(h=>`<div class="item">${h.reward[0]}</div>`).join('<b>+</b>')}</div><button class="btn purple" onclick="finale()">เปิดหีบสมบัติ</button></div>`)}
function finale(){show(`<div class="panel dark"><div class="crown">👑</div><div class="big">🧒🎉</div><h1>ยินดีด้วย!</h1><p>คุณได้พิชิตภารกิจทั้ง 4 บ้าน และรวบรวมสมบัติวัฒนธรรมไทยครบถ้วนแล้ว</p><p><b>คุณคือผู้พิทักษ์มรดกภูมิปัญญาไทย!</b></p><p>คะแนนรวม ${S.score}</p><button class="btn" onclick="reset()">ตกลง</button></div>`)}
function reset(){S.score=0;S.items={};title()}
title();
