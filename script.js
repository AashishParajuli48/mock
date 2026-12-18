const $=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ld=(k,d)=>{try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}};
const sv=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const CATS=['Tech','Design','Business','Language','Music','Wellness'];
const SEED=[
{id:'s1',t:'Python for Absolute Beginners',cat:'Tech',p:0,by:'Maya Rao',e:'🐍',h:6,d:'Write your first programs, from variables to a small working project.',ls:['Set up Python','Variables and types','Loops and decisions','Build a mini project'],r:'Python reads almost like English, which makes it a gentle first language.\nA variable is a name that points to a value. Loops repeat work so you don’t have to.'},
{id:'s2',t:'UI Design Basics',cat:'Design',p:29,by:'Lena Fischer',e:'🎨',h:8,d:'Layout, colour and type, with exercises on real app screens.',ls:['How layouts work','Colour that works','Choosing type','Review a real app'],r:'Good interfaces guide the eye. Start with spacing, then hierarchy, then colour.\nContrast is a tool for attention, not decoration.'},
{id:'s3',t:'Freelancing 101',cat:'Business',p:19,by:'Samir Thapa',e:'💼',h:4,d:'Find clients, set your rate and deliver work that gets referrals.',ls:['Pick a niche','Pricing your work','Writing a proposal','Keeping clients'],r:'Price by the value you deliver, not just the hours you spend.\nA clear proposal states the problem, your approach, the timeline and the fee.'},
{id:'s4',t:'Nepali for Travellers',cat:'Language',p:0,by:'Sunita Gurung',e:'🗣️',h:3,d:'Greetings, food, directions and polite phrases for your first trip.',ls:['Greetings','Ordering food','Asking directions','Bargaining politely'],r:'Namaste is both hello and goodbye. Adding “ji” after a name shows respect.\nDhanyabad means thank you.'},
{id:'s5',t:'Guitar from Zero',cat:'Music',p:24,by:'Arjun Lama',e:'🎸',h:7,d:'Learn chords, strumming and three complete songs.',ls:['Holding the guitar','First four chords','Strumming patterns','Play a full song'],r:'Practise ten minutes daily instead of one long session.\nStart with Em, Am, C and G. These four chords cover hundreds of songs.'},
{id:'s6',t:'Mindful Productivity',cat:'Wellness',p:15,by:'Priya Nair',e:'🧘',h:2,d:'A calm system for planning your week and protecting your focus.',ls:['Your energy map','Weekly planning','Deep-focus blocks'],r:'Productivity is choosing what not to do.\nPlan your week around your energy, not just your calendar.'}];
let users=ld('c4a_u',[]),mine=ld('c4a_c',[]),enr=ld('c4a_e',{}),me=null;
const sess=ld('c4a_s',null);if(sess)me=users.find(u=>u.email===sess)||null;
const all=()=>SEED.concat(mine);
const grad=c=>{const h=[200,330,35,150,270,170][CATS.indexOf(c)];return `hsl(${h==null?210:h} 55% 55%)`};
const SL=[['🎓','Learn your way','Every course pairs video lessons with reading material, so you can watch, read or do both.'],['🏷️','Free and paid','Start with free courses. Pay only for the ones you want.'],['🚀','Teach and earn','Publish a course in minutes and set your own price.']];
const QS={learner:[{k:'topics',q:'What do you want to learn?',m:1,o:CATS},{k:'goal',q:'What’s your main goal?',o:['Get a job','Change careers','Pick up a hobby','Earn on the side']},{k:'budget',q:'What’s your budget?',o:['Free only','Up to $25','Open to anything']},{k:'style',q:'How do you like to learn?',o:['Mostly video','Mostly reading','Both']}],teacher:[{k:'topics',q:'What will you teach?',m:1,o:CATS},{k:'exp',q:'How much teaching experience do you have?',o:['First time','Some','A lot']},{k:'fmt',q:'What do you already have?',o:['Videos','Written guides','Both','Just an idea']},{k:'pricing',q:'How will you price your course?',o:['Free','Paid','A mix']}]};
let st={step:me?(me.role==='teacher'?'dash':'browse'):'intro',i:0,role:null,ans:{},qi:0,mode:'signup',next:null,cat:'All',pr:'all',q:'',cid:null,tab:'video',les:0,pay:false};
const owned=c=>!!me&&((enr[me.email]||[]).includes(c.id)||c.owner===me.email);
const access=c=>!c.p||owned(c);
const go=(s,x)=>{Object.assign(st,x||{},{step:s});R();scrollTo(0,0)};
async function hs(p){try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('c4a:'+p));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}catch(e){return btoa(unescape(encodeURIComponent(p)))}}
function hdr(){const full=['browse','course','learn','dash'].includes(st.step);let n='';
if(full){n=`<button class="btn lnk" onclick="go('browse')">Browse</button>`;
if(me&&me.role==='teacher')n+=`<button class="btn lnk" onclick="go('dash')">My dashboard</button>`;
else if(me)n+=`<button class="btn lnk" onclick="go('learn')">My learning</button>`;
n+=me?`<span class="m">Hi, ${esc(me.name.split(' ')[0])}</span><button class="btn sec" onclick="out()">Log out</button>`:`<button class="btn sec" onclick="go('auth',{mode:'login'})">Log in</button><button class="btn" onclick="go('role')">Sign up</button>`}
else if(st.step==='intro')n=`<button class="btn sec" onclick="go('auth',{mode:'login'})">Log in</button>`;
$('#hd').innerHTML=`<div class="logo" onclick="go(${me?"'browse'":"'intro'"})">Course<b>4A</b></div><nav>${n}</nav>`}
function vIntro(){const[s,t,d]=SL[st.i];const last=st.i===SL.length-1;
return `<div class="panel big"><div class="ico">${s}</div><h1 style="font-size:2rem">${t}</h1><p class="m" style="font-size:1rem">${d}</p>
<div class="dots">${SL.map((_,j)=>`<i class="${j===st.i?'on':''}"></i>`).join('')}</div>
<div class="row" style="justify-content:center"><button class="btn lnk" onclick="go('role')">Skip</button><button class="btn" onclick="${last?"go('role')":"st.i++;R()"}">${last?'Get started':'Next'}</button></div></div>`}
function vRole(){return `<div class="panel"><h2>How will you use Course4A?</h2><p class="m">Pick one. You can always change later.</p>
<button class="opt" onclick="pick('learner')"><span>📚</span><div><b>I want to learn</b><small>Find and take courses</small></div></button>
<button class="opt" onclick="pick('teacher')"><span>🎤</span><div><b>I want to sell a course</b><small>Publish and earn from your knowledge</small></div></button>
<div class="row"><button class="btn lnk" onclick="go('browse')">Just browsing, skip for now</button></div></div>`}
function pick(r){st.role=r;st.ans={};st.qi=0;go('quiz')}
function vQuiz(){const Q=QS[st.role],q=Q[st.qi],a=st.ans[q.k];const sel=o=>q.m?(a||[]).includes(o):a===o;
return `<div class="panel"><div class="bar"><i style="width:${(st.qi+1)/Q.length*100}%"></i></div><h2>${q.q}</h2>${q.m?'<p class="m">Choose as many as you like.</p>':''}
<div>${q.o.map(o=>`<button class="chip ${sel(o)?'on':''}" onclick="ans('${o}')">${o}</button>`).join('')}</div>
<div class="row"><button class="btn lnk" onclick="${st.qi?'st.qi--;R()':"go('role')"}">Back</button><button class="btn lnk" onclick="nq()">Skip</button><button class="btn sp" onclick="nq()">${st.qi===Q.length-1?'Finish':'Next'}</button></div></div>`}
function ans(o){const q=QS[st.role][st.qi];if(q.m){const a=st.ans[q.k]||[];st.ans[q.k]=a.includes(o)?a.filter(x=>x!==o):a.concat(o);R()}else{st.ans[q.k]=o;setTimeout(nq,160);R()}}
function nq(){if(st.qi<QS[st.role].length-1){st.qi++;R()}else go('auth',{mode:'signup'})}
function vAuth(){const s=st.mode==='signup',t=st.role==='teacher';
return `<div class="panel"><h2>${s?(t?'Create your teacher account':'Create your account'):'Welcome back'}</h2>
<div class="tabs" style="margin-top:0"><button class="btn ${s?'on':'sec'}" onclick="st.mode='signup';R()">Sign up</button><button class="btn ${s?'sec':'on'}" onclick="st.mode='login';R()">Log in</button></div>
${s?`<div class="tabs" style="margin-top:0"><button class="chip ${t?'':'on'}" onclick="st.role='learner';R()">I’m a learner</button><button class="chip ${t?'on':''}" onclick="st.role='teacher';R()">I’m a teacher</button></div><label for="n">Full name</label><input id="n" autocomplete="name">`:''}
<label for="e">Email</label><input id="e" type="email" autocomplete="email"><label for="p">Password</label><input id="p" type="password" autocomplete="${s?'new-password':'current-password'}" placeholder="At least 6 characters">
${s&&t?`<label for="hd2">Teaching headline (optional)</label><input id="hd2" placeholder="e.g. Designer with 8 years of experience">`:''}
<div class="err" id="er" role="alert"></div>
<div class="row"><button class="btn" onclick="sub()">${s?'Create account':'Log in'}</button>${s&&!t?`<button class="btn lnk" onclick="go('browse')">Continue as guest</button>`:''}</div>
<div class="note">Demo build: accounts are saved only in this browser, and no real payments are taken.</div></div>`}
async function sub(){const er=m=>{$('#er').textContent=m},s=st.mode==='signup';
const e=$('#e').value.trim().toLowerCase(),p=$('#p').value;
if(!/^\S+@\S+\.\S+$/.test(e))return er('Enter a valid email address.');if(p.length<6)return er('Use a password with at least 6 characters.');
const h=await hs(p);
if(s){const n=$('#n').value.trim();if(!n)return er('Enter your name.');if(users.some(u=>u.email===e))return er('That email already has an account. Log in instead.');
me={email:e,name:n,role:st.role||'learner',h,prefs:st.ans,head:($('#hd2')||{}).value||''};users.push(me);sv('c4a_u',users)}
else{const u=users.find(x=>x.email===e&&x.h===h);if(!u)return er('Email or password doesn’t match. Check and try again.');me=u}
sv('c4a_s',me.email);const nx=st.next;st.next=null;
if(nx)go('course',{cid:nx});else go(me.role==='teacher'?'dash':'browse')}
function out(){me=null;sv('c4a_s',null);go('browse')}
function prefs(){return (me&&me.prefs&&me.prefs.topics)?me.prefs:(st.role==='learner'?st.ans:{})}
function list(){let l=all();if(st.cat!=='All')l=l.filter(c=>c.cat===st.cat);if(st.pr==='free')l=l.filter(c=>!c.p);if(st.pr==='paid')l=l.filter(c=>c.p);const q=st.q.trim().toLowerCase();if(q)l=l.filter(c=>(c.t+c.cat+c.by+c.d).toLowerCase().includes(q));return l}
const card=c=>`<div class="c" tabindex="0" onkeydown="if(event.key==='Enter')open_('${c.id}')" onclick="open_('${c.id}')"><div class="th" style="background:${grad(c.cat)}">${c.e||'📘'}</div><div class="b"><span class="tag">${esc(c.cat)}</span><h3>${esc(c.t)}</h3><div class="m">by ${esc(c.by)}, ${c.h}h</div><div class="pr ${c.p?'':'f'}">${c.p?'$'+c.p:'Free'}</div></div></div>`;
function G(){const l=list();$('#grid').innerHTML=l.length?l.map(card).join(''):'<p class="m">No courses match. Try another word or clear the filters.</p>'}
function vBrowse(){const p=prefs(),tp=p.topics||[];
const rec=all().filter(c=>tp.includes(c.cat)&&(p.budget!=='Free only'||!c.p)&&(p.budget!=='Up to $25'||c.p<=25)).slice(0,3);
return `<div class="hero"><h1>Find your next course</h1><p>Video lessons and reading material, free or paid. Search by topic, teacher or skill.</p>
<input id="q" type="search" placeholder="Search courses" value="${esc(st.q)}" oninput="st.q=this.value;G()" aria-label="Search courses" style="max-width:460px"></div>
${rec.length&&!st.q?`<h2>Picked for you</h2><div class="grid">${rec.map(card).join('')}</div>`:''}
<div style="margin-top:10px">${['All'].concat(CATS).map(c=>`<button class="chip ${st.cat===c?'on':''}" onclick="st.cat='${c}';R()">${c}</button>`).join('')}</div>
<div>${[['all','Any price'],['free','Free'],['paid','Paid']].map(x=>`<button class="chip ${st.pr===x[0]?'on':''}" onclick="st.pr='${x[0]}';R()">${x[1]}</button>`).join('')}</div>
<div class="grid" id="grid"></div>`}
function open_(id){go('course',{cid:id,tab:'video',les:0,pay:false})}
function vCourse(){const c=all().find(x=>x.id===st.cid);if(!c)return '<p>Course not found.</p>';const ok=access(c),lk=st.les>0&&!ok;
const paras=esc(c.r).split('\n').map(x=>`<p>${x}</p>`).join('');
const vid=c.v&&/^https?:\/\//.test(c.v)?`<p><a href="${esc(c.v)}" target="_blank" rel="noopener">Open the teacher’s video link</a></p>`:'';
const main=st.tab==='video'?(lk?`<div class="pl"><div class="pp">🔒</div><p>Buy this course to unlock all lessons.</p></div>`:`<div class="pl"><div class="pp">▶</div><b>${esc(c.ls[st.les])}</b><small>Demo player</small></div>${vid}`):(ok?`<div class="read">${paras}</div>`:`<div class="read"><p>${esc(c.r.split('\n')[0])}</p><p class="m">🔒 The rest of the reading unlocks when you buy.</p></div>`);
let side;
if(owned(c))side=`<b>${c.owner?'This is your course':'You’re enrolled'}</b><p class="m">Everything is unlocked.</p>`;
else if(!c.p)side=`<div class="pr f" style="font-size:1.4rem">Free</div><p class="m">Open to everyone. Save it to My learning.</p><button class="btn" onclick="enroll('${c.id}')">Save to my learning</button>`;
else if(st.pay)side=`<b>Confirm purchase</b><p class="m">${esc(c.t)}</p><div class="pr" style="font-size:1.4rem">$${c.p}</div><button class="btn" onclick="enroll('${c.id}')">Confirm and pay</button><div class="note">Demo checkout: nothing is charged.</div>`;
else side=`<div class="pr" style="font-size:1.4rem">$${c.p}</div><p class="m">Lifetime access to all video and reading.</p><button class="btn" onclick="buy('${c.id}')">Buy this course</button>`;
return `<button class="btn lnk" onclick="go('browse')">Back to courses</button>
<div class="two"><div><span class="tag">${esc(c.cat)}</span><h1 style="font-size:2rem;margin-top:8px">${esc(c.t)}</h1><p class="m">by ${esc(c.by)}, ${c.h}h of content</p><p>${esc(c.d)}</p>
<div class="tabs"><button class="btn ${st.tab==='video'?'on':'sec'}" onclick="st.tab='video';R()">Video</button><button class="btn ${st.tab==='read'?'on':'sec'}" onclick="st.tab='read';R()">Reading</button></div>${main}
<ul class="les">${c.ls.map((l,i)=>`<li class="${i===st.les?'on':''}" onclick="st.les=${i};st.tab='video';R()">${!ok&&i>0?'🔒 ':''}${esc(l)}</li>`).join('')}</ul></div><div class="side">${side}</div></div>`}
function buy(id){if(!me)return go('auth',{mode:'signup',role:'learner',next:id});st.pay=true;R()}
function enroll(id){if(!me)return go('auth',{mode:'signup',role:'learner',next:id});const a=enr[me.email]||[];if(!a.includes(id))a.push(id);enr[me.email]=a;sv('c4a_e',enr);st.pay=false;R()}
function vLearn(){const l=me?all().filter(c=>(enr[me.email]||[]).includes(c.id)):[];
return `<h1 style="margin-top:28px">My learning</h1>${l.length?`<div class="grid">${l.map(card).join('')}</div>`:`<p class="m">You haven’t saved any courses yet.</p><button class="btn" onclick="go('browse')">Browse courses</button>`}`}
function vDash(){if(!me||me.role!=='teacher')return `<div class="panel"><h2>Teacher dashboard</h2><p class="m">Register as a teacher to publish courses.</p><button class="btn" onclick="go('auth',{mode:'signup',role:'teacher'})">Register as a teacher</button></div>`;
const my=mine.filter(c=>c.owner===me.email),cnt=c=>Object.values(enr).filter(a=>a.includes(c.id)).length;
const earn=my.reduce((s,c)=>s+c.p*cnt(c),0),stu=my.reduce((s,c)=>s+cnt(c),0);
return `<h1 style="margin-top:28px">Teacher dashboard</h1><div class="stats"><div><b>${my.length}</b>courses</div><div><b>${stu}</b>learners</div><div><b>$${earn}</b>earned</div></div>
${my.length?`<div class="grid">${my.map(c=>card(c)).join('')}</div>`:'<p class="m">You haven’t published a course yet. Fill in the form below to start.</p>'}
<div class="panel" style="margin:20px 0 0;max-width:640px"><h2>Publish a new course</h2>
<label for="t">Course title</label><input id="t"><label for="ct">Category</label><select id="ct">${CATS.map(c=>`<option>${c}</option>`).join('')}</select>
<label for="pc">Price in USD (0 for free)</label><input id="pc" type="number" min="0" value="0"><label for="ds">Short description</label><input id="ds">
<label for="ls">Lessons (one per line)</label><textarea id="ls" placeholder="Welcome&#10;Lesson 1"></textarea>
<label for="vl">Video link (optional)</label><input id="vl" placeholder="https://"><label for="rd">Reading material</label><textarea id="rd"></textarea>
<div class="err" id="er" role="alert"></div><div class="row"><button class="btn" onclick="pub()">Publish course</button></div></div>`}
function pub(){const v=id=>$('#'+id).value.trim(),t=v('t');if(!t)return $('#er').textContent='Give your course a title.';
const ls=v('ls').split('\n').map(x=>x.trim()).filter(Boolean);
mine.push({id:'u'+Date.now(),owner:me.email,t,cat:v('ct'),p:Math.max(0,Math.round(+v('pc')||0)),by:me.name,e:'📘',h:Math.max(1,ls.length),d:v('ds')||'A new course on Course4A.',ls:ls.length?ls:['Welcome'],r:v('rd')||'Reading material coming soon.',v:v('vl')});
sv('c4a_c',mine);R()}
const V={intro:vIntro,role:vRole,quiz:vQuiz,auth:vAuth,browse:vBrowse,course:vCourse,learn:vLearn,dash:vDash};
function R(){hdr();$('#app').innerHTML=V[st.step]();if(st.step==='browse')G()}
R();
