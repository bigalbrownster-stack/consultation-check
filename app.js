// Each section: [tab name, say-aloud line, [[group, [[item, detail]]]]]. Item text is the saved key: keep it unique.
const S=[
["Open","“I’m recording this to help write the notes. Is that all right?”",[
 ["Start",[["Introduce yourself","Name and role"],["Consent","Visit, assessment and recording"],["Who is present","Patient, family, carers, colleagues"],["Start time","Say it aloud"],["Identity checked","Against the record, per local policy"],["Reason for visit","Referral source, date and complaint"]]]]],
["Story","“So you have … but no …. What worries you most?”",[
 ["Presenting complaint",[["Onset and duration","When and how it started"],["Trajectory","Constant, intermittent, fluctuating, progressive"],["Character and site","Include radiation"],["Severity","Score or effect on function"],["Aggravating and relieving","What makes it better or worse"],["Associated symptoms","What else came with it"],["Before it started","What they were doing"]]],
 ["Red flags, including negatives",[["Chest pain, sweating","Cardiac"],["Breathlessness, haemoptysis","Respiratory"],["Fever, rigors","Infection, sepsis"],["Focal weakness, new confusion","Neurological"],["Bleeding, black stool","Gastrointestinal"],["Weight loss, night sweats","Systemic"],["Collapse, head injury","Syncope or trauma"]]],
 ["Their view and others’",[["Ideas, concerns, expectations","In their words"],["Collateral","Family, carers, ambulance sheet"],["Baseline 24 to 48 hours ago","What they could do then"]]]]],
["History","“Let’s check your medicines and allergies together.”",[
 ["Problems",[["Active conditions","Under current management"],["Past medical history","Admissions, organ failure"],["Surgery and implants","Include pacemaker or other devices"],["Family history","Where relevant"]]],
 ["Medicines",[["Allergies and reaction","Agent and exact reaction"],["Regular medicines","Dose and frequency"],["Recent changes","Started, stopped, altered"],["Over the counter and herbal","Include inhalers, creams, patches"],["High-risk medicines","Anticoagulant, insulin, opioid, steroid"],["Adherence","Dosette box, swallowing, missed doses"]]],
 ["Habits",[["Smoking","Pack-years"],["Alcohol","Units a week"],["Other substances","If relevant"]]]]],
["Exam","Name what is normal too: “Chest clear, no crackles or wheeze.”",[
 ["Observations, said aloud",[["Respiratory rate","Accessory muscle use"],["SpO2 and oxygen","Air or device, flow, target scale"],["Blood pressure","Lying and standing if safe"],["Pulse","Rate and rhythm"],["ACVPU","Including new confusion"],["Temperature","In °C"],["NEWS2","Total score and risk band"]]],
 ["Examination",[["General","Distress, hydration, pallor, jaundice, oedema"],["Cardiovascular","Heart sounds, murmurs, JVP, perfusion, calves"],["Respiratory","Expansion, percussion, air entry, added sounds"],["Abdomen","Distension, tenderness, guarding, bowel sounds"],["Neurology","Cranial nerves, tone, power, sensation, pupils"],["Musculoskeletal","Joints, bony tenderness, range of movement"],["Skin and pressure areas","Rash, bruising, sacrum, heels, wounds"],["Lines and equipment","Catheter, cannula, oxygen, devices"]]],
 ["Bedside tests",[["Glucose and ketones","Capillary"],["Urinalysis","Dipstick, sample sent"],["12-lead ECG","Rate, rhythm, intervals, ischaemia"],["Bladder scan","Post-void volume"],["Bloods taken","What and how urgent"]]]]],
["Life","“Since this started, what have you needed help with?”",[
 ["Geriatric assessment",[["Clinical Frailty Scale","1 to 9, before this illness"],["Cognition and delirium","4AT or CAM, against baseline"],["Mood","Low mood, anxiety"],["Mobility and transfers","Baseline and now, aid, gait"],["Falls","How, how often, head injury, fracture risk"],["Personal care","Washing, dressing, toileting"],["Household tasks","Cooking, shopping, medicines"],["Continence","Bladder, bowels, catheter"],["Nutrition and hydration","Appetite, weight, MUST"],["Swallowing and mouth","Choking, teeth"],["Vision and hearing","Aids present and working"],["Sleep and pain","Current pattern"]]],
 ["Home",[["Home layout","Stairs, commode, bed"],["Care package","Agency, calls a day"],["Family support","Who, and carer strain"],["Access","Key safe, entry"],["Hazards","For future visitors"],["Safeguarding","Any concern"]]]]],
["Wishes","“If you became more unwell, what would you want us to do?”",[
 ["Planning ahead",[["Capacity","For the decision in hand"],["DNACPR or ReSPECT","Existing form, or needed"],["Treatment escalation","Ceiling of care"],["Lasting Power of Attorney","Health and welfare, or finance"],["Preferences","Home or hospital, what matters"],["Next of kin","Who to contact"]]]]],
["Wrap","“To sum up: I think …. We will …. Call us if ….”",[
 ["Impression",[["Working diagnosis","With acuity and frailty"],["Differentials","Most likely first"],["Safe at home?","Stability and why"]]],
 ["Plan",[["Investigations","Bloods, imaging, microbiology"],["Treatment","Drug, dose, route, duration"],["Medicines held or stopped","And when to review"],["Oxygen and fluids","Target range, volume"],["Given today","Dose, route, batch, expiry"],["Referrals","Physio, OT, SALT, dietetics, social"],["Monitoring","How often observations"]]],
 ["Close",[["Safety net","What to watch for, who to call"],["Understanding checked","Questions invited"],["Next contact","When and who"],["GP actions","Say them aloud"],["Reminders","Office or team tasks"],["End time","Say it aloud"]]]]]];
const KEY="consultCheck";let ticked=new Set();
try{ticked=new Set(JSON.parse(localStorage.getItem(KEY))||[])}catch(e){}
let at=0;const $=id=>document.getElementById(id);
const items=i=>S[i][2].flatMap(g=>g[1]);
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify([...ticked]))}catch(e){}};
function el(tag,text,cls){const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n}
function group(name,rows,after){const f=document.createDocumentFragment(),g=el("div",null,"group");f.append(el("h2",name),g);
 for(const[t,d]of rows){const l=el("label"),c=el("input"),w=el("div");c.type="checkbox";c.checked=ticked.has(t);
  c.onchange=()=>{c.checked?ticked.add(t):ticked.delete(t);save();after()};w.append(el("b",t),el("span",d));l.append(c,w);g.append(l)}
 return f}
function tabs(){$("tabs").replaceChildren(...S.concat([["Left"]]).map((s,i)=>{const b=el("button",s[0],i===at?"on":"");
 const all=i<S.length?items(i):S.flatMap((_,j)=>items(j)),n=all.filter(x=>ticked.has(x[0])).length;
 b.append(el("small",i<S.length?`${n}/${all.length}`:`${all.length-n}`));b.onclick=()=>show(i);return b}))}
function draw(){const v=$("view");v.replaceChildren();
 if(at<S.length){v.append(el("h1",S[at][0]),el("p",S[at][1],"say"));for(const[n,r]of S[at][2])v.append(group(n,r,tabs))}
 else{v.append(el("h1","What’s left"));let any=false;
  S.forEach((s,i)=>{const r=items(i).filter(x=>!ticked.has(x[0]));if(r.length){any=true;v.append(group(s[0],r,tabs))}});
  if(!any)v.append(el("p","All covered.","done"));
  const b=el("button","Reset for next patient","reset");b.onclick=()=>{if(confirm("Clear all ticks?")){ticked.clear();save();show(0)}};v.append(b)}
 $("back").disabled=at===0;$("next").disabled=at===S.length;$("left").disabled=at===S.length}
function show(i){at=i;tabs();draw();scrollTo(0,0)}
$("back").onclick=()=>show(at-1);$("next").onclick=()=>show(at+1);$("left").onclick=()=>show(S.length);
show(0);
if("serviceWorker"in navigator)navigator.serviceWorker.register("sw.js");
