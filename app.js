/* Butt Movers mobile app - 13 screens, vanilla JS. Data stays in localStorage. */
const $=s=>document.querySelector(s);
const e=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const CITIES={};"Abbottabad:34.15,73.21;Ahmadpur East:29.14,71.26;Attock:33.77,72.36;Badin:24.66,68.84;Bahawalnagar:29.99,73.25;Bahawalpur:29.40,71.68;Bannu:32.99,70.60;Burewala:30.16,72.65;Chakwal:32.93,72.86;Chiniot:31.72,72.98;Chishtian:29.80,72.86;Chitral:35.85,71.79;Dadu:26.73,67.78;DG Khan:30.05,70.64;DI Khan:31.83,70.90;Faisalabad:31.42,73.08;Ghotki:28.00,69.32;Gilgit:35.92,74.31;Gojra:31.15,72.69;Gujranwala:32.16,74.19;Gujrat:32.57,74.08;Gwadar:25.12,62.32;Hafizabad:32.07,73.69;Haripur:33.99,72.93;Hassan Abdal:33.82,72.69;Hunza:36.32,74.65;Hyderabad:25.39,68.37;Islamabad:33.68,73.05;Jacobabad:28.28,68.44;Jauharabad:32.28,72.28;Jhang:31.27,72.32;Jhelum:32.93,73.73;Kamalia:30.73,72.65;Karachi:24.86,67.01;Kasur:31.12,74.45;Khairpur:27.53,68.76;Khanewal:30.30,71.93;Khushab:32.30,72.35;Khuzdar:27.81,66.61;Kohat:33.59,71.44;Kot Addu:30.47,70.97;Lahore:31.52,74.36;Larkana:27.56,68.21;Layyah:30.96,70.94;Lodhran:29.54,71.63;Mandi Bahauddin:32.58,73.49;Mansehra:34.33,73.20;Mardan:34.20,72.04;Mianwali:32.58,71.54;Mingora:34.78,72.36;Mirpur Khas:25.53,69.01;Multan:30.20,71.47;Murree:33.91,73.39;Muzaffarabad:34.37,73.47;Muzaffargarh:30.07,71.19;Nawabshah:26.25,68.40;Nowshera:34.02,71.98;Okara:30.81,73.45;Pakpattan:30.34,73.39;Peshawar:34.01,71.52;Quetta:30.18,66.99;Rahim Yar Khan:28.42,70.30;Rawalpindi:33.60,73.04;Sadiqabad:28.31,70.13;Sahiwal:30.67,73.11;Sargodha:32.08,72.67;Sheikhupura:31.71,73.98;Shikarpur:27.96,68.64;Sialkot:32.49,74.53;Sibi:29.54,67.88;Skardu:35.30,75.63;Sukkur:27.70,68.86;Swabi:34.12,72.47;Taxila:33.74,72.79;Thatta:24.75,67.92;Toba Tek Singh:30.97,72.48;Vehari:30.04,72.35;Wah Cantt:33.77,72.75;Zhob:31.34,69.45".split(';').forEach(t=>{const[n,c]=t.split(':');CITIES[n]=c.split(',').map(Number)});
const PIC={Lahore:'Badshahi_Mosque',Karachi:'Mazar-e-Quaid',Islamabad:'Faisal_Mosque',Multan:'Shrine_of_Shah_Rukn-e-Alam',Peshawar:'Bala_Hissar,_Peshawar',Quetta:'Hanna_Lake',Hunza:'Hunza_Valley',Mingora:'Swat_Valley',Bahawalpur:'Noor_Mahal',Sukkur:'Lansdowne_Bridge',Hyderabad:'Hyderabad,_Sindh',Faisalabad:'Faisalabad_Clock_Tower'};
const DEALS=[['Lahore','Karachi'],['Islamabad','Lahore'],['Multan','Lahore'],['Lahore','Faisalabad'],['Rawalpindi','Multan'],['Karachi','Hyderabad'],['Lahore','Peshawar'],['Islamabad','Peshawar'],['Multan','Karachi'],['Rawalpindi','Murree'],['Lahore','Sialkot'],['Islamabad','Quetta'],['Lahore','Bahawalpur'],['Karachi','Sukkur'],['Islamabad','Mingora'],['Lahore','Gujranwala']];
const fare=(a,b,c)=>Math.max(450,Math.round(dist(a,b)*(c==='Business'?6.9:5.4)/10)*10);
const NAMES=Object.keys(CITIES).sort();
const dist=(a,b)=>{const r=x=>x*Math.PI/180,[p,q]=CITIES[a],[s,t]=CITIES[b];const d=Math.sin(r(s-p)/2)**2+Math.cos(r(p))*Math.cos(r(s))*Math.sin(r(t-q)/2)**2;return Math.max(40,Math.round(12742*Math.asin(Math.sqrt(d))*1.28))};
const VEH=[{n:'Luxury Coach',seats:40,m:1},{n:'Coaster',seats:28,m:.85},{n:'Hiace',seats:14,m:.75}];
const TIMES=['07:00','11:30','16:00','22:00'];
const PAY=[
  ['JazzCash','https://upload.wikimedia.org/wikipedia/commons/4/41/JazzCash_logo_%282025%29.png','wallet'],
  ['Easypaisa','https://upload.wikimedia.org/wikipedia/commons/9/9c/Easypaisa_Digital_Bank_logo.png','wallet'],
  ['Card (demo)','💳','other'],
  ['Pay at terminal','🚌','other']
];
const payMark=p=>p[2]==='wallet'
  ? `<img class="paylogo ${p[0]==='JazzCash'?'jazzlogo':'easylogo'}" src="${p[1]}" alt="${p[0]} logo">`
  : `<span class="payemoji" aria-hidden="true">${p[1]}</span>`;
const money=n=>'PKR '+Number(n).toLocaleString('en-PK');
const day=d=>new Date(d+'T00:00').toDateString();
const tomorrow=()=>new Date(Date.now()+864e5).toISOString().slice(0,10);
const todayStr=()=>new Date().toISOString().slice(0,10);

let S={user:null,users:[{name:'Rabbia',email:'demo@gmail.com',pw:'Demo@1234'}],recent:[],saved:null,lastEmail:'',lastPay:'JazzCash',bookings:[],q:{from:'Lahore',to:'Islamabad',date:tomorrow(),cls:'Economy',pax:1},hist:[],screen:'welcome',trip:null,sel:[],pax:[],pay:'JazzCash',specialPay:'JazzCash',last:null,next:null,sent:false};
try{const o=JSON.parse(localStorage.getItem('bm_app')||'{}');['user','users','bookings','recent','saved','lastEmail','lastPay'].forEach(k=>{if(o[k])S[k]=o[k]});if(S.user)S.screen='home'}catch{}
S.users.forEach(u=>{if(u.email==='demo@buttmovers.pk')u.email='demo@gmail.com';if(u.email==='demo@gmail.com')u.pw='Demo@1234'});S.pay=S.lastPay;
const save=()=>{try{localStorage.setItem('bm_app',JSON.stringify({user:S.user,users:S.users,bookings:S.bookings,recent:S.recent,saved:S.saved,lastEmail:S.lastEmail,lastPay:S.lastPay}))}catch{}};

function trips(){const{from,to,date,cls}=S.q,d=dist(from,to);return TIMES.map((t,i)=>{const v=VEH[(i+from.length)%3],id=[from,to,date,t].join('|');let h=0;for(const c of id)h=(h*31+c.charCodeAt(0))%997;const taken=[];for(let n=1;n<=v.seats;n++)if((n*7+h)%5===0)taken.push(n);return{id,from,to,date,time:t,cls,veh:v.n,total:v.seats,taken,price:Math.max(450,Math.round(d*(cls==='Business'?6.9:5.4)*v.m/10)*10),hrs:(d/65).toFixed(1),km:d}})}

const TABS=[
 ['home','<svg viewBox="0 0 24 24" focusable="false" aria-hidden="true"><path d="M3.5 10.5 12 3.5l8.5 7v10h-6v-6h-5v6h-6z"/></svg>','Home'],
 ['routes','<svg viewBox="0 0 24 24" focusable="false" aria-hidden="true"><path d="M4 7h15m0 0-4-4m4 4-4 4M20 17H5m0 0 4-4m-4 4 4 4"/></svg>','Routes'],
 ['bookings','<svg viewBox="0 0 24 24" focusable="false" aria-hidden="true"><path d="M4 4h16v16H4zM8 8h8M8 12h8M8 16h8"/></svg>','Bookings'],
 ['special','<svg viewBox="0 0 24 24" focusable="false" aria-hidden="true"><path d="M5 5h14v14H5zM8 8h8v8H8z"/></svg>','Special'],
 ['profile','<svg viewBox="0 0 24 24" focusable="false" aria-hidden="true"><circle cx="12" cy="8" r="3.5"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/></svg>','Profile']
];
const TITLE={home:'Butt Movers',results:'Available buses',seats:'Choose seats',passenger:'Passenger details',payment:'Payment',confirm:'Booking confirmed',routes:'Routes & cities',bookings:'My bookings',special:'Special booking',profile:'Profile'};
const BARE=['welcome','login','signup'];

function render(keep){
  const s=S.screen,chrome=!BARE.includes(s),isTab=TABS.some(t=>t[0]===s),y=$('#view').scrollTop;
  $('#top').className=chrome?'':'hide';$('#tabs').className=chrome?'':'hide';$('#view').className=chrome?'':'flush';
  $('#top').innerHTML=(s==='home'?'<img class="lg" src="butt-movers-logo.png" alt="">':s==='confirm'?'':'<button class="iconbtn" aria-label="Go back" onclick="back()">←</button>')+'<h1>'+TITLE[s]+'</h1>'+(['seats','passenger','payment'].includes(s)?'<button class="link" onclick="cancelFlow()">✕ Cancel</button>':'');
  const on=isTab?s:'home';
  $('#tabs').innerHTML=TABS.map(t=>`<button class="${t[0]===on?'on':''}" onclick="tab('${t[0]}')" ${t[0]===on?'aria-current="page"':''}><span>${t[1]}</span>${t[2]}</button>`).join('');
  $('#view').innerHTML=VIEWS[s]();
  $('#view').scrollTop=keep?y:0;pics();
}
const PC={};
async function cityPic(c){if(c in PC)return PC[c];for(const t of [...new Set([PIC[c],c].filter(Boolean))]){try{const r=await fetch('https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*&prop=pageimages&piprop=thumbnail&pithumbsize=500&redirects=1&titles='+encodeURIComponent(t));const p=Object.values((await r.json()).query.pages)[0];if(p.thumbnail)return PC[c]=p.thumbnail.source}catch{}}return PC[c]=''}
const IO=typeof IntersectionObserver!=='undefined'?new IntersectionObserver(es=>es.forEach(async x=>{if(!x.isIntersecting)return;IO.unobserve(x.target);const el=x.target,u=await cityPic(el.dataset.city);if(u)el.style.backgroundImage=el.classList.contains('th')?`url(${u})`:`linear-gradient(180deg,#0b225533 5%,#0b2255ee 92%),url(${u})`}),{rootMargin:'300px'}):null;
function pics(root=document){if(IO)root.querySelectorAll('[data-city]').forEach(el=>IO.observe(el))}
function go(s){S.hist.push(S.screen);S.screen=s;render()}
function back(){S.screen=S.hist.pop()||'home';render()}
function tab(t){if((t==='bookings')&&!S.user){S.next=t;toast('Sign in to see your bookings');return go('login')}S.hist=[];S.screen=t;S.sent=false;render()}
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(toast.id);toast.id=setTimeout(()=>t.classList.remove('show'),2600)}
function fail(id,msg){const el=$('#'+id);if(el)el.textContent=msg;const i=$('#'+id.replace('e_',''));if(i){i.classList.add('bad');i.setAttribute('aria-invalid','true')}}
function clearErr(){document.querySelectorAll('.err').forEach(x=>x.textContent='');document.querySelectorAll('input.bad').forEach(x=>x.classList.remove('bad'))}
const validGmail=email=>{const v=(email||'').trim().toLowerCase(),local=v.split('@')[0];return /^[a-z0-9](?:[a-z0-9._%+-]*[a-z0-9])?@gmail\.com$/.test(v)&&!local.includes('..')};
const phoneDigits=id=>{const el=$('#'+id);if(el)el.value=el.value.replace(/\D/g,'').slice(0,11)};
const field=(id,label,type='text',ph='',val='',ex='')=>`<label for="${id}">${label}</label>${type==='password'?`<div class="pw"><input id="${id}" type="password" placeholder="${ph}" ${ex}><button type="button" class="eye" aria-label="Show or hide password" onclick="tglPw('${id}',this)">Show</button></div>`:`<input id="${id}" type="${type}" placeholder="${ph}" value="${e(val)}" ${ex}>`}<div class="err" id="e_${id}" role="alert"></div>`;

/* ---- auth ---- */
const RULES=[['At least 8 characters',p=>p.length>=8],['One capital letter (A-Z)',p=>/[A-Z]/.test(p)],['One number (0-9)',p=>/\d/.test(p)],['One special character like @ # $ ! %',p=>/[^A-Za-z0-9]/.test(p)]];
function tglPw(id,b){const i=$('#'+id);i.type=i.type==='password'?'text':'password';b.textContent=i.type==='password'?'Show':'Hide'}
function pwLive(v){document.querySelectorAll('.rules li').forEach((li,i)=>li.classList.toggle('met',RULES[i][1](v)))}
function loggedIn(u){S.user={name:u.name,email:u.email};S.lastEmail=u.email;save();toast('Welcome, '+u.name);const n=S.next||'home';S.next=null;S.hist=[];S.screen=n;render()}
function doLogin(ev){ev.preventDefault();clearErr();const em=$('#em').value.trim().toLowerCase(),pw=$('#pw').value;let ok=true;
  if(!validGmail(em)){fail('e_em','Enter a valid Gmail address, like name@gmail.com');ok=false}
  if(!pw){fail('e_pw','Enter your password');ok=false}
  if(!ok)return false;
  const u=S.users.find(u=>u.email===em&&u.pw===pw);
  if(!u){fail('e_pw','Email or password is wrong. Check them or create an account.');return false}
  loggedIn(u);return false}
function demo(){$('#em').value='demo@gmail.com';$('#pw').value='Demo@1234';$('#lf').requestSubmit()}
function doSignup(ev){ev.preventDefault();clearErr();const n=$('#nm').value.trim(),em=$('#em').value.trim().toLowerCase(),pw=$('#pw').value,c=$('#cp').value;let ok=true;
  if(n.length<2){fail('e_nm','Enter your full name');ok=false}
  if(!validGmail(em)){fail('e_em','Enter a valid Gmail address, like name@gmail.com');ok=false}
  else if(S.users.some(u=>u.email===em)){fail('e_em','This email already has an account. Sign in instead.');ok=false}
  if(RULES.some(r=>!r[1](pw))){fail('e_pw','Your password does not meet all the rules below.');ok=false}
  if(c!==pw){fail('e_cp','Passwords do not match');ok=false}
  if(!ok)return false;
  const u={name:n,email:em,pw};S.users.push(u);loggedIn(u);return false}
function signOut(){S.user=null;S.hist=[];S.screen='welcome';save();render();toast('You have signed out')}
function guest(){S.hist=[];S.screen='home';render()}

/* ---- search & booking ---- */
function swap(){[S.q.from,S.q.to]=[S.q.to,S.q.from];render(true)}
function setCls(c){S.q.cls=c;render(true)}
function paxN(d){S.q.pax=Math.min(6,Math.max(1,S.q.pax+d));render(true)}
function search(){const q=S.q;if(q.from===q.to)return void($('#eh').textContent='Choose two different cities.');
  if(!q.date||q.date<todayStr())return void($('#eh').textContent='Pick today or a later date.');S.recent=[{from:q.from,to:q.to},...S.recent.filter(r=>!(r.from===q.from&&r.to===q.to))].slice(0,3);save();go('results')}
function quick(a,b){S.q.from=a;S.q.to=b;go('results')}
function pick(i){const t=trips()[i];S.trip=t;S.sel=[];if(!S.user){S.next='seats';toast('Sign in to choose your seats');return go('login')}go('seats')}
function tog(n){const t=S.trip;if(t.taken.includes(n))return;const i=S.sel.indexOf(n);
  if(i>-1)S.sel.splice(i,1);else if(S.sel.length>=S.q.pax)return toast(`You are booking ${S.q.pax} seat${S.q.pax>1?'s':''}. Deselect one first.`);else S.sel.push(n);render(true)}
const total=()=>S.trip.price*S.q.pax;
function toPassenger(){if(S.sel.length!==S.q.pax)return toast('Select '+S.q.pax+' seat(s) to continue');go('passenger')}
function toPayment(ev){ev.preventDefault();clearErr();let ok=true;const names=S.sel.map((_,i)=>$('#p'+i).value.trim());
  names.forEach((n,i)=>{if(n.length<2){fail('e_p'+i,'Enter the passenger name');ok=false}});
  const ph=$('#ph').value.replace(/[\s-]/g,'');if(!/^\d{11}$/.test(ph)){fail('e_ph','Phone number must contain exactly 11 digits.');ok=false}
  if(!ok)return false;S.pax=names;S.phone=ph;go('payment');return false}
function pay(){const b={id:'BM'+Math.floor(100000+Math.random()*900000),from:S.trip.from,to:S.trip.to,date:S.trip.date,time:S.trip.time,veh:S.trip.veh,cls:S.trip.cls,seats:[...S.sel].sort((a,b)=>a-b),pax:S.pax,total:total(),pay:S.pay,status:'Confirmed'};
  S.bookings.unshift(b);S.last=b;S.saved={name:S.pax[0],phone:S.phone};S.lastPay=S.pay;save();S.hist=[];S.screen='confirm';render()}
function cancel(id){if(!confirm('Cancel booking '+id+'? This cannot be undone.'))return;const b=S.bookings.find(b=>b.id===id);if(b)b.status='Cancelled';save();render(true);toast('Booking '+id+' cancelled')}
function filt(v){$('#cl').innerHTML=cityList(v);pics($('#cl'))}
function useCity(c){S.q.from=c;S.hist=[];S.screen='home';render();toast('Departure set to '+c)}
const SP_CAP={coach:40,coaster:28,hiace:14};
const SP_RATE={coach:260,coaster:150,hiace:95};
function spCapacity(){
  const v=$('#vt'),n=$('#sn'),hint=$('#spCapHint');
  if(!v||!n)return;
  const cap=SP_CAP[v.value]||28;
  n.max=String(cap);
  if(Number(n.value)>cap)n.value=String(cap);
  if(hint)hint.textContent=v.selectedOptions[0].text.split('(')[0].trim()+': maximum '+cap+' passengers.';
}
function estimateSpecial(ev){
  ev.preventDefault();clearErr();
  const name=$('#spName').value.trim(),a=$('#sp').value.trim(),b=$('#sd').value.trim(),
    date=$('#sdt').value,v=$('#vt').value,n=Number($('#sn').value),
    ph=$('#sph').value.trim(),ret=$('#spReturn').checked,cap=SP_CAP[v]||28;
  let ok=true;
  if(name.length<2){fail('e_spName','Enter your full name');ok=false}
  if(a.length<2){fail('e_sp','Enter the pickup city');ok=false}
  if(b.length<2||a.toLowerCase()===b.toLowerCase()){fail('e_sd','Enter a different destination city');ok=false}
  if(!date||date<todayStr()){fail('e_sdt','Pick today or a later date');ok=false}
  if(!Number.isInteger(n)||n<1||n>cap){fail('e_sn','This vehicle allows 1 to '+cap+' passengers.');ok=false}
  if(!/^\d{11}$/.test(ph)){fail('e_sph','Phone number must contain exactly 11 digits.');ok=false}
  if(!ok)return false;
  const from=Object.keys(CITIES).find(c=>c.toLowerCase()===a.toLowerCase())||a;
  const to=Object.keys(CITIES).find(c=>c.toLowerCase()===b.toLowerCase())||b;
  const kmVal=(CITIES[from]&&CITIES[to])?dist(from,to):350;
  const distance=kmVal*(ret?2:1),quote=Math.round(distance*SP_RATE[v]/100)*100;
  S.specialQuote={name,from,to,date,v,n,ph,ret,quote,distance,cap};
  S.sent=true;render();return false;
}
function confirmSpecial(){
  const q=S.specialQuote;
  if(!q)return toast('Please calculate an estimate first.');
  if(!Number.isInteger(q.n)||q.n<1||q.n>q.cap)return toast('Passenger count exceeds this vehicle capacity.');
  const b={id:'BM'+Date.now().toString().slice(-8),special:true,from:q.from,to:q.to,date:q.date,
    time:'Special booking',veh:({coach:'Luxury Coach',coaster:'Coaster',hiace:'Hiace'})[q.v],
    vehicleKey:q.v,cls:'Special',seats:[],pax:[q.name],passengers:q.n,phone:q.ph,
    total:q.quote,pay:S.specialPay||'JazzCash',status:'Confirmed',ret:q.ret?'Return trip':'',
    capacity:q.cap};
  S.bookings.unshift(b);S.last=b;S.saved={name:q.name,phone:q.ph};save();
  S.hist=[];S.screen='confirm';render();
}
function doSpecial(ev){return estimateSpecial(ev)}
function cancel(id){if(!confirm('Cancel booking '+id+'? This cannot be undone.'))return;const b=S.bookings.find(b=>b.id===id);if(b)b.status='Cancelled';save();render(true);toast('Booking '+id+' cancelled')}
function filt(v){$('#cl').innerHTML=cityList(v);pics($('#cl'))}
function useCity(c){S.q.from=c;S.hist=[];S.screen='home';render();toast('Departure set to '+c)}


/* ---- views ---- */
const cityOpts=v=>NAMES.map(c=>`<option ${c===v?'selected':''}>${c}</option>`).join('');
function cityList(q=''){const l=NAMES.filter(c=>c.toLowerCase().includes(q.trim().toLowerCase()));
  return l.length?l.map(c=>`<button class="opt" onclick="useCity('${c}')"><i class="th" data-city="${c}"></i><div style="flex:1"><b>${c}</b><div style="font-size:13px;color:var(--mut)">${dist(c,c==='Lahore'?'Islamabad':'Lahore')} km to ${c==='Lahore'?'Islamabad':'Lahore'}</div></div>›</button>`).join(''):'<div class="empty">No city matches “'+e(q)+'”. Try another name.</div>'}
const VIEWS={
welcome:()=>`<div class="hero"><img src="butt-movers-logo.png" alt="Butt Movers logo"><h2>Travel smart,<br><em>travel better</em></h2><p>Book intercity coaches, Coasters and Hiace across Pakistan. Pick your route and choose your seat.</p><button class="btn green" onclick="go('login')">Sign in</button><button class="btn line" style="color:#fff;border-color:#fff;background:none" onclick="go('signup')">Create account</button><button class="link" style="color:#fff;width:100%" onclick="guest()">Continue as guest</button></div>`,
login:()=>`<div class="pad"><button class="link" style="padding-left:0" onclick="back()">← Back</button><h2>Welcome back</h2><p class="sub">Sign in to book and manage your trips.</p><form id="lf" onsubmit="return doLogin(event)" novalidate>${field('em','Email','email','name@gmail.com',S.lastEmail)}${field('pw','Password','password','Your password')}<button class="btn">Sign in</button></form><div class="hintbox"><b>Demo account</b><br>demo@gmail.com · Demo@1234</div><button class="btn line" onclick="demo()">Fill demo account</button><p class="empty">New here? <button class="link" onclick="S.screen='signup';render()">Create account</button></p></div>`,
signup:()=>`<div class="pad"><button class="link" style="padding-left:0" onclick="back()">← Back</button><h2>Create account</h2><p class="sub">It takes a minute. Your details stay on this device.</p><form onsubmit="return doSignup(event)" novalidate>${field('nm','Full name','text','Your name')}${field('em','Email','email','name@gmail.com')}${field('pw','Password','password','Create a password','','oninput="pwLive(this.value)"')}<ul class="rules" aria-label="Password rules">${RULES.map(r=>`<li>${r[0]}</li>`).join('')}</ul>${field('cp','Confirm password','password','Type it again')}<button class="btn">Create account</button></form><p class="empty">Already registered? <button class="link" onclick="S.screen='login';render()">Sign in</button></p></div>`,
home:()=>{const q=S.q;return`<div class="homehero"><small>Assalam o Alaikum</small><h2>${S.user?'Hi, '+e(S.user.name.split(' ')[0]):'Where to?'}</h2><p>Where are you travelling today?</p></div>
<div class="card sc"><div class="row"><div><label for="from">From</label><select id="from" onchange="S.q.from=this.value">${cityOpts(q.from)}</select></div><button class="swap" aria-label="Swap cities" onclick="swap()">⇅</button><div><label for="to">To</label><select id="to" onchange="S.q.to=this.value">${cityOpts(q.to)}</select></div></div>
<label for="date">Date</label><input id="date" type="date" min="${todayStr()}" value="${q.date}" onchange="S.q.date=this.value">
<label>Class</label><div class="seg">${['Economy','Business'].map(c=>`<button class="${q.cls===c?'on':''}" onclick="setCls('${c}')">${c}</button>`).join('')}</div>
<label>Passengers</label><div class="stepper"><button aria-label="Fewer passengers" onclick="paxN(-1)">−</button><b>${q.pax}</b><button aria-label="More passengers" onclick="paxN(1)">+</button></div>
<div class="err" id="eh" role="alert"></div><button class="btn" onclick="search()">Search buses</button></div>
${S.recent.length?`<div class="recent"><small>Recent searches</small>${S.recent.map(r=>`<button class="chip" onclick="quick('${r.from}','${r.to}')">🕘 ${r.from} → ${r.to}</button>`).join('')}</div>`:''}<h3 class="sec">Popular routes</h3><div class="dgrid">${DEALS.map(([a,b])=>`<button class="route dl" data-city="${b}" onclick="quick('${a}','${b}')"><b>${a} → ${b}</b><small>${dist(a,b)} km</small><small>Business ${money(fare(a,b,'Business'))}</small><small>Economy ${money(fare(a,b,'Economy'))}</small></button>`).join('')}</div>`},
results:()=>{const q=S.q,l=trips();return`<div class="card" style="background:var(--b2);color:#fff"><b>${q.from} → ${q.to}</b><div style="font-size:14px;color:#d4e2ff">${day(q.date)} · ${q.cls} · ${q.pax} passenger${q.pax>1?'s':''}</div></div>`+l.map((t,i)=>{const left=t.total-t.taken.length,ok=left>=q.pax;return`<button class="card trip" ${ok?'':'disabled style="opacity:.55;cursor:not-allowed"'} onclick="pick(${i})"><img class="vimg" src="${t.veh==='Hiace'?'butt-movers-hiace':'butt-movers-coach'}.webp" alt="${t.veh}"><div><div class="t">${t.time}</div><div style="font-size:14px;color:var(--mut)">${t.veh} · ${t.hrs} h · ${t.km} km</div><span class="tag ${left<6?'warn':''}">${ok?left+' seats left':'Not enough seats'}</span></div><div style="text-align:right"><div class="price">${money(t.price)}</div><div style="font-size:13px;color:var(--mut)">per seat</div></div></button>`}).join('')},
seats:()=>{const t=S.trip;let g='';for(let i=1;i<=t.total;i+=4){const b=n=>n>t.total?'<div></div>':`<button class="seat ${t.taken.includes(n)?'taken':''} ${S.sel.includes(n)?'sel':''}" ${t.taken.includes(n)?'disabled':''} aria-pressed="${S.sel.includes(n)}" aria-label="Seat ${n}${t.taken.includes(n)?', taken':''}" onclick="tog(${n})">${n}</button>`;g+=b(i)+b(i+1)+'<div></div>'+b(i+2)+b(i+3)}
return`<p class="sub"><b>${t.from} → ${t.to}</b> · ${t.time} · ${t.veh}<br>Select ${S.q.pax} seat${S.q.pax>1?'s':''}.</p><div class="legend"><span><i></i>Free</span><span><i style="background:var(--g);border-color:var(--g)"></i>Yours</span><span><i style="background:#cbd5e6;border-color:#cbd5e6"></i>Taken</span></div><div class="front"><span>🛞 Driver</span><span>Front</span></div><div class="seats">${g}</div>
<div class="sticky"><div class="row"><div><b>${S.sel.length}/${S.q.pax} seats</b><div class="price">${money(total())}</div></div><button class="btn line small" onclick="back()">Back</button><button class="btn small" ${S.sel.length===S.q.pax?'':'disabled'} onclick="toPassenger()">Continue</button></div></div>`},
passenger:()=>`<p class="sub">Seats ${[...S.sel].sort((a,b)=>a-b).join(', ')} · ${S.trip.from} → ${S.trip.to}, ${S.trip.time}${S.saved?'<br>We filled in your details from your last booking. Change them if needed.':''}</p><form onsubmit="return toPayment(event)" novalidate><div class="card">${S.sel.map((n,i)=>field('p'+i,'Passenger '+(i+1)+' name (seat '+n+')','text','Full name',S.pax[i]||(i===0&&S.saved?S.saved.name:''))).join('')}${field('ph','Mobile number','tel','03001234567',S.phone||(S.saved?S.saved.phone:''))}</div><button class="btn">Continue to payment</button><button type="button" class="btn line" onclick="back()">Back</button><button type="button" class="link" style="width:100%" onclick="cancelFlow()">Cancel booking</button></form>`,
payment:()=>`<div class="card"><div class="kv"><span>Route</span><b>${S.trip.from} → ${S.trip.to}</b></div><div class="kv"><span>Departure</span><b>${day(S.trip.date)}, ${S.trip.time}</b></div><div class="kv"><span>Seats</span><b>${[...S.sel].sort((a,b)=>a-b).join(', ')}</b></div><div class="kv" style="border:0"><span>Total</span><b class="price">${money(total())}</b></div></div><h3 style="margin-bottom:8px">Pay with</h3>${PAY.map(p=>`<button class="opt payopt ${S.pay===p[0]?'on':''}" role="radio" aria-checked="${S.pay===p[0]}" onclick="S.pay='${p[0]}';render(true)">${payMark(p)}<b>${p[0]}</b>${S.lastPay===p[0]&&S.bookings.length?'<span class="lastused">Last used</span>':''}${S.pay===p[0]?'<span class="payselected">✓ Selected</span>':''}</button>`).join('')}<p class="sub" style="font-size:14px">This is a demo. No real payment is made.</p><button class="btn green" onclick="pay()">Pay ${money(total())}</button><button class="btn line" onclick="back()">Back</button><button class="link" style="width:100%" onclick="cancelFlow()">Cancel booking</button>`,
confirm:()=>{const b=S.last;return`<div class="ticket"><div class="h"><div class="ok">✓</div><h2 style="margin:0">${b.special?'Vehicle booked':'Booking confirmed'}</h2><div>Booking ID ${e(b.id)}</div></div><div class="b"><div class="kv"><span>Status</span><b>Confirmed — demo booking saved</b></div><div class="kv"><span>Route</span><b>${e(b.from)} → ${e(b.to)}</b></div><div class="kv"><span>Date</span><b>${day(b.date)}</b></div><div class="kv"><span>${b.special?'Booking type':'Departure'}</span><b>${b.special?'Special booking':e(b.time)}</b></div><div class="kv"><span>Vehicle</span><b>${e(b.veh)}${b.special?' (maximum '+b.capacity+')':' · '+e(b.cls)}</b></div>${b.special?`<div class="kv"><span>Passengers</span><b>${b.passengers}</b></div><div class="kv"><span>Contact</span><b>${e(b.phone)}</b></div><div class="kv"><span>Payment method</span><b>${e(b.pay)} (demo)</b></div><div class="kv"><span>Trip</span><b>${b.ret?'Return':'One way'}</b></div>`:`<div class="kv"><span>Seats</span><b>${b.seats.join(', ')}</b></div><div class="kv"><span>Passengers</span><b>${b.pax.map(e).join(', ')}</b></div><div class="kv"><span>Paid with</span><b>${e(b.pay)}</b></div>`}<div class="kv" style="border:0"><span>${b.special?'Estimated quote':'Total'}</span><b class="price">${money(b.total)}</b></div></div></div><button class="btn" onclick="tab('bookings')">View my bookings</button><button class="btn line" onclick="tab('home')">Back to home</button>`},
bookings:()=>S.bookings.length?S.bookings.map(b=>`<div class="card"><div class="row"><b>${e(b.from)} → ${e(b.to)}</b><span class="tag ${b.status==='Cancelled'?'warn':''}" style="flex:0 0 auto">${e(b.status)}</span></div><div style="font-size:14px;color:var(--mut);margin:4px 0 10px">${day(b.date)} · ${e(b.veh)} · ${b.special?b.passengers+' passengers':'Seats '+b.seats.join(', ')}<br>${e(b.id)} · ${money(b.total)}${b.special?'<br>Special booking · '+(b.ret?'Return trip':'One way'):''}</div>${b.status==='Confirmed'?`<button class="btn line small" onclick="cancel('${b.id}')">Cancel booking</button>`:''}</div>`).join(''):`<div class="empty"><div style="font-size:48px">🎫</div><p>No bookings yet. Search a route to book your first seat.</p><button class="btn small" onclick="tab('home')">Search buses</button></div>`, routes:()=>`<label for="cs" style="margin-top:0">Find a city</label><input id="cs" type="search" placeholder="Type a city name" oninput="filt(this.value)"><p class="sub" style="margin-top:10px">Tap a city to set it as your departure.</p><div id="cl">${cityList()}</div>`,
special:()=>S.sent&&S.specialQuote?`<div class="ticket"><div class="h"><div class="ok">✓</div><h2 style="margin:0;color:#fff">Estimated quote</h2></div><div class="b"><div class="kv"><span>Route</span><b>${e(S.specialQuote.from)} → ${e(S.specialQuote.to)}</b></div><div class="kv"><span>Date</span><b>${day(S.specialQuote.date)}</b></div><div class="kv"><span>Vehicle</span><b>${({coach:'Luxury Coach',coaster:'Coaster',hiace:'Hiace'})[S.specialQuote.v]}</b></div><div class="kv"><span>Passengers</span><b>${S.specialQuote.n} / ${S.specialQuote.cap}</b></div><div class="kv"><span>Trip</span><b>${S.specialQuote.ret?'Return':'One way'}</b></div><div class="kv"><span>Passenger</span><b>${e(S.specialQuote.name)}</b></div><div class="kv" style="border:0"><span>Estimated fare</span><b class="price">${money(S.specialQuote.quote)}</b></div></div></div><h3 style="margin:16px 0 8px">Select payment method</h3>${PAY.filter(p=>p[2]==='wallet').map(p=>`<button class="opt payopt ${S.specialPay===p[0]?'on':''}" role="radio" aria-checked="${S.specialPay===p[0]}" onclick="S.specialPay='${p[0]}';render(true)">${payMark(p)}<b>${p[0]}</b>${S.specialPay===p[0]?'<span class="payselected">✓ Selected</span>':''}</button>`).join('')}<p class="sub" style="font-size:13px">Demo selection only — no money will be deducted.</p><p class="hintbox">This is an estimated demo quote. Your booking is not confirmed until you tap Confirm Booking.</p><button class="btn green" onclick="confirmSpecial()">Confirm Booking</button><button class="btn line" onclick="S.sent=false;S.specialQuote=null;render()">Edit details</button>`:`<p class="sub">Hire a whole vehicle for tours, weddings, events and group travel.</p><form onsubmit="return doSpecial(event)" novalidate><div class="card"><label for="vt">Vehicle</label><select id="vt" onchange="spCapacity()"><option value="coach">Luxury Coach (up to 40)</option><option value="coaster">Coaster (up to 28)</option><option value="hiace">Hiace (up to 14)</option></select>${field('spName','Your name','text','Full name')}<label for="sp">Pick-up city</label><select id="sp" required><option value="">Select pick-up city</option>${NAMES.map(c=>`<option value="${e(c)}">${e(c)}</option>`).join('')}</select><div class="err" id="e_sp" role="alert"></div><label for="sd">Drop-off city</label><select id="sd" required><option value="">Select drop-off city</option>${NAMES.map(c=>`<option value="${e(c)}">${e(c)}</option>`).join('')}</select><div class="err" id="e_sd" role="alert"></div>${field('sdt','Travel date','date','',tomorrow())}${field('sn','Passengers','number','Enter passenger count','','min="1" max="40" step="1"')}<div class="hintbox" id="spCapHint">Luxury Coach: maximum 40 passengers.</div><label class="opt"><input id="spReturn" type="checkbox" style="width:auto;min-height:auto"> Return trip as well</label>${field('sph','Phone number','tel','03XXXXXXXXX')}</div><button class="btn">Get estimate</button><button type="button" class="btn line" onclick="tab('home')">Cancel</button></form>`, profile:()=>`<div class="card row"><div style="flex:0 0 56px;height:56px;border-radius:50%;background:var(--b);color:#fff;display:grid;place-items:center;font-size:26px">${S.user?e(S.user.name[0].toUpperCase()):'👤'}</div><div><b>${S.user?e(S.user.name):'Guest'}</b><div style="font-size:14px;color:var(--mut)">${S.user?e(S.user.email):'Sign in to save your bookings'}</div></div></div>
<div class="card"><h3>About Butt Movers</h3><p class="sub" style="margin:6px 0 0">A student-built intercity bus booking prototype featuring sample routes, vehicles and reservations.</p></div>
<div class="card"><h3>Contact</h3><p class="sub" style="margin:6px 0 0">support@buttmovers.pk<br>0300 0000000 (sample number)</p></div>
${S.user?'<button class="btn line" onclick="signOut()">Sign out</button>':'<button class="btn" onclick="go(\'login\')">Sign in</button>'}`
};
render();
document.addEventListener('input',ev=>{if(['ph','sph'].includes(ev.target.id))phoneDigits(ev.target.id)});
