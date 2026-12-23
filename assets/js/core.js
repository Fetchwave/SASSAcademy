/* SASS Academy demo: shared data, helpers and icons.
   No server yet. Everything a tester does is saved in their own browser. */
const IMG = id => (w=1200) => `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;
const PH = {
  hero: IMG('1633503640089-9e31cbb0d6cd'),      // red boat, turquoise, paddler
  squad: IMG('1620052687177-9ba9e51a4ea6'),     // aerial three paddlers
  learn: IMG('1596736890254-cef0137163bc'),     // two paddlers calm sea
  learn2: IMG('1633503781499-9d90df3e3c57'),    // aerial red boat
  gru: IMG('1678105079177-2c6dfb1ed6d7'),       // paddler from behind, blue
  super: IMG('1569965335962-2317ff2a7658'),     // dawn open water
  sunset: IMG('1491555256969-8eae57512c17'),    // sunset paddler
  dawn: IMG('1436162716854-dcb9157bfac1'),      // sunrise paddler
  yellow: IMG('1585658896557-c6f5ca07de5d'),    // yellow boat aerial
  split: IMG('1721329816998-9fee1247d095'),     // over under
  beach: IMG('1769980892425-59c1752f0b6c'),     // prepping on beach
  coast: IMG('1730099343718-83989120758d'),     // calm sea and coast
  boats: IMG('1499936324534-c3e0da6694eb'),     // craft on shore
  pair: IMG('1614808222476-296c6f2b08cf'),      // two paddlers
  solo: IMG('1530563064602-ef16c708f460'),      // calm dawn solo
};
const WA = '27835017555';

/* ---------- squads & schedule (from Greg's messages) ---------- */
const SQUADS = {
  learn:{id:'learn',name:'Learn to surfski',short:'Learner',cls:'sq-learn',level:0,desc:'Three private one hour sessions with a coach.'},
  kick:{id:'kick',name:'#KickSASS',short:'KickSASS',cls:'sq-kick',level:1,desc:'Fresh out of the beginner course. Surf zone basics, balance and confidence.'},
  gru:{id:'gru',name:'Gru',short:'Gru',cls:'sq-gru',level:2,desc:'Entry to intermediate. Building distance, stroke and ocean reading.'},
  super:{id:'super',name:'Supergroup',short:'Supergroup',cls:'sq-super',level:3,desc:'Advanced open ocean paddling, downwinds and race pace.'},
  junior:{id:'junior',name:'Juniors',short:'Juniors',cls:'sq-junior',level:1,desc:'Young paddlers learning the ocean together on Saturday mornings.'},
};
const LADDER = ['learn','kick','gru','super'];
const DAYS = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const DAYS_LONG = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const DEFAULT_SCHEDULE = [
  {day:2,time:'06:00',squad:'gru'},{day:2,time:'07:00',squad:'gru'},
  {day:3,time:'06:00',squad:'super'},{day:3,time:'07:00',squad:'kick'},
  {day:4,time:'06:00',squad:'gru'},{day:4,time:'07:00',squad:'gru'},
  {day:5,time:'07:00',squad:'kick'},
  {day:6,time:'06:30',squad:'gru'},{day:6,time:'08:30',squad:'junior'},
  {day:0,time:'07:00',squad:'super'},{day:0,time:'09:00',squad:'kick'},
];

/* ---------- helpers ---------- */
const $ = s => document.querySelector(s);
const esc = s => String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid = () => Math.random().toString(36).slice(2,9);
const today = new Date(); today.setHours(0,0,0,0);
const addDays = (d,n) => {const x=new Date(d);x.setDate(x.getDate()+n);return x};
const iso = d => {const x=new Date(d);return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0')};
const fromIso = s => {const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const MONTHS_LONG = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const fmtD = s => {const d=typeof s==='string'?fromIso(s):s;return d.getDate()+' '+MONTHS[d.getMonth()]};
const fmtDL = s => {const d=typeof s==='string'?fromIso(s):s;return DAYS_LONG[d.getDay()]+' '+d.getDate()+' '+MONTHS_LONG[d.getMonth()]};
const R = n => 'R'+Math.round(n).toLocaleString('en-ZA').replace(/,/g,' ');
const secsTo = s => {const m=Math.floor(s/60),x=Math.round(s%60);return m+':'+String(x).padStart(2,'0')};
const toSecs = t => {const p=String(t).trim().split(':').map(Number);if(p.some(isNaN))return null;return p.length===2?p[0]*60+p[1]:p.length===3?p[0]*3600+p[1]*60+p[2]:null};
const initials = n => n.split(' ').map(x=>x[0]).slice(0,2).join('').toUpperCase();
const sqChip = id => {const s=SQUADS[id];return s?`<span class="chip sqchip ${s.cls}"><span class="dot"></span>${esc(s.short)}</span>`:''};
const seeded = (()=>{let s=42;return()=>{s=(s*9301+49297)%233280;return s/233280}})();
const monthKey = d => d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0');
const nextMonth = addDays(new Date(today.getFullYear(),today.getMonth()+1,1),0);

/* ---------- skills passport: what a paddler signs off at each level ---------- */
const SKILLS = {
  learn:[
    {id:'l1',t:'Carry, launch and land your ski safely'},
    {id:'l2',t:'Set up footplate and rudder pedals'},
    {id:'l3',t:'Balance and a relaxed forward stroke'},
    {id:'l4',t:'Steer with the rudder'},
    {id:'l5',t:'Remount from both sides in deep water'},
    {id:'l6',t:'Hold onto ski and paddle after a swim'},
    {id:'l7',t:'Read the day\'s conditions with your coach'},
  ],
  kick:[
    {id:'k1',t:'Exit through the surf zone between sets'},
    {id:'k2',t:'Return through the surf and dismount under control'},
    {id:'k3',t:'Low brace to stay upright in chop'},
    {id:'k4',t:'Fast remount in choppy water'},
    {id:'k5',t:'Paddle 3 km without stopping'},
    {id:'k6',t:'Leash on, leash off and quick release'},
    {id:'k7',t:'Squad paddling: spacing, signals and calls'},
  ],
  gru:[
    {id:'g1',t:'Catch and ride a runner'},
    {id:'g2',t:'Paddle 8 km in open water'},
    {id:'g3',t:'Turn and hold a line in following seas'},
    {id:'g4',t:'Help a swimmer back onto their ski'},
    {id:'g5',t:'Read wind, swell and tide forecasts yourself'},
    {id:'g6',t:'Time trial inside the Gru band'},
  ],
  super:[
    {id:'s1',t:'Complete a coached downwind'},
    {id:'s2',t:'Remount in big conditions'},
    {id:'s3',t:'Tow a tired paddler'},
    {id:'s4',t:'Lead a group and call the turns'},
    {id:'s5',t:'Plan and log a trip on NSRI SafeTRX'},
    {id:'s6',t:'Time trial inside the Supergroup band'},
  ],
};
const SKILL_LEVELS = ['learn','kick','gru','super'];
const SKILL_NAME = id => { for(const L of SKILL_LEVELS){ const s=SKILLS[L].find(x=>x.id===id); if(s) return s.t; } return id; };

/* ---------- this month's squad programme ---------- */
const PROGRAMME = {
  kick:{block:'Surf zone confidence',weeks:['Launch timing and reading sets','Landings and dismounts','Bracing in the white water','Remount race and squad games']},
  gru:{block:'Runners and rhythm',weeks:['Stroke rate drills on the flat','Catching runners between the buoys','Following seas and steering','Time trial week']},
  super:{block:'Downwind season',weeks:['Race pace intervals','Coached downwind if the southwester blows','Long paddle, 15 km steady','Time trial and recovery paddle']},
  junior:{block:'Ocean basics',weeks:['Balance games and remounts','Surf zone in small waves','Paddling as a team','Fun time trial on the short loop']},
  learn:{block:'Your three lessons',weeks:['Lesson 1: balance, stroke and remounts','Lesson 2: steering and the surf zone','Lesson 3: a short sea paddle with your coach','Next: into #KickSASS or more private sessions']},
};

/* ---------- safety contacts ---------- */
const SAFETY = { nsri:'087 094 9774', nsriTel:'+27870949774', mobile:'112', coach:'083 501 7555' };

/* ---------- shop: photos supplied by SASS Academy. price 0 = price on request ---------- */
const PRODUCTS = [
  ['orka-flex-pro','Orka','Flex Pro','paddle'],['orka-super-flex-pro','Orka','Super Flex Pro','paddle'],['orka-ultra-flex','Orka','Ultra Flex','paddle'],
  ['orka-max-pro','Orka','Max Pro','paddle'],['orka-min-pro','Orka','Min Pro','paddle'],['orka-minni-pro','Orka','Minni Pro','paddle'],
  ['orka-b-minni','Orka','B Minni','paddle'],['orka-inner-pro','Orka','Inner Pro','paddle'],['orka-legend','Orka','Legend','paddle'],
  ['gara-odin','Gara','Odin','paddle',5200,['Surfski','River','Marathon','Sprint'],false],['gara-odin-s','Gara','Odin S','paddle',5200,['Surfski','River','Marathon'],true],
  ['gara-odin-xs','Gara','Odin XS','paddle',5200,['Surfski','River'],true],['gara-odin-l','Gara','Odin L','paddle',5200,['Surfski','River','Marathon','Sprint'],false],
  ['gara-freya','Gara','Freya','paddle',5200,['Surfski','River','Marathon','Sprint'],true],
  ['fennix-1','Fenn','Fennix 1','paddle'],['fennix-2','Fenn','Fennix 2','paddle'],['fennix-3','Fenn','Fennix 3','paddle'],['fennix-s','Fenn','Fennix S','paddle'],
  ['v4-pfd','Vaikobi','V4 Ocean Racing','jacket'],['vxp2-pfd','Vaikobi','VXPII','jacket'],
  ['vcold-top','Vaikobi','VCOLD Hydroflex Top','wear'],
  ['leash-swivel','Downwind','Surfski Leash','extra'],['leash-fixed','Downwind','Surfski Leash Fixed','extra'],
  ['paddle-bag','Downwind','Paddle Bag','extra'],['phone-pouch','Downwind','Waterproof Phone Bag','extra'],
].map(([id,brand,name,cat,price=0,uses,kids])=>({id,brand,name,cat,price,uses,kids}));
const COLOURS = {'v4-pfd':['Orange','Green','Yellow','Pink','Blue'],'vxp2-pfd':['Orange','Yellow','Pink','Blue','Black'],'vcold-top':['Black','Orange','Yellow','Pink','Blue'],'leash-swivel':['Blue','Red','Black'],'leash-fixed':['Blue','Red','Black'],'phone-pouch':['Orange','Lime','Blue','Black']};
const SWATCH = {Orange:'#FF6A1F',Green:'#8BE04E',Yellow:'#F5EE1B',Pink:'#FF1FA8',Blue:'#35A2F4',Black:'#17191C',Red:'#E5391F',Lime:'#D8F01C'};
const SHOP_CATS = [['all','All'],['paddle','Paddles'],['jacket','Life jackets'],['wear','Clothing'],['extra','Leashes and bags']];
const PR = id => PRODUCTS.find(p=>p.id===id);
const PLANS = [
  {id:'dropin',name:'Single session',unit:'per session',d:'Pay when you paddle. One squad session at a time.'},
  {id:'standard',name:'Squad month',unit:'per month',d:'Every session your squad runs, all month.'},
  {id:'unlimited',name:'Squad month plus',unit:'per month',d:'Your squad, and any squad below yours.'},
];
function buildDemo(){
  const names = [
    ['Thandi Mokoena','gru'],['Pieter van Wyk','super'],['Aisha Naidoo','gru'],['Craig Fourie','super'],
    ['Lerato Dlamini','kick'],['Megan Botha','gru'],['Sipho Ndlovu','super'],['Jared Pillay','gru'],
    ['Nadia Govender','kick'],['Ruan Steyn','super'],['Kim Reddy','gru'],['Bongani Zulu','kick'],
    ['Tessa Muller','gru'],['Dylan Moodley','kick'],['Zanele Khumalo','gru'],['Grant Oosthuizen','super'],
    ['Priya Singh','kick'],['Liam Coetzee','gru'],['Kayla Petersen','kick'],['Mandla Shezi','gru'],
    ['Sam Ellis','junior'],['Ella Naidoo','junior'],['Noah Pretorius','junior'],['Mia Sithole','junior']
  ];
  const members = names.map(([name,squad],i)=>({
    id:'m'+i,name,squad,phone:'0'+(82+i%3)+' '+(100+i*7)+' '+(2000+i*37),email:name.toLowerCase().replace(/[^a-z]+/g,'.')+'@example.com',
    kit:{ski:squad!=='super'&&i%3!==0,paddle:squad==='kick'||squad==='junior'||i%4===0,pfd:squad!=='super'||i%2===0,leash:squad!=='super'},
    zoho:'ZC'+(40210+i),joined:iso(addDays(today,-(30+i*19))),plan:squad==='super'?'unlimited':'standard'
  }));
  // safety, health, agreements and skills for every paddler
  const REL=['Partner','Spouse','Parent','Brother','Sister','Friend'];
  const FIRST=['Sarah','David','Lindiwe','Johan','Anita','Themba','Claire','Rajesh','Nomsa','Mark','Fiona','Kagiso'];
  const LAST=['Mokoena','van Wyk','Naidoo','Fourie','Dlamini','Botha','Ndlovu','Pillay'];
  members.forEach((m,i)=>{
    const isJ=m.squad==='junior';
    m.status='active'; m.demo=true;
    m.dob = iso(new Date(isJ?2013+(i%4):1975+(i*3)%28,(i*5)%12,1+(i*7)%27));
    m.suburb=['Umhlanga','Durban North','Ballito','La Lucia','Westville','Morningside'][i%6];
    m.emergency = (i===9||i===17)?[]:[{name:FIRST[i%12]+' '+(isJ?m.name.split(' ').pop():LAST[(i+3)%8]),rel:isJ?'Parent':REL[i%6],phone:'08'+(2+i%3)+' 55'+(i%10)+' '+(3100+i*41)}].concat(i%3===0?[{name:FIRST[(i+5)%12]+' '+LAST[(i+1)%8],rel:'Friend',phone:'07'+(1+i%3)+' 44'+(i%10)+' '+(2200+i*13)}]:[]);
    m.medical = {aid:['Discovery Health','Bonitas','Momentum Health','Medshield','None'][i%5],aidNo:i%5===4?'':String(41000000+i*7713),conditions:i===3?['Asthma']:i===12?['Severe allergy']:i===20?['Asthma']:[],notes:i===3?'Carries an inhaler in his PFD pocket':i===12?'Bee sting allergy, EpiPen in dry bag':i===20?'Pump in kit bag':'',meds:''};
    m.swim = i%7===5?'Yes, not strongly':'Yes, comfortably';
    m.agreements = (i===14)?{}:{indemnity:iso(addDays(today,-(20+i*9))),conduct:iso(addDays(today,-(20+i*9))),popia:iso(addDays(today,-(20+i*9))),medicalConsent:iso(addDays(today,-(20+i*9))),media:i%4!==1};
    m.guardian = isJ?{name:m.emergency[0]?.name||'',phone:m.emergency[0]?.phone||'',email:'parent'+i+'@example.com',rel:'Parent'}:null;
    m.pfdSize=['S','M','L','XL'][i%4];
    m.memberNo='SASS'+String(1001+i);
    m.skills={};
    const lvl=SQUADS[m.squad].level;
    Object.entries(SKILLS).forEach(([L,list])=>{ const need=SQUADS[L].level; list.forEach((sk,j)=>{ if(need<lvl || (need===lvl && (j+i)%3!==0)) m.skills[sk.id]=iso(addDays(today,-(10+((i+j)*11)%200))); }); });
    if(isJ) SKILLS.learn.forEach((sk,j)=>{ if(j<5) m.skills[sk.id]=iso(addDays(today,-(15+j*9))); });
    m.notify={briefs:true,squad:true,community:true,billing:true};
  });
  members.push({id:'mp1',demo:true,name:'Chloe Bennett',squad:'learn',phone:'082 555 0190',email:'chloe@example.com',kit:{ski:true,paddle:true,pfd:true,leash:true},zoho:'Not linked',joined:iso(addDays(today,-1)),plan:'course',status:'pending',dob:'1991-04-12',suburb:'Umhlanga',
    emergency:[{name:'Tom Bennett',rel:'Spouse',phone:'083 555 0191'}],medical:{aid:'Discovery Health',aidNo:'48812231',conditions:[],notes:'',meds:''},swim:'Yes, comfortably',exp:'A bit, flatwater',start:'course',
    agreements:{indemnity:iso(addDays(today,-1)),conduct:iso(addDays(today,-1)),popia:iso(addDays(today,-1)),medicalConsent:iso(addDays(today,-1)),media:true},guardian:null,pfdSize:'M',memberNo:'SASS1025',skills:{},notify:{briefs:true,squad:true,community:true,billing:true}});
  members.push({id:'mp2',demo:true,name:'Warren Pike',squad:'learn',phone:'084 555 0122',email:'warren@example.com',kit:{ski:false,paddle:false,pfd:false,leash:false},zoho:'Not linked',joined:iso(today),plan:'standard',status:'pending',dob:'1984-09-02',suburb:'Ballito',
    emergency:[{name:'Jenny Pike',rel:'Spouse',phone:'082 555 0123'},{name:'Rob Pike',rel:'Brother',phone:'071 555 0124'}],medical:{aid:'Bonitas',aidNo:'77120934',conditions:[],notes:'',meds:''},swim:'Yes, comfortably',exp:'Yes, ocean',start:'squad',ownKit:'Own ski and paddle',
    agreements:{indemnity:iso(today),conduct:iso(today),popia:iso(today),medicalConsent:iso(today),media:false},guardian:null,pfdSize:'L',memberNo:'SASS1026',skills:{},notify:{briefs:true,squad:true,community:true,billing:true}});
  // time trials: 4 over past months, home course 5 km
  const base = {super:1500,gru:1780,kick:2100,junior:2250};
  const tts = [];
  [-112,-84,-49,-14].forEach((off,k)=>{
    const results = members.filter(m=>m.status==='active').filter((m,i)=>m.squad!=='junior'||k>1).filter((m,i)=>((i+k)%5)!==0).map((m,i)=>{
      const imp = 1-(k*0.012)-(m.squad==='kick'?k*0.018:0);
      const noise = (seeded()-.5)*120;
      return {memberId:m.id,secs:Math.round(base[m.squad]*imp+noise+(parseInt(m.id.slice(1))%6)*22)};
    });
    tts.push({id:'tt'+k,date:iso(addDays(today,off)),course:'Home course',distance:5,
      conditions:['Light NE, 0.8 m swell, flat inside','SW 12 kts, 1.2 m, choppy back line','Glassy, 0.6 m, slight current north','NE 8 kts, 1.0 m, clean sets'][k],results});
  });
  tts.forEach((t,k)=>{ const f=Math.min(...t.results.map(r=>r.secs)); [['m0',[1.262,1.238,1.214,1.178]],['m4',[1.52,1.47,1.41,1.36]]].forEach(([id,v])=>{ const r=t.results.find(x=>x.memberId===id); if(r) r.secs=Math.round(f*v[k]); }); });
  // sessions history + upcoming briefs
  const briefs = {}, attendance = {};
  for(let d=-27; d<=1; d++){
    const day = addDays(today,d);
    DEFAULT_SCHEDULE.filter(s=>s.day===day.getDay()).forEach(s=>{
      const sid = iso(day)+'_'+s.time+'_'+s.squad;
      const pool = members.filter(m=>m.squad===s.squad&&m.status==='active');
      if(d<=0){
        attendance[sid] = pool.filter((m,i)=>seeded()>.3).map(m=>m.id);
      }
    });
  }
  // leads for beginners course
  const leads = [
    {id:uid(),demo:true,name:'Jacques Viljoen',phone:'082 555 0142',email:'jacques@example.com',swim:'Yes, comfortably',exp:'Never',days:['Sat','Sun'],times:['Early morning'],friends:'1',goal:'Want to join my brother in a squad by autumn.',stage:'new',created:iso(addDays(today,-1)),window:null},
    {id:uid(),demo:true,name:'Busi Mahlangu',phone:'083 555 0177',email:'busi@example.com',swim:'Yes, comfortably',exp:'A bit, flatwater',days:['Tue','Thu'],times:['Early morning'],friends:'0',goal:'Fitness and getting comfortable in the surf.',stage:'new',created:iso(addDays(today,-3)),window:null},
    {id:uid(),demo:true,name:'Heinrich Kruger',phone:'084 555 0119',email:'heinrich@example.com',swim:'Yes, not strongly',exp:'Never',days:['Wed','Fri'],times:['Late morning'],friends:'0',goal:'',stage:'proposed',created:iso(addDays(today,-4)),window:{date:iso(addDays(today,3)),time:'07:30',note:'Light offshore, small swell'}},
    {id:uid(),demo:true,name:'Fatima Essop',phone:'082 555 0168',email:'fatima@example.com',swim:'Yes, comfortably',exp:'Yes, ocean',days:['Sat'],times:['Early morning'],friends:'2',goal:'Bringing two friends, all keen.',stage:'booked',created:iso(addDays(today,-8)),window:{date:iso(addDays(today,1)),time:'07:45',note:'Session 1 of 3'}},
    {id:uid(),demo:true,name:'Marco Ferreira',phone:'072 555 0133',email:'marco@example.com',swim:'Yes, comfortably',exp:'A bit, flatwater',days:['Sun'],times:['Early morning'],friends:'0',goal:'',stage:'course',created:iso(addDays(today,-16)),window:{date:iso(addDays(today,-2)),time:'07:30',note:'Session 2 of 3 done'},done:2},
    {id:uid(),demo:true,name:'Olivia Hart',phone:'076 555 0101',email:'olivia@example.com',swim:'Yes, comfortably',exp:'Never',days:['Sat'],times:['Early morning'],friends:'0',goal:'',stage:'graduated',created:iso(addDays(today,-30)),window:null,done:3},
  ];
  // orders
  const orders = [
    {id:uid(),memberId:'m4',type:'gear',items:[['Paddle (club agent order)',1]],total:0,note:'Wants to test two brands first',status:'quote',date:iso(addDays(today,-2))},
    {id:uid(),memberId:'m7',type:'gear',items:[['Life jacket',1],['Leash',1]],total:1850,status:'invoiced',zoho:'INV-001284',date:iso(addDays(today,-6))},
    {id:uid(),memberId:'m12',type:'gear',items:[['Leash',1]],total:450,status:'new',date:iso(addDays(today,-1))},
  ];
  members.filter(m=>m.status==='active').forEach((m,i)=>{ if(i%3!==2) orders.push({id:uid(),memberId:m.id,type:'month',month:monthKey(nextMonth),items:[[SQUADS[m.squad].short+' squad month',1]],total:m.plan==='unlimited'?1100:850,status:i%2?'new':'invoiced',zoho:i%2?null:'INV-00'+(1300+i),date:iso(addDays(today,-(i%5)))}); });
  // invoices synced from Zoho (read only in app)
  const invoices = [];
  const curM = monthKey(today), prevM = monthKey(addDays(new Date(today.getFullYear(),today.getMonth(),1),-1));
  members.filter(m=>m.status==='active').forEach((m,i)=>{
    const amt = m.plan==='unlimited'?1100:850;
    invoices.push({number:'INV-00'+(1200+i),memberId:m.id,month:prevM,date:prevM+'-01',due:prevM+'-07',total:amt,status:'paid',reminded:null});
    if(i%7!==6) invoices.push({number:'INV-00'+(1240+i),memberId:m.id,month:curM,date:curM+'-01',due:curM+'-07',total:amt,status: i%6===1?'overdue':(i%5===3?'sent':'paid'),reminded:null});
  });
  invoices.push({number:'INV-001284',memberId:'m7',month:curM,date:iso(addDays(today,-6)),due:iso(addDays(today,8)),total:1850,status:'sent',reminded:null});
  const posts = [
    {id:uid(),aud:'all',title:'Time trial next Saturday',body:'Home course, 5 km. Times help us place you in the right squad and show your progress. All squads welcome, juniors do the short loop.',date:iso(addDays(today,-1)),pinned:true},
    {id:uid(),aud:'gru',title:'Gru: Thursday focus',body:'Exits through the surf zone. We will run three launches and three landings before heading out. Arrive ten minutes early to set up.',date:iso(addDays(today,-2))},
    {id:uid(),aud:'kick',title:'Welcome to #KickSASS, Olivia',body:'Olivia finished her three lessons this week and joins Wednesday mornings. Make her feel at home.',date:iso(addDays(today,-3))},
    {id:uid(),aud:'super',title:'Downwind run on the cards',body:'If the southwester shows up on Sunday as forecast we will swap the session for a downwind. Watch the brief on Saturday.',date:iso(addDays(today,-4))},
    {id:uid(),aud:'all',title:'Gear evening at the club',body:'Try paddles, leashes and life jackets from different brands. SASS Academy is an agent for all the main suppliers so you can order through us.',date:iso(addDays(today,-6))},
  ];
  const tours = [
    {id:uid(),demo:true,name:'Rachel Green',email:'rachel@example.com',people:4,when:'April school holidays',where:'Zululand',note:'Family of four, two teens with some paddling.',status:'new',date:iso(addDays(today,-2))},
  ];
  const incidents=[
    {id:uid(),date:iso(addDays(today,-9)),session:'Gru 06:00',type:'Capsize and swim',severity:'Low',people:'Megan Botha',what:'Capsized on the second set coming in. Held onto ski and paddle, remounted inside with help.',action:'Coached through the remount. Added extra landing practice for Gru.',nsri:false},
    {id:uid(),date:iso(addDays(today,-23)),session:'Supergroup 07:00',type:'Equipment damage',severity:'Low',people:'Ruan Steyn',what:'Rudder cable snapped 2 km out in a 15 kt southwester.',action:'Escorted back by two paddlers. Club ski checked and cable replaced.',nsri:false},
  ];
  leads.unshift({id:'l_mp1',demo:true,memberId:'mp1',name:'Chloe Bennett',phone:'082 555 0190',email:'chloe@example.com',swim:'Yes, comfortably',exp:'A bit, flatwater',days:['Sat','Sun'],times:['Early morning'],friends:'0',goal:'Signed up in the app.',stage:'new',created:iso(addDays(today,-1)),window:null});
  orders.splice(0,1,{id:uid(),memberId:'m4',type:'gear',items:[['Orka Flex Pro',1]],lines:[{id:'orka-flex-pro',opt:'',qty:1}],total:0,status:'quote',date:iso(addDays(today,-2))});
  orders.splice(2,1,{id:uid(),memberId:'m12',type:'gear',items:[['Gara Odin S',1]],lines:[{id:'gara-odin-s',opt:'',qty:1}],total:5200,status:'new',date:iso(addDays(today,-1))});
  return {v:6,cart:{},incidents,signups:[],members,tts,briefs,attendance,leads,orders,invoices,posts,tours,schedule:DEFAULT_SCHEDULE,
    prices:{course:1950,private:650,standard:850,unlimited:1100,dropin:180},
    inventory:{ski:12,paddle:16,pfd:20,leash:16},
    thresholds:{super:110,gru:125},
    zoho:{connected:true,org:'SASS Academy (Be Ocean Active division)',dc:'zoho.com',lastSync:new Date().toISOString(),webhook:true},
    me:'m0', requests:[]};
}
let S;
function load(){ try{ const raw=localStorage.getItem('sass-demo'); if(raw){ const p=JSON.parse(raw); if(p.v===6){S=p;return} } }catch(e){} S=buildDemo(); }
function save(){ try{ localStorage.setItem('sass-demo',JSON.stringify(S)) }catch(e){} }
load();
/* Demo stays alive on any date: every squad always has a brief for its next session day. */
const nowHM = () => { const d=new Date(); return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0'); };
function nextDay(squad){ for(let i=0;i<14;i++){ const d=addDays(today,i); const s=sessionsOn(d).filter(x=>x.squad===squad&&(i>0||x.time>nowHM())); if(s.length) return s.map(x=>({...x,offset:i})); } return []; }
const DEMO_BRIEF = {
  kick:'Small and friendly. We practise launches between the sets, then an easy paddle along the backline. Bring water and a bright top.',
  gru:'Clean with a light northeaster building after 08:00. Warm up inside the backline, then we work on catching runners between the buoys.',
  super:'Southwester due mid morning. Race pace intervals first, then we ride the runners home. Leashes on before we leave the beach.',
  junior:'Flat and warm. Balance games, remounts and a fun relay. Parents, please be on the beach by 09:20.'};
function freshBriefs(){ let ch=false; Object.keys(DEMO_BRIEF).forEach(q=>{ const list=nextDay(q); if(!list.length||list.some(s=>S.briefs[s.id])) return;
  const pool=S.members.filter(m=>m.squad===q&&m.status==='active'&&m.demo);
  list.forEach((s,n)=>{ const o={}; pool.forEach((m,i)=>{ if(m.id===S_FIRST[q]) return; if(i%list.length===n&&i%4!==3) o[m.id]='in'; else if(i%6===5) o[m.id]='out'; });
    S.briefs[s.id]={status:q==='super'?'caution':'go',wind:q==='super'?'SW 14 kts':'NE 8 kts',swell:q==='super'?'1.6 m':'0.9 m',temp:'23°C',tide:'Low 06:12',text:DEMO_BRIEF[q],published:true,deadline:'18:00',optIn:o,kitOut:{},img:null}; }); ch=true; }); if(ch) save(); }
const S_FIRST={gru:'m0',super:'m1',kick:'m4',junior:'m20'};
const M = id => S.members.find(m=>m.id===id);

/* sessions for a date */
function sessionsOn(d){ return S.schedule.filter(s=>s.day===d.getDay()).sort((a,b)=>a.time.localeCompare(b.time)).map(s=>({...s,date:iso(d),id:iso(d)+'_'+s.time+'_'+s.squad})); }
function nextSessionFor(squad, from=today){ for(let i=0;i<14;i++){ const d=addDays(from,i); const s=sessionsOn(d).filter(x=>x.squad===squad); if(s.length) return {...s[0], offset:i}; } return null; }
function upcoming(squads, days=7){ const out=[]; for(let i=0;i<days;i++){ sessionsOn(addDays(today,i)).forEach(s=>{ if(squads.includes(s.squad)) out.push({...s,offset:i}); }); } return out; }
function ttStats(tt){ const r=[...tt.results].sort((a,b)=>a.secs-b.secs); const f=r[0]?.secs||1; return r.map((x,i)=>({...x,rank:i+1,pct:x.secs/f*100})); }
function suggestSquad(pct){ return pct<=S.thresholds.super?'super':pct<=S.thresholds.gru?'gru':'kick'; }

/* ---------- toast / modal ---------- */
let toastT;
function toast(msg){ const t=$('#toast'); t.querySelector('span').textContent=msg; t.classList.add('show'); clearTimeout(toastT); toastT=setTimeout(()=>t.classList.remove('show'),2600); }
function openModal(html){ $('#modalBox').className='modal'; $('#modalBox').innerHTML=html; $('#modal').classList.add('open'); document.body.style.overflow='hidden'; }
function closeModal(){ $('#modal').classList.remove('open'); document.body.style.overflow=''; }
$('#modal').addEventListener('click',e=>{ if(e.target.id==='modal') closeModal(); });
document.addEventListener('keydown',e=>{ if(e.key==='Escape') closeModal(); });

/* ---------- icons ---------- */
const I = {
  wave:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 12c2.5-3 5-3 7.5 0s5 3 7.5 0 3.5-2 5-1"/><path d="M2 17c2.5-3 5-3 7.5 0s5 3 7.5 0 3.5-2 5-1"/><path d="M2 7c2.5-3 5-3 7.5 0s5 3 7.5 0 3.5-2 5-1"/></svg>',
  home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7v9a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z"/></svg>',
  cal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
  clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6"/></svg>',
  users:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5"/><circle cx="17" cy="9" r="2.5"/><path d="M17 14.5c2.3 0 4 1.5 4.5 4"/></svg>',
  user:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4.2-6 8-6s7 2 8 6"/></svg>',
  grid:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></svg>',
  sun:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5L20 7"/></svg>',
  funnel:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h18l-7 9v6l-4 2v-8z"/></svg>',
  bag:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8h14l-1 13H6z"/><path d="M9 8V6a3 3 0 016 0v2"/></svg>',
  rand:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="20" height="13" rx="3"/><circle cx="12" cy="12.5" r="2.5"/><path d="M6 10v5M18 10v5"/></svg>',
  mega:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10v4h4l6 4V6L7 10z"/><path d="M17 9a4 4 0 010 6"/></svg>',
  map:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/></svg>',
  cog:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z"/></svg>',
  wa:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.1-.3.3-.1.6.2.3.7 1.2 1.5 1.9 1 .9 1.9 1.2 2.2 1.3.3.1.4.1.6-.1l.8-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.1.1.6-.1 1.2z"/></svg>',
};
const LOGO = `<span class="brand-mark"><svg viewBox="0 0 24 24" fill="none" stroke="#0A2550" stroke-width="2.4" stroke-linecap="round"><path d="M3 14c2.2-2.6 4.4-2.6 6.6 0s4.4 2.6 6.6 0c1.2-1.4 2.6-2 4-1.6"/><path d="M6 9.5l9-4.5"/></svg></span>`;
const brand = (sub='by Be Ocean Active') => `<a class="brand" href="#/" data-go="#/">${LOGO}<span><b>SASS Academy</b><small>${sub}</small></span></a>`;
document.addEventListener('click',e=>{
  const g = e.target.closest('[data-go]');
  if(g){ e.preventDefault(); closeModal(); const to=g.dataset.go; if(to.startsWith('#/')&&!to.includes('#',1)){ location.hash=to.slice(1)?to:'#/'; } return; }
  const a = e.target.closest('[data-act]');
  if(a && ACT[a.dataset.act]){ e.preventDefault(); ACT[a.dataset.act](a, e); }
});
const ACT = {};
ACT.close = closeModal;

freshBriefs();
save();
Object.assign(I,{
  back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
  chev:'<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
  shield:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M12 8v5M12 16h.01"/></svg>',
  phone:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2"/></svg>',
  heart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z"/><path d="M8 11h2l1-2 2 4 1-2h2"/></svg>',
  doc:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/></svg>',
  lifebuoy:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M5.6 5.6l3.6 3.6M14.8 14.8l3.6 3.6M18.4 5.6l-3.6 3.6M9.2 14.8l-3.6 3.6"/></svg>',
  alert:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l10 18H2z"/><path d="M12 10v4M12 17h.01"/></svg>',
  plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  print:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 9V3h10v6M7 18H4v-7h16v7h-3"/><path d="M7 14h10v7H7z"/></svg>',
  userplus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="4"/><path d="M2 21c.8-4 3.6-6 7-6s6.2 2 7 6M19 8v6M16 11h6"/></svg>',
});
