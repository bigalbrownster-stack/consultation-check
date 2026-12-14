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
// Presenting problems: history prompts, red flags and the examinations they call for.
const F={
"Chest pain":{ex:["Cardiovascular","Respiratory"],h:[["SOCRATES","Site, onset, character, radiation, timing, severity"],["Cardiac pattern","Over 15 minutes, sweating, nausea, breathless"],["Exertion","New, worsening, or at rest"],["Pleuritic or positional","Worse on breathing or lying flat"],["Cardiac history and risk","IHD, hypertension, diabetes, smoking, family"],["GTN and response","Dose, times, effect"],["12-lead ECG","Compare with old; repeat if pain recurs"]]},
"Breathlessness":{ex:["Respiratory","Cardiovascular"],h:[["Onset","Sudden or gradual"],["Exercise tolerance","Now against usual (MRC grade)"],["Orthopnoea and night attacks","Pillows, waking breathless"],["Cough and sputum","Change in colour or amount"],["Haemoptysis or pleuritic pain","Think PE"],["Calf pain or swelling","Think DVT"],["Weight and ankles","Against dry weight"],["Inhalers and oxygen","Use, technique, rescue pack, target range"]]},
"Fall or collapse":{ex:["Neurology","Cardiovascular","Bones and joints"],h:[["Before","Activity, dizziness, palpitations, warning"],["During","Trip or blackout, head strike, how landed"],["After","Long lie, got up alone, who helped"],["Now","Pain, injury, weakness, further falls"],["Fear of falling","Activities stopped"],["Falls in past year","Pattern and frequency"],["Culprit medicines","Antihypertensive, diuretic, sedative, anticholinergic"],["Anticoagulant and head injury","Say whether present"],["Bone health","Fracture, steroids, osteoporosis"],["Lying and standing BP","At 1 and 3 minutes"]]},
"Confusion":{ex:["Neurology","Abdomen","Respiratory"],h:[["Onset and fluctuation","Against usual cognition, collateral"],["Type","Agitated, or quiet and sleepy"],["Infection","Chest, urine, skin"],["Pain, constipation, retention","Common hidden causes"],["Hydration and nutrition","Intake, weight"],["Medicines and alcohol","New, stopped, opioids, withdrawal"],["Sleep and surroundings","Glasses, hearing aids, moves"],["Head injury or anticoagulant","Ask directly"],["4AT","Say the score"]]},
"Fever or sepsis":{ex:["Respiratory","Abdomen","Skin"],h:[["Fever and rigors","Or feeling cold, generally unwell"],["Chest source","Cough, sputum, breathless"],["Urine source","Dysuria, frequency, catheter"],["Gut source","Pain, diarrhoea, vomiting"],["Skin and joint source","Redness, heat, wounds, lines"],["Neuro source","Neck stiffness, photophobia, rash"],["New confusion or mottling","Sepsis red flags"],["Urine output","Last passed"],["Immunosuppression","Steroids, chemotherapy, diabetes"],["Antibiotics and cultures","Allergy, recent courses, samples first"]]},
"Abdomen or bowels":{ex:["Abdomen"],h:[["Pain SOCRATES","Including back or shoulder"],["Nausea and vomiting","Blood or coffee grounds"],["Bowel habit","Last motion, change, stool type"],["Black or bloody stool","Amount, how often"],["Swallow, appetite, weight","Recent change"],["Urine","Symptoms, retention"],["NSAIDs, anticoagulant, iron","Bleeding and constipation"],["Recent antibiotics","C. difficile risk"]]},
"Urine or kidneys":{ex:["Abdomen","Fluid status"],h:[["Urine output","Amount and change"],["Urinary symptoms","Dysuria, frequency, flank pain, blood"],["Retention or catheter","Draining, blocked, bypassing"],["Fluids in and out","Intake, vomiting, diarrhoea"],["Nephrotoxins","NSAID, ACE inhibitor, diuretic, antibiotic"],["Baseline creatinine","Known CKD"],["Sick day rules","Medicines to hold"]]},
"Leg or foot":{ex:["Circulation","Skin","Diabetic foot"],h:[["One leg or both","Onset, pain, redness, heat"],["DVT risk","Immobility, surgery, cancer, previous clot"],["Breathless or chest pain","Think PE"],["Claudication or rest pain","Walking distance, night pain"],["Ulcer or wound","How long, discharge, dressing"],["Diabetes and sensation","Control, numbness, footwear"]]}
};
// Examinations in look, feel, listen order. "say" is a normal-finding script: use only what you actually found.
const E={
"General":{i:["Well or unwell, distress","Equipment and clues around them","Colour: pallor, cyanosis, jaundice","Hydration and nutrition"],say:"Alert and comfortable at rest, not in distress. No pallor, cyanosis or jaundice. Well hydrated."},
"Respiratory":{i:["Work of breathing, rate, oxygen","Hands: clubbing, staining, tremor, flap","JVP","Trachea central","Scars and chest shape","Expansion, front and back","Percussion, front and back","Auscultation, front and back","Vocal resonance","Lymph nodes","Sacrum, ankles, calves"],say:"No accessory muscle use. No clubbing or flap. Trachea central. Expansion equal. Percussion resonant throughout. Vesicular breath sounds with no crackles or wheeze. Calves soft and non-tender.",next:"SpO2, sputum, peak flow, chest X-ray, gas"},
"Cardiovascular":{i:["Hands: temperature, refill, clubbing","Pulse rate and rhythm","Blood pressure","JVP and hepatojugular reflux","Eyes and mouth","Scars and pacemaker","Apex, heaves, thrills","Four valve areas","Carotids and axilla for radiation","Lung bases","Sacral and ankle oedema"],say:"Peripheries warm, capillary refill under 2 seconds. Pulse regular. JVP not raised. Heart sounds one and two, no added sounds or murmurs. Lung bases clear. No sacral or ankle oedema.",next:"12-lead ECG, urine dip, glucose, BNP, bloods"},
"Abdomen":{i:["Distension, scars, stoma, catheter","Hands, eyes and mouth","Supraclavicular nodes","Ask where it hurts; examine that last","Light then deep, nine areas","Liver, spleen, kidneys","Aorta and bladder","Percussion and shifting dullness","Bowel sounds","Hernias; PR if indicated"],say:"Abdomen soft, not distended, non-tender. No guarding or rebound. No organomegaly or palpable bladder. Bowel sounds present.",next:"Urine dip, bladder scan, bloods, PR"},
"Fluid status":{i:["Mouth and skin turgor","Capillary refill","Lying and standing BP","JVP","Lung bases","Sacrum and legs","Weight and fluid chart"],say:"Mucous membranes moist, capillary refill under 2 seconds. JVP not raised. Lung bases clear. No oedema. Clinically euvolaemic.",next:"U&Es, urine output, daily weights"},
"Neurology":{i:["GCS or ACVPU, orientation","Pupils and eye movements","Face, speech, swallow","Tone, both sides","Power, both sides","Reflexes and plantars","Sensation","Coordination","Gait and balance"],say:"Alert and orientated. Pupils equal and reactive. No facial droop, speech normal. Tone and power normal and symmetrical. Sensation intact. No ataxia.",next:"Glucose, 4AT, urgent escalation if new deficit"},
"Circulation":{i:["Compare colour, hair, ulcers","Temperature and refill","Femoral and popliteal pulses","Posterior tibial and dorsalis pedis","Sensation","Calf size and tenderness"],say:"Limbs warm and well perfused, capillary refill under 2 seconds. Foot pulses present on both sides. Calves equal, soft and non-tender.",next:"Doppler or ABPI, Wells score"},
"Diabetic foot":{i:["Soles, heels and between toes","Temperature compared","Foot pulses","10g monofilament","Vibration and position sense","Footwear and gait"],say:"Both feet inspected including heels and between toes. No ulcers or infection. Pulses present. Monofilament sensation intact.",next:"Glucose, HbA1c, podiatry, foot risk category"},
"Skin":{i:["Site and spread","Size, shape, border, colour","Flat, raised, blistered; blanching","Heat, tenderness, swelling","Pressure areas and wounds","Mucosa, nails, scalp"],say:"Skin intact. No rash or spreading redness. Pressure areas, including sacrum and heels, intact.",next:"Swab, mark the edge, photograph per policy"},
"Bones and joints":{i:["Head and neck","Spine","Hips: leg length, rotation","Wrists, shoulders, ribs","Knees and ankles","Can they weight bear"],say:"No head or spinal tenderness. Hips pain free on movement with no shortening or rotation. No bony tenderness. Weight bearing as usual.",next:"X-ray, head injury advice"}
};
// SOCRATES and the other history steps replace the basic presenting-complaint list.
S[1][2]=[["Open the history",[["Open question","Let them finish"],["Their story in order","Before it started, then since"],["Summarise back","Then ask what is missing"],["Signpost","Say what you are moving on to"]]],S[1][2][0],S[1][2][1],S[1][2][2],
 ["Systems check",[["General","Fever, sweats, weight, appetite"],["Heart and chest","Pain, palpitations, breath, cough"],["Gut and urine","Pain, bowels, vomiting, dysuria"],["Nerves and joints","Weakness, vision, headache, joints"]]]];
const basicExam=S[3][2];
const KEY="consultCheck2";let st={t:[],f:[],e:["General"]};
try{st=Object.assign(st,JSON.parse(localStorage.getItem(KEY))||{})}catch(e){}
let ticked=new Set(st.t),focus=new Set(st.f),exams=new Set(st.e),at=0;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify({t:[...ticked],f:[...focus],e:[...exams]}))}catch(e){}};
// Groups for a section as [heading, rows, extra]; each row is [key, title, detail].
function groups(i){const k=(g,t)=>i+"|"+g+"|"+t,plain=([g,r])=>[g,r.map(([t,d])=>[k(g,t),t,d])];
 if(i===1){const f=[...focus].map(n=>plain([n+": ask and check",F[n].h]));return f.concat(S[1][2].map(plain))}
 if(i===3){const m=Object.keys(E).filter(n=>exams.has(n)).map(n=>[n,E[n].i.map(t=>[k(n,t),t,""]),E[n]]);return [plain(basicExam[0]),...m,plain(basicExam[2])]}
 return S[i][2].map(plain)}
const items=i=>groups(i).flatMap(g=>g[1]);
const $=id=>document.getElementById(id);
function el(tag,text,cls){const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n}
function group(name,rows,x,after){const f=document.createDocumentFragment(),g=el("div",null,"group");f.append(el("h2",name),g);
 for(const[key,t,d]of rows){const l=el("label"),c=el("input"),w=el("div");c.type="checkbox";c.checked=ticked.has(key);
  c.onchange=()=>{c.checked?ticked.add(key):ticked.delete(key);save();after()};w.append(el("b",t));if(d)w.append(el("span",d));l.append(c,w);g.append(l)}
 if(x){const s=el("details",null,"script");s.append(el("summary","Say aloud if normal"),el("p","“"+x.say+"”"),el("p","Say only what you actually found."));if(x.next)s.append(el("p","Consider next: "+x.next));g.append(s)}
 return f}
function chips(title,names,set){const f=document.createDocumentFragment(),d=el("div",null,"chips");f.append(el("h2",title),d);
 for(const n of names){const b=el("button",n,set.has(n)?"on":"");b.onclick=()=>{if(set.has(n))set.delete(n);else{set.add(n);if(set===focus)F[n].ex.forEach(x=>exams.add(x))}save();const y=scrollY;show(at);scrollTo(0,y)};d.append(b)}
 return f}
// Calculators (MDCalc), by presenting problem. These need a signal.
const C={NEWS2:"10083/national-early-warning-score-news-2",qSOFA:"2654/qsofa-quick-sofa-score-sepsis","4AT delirium":"3982/4-test-delirium-assessment",
"Wells PE":"115/wells-criteria-pulmonary-embolism","Wells DVT":"362/wells-criteria-dvt","CURB-65":"324/curb-65-score-pneumonia-severity",
"CHA2DS2-VASc":"801/cha2ds2-vasc-score-atrial-fibrillation-stroke-risk",ORBIT:"10227/orbit-bleeding-risk-score-atrial-fibrillation","HAS-BLED":"807/has-bled-score-major-bleeding-risk",
"Glasgow-Blatchford":"518/glasgow-blatchford-bleeding-score-gbs",QTc:"48/corrected-qt-interval-qtc","CrCl (Cockcroft-Gault)":"43/creatinine-clearance-cockcroft-gault-equation",
"CIWA-Ar":"1736/ciwa-ar-alcohol-withdrawal",FeverPAIN:"3316/feverpain-score-strep-pharyngitis","Opioid conversion (MME)":"10170/morphine-milligram-equivalents-mme-calculator"};
const FC={"Chest pain":["NEWS2","Wells PE","QTc"],"Breathlessness":["NEWS2","Wells PE","CURB-65"],"Fall or collapse":["NEWS2","4AT delirium","ORBIT","QTc"],
"Confusion":["4AT delirium","NEWS2","CIWA-Ar","CrCl (Cockcroft-Gault)"],"Fever or sepsis":["NEWS2","qSOFA","CURB-65","FeverPAIN"],"Abdomen or bowels":["NEWS2","Glasgow-Blatchford"],
"Urine or kidneys":["NEWS2","CrCl (Cockcroft-Gault)"],"Leg or foot":["Wells DVT","Wells PE","CrCl (Cockcroft-Gault)"]};
// What each score is for. Criteria live behind the link.
const M={"NEWS2":"How unwell, from observations","qSOFA":"Risk of a poor outcome with infection","4AT delirium":"Screen for delirium","Wells PE":"How likely a pulmonary embolism is","Wells DVT":"How likely a deep vein thrombosis is","CURB-65":"How severe a pneumonia is","CHA2DS2-VASc":"Stroke risk in atrial fibrillation","ORBIT":"Bleeding risk on anticoagulation (NICE preferred)","HAS-BLED":"Bleeding risk on anticoagulation","Glasgow-Blatchford":"Need for intervention in upper GI bleeding","QTc":"Heart rhythm risk, often from medicines","CrCl (Cockcroft-Gault)":"Kidney function for drug dosing","CIWA-Ar":"Severity of alcohol withdrawal","FeverPAIN":"Whether a sore throat needs antibiotics","Opioid conversion (MME)":"Total daily opioid as oral morphine","Clinical Frailty Scale":"How frail they were before this illness","Anticholinergic burden":"Medicines adding to confusion or falls","KDIGO AKI stage":"How severe an acute kidney injury is","MRC dyspnoea":"How much breathlessness limits them","MUST":"Risk of malnutrition","BE-FAST":"Quick check for stroke","FRAT":"Risk of falling","Waterlow":"Risk of pressure ulcers","Abbey pain scale":"Pain in someone who cannot tell you","AKPS (Karnofsky)":"Function in palliative care","Head injury CT (NICE)":"Whether a head injury needs a CT scan","PHQ-2":"Quick screen for depression","AUDIT-C":"Screen for risky drinking"};
Object.assign(C,{"Clinical Frailty Scale":"https://www.mdcalc.com/calc/10300/csha-clinical-frailty-scale-cfs","Anticholinergic burden":"https://www.acbcalc.com/","KDIGO AKI stage":"https://qxmd.com/calculate/definition_17/kdigo-aki-staging","MRC dyspnoea":"https://www.mdcalc.com/calc/4006/mmrc-modified-medical-research-council-dyspnea-scale","MUST":"https://www.mdcalc.com/calc/10190/malnutrition-universal-screening-tool-must","BE-FAST":"https://www.heart.org/-/media/Files/Affiliates/MWA/North-Dakota/North-Dakota-Stroke-Cardiac-Conference/BE_FAST_ED_form.pdf","FRAT":"https://www.health.vic.gov.au/publications/falls-risk-assessment-tool-frat","Waterlow":"https://www.msdmanuals.com/medical-calculators/Waterlow.htm","Abbey pain scale":"https://www.gloshospitals.nhs.uk/media/documents/Abbey_pain_scale.pdf","AKPS (Karnofsky)":"https://link.springer.com/article/10.1186/1472-684X-4-7/tables/1","Head injury CT (NICE)":"https://www.nice.org.uk/guidance/ng232/chapter/recommendations","PHQ-2":"https://www.omnicalculator.com/health/depression-phq","AUDIT-C":"https://www.mdcalc.com/calc/2021/audit-c-alcohol-use"});
const LIFE=["Clinical Frailty Scale","MUST","Waterlow","Abbey pain scale","AKPS (Karnofsky)","PHQ-2","AUDIT-C"];
const MORE={"Breathlessness":["MRC dyspnoea"],"Fall or collapse":["FRAT","Clinical Frailty Scale","Anticholinergic burden","BE-FAST","Head injury CT (NICE)","Waterlow"],
"Confusion":["Anticholinergic burden","Clinical Frailty Scale","BE-FAST","Abbey pain scale","PHQ-2","AUDIT-C"],"Abdomen or bowels":["MUST"],"Urine or kidneys":["KDIGO AKI stage","Anticholinergic burden"],"Leg or foot":["Waterlow"]};
for(const k in MORE)FC[k]=FC[k].concat(MORE[k]);
const LOOKUPS=[["BNF","https://bnf.nice.org.uk/search/?q="],["NICE CKS","https://cks.nice.org.uk/search/?q="],["EMC","https://www.medicines.org.uk/emc/search?q="],["PubMed","https://pubmed.ncbi.nlm.nih.gov/?term="]];
function link(text,url){const a=el("a",text);a.href=url;if(url.startsWith("http")){a.target="_blank";a.rel="noopener noreferrer"}return a}
function links(title,list){const f=document.createDocumentFragment(),d=el("div",null,"chips");d.append(...list);f.append(el("h2",title),d);return f}
function calcLinks(title,names){const f=document.createDocumentFragment(),card=el("div",null,"card");
 for(const n of names){const d=el("div",null,"score");d.append(link(n,C[n].startsWith("http")?C[n]:"https://www.mdcalc.com/calc/"+C[n]),el("span",M[n]));card.append(d)}
 f.append(el("h2",title),card);return f}
const focusCalcs=()=>[...new Set([...focus].flatMap(n=>FC[n]))];
let term="";
function tools(v){v.append(el("h1","Tools"));
 const q=el("input",null,"search");q.type="search";q.placeholder="Drug or condition, no patient details";q.value=term;
 const found=LOOKUPS.map(([n,u])=>{const a=link(n,u);return[a,u]});const fill=()=>{term=q.value;found.forEach(([a,u])=>a.href=u+encodeURIComponent(term))};q.oninput=fill;fill();
 v.append(el("h2","Look up"),q,links("Search in",found.map(x=>x[0])));
 v.append(links("Clinical guidelines",[link("Trust Guidelines","shortcuts://run-shortcut?name=Trust%20Guidelines")]));
 v.append(calcLinks("All scores",Object.keys(C)))}
function tabs(){const all=S.flatMap((_,j)=>items(j));$("tabs").replaceChildren(...S.concat([["Left"],["Tools"]]).map((s,i)=>{const b=el("button",s[0],i===at?"on":"");
 const r=i<S.length?items(i):all,n=r.filter(x=>ticked.has(x[0])).length;
 b.append(el("small",i<S.length?`${n}/${r.length}`:i===S.length?`${r.length-n}`:"+"));b.onclick=()=>show(i);return b}))}
function draw(){const v=$("view");v.replaceChildren();
 if(at<S.length){v.append(el("h1",S[at][0]),el("p",S[at][1],"say"));
  if(at<2)v.append(chips("What is this visit about?",Object.keys(F),focus));
  if(at===3)v.append(chips("Examinations to include",Object.keys(E),exams));
  for(const[n,r,x]of groups(at))v.append(group(n,r,x,tabs));
  if((at===1||at===3)&&focus.size){v.append(calcLinks("Scores for this visit",focusCalcs()))}
  if(at===4)v.append(calcLinks("Scores for daily life",LIFE))}
 else if(at>S.length)tools(v);
 else{v.append(el("h1","What’s left"));let any=false;
  S.forEach((s,i)=>{const r=items(i).filter(x=>!ticked.has(x[0]));if(r.length){any=true;v.append(group(s[0],r.map(([k,t,d])=>[k,t,d||k.split("|")[1]]),null,tabs))}});
  if(!any)v.append(el("p","All covered.","done"));
  const b=el("button","Reset for next patient","reset");b.onclick=()=>{if(confirm("Clear all ticks and choices?")){term="";ticked.clear();focus.clear();exams.clear();exams.add("General");save();show(0)}};v.append(b)}
 $("back").disabled=at===0;$("next").disabled=at>=S.length;$("left").disabled=at===S.length}
function show(i){at=i;tabs();draw();scrollTo(0,0)}
$("back").onclick=()=>show(at-1);$("next").onclick=()=>show(at+1);$("left").onclick=()=>show(S.length);
show(0);
if("serviceWorker"in navigator)navigator.serviceWorker.register("sw.js");
