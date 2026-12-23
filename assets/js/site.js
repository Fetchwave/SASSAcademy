/* SASS Academy public website */
function renderSite(){
  const nextTT = addDays(today, (6-today.getDay()+7)%7 || 7);
  const tt = S.tts[S.tts.length-1]; const st = ttStats(tt).slice(0,5);
  const dayOrder=[2,3,4,5,6,0];
  $('#root').innerHTML = `
  <nav class="nav" id="nav"><div class="wrap">
    ${brand()}
    <div class="nav-links"><a href="#learn" data-act="jump">Learn</a><a href="#squads" data-act="jump">Squads</a><a href="#trials" data-act="jump">Time trials</a><a href="#tours" data-act="jump">Tours</a><a href="#faq" data-act="jump">FAQ</a></div>
    <a class="nav-login" href="app/#/get">Get the app</a>
    <a class="btn btn-primary" href="#/start" data-go="#/start">Request a lesson</a>
    <button class="nav-burger" data-act="mnav" aria-label="Open menu"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
  </div></nav>
  <div class="mnav" id="mnav"><button class="mnav-close" data-act="mnav" aria-label="Close menu">×</button>
    <a href="#learn" data-act="jump">Learn</a><a href="#squads" data-act="jump">Squads</a><a href="#trials" data-act="jump">Time trials</a><a href="#tours" data-act="jump">Tours</a><a href="#faq" data-act="jump">FAQ</a><a href="app/#/get">Get the app</a><a href="app/">Member login</a>
    <a class="btn btn-primary btn-block" data-go="#/start">Request a lesson</a></div>

  <header class="hero">
    <img class="hero-img" src="${PH.hero(2000)}" alt="Paddler on a red craft over turquoise water" onerror="this.remove()">
    <div class="wrap">
      <h1>Learn the ocean. <em>Paddle it together.</em></h1>
      <p>Surfski coaching on the KZN coast. Three private lessons to find your balance, then a squad of paddlers at your level, out past the backline at sunrise.</p>
      <div class="hero-cta"><a class="btn btn-primary" data-go="#/start">Request a lesson</a><a class="btn btn-ghost" href="#squads" data-act="jump">See the squads</a></div>
      <div class="hero-meta"><div><i>3</i>Private lessons to start</div><div><i>4</i>Squads by ability</div><div><i>11</i>Sessions a week</div></div>
    </div>
  </header>

  <section class="sec" id="about"><div class="wrap intro">
    <div class="intro-media reveal"><img src="${PH.squad(1200)}" alt="Three paddlers in formation seen from above" loading="lazy" onerror="this.remove()">
      <div class="intro-float"><b>#OceanActive</b><span>A community of ocean lovers who learn, paddle and progress together.</span></div></div>
    <div class="reveal">
      <h2>Confidence on open water starts with knowing when not to go.</h2>
      <p class="lede">SASS Academy teaches surfski with safety at the centre. You learn to read the weather, handle your craft from the ski racks through the surf zone, and enjoy the open ocean with people of the same ability.</p>
      <p>Every day the ocean gives us different conditions. Recognising those small changes and adjusting your session is how you keep improving, and how you keep enjoying it. Bring a good attitude, a touch of humble and respect for the sea. We bring the craft, the paddle and the life jacket.</p>
    </div>
  </div></section>

  <section class="sec sec-sky" id="learn"><div class="wrap">
    <div class="sec-head reveal"><h2>From first wobble to the Supergroup</h2><p>Every paddler follows the same path. You move up when your skills and your time trials say you are ready, never before.</p></div>
    <div class="path">
      ${[['1','Learn to surfski','Three private one hour sessions. Balance, remounts, the surf zone and how to read the day.',PH.learn,'3 sessions'],
         ['2','#KickSASS','Your first squad. Build confidence in the surf zone with paddlers who started when you did.',PH.learn2,'Wed, Fri, Sun'],
         ['3','Gru','Entry to intermediate. Longer distances, cleaner stroke and catching runners.',PH.gru,'Tue, Thu, Sat'],
         ['4','Supergroup','Advanced open ocean squad. Downwinds, race pace and bigger days.',PH.super,'Wed, Sun']]
        .map(([n,t,d,img,c])=>`<article class="step reveal"><img src="${img(800)}" alt="" loading="lazy" onerror="this.remove()"><div class="step-body"><div class="step-n">${n}</div><h3>${t}</h3><p>${d}</p><span class="chip">${c}</span></div></article>`).join('')}
    </div>
    <p class="path-note">${sqChip('junior')} Juniors paddle every Saturday at 08:30. If you need more time after three lessons, you simply carry on with private sessions until you are ready.</p>
  </div></section>

  <section class="band"><svg class="waves" viewBox="0 0 24 24" fill="none" stroke="#0A2550" stroke-width=".6" stroke-linecap="round">${I.wave.replace(/<svg[^>]*>|<\/svg>/g,'')}</svg>
    <div class="wrap">
      <blockquote>You can't just book a time. The ocean books it for us.</blockquote>
      <p>Lessons are set around weather windows that suit beginners. Send a request with the days that work for you, Greg checks the forecast and comes back with a time when the sea is on your side.</p>
      <a class="btn btn-navy" data-go="#/start">Request a lesson</a>
    </div>
  </section>

  <section class="sec sec-navy" id="squads"><div class="wrap">
    <div class="sec-head reveal"><h2>Squads matched by ability</h2><p>Each squad paddles at set times through the week, with its own group, its own briefs and a community that celebrates every step forward.</p></div>
    <div class="squads">${['kick','gru','super','junior'].map(id=>{const s=SQUADS[id];return `<div class="squad ${s.cls} reveal"><span class="chip">${esc(s.name)}</span><h3>${esc(s.short==='KickSASS'?'Just started':s.short==='Gru'?'Building':s.short==='Supergroup'?'Advanced':'Young paddlers')}</h3><p>${esc(s.desc)}</p></div>`}).join('')}</div>
    <div class="tt">${dayOrder.map(d=>`<div class="tt-day reveal"><h4>${DAYS_LONG[d]}</h4>${S.schedule.filter(s=>s.day===d).sort((a,b)=>a.time.localeCompare(b.time)).map(s=>`<div class="tt-slot ${SQUADS[s.squad].cls}"><b class="num">${s.time}</b><span>${esc(SQUADS[s.squad].short)}</span></div>`).join('')}</div>`).join('')}</div>
    <div class="rule reveal"><span class="chip" style="background:var(--yellow-500);color:var(--navy-900)">Squad rule</span><p><b>Paddle down any time.</b> Anyone in a more advanced squad is welcome to request a session with a squad below theirs. Coming back from a layoff? Ease in with #KickSASS.</p></div>
  </div></section>

  <section class="sec" id="trials"><div class="wrap tts">
    <div class="reveal">
      <h2>Time trials show you exactly where you are</h2>
      <p>Knowing your ability is a foundation of being safe on the water. Regular trials on the home course place you in the right squad and give you an honest measure of progress.</p>
      <ul>
        <li><i>1</i><div><b>Your time, against the fastest on the day.</b> <span class="muted">Every result shows as a percentage of the quickest paddler, so a windy day never makes you look slower than you are.</span></div></li>
        <li><i>2</i><div><b>Conditions logged with every trial.</b> <span class="muted">Wind, swell and sea state sit next to your times in the app.</span></div></li>
        <li><i>3</i><div><b>Your progress graph in your pocket.</b> <span class="muted">Watch the gap to the front close, trial after trial.</span></div></li>
      </ul>
      <p class="small" style="margin-top:28px">Next time trial: <b>${fmtDL(nextTT)}</b></p>
    </div>
    <div class="board reveal">
      <div class="board-top"><img src="${PH.yellow(1000)}" alt="" loading="lazy" onerror="this.remove()"><div><b>Last time trial, ${fmtD(tt.date)}</b><span>${esc(tt.course)}, ${tt.distance} km. ${esc(tt.conditions)}</span></div></div>
      <table>${st.map((r,i)=>`<tr><td class="num" style="width:40px;color:var(--text-3)">${r.rank}</td><td><b>${esc(M(r.memberId).name.split(' ')[0])} ${esc(M(r.memberId).name.split(' ').pop()[0])}.</b></td><td class="num muted">${secsTo(r.secs)}</td><td><span class="pct num ${i===0?'best':''}">${r.pct.toFixed(1)}%</span></td></tr>`).join('')}</table>
    </div>
  </div></section>

  <section class="sec-tight" id="tours"><div class="wrap">
    <div class="tour reveal"><img src="${PH.sunset(1800)}" alt="Paddler silhouetted at sunset" loading="lazy" onerror="this.remove()">
      <div class="tour-body"><h2>Holiday coaching on the North Coast and in Zululand</h2><p>Tailor made surfski tours that put you on water few people ever see. Paddle, learn and explore the coast from the sea. Tell us who is coming and when, and we will quote for you.</p><button class="btn btn-primary" data-act="tourForm">Ask for a tour quote</button></div>
    </div>
  </div></section>

  <section class="sec"><div class="wrap gear">
    <div class="reveal"><h2>Try before you buy</h2><p>Learn on SASS Academy craft first. Buy too early and your stroke outgrows the ski, and you end up selling and upgrading. When you are ready, test different brands with us. We are an agent for all the main equipment suppliers, so you can order through the academy.</p>
      <p class="small" style="margin-top:20px">Already a member? Order straight from the app.</p></div>
    <div class="gear-list reveal">
      ${[['Surfski craft','Test club skis from different makers before you commit.',PH.boats],['Paddles','Wing paddles sized to your stroke and squad.',PH.gru],['Life jackets','Comfortable, approved and made for paddling.',PH.learn2],['Leashes','Stay connected to your craft in the surf zone.',PH.split]]
        .map(([t,d,img])=>`<div class="gear-item"><div class="ph"><img src="${img(300)}" alt="" loading="lazy" onerror="this.remove()"></div><div><b>${t}</b><span>${d}</span></div><a class="btn btn-line btn-sm" href="https://wa.me/${WA}?text=${encodeURIComponent('Hi Greg, I would like to ask about '+t.toLowerCase())}" target="_blank" rel="noopener">Ask about it</a></div>`).join('')}
    </div>
  </div></section>

  <section class="sec sec-sky" id="news"><div class="wrap">
    <div class="sec-head reveal"><h2>News and events</h2><p>Time trials, gear evenings, product launches and advice from people who know the ocean best.</p></div>
    <div class="events">
      <article class="event reveal"><div class="ph"><img src="${PH.coast(800)}" alt="" loading="lazy" onerror="this.remove()"></div><div class="event-body"><span class="event-date">${fmtDL(nextTT)}</span><h3>Squad time trial</h3><p>Home course, 5 km. All squads, juniors on the short loop.</p></div></article>
      <article class="event reveal"><div class="ph"><img src="${PH.beach(800)}" alt="" loading="lazy" onerror="this.remove()"></div><div class="event-body"><span class="event-date">Gear evening</span><h3>Test paddles and life jackets</h3><p>Try different brands on the water and order through the academy.</p></div></article>
      <article class="event reveal"><div class="ph"><img src="${PH.dawn(800)}" alt="" loading="lazy" onerror="this.remove()"></div><div class="event-body"><span class="event-date">Ask the expert</span><h3>Reading a forecast before you launch</h3><p>Wind, swell period and tide, explained for paddlers. Interview series starting soon.</p></div></article>
    </div>
  </div></section>

  <section class="sec" id="faq"><div class="wrap faq">
    <div class="reveal"><h2>Questions people ask before their first paddle</h2><p class="muted" style="margin-top:16px">Something else on your mind? <a href="https://wa.me/${WA}" target="_blank" rel="noopener" style="color:var(--navy-500);font-weight:600">Message us on WhatsApp</a>.</p></div>
    <div class="faq-list reveal">
      ${[['How do I book surfski lessons?','Send a lesson request with the days and times that suit you. Because every lesson depends on the weather, Greg checks the forecast and comes back to you on WhatsApp with a window that suits a beginner.'],
         ['Can I bring a friend?','Yes, with pleasure. Bring a friend or family member to share it with you. Just add them to your request.'],
         ['Must I be able to swim?','We provide a life jacket, but being able to swim is a requirement to get your proficiency.'],
         ['What do I need to bring?','Clothes you can paddle in, a towel, water and sunscreen. We provide the craft, life jacket and paddle.'],
         ['When should I buy my own equipment?','Build your competency on SASS Academy craft first. If you buy too early your stroke improves, you outgrow the craft and have to sell and upgrade. Test brands with us when you are ready.'],
         ['What if I am not ready for a squad after three lessons?','You carry on with private sessions until you feel comfortable. There is no rush, the squad will be there.']]
        .map(([q,a],i)=>`<details ${i===0?'open':''}><summary>${q}<i>+</i></summary><p>${a}</p></details>`).join('')}
    </div>
  </div></section>

  <section class="getapp" id="app"><div class="wrap">
    <div class="reveal"><h2>Know before you load the ski</h2><p>Tomorrow’s conditions, who is paddling, your time trial progress and gear you can order. Get the SASS app on your phone in a few seconds.</p><div class="hero-cta"><a class="btn btn-primary" href="app/#/get">Get the app</a><a class="btn btn-ghost" href="app/">Member login</a></div></div>
    <div class="phones"><img src="assets/icons/app-shop.jpg" alt="The shop in the SASS app" loading="lazy" width="390" height="640"><img src="assets/icons/app-times.jpg" alt="Time trial progress in the SASS app" loading="lazy" width="390" height="640"></div>
  </div></section>

  <section class="final"><img src="${PH.dawn(2000)}" alt="" loading="lazy" onerror="this.remove()"><div class="wrap">
    <h2>Your first sunrise session is closer than you think</h2>
    <p>Tell us when you are free. We will find the right weather window and get you on the water.</p>
    <div class="hero-cta"><a class="btn btn-primary" data-go="#/start">Request a lesson</a><a class="btn btn-ghost" href="https://wa.me/${WA}" target="_blank" rel="noopener">${I.wa.replace('<svg','<svg width="18" height="18"')} WhatsApp Greg</a></div>
  </div></section>

  <footer class="site-foot"><div class="wrap foot-grid">
    <div>${brand('A Be Ocean Active programme')}<p>Surfski coaching, squads and ocean safety for paddlers of every level.</p></div>
    <div><h4>Paddle</h4><a href="#learn" data-act="jump">Learn to surfski</a><a href="#squads" data-act="jump">Squads</a><a href="#trials" data-act="jump">Time trials</a><a href="#tours" data-act="jump">Holiday tours</a></div>
    <div><h4>Members</h4><a href="app/#/get">Get the app</a><a href="app/">Member login</a><a href="coach/">Coach login</a><a href="https://wa.me/${WA}" target="_blank" rel="noopener">WhatsApp</a></div>
    <div><h4>Be Ocean Active</h4><a href="https://beoceanactive.org" target="_blank" rel="noopener">beoceanactive.org</a><a href="https://beoceanactive.org" target="_blank" rel="noopener">Our coast. Our people.</a></div>
  </div></footer>`;
  const nav=$('#nav'); const onS=()=>nav.classList.toggle('solid',window.scrollY>40); window.onscroll=onS; onS();
  observeReveal();
}
function observeReveal(){
  const io = new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} }),{threshold:.12});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
}
ACT.jump = a => { const id=a.getAttribute('href'); $('#mnav')?.classList.remove('open'); document.querySelector(id)?.scrollIntoView({behavior:'smooth'}); };
ACT.mnav = () => $('#mnav').classList.toggle('open');
ACT.tourForm = () => openModal(`<div class="modal-h"><div><h3>Ask for a tour quote</h3><p class="muted small" style="margin-top:6px">North Coast and Zululand surfski tours, built around your group.</p></div><button class="x" data-act="close" aria-label="Close">×</button></div>
  <div class="modal-b"><div class="form-grid">
    <div class="field"><label>Your name</label><input class="input" id="tn"></div>
    <div class="field"><label>Email or mobile</label><input class="input" id="te"></div>
    <div class="field"><label>How many people</label><input class="input" id="tp" type="number" min="1" value="2"></div>
    <div class="field"><label>Region</label><select class="select" id="tw"><option>North Coast</option><option>Zululand</option><option>Not sure yet</option></select></div>
    <div class="field full"><label>When are you thinking</label><input class="input" id="tw2" placeholder="For example, April school holidays"></div>
    <div class="field full"><label>Tell us about the group</label><textarea class="textarea" id="tno" placeholder="Paddling experience, ages, anything we should plan for"></textarea></div>
  </div></div>
  <div class="modal-f"><button class="btn btn-line" data-act="close">Cancel</button><button class="btn btn-primary" data-act="tourSend">Send quote request</button></div>`);

ACT.tourSend = () => { const n=$('#tn').value.trim(); if(!n){toast('Add your name first');return}
  S.tours.unshift({id:uid(),name:n,email:$('#te').value,people:+$('#tp').value||1,where:$('#tw').value,when:$('#tw2').value,note:$('#tno').value,status:'new',date:iso(today)}); save(); closeModal(); toast('Quote request sent. We will be in touch.'); };

/* =========================================================
   LESSON FUNNEL
   ========================================================= */
let F = {step:1,name:'',phone:'',email:'',swim:'',exp:'',days:[],times:[],friends:'0',goal:''};
function renderFunnel(){
  const steps = 4;
  const side = `<aside class="funnel-side"><img src="${PH.split(1400)}" alt="" onerror="this.remove()">${brand()}
    <div><h2>Your first three lessons, set by the weather</h2><p class="hide-m">Send your request, Greg checks the forecast and WhatsApps you a beginner friendly window. Craft, paddle and life jacket included.</p></div></aside>`;
  let body='';
  if(F.step===1) body = `<div class="fstep"><h1>Let's start with you</h1><p>We use these details to get back to you with a time on the water.</p>
    <div class="fields">
      <div class="field"><label for="fn">Full name</label><input class="input" id="fn" value="${esc(F.name)}" autocomplete="name"></div>
      <div class="field"><label for="fp">Mobile number</label><input class="input" id="fp" type="tel" value="${esc(F.phone)}" autocomplete="tel" placeholder="We reply on WhatsApp"></div>
      <div class="field"><label for="fe">Email</label><input class="input" id="fe" type="email" value="${esc(F.email)}" autocomplete="email"></div>
      <div id="ferr"></div>
    </div></div>`;
  if(F.step===2) body = `<div class="fstep"><h1>How comfortable are you in the water?</h1><p>No wrong answers. This helps Greg pick the right conditions for your first session.</p>
    <div class="fields">
      <div class="field"><span class="lbl">Can you swim?</span><div class="opts cards" data-k="swim">${['Yes, comfortably','Yes, not strongly','No'].map(o=>`<button class="opt ${F.swim===o?'on':''}" data-act="fopt" data-v="${o}">${o}</button>`).join('')}</div>
      ${F.swim==='No'?`<div class="note">Being able to swim is a requirement to get your proficiency. Send the request anyway and we will chat about options.</div>`:''}</div>
      <div class="field"><span class="lbl">Have you paddled before?</span><div class="opts cards" data-k="exp">${[['Never','Totally new, that is perfect'],['A bit, flatwater','Canoe, kayak or SUP on a dam or river'],['Yes, ocean','Some time on the sea already']].map(([o,s])=>`<button class="opt ${F.exp===o?'on':''}" data-act="fopt" data-v="${o}">${o}<small>${s}</small></button>`).join('')}</div></div>
      <div id="ferr"></div>
    </div></div>`;
  if(F.step===3) body = `<div class="fstep"><h1>When could you get on the water?</h1><p>Pick every day that could work. The more options, the sooner we can match a good weather window.</p>
    <div class="fields">
      <div class="field"><span class="lbl">Days</span><div class="opts" data-k="days" data-multi="1">${['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(o=>`<button class="opt ${F.days.includes(o)?'on':''}" data-act="fopt" data-v="${o}">${o}</button>`).join('')}</div></div>
      <div class="field"><span class="lbl">Time of day</span><div class="opts" data-k="times" data-multi="1">${['Early morning','Late morning','Afternoon'].map(o=>`<button class="opt ${F.times.includes(o)?'on':''}" data-act="fopt" data-v="${o}">${o}</button>`).join('')}</div></div>
      <div class="field"><span class="lbl">Bringing a friend?</span><div class="opts" data-k="friends">${[['0','Just me'],['1','Plus one'],['2','Plus two or more']].map(([v,o])=>`<button class="opt ${F.friends===v?'on':''}" data-act="fopt" data-v="${v}">${o}</button>`).join('')}</div></div>
      <div class="note info">Lessons are weather dependent. Choosing a day is not a booking yet, it gives Greg windows to work with.</div>
      <div id="ferr"></div>
    </div></div>`;
  if(F.step===4) body = `<div class="fstep"><h1>Anything else we should know?</h1><p>Goals, injuries, nerves, all useful. Then check your request and send it.</p>
    <div class="fields"><div class="field"><label for="fg">Your goal or notes (optional)</label><textarea class="textarea" id="fg" placeholder="For example, I want to paddle with my partner's squad by winter">${esc(F.goal)}</textarea></div></div>
    <dl class="review">
      <div><dt>Name</dt><dd>${esc(F.name)}</dd></div><div><dt>Mobile</dt><dd>${esc(F.phone)}</dd></div><div><dt>Email</dt><dd>${esc(F.email)||'Not given'}</dd></div>
      <div><dt>Swimming</dt><dd>${esc(F.swim)}</dd></div><div><dt>Experience</dt><dd>${esc(F.exp)}</dd></div>
      <div><dt>Days</dt><dd>${F.days.join(', ')}</dd></div><div><dt>Times</dt><dd>${F.times.join(', ')}</dd></div>
      <div><dt>Friends</dt><dd>${['Just me','Plus one','Plus two or more'][+F.friends]}</dd></div>
    </dl></div>`;
  if(F.step===5) body = `<div class="fstep"><div class="done-ic">${I.check.replace('<svg','<svg width="34" height="34" style="color:#0A2550"')}</div><h1>Lesson request sent</h1><p>Thanks ${esc(F.name.split(' ')[0])}. Here is what happens next.</p>
    <div class="done-steps">
      <div><i>1</i><span><b>Greg checks the forecast</b> for the days you picked and looks for a calm, beginner friendly window.</span></div>
      <div><i>2</i><span><b>You get a WhatsApp</b> on ${esc(F.phone)} with a proposed date and time, usually within a day.</span></div>
      <div><i>3</i><span><b>Confirm and you are booked</b> for lesson one of three. Your invoice follows from SASS Academy.</span></div>
    </div>
    <div class="fnav"><a class="btn btn-primary" href="https://wa.me/${WA}?text=${encodeURIComponent('Hi Greg, I just sent a lesson request through the SASS Academy site. '+F.name)}" target="_blank" rel="noopener">${I.wa.replace('<svg','<svg width="18" height="18"')} Say hi on WhatsApp</a><button class="btn btn-line" data-act="fReset">Back to the site</button></div></div>`;
  const nav = F.step<5?`<div class="fnav">${F.step>1?`<button class="btn btn-line" data-act="fBack">Back</button>`:''}<button class="btn btn-primary" data-act="fNext">${F.step===4?'Request a lesson':'Continue'}</button></div>`:'';
  $('#root').innerHTML = `<div class="funnel">${side}<main class="funnel-main">
    <div class="funnel-top"><div class="progress">${[1,2,3,4].map(i=>`<i class="${i<=Math.min(F.step,4)?'on':''}"></i>`).join('')}</div><button class="btn btn-sm btn-line" data-act="fReset">Close</button></div>
    ${body}${nav}</main></div>`;
}
ACT.fopt = a => { const box=a.parentElement, k=box.dataset.k, v=a.dataset.v; if(box.dataset.multi){ F[k]=F[k].includes(v)?F[k].filter(x=>x!==v):[...F[k],v]; } else F[k]=v; renderFunnel(); };
function fCollect(){ if(F.step===1){F.name=$('#fn').value.trim();F.phone=$('#fp').value.trim();F.email=$('#fe').value.trim();} if(F.step===4){F.goal=$('#fg').value.trim();} }
ACT.fNext = () => { fCollect(); let err='';
  if(F.step===1 && (!F.name||F.phone.replace(/\D/g,'').length<9)) err='Add your name and a mobile number we can WhatsApp.';
  if(F.step===2 && (!F.swim||!F.exp)) err='Choose an answer for both questions.';
  if(F.step===3 && (!F.days.length||!F.times.length)) err='Pick at least one day and one time.';
  if(err){ $('#ferr').innerHTML=`<p class="err">${err}</p>`; return; }
  if(F.step===4){ S.leads.unshift({id:uid(),name:F.name,phone:F.phone,email:F.email,swim:F.swim,exp:F.exp,days:F.days,times:F.times,friends:F.friends,goal:F.goal,stage:'new',created:iso(today),window:null}); save(); }
  F.step++; renderFunnel(); window.scrollTo(0,0); };
ACT.fBack = () => { fCollect(); F.step--; renderFunnel(); };
ACT.fReset = () => { F={step:1,name:'',phone:'',email:'',swim:'',exp:'',days:[],times:[],friends:'0',goal:''}; location.hash='#/'; };

function route(){
  const h=location.hash||'#/';
  if($('#modal').classList.contains('open')) closeModal();
  window.onscroll=null;
  if(h.startsWith('#/start')) renderFunnel(); else renderSite();
}
window.addEventListener('hashchange',()=>{ route(); window.scrollTo(0,0); });
route();
