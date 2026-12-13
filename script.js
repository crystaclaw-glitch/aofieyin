const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
// salju
const cv=$('#snow'),cx=cv.getContext('2d');let W,H,fl=[];
function resz(){const d=devicePixelRatio||1;W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0)}
resz();addEventListener('resize',resz);
for(let i=0;i<(innerWidth<600?60:120);i++)fl.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*2.8+.8,v:Math.random()*.9+.35,s:Math.random()*6});
(function f(){cx.clearRect(0,0,W,H);cx.fillStyle='rgba(255,255,255,.88)';for(const o of fl){o.y+=o.v;o.s+=.015;o.x+=Math.sin(o.s)*.6;if(o.y>H+5){o.y=-5;o.x=Math.random()*W}cx.beginPath();cx.arc(o.x,o.y,o.r,0,7);cx.fill()}requestAnimationFrame(f)})();
// musik: taruh lagu di folder music/ (lagu.mp3), atau ganti src di <audio id="bgm"> pada index.html
const audio=$('#bgm');let mute=false;
function startMusic(){audio.volume=.5;audio.play().then(()=>document.body.classList.add('playing')).catch(()=>{})}
$('#mu').onclick=()=>{mute=!mute;audio.muted=mute;document.body.classList.toggle('mute',mute)};
document.addEventListener('visibilitychange',()=>{if(document.hidden)audio.pause();else if($('#gate').classList.contains('gone')&&!mute)audio.play().catch(()=>{})});
$('#open').onclick=()=>{$('#gate').classList.add('gone');startMusic();document.body.classList.add('in');if(typeof onOpen=='function')onOpen()};
// percikan bintang
function burst(x,y,ch='✦'){for(let k=0;k<9;k++){const s=document.createElement('span');s.className='bt';s.textContent=ch;s.style.left=x+'px';s.style.top=y+'px';const a=Math.random()*6.28,r=40+Math.random()*55;s.style.setProperty('--x',Math.cos(a)*r+'px');s.style.setProperty('--y',Math.sin(a)*r+'px');document.body.append(s);setTimeout(()=>s.remove(),900)}}
const SH=$('#sheet');
function view(n){$$('.v').forEach(v=>v.hidden=v.id!='v-'+n);SH.scrollTop=0;SH.classList.add('on');$('#dim').classList.add('on')}
function shut(){SH.classList.remove('on');$('#dim').classList.remove('on')}
$$('.hs[data-v]').forEach(b=>b.onclick=e=>{burst(e.clientX,e.clientY);view(b.dataset.v)});
$('#dim').onclick=$('#cl').onclick=shut;
// ayam
let st;$('#bird').onclick=e=>{burst(e.clientX,e.clientY,'❤');$('#say').classList.add('on');clearTimeout(st);st=setTimeout(()=>$('#say').classList.remove('on'),2200)};
// ucapan
const WS=["Semoga hatimu hangat sepanjang musim hujan dan dingin ini.","Semoga rezekimu sederas hujan, tapi nggak bikin banjir.","Semoga 2027 jadi tahun yang ramah buat kamu.","Semoga tiap capekmu ada hasilnya.","Semoga kamu selalu punya alasan buat ketawa.","Terima kasih sudah jadi temanku. Beneran."];let wi=Math.floor(Math.random()*WS.length);
$('#pick').onclick=()=>{const c=$('#wc');c.textContent=WS[wi++%WS.length];c.classList.remove('pop');void c.offsetWidth;c.classList.add('pop')};
// memory
const E=['🎄','🎁','⛄','🔔','⭐','🦌'];let first=null,lock=false,mv=0,ok=0;
function mem(){const d=[...E,...E].sort(()=>Math.random()-.5);mv=0;ok=0;first=null;lock=false;
$('#grid').innerHTML=d.map(e=>`<button class="m"><div><span class="a">❄</span><span class="b">${e}</span></div></button>`).join('');
$('#mv').textContent='langkah: 0';$('#win').textContent='';
$$('.m').forEach(b=>b.onclick=()=>{if(lock||b.classList.contains('f'))return;b.classList.add('f');
if(!first){first=b;return}
mv++;$('#mv').textContent='langkah: '+mv;const a=first;
if(a.querySelector('.b').textContent==b.querySelector('.b').textContent){first=null;if(++ok==6)$('#win').textContent=`Cocok semua dalam ${mv} langkah! Merry Christmas, Solasta 🎉`}
else{lock=true;setTimeout(()=>{a.classList.remove('f');b.classList.remove('f');first=null;lock=false},800)}})}
$('#again').onclick=mem;mem();
