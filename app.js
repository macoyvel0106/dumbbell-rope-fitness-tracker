const workouts = [{"day": "Monday", "short": "MON", "title": "Full Body Strength + Rope", "duration": "45–60 min", "focus": "Squat, row, press and hinge", "items": [["Jump rope intervals", "5 rounds · 45 sec on / 30 sec easy", "30 sec", "Light, quiet hops. Substitute marching if needed."], ["Dumbbell goblet squat", "3 × 8–12 reps", "75–90 sec", "Hold one dumbbell close to your chest; use a comfortable depth."], ["Dumbbell Romanian deadlift", "3 × 10–12 reps", "75–90 sec", "Hold both weights; push hips back and keep your spine neutral."], ["Dumbbell bent-over row", "3 × 10–12 reps", "60–75 sec", "Hinge at the hips and pull elbows toward your ribs."], ["Dumbbell floor press", "3 × 8–12 reps", "60–90 sec", "Lie on the floor and press smoothly."], ["Dumbbell curl", "2 × 10–12 reps", "45–60 sec", "Keep elbows near your sides and lower slowly."]]}, {"day": "Tuesday", "short": "TUE", "title": "Cardio + Core", "duration": "45–50 min", "focus": "Rope intervals and trunk stability", "items": [["Jump rope intervals", "8 rounds · 45 sec on / 30 sec rest", "30 sec", "Alternate basic bounce and boxer step."], ["Dead bug", "3 × 8–10 each side", "45 sec", "Move slowly and keep your lower back gently anchored."], ["Dumbbell suitcase march", "3 × 30–40 sec each side", "45 sec", "Hold one dumbbell at your side; resist leaning."], ["Plank", "3 × 30–45 sec", "45 sec", "Keep a straight line; stop before hips sag."], ["Bird dog", "2 × 10 each side", "30–45 sec", "Reach opposite arm and leg without twisting."]]}, {"day": "Wednesday", "short": "WED", "title": "Upper Body", "duration": "45–60 min", "focus": "Push, pull, shoulders and arms", "items": [["Jump rope warm-up", "4 rounds · 40 sec on / 30 sec easy", "30 sec", "Moderate pace; keep it comfortable."], ["Dumbbell floor press", "3 × 8–12 reps", "75 sec", "Use a controlled lowering phase."], ["One-arm dumbbell row", "3 × 10–12 each side", "60 sec", "Support your free hand on a stable surface."], ["Dumbbell shoulder press", "3 × 8–10 reps", "75 sec", "Use both 10 kg weights only if smooth; otherwise use one or a lighter option."], ["Dumbbell lateral raise", "2 × 10–15 reps", "45 sec", "10 kg may be too heavy; use no weight or a lighter option."], ["Hammer curl", "2 × 10–12 reps", "45 sec", "Keep a neutral grip and avoid rocking."], ["Overhead triceps extension", "2 × 10–12 reps", "45 sec", "Use one dumbbell held securely with both hands."]]}, {"day": "Thursday", "short": "THU", "title": "Active Recovery", "duration": "20–30 min", "focus": "Easy movement and mobility", "items": [["Easy walk", "15–20 minutes", "—", "Comfortable pace; you should be able to talk."], ["Mobility flow", "5–10 minutes", "—", "Gentle ankle, hip, chest and shoulder mobility."], ["Optional easy rope", "3 × 30 sec", "30 sec", "Only if your joints feel good; otherwise skip."]]}, {"day": "Friday", "short": "FRI", "title": "Lower Body + Rope", "duration": "45–60 min", "focus": "Squat pattern, hinge and glutes", "items": [["Jump rope intervals", "5 rounds · 45 sec on / 30 sec easy", "30 sec", "Use low, quiet hops; substitute marching if needed."], ["Dumbbell goblet squat", "3 × 8–12 reps", "75–90 sec", "Brace gently; knees track in line with toes."], ["Dumbbell Romanian deadlift", "3 × 10–12 reps", "75–90 sec", "Push hips back and keep your back neutral."], ["Reverse lunge", "2–3 × 8–10 each leg", "60–75 sec", "Start with bodyweight; add dumbbells only if stable and pain-free."], ["Dumbbell glute bridge", "3 × 12–15 reps", "60 sec", "Place one dumbbell securely across your hips."], ["Standing calf raise", "2 × 12–15 reps", "45 sec", "Hold support for balance; rise and lower slowly."]]}, {"day": "Saturday", "short": "SAT", "title": "Full Body Conditioning", "duration": "45–55 min", "focus": "Moderate circuit and rope", "items": [["Jump rope", "6 rounds · 40 sec on / 30 sec rest", "30 sec", "Moderate rhythm; avoid all-out sprinting."], ["Goblet squat", "3 × 10 reps", "45–60 sec", "Smooth, controlled repetitions."], ["Bent-over row", "3 × 10 reps", "45–60 sec", "Keep your torso steady."], ["Dumbbell floor press", "3 × 10 reps", "45–60 sec", "Press and lower with control."], ["Dumbbell Romanian deadlift", "3 × 10 reps", "45–60 sec", "Maintain a neutral back."], ["Farmer carry", "3 × 30–45 sec", "45 sec", "Walk tall holding both dumbbells; use a clear path."]]}, {"day": "Sunday", "short": "SUN", "title": "Rest Day", "duration": "Recovery", "focus": "Rest and recover", "items": [["Full rest", "Take the day off from structured training.", "—", "Optional gentle walking is fine."], ["Gentle mobility (optional)", "5–10 minutes", "—", "Keep it comfortable; no hard workout today."]]}];
const STORE_KEY = "dumbbellRopeTracker.v2";
const DAILY_TARGET = 4; // 4 completed activity checkboxes on each training day
const REST_DAY_INDEX = 6;
const $ = s => document.querySelector(s);

function mondayKey(date = new Date()) {
  const d = new Date(date); d.setHours(0,0,0,0);
  d.setDate(d.getDate() - ((d.getDay()+6)%7));
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
}
function readHistory() {
  try { return JSON.parse(localStorage.getItem(STORE_KEY) || "{}"); }
  catch { return {}; }
}
let history = readHistory();
let weekKey = mondayKey();
let state = history[weekKey] || {};
let activeDay = (new Date().getDay()+6)%7;

function save() {
  history[weekKey] = state;
  localStorage.setItem(STORE_KEY, JSON.stringify(history));
}
function progress(day, week = state) {
  const checked = week[day] || {};
  const total = workouts[day].items.length;
  const done = workouts[day].items.reduce((n,_,i)=>n+(checked[i]?1:0),0);
  return {done,total,pct:total?Math.round(done/total*100):0};
}
function stats(week) {
  const days = workouts.map((w,i)=>({...progress(i,week),day:w.day,isRest:i===REST_DAY_INDEX}));
  const trainingDays = days.filter(d=>!d.isRest);
  const total = days.reduce((n,d)=>n+d.total,0);
  const done = days.reduce((n,d)=>n+d.done,0);
  const targetMet = trainingDays.filter(d=>d.done>=DAILY_TARGET).length;
  return {days,total,done,targetMet,trainingDays:trainingDays.length,pct:total?Math.round(done/total*100):0};
}
function dateRange(key) {
  const start = new Date(key+"T00:00:00"), end = new Date(start); end.setDate(end.getDate()+6);
  const f=d=>d.toLocaleDateString(undefined,{month:"short",day:"numeric"});
  return `${f(start)} – ${f(end)}, ${end.getFullYear()}`;
}
function reportMarkup(key,week) {
  const s=stats(week);
  const rows=s.days.map(d=>`<div class="report-day">
    <span><b>${d.day}</b><small>${d.isRest?"Planned rest day":`${d.done}/${d.total} activities checked`}</small></span>
    <span class="report-status ${d.isRest||d.done>=DAILY_TARGET?"met":"missed"}">${d.isRest?"REST":d.done>=DAILY_TARGET?"TARGET MET":"TARGET MISSED"}</span>
    <b>${d.pct}%</b></div>`).join("");
  return `<div class="report-grid">
    <div><strong>${s.targetMet}/${s.trainingDays}</strong><small>Training days target met</small></div>
    <div><strong>${s.done}/${s.total}</strong><small>Activities completed</small></div>
    <div><strong>${s.pct}%</strong><small>Overall completion</small></div>
    </div><div class="report-days">${rows}</div>
    <p class="report-note">Daily target: at least ${DAILY_TARGET} completed activities on training days. Sunday is a planned rest day and is exempt.</p>`;
}
function openReport(key,week,title="Weekly performance report") {
  $("#reportTitle").textContent=title;
  $("#reportWeek").textContent=dateRange(key);
  $("#reportContent").innerHTML=reportMarkup(key,week);
  $("#reportDialog").showModal();
}
function maybeShowLastWeek() {
  const prev=new Date(weekKey+"T00:00:00"); prev.setDate(prev.getDate()-7);
  const prevKey=mondayKey(prev);
  if(history[prevKey] && localStorage.getItem("dumbbellRopeLastReportShown")!==weekKey) {
    localStorage.setItem("dumbbellRopeLastReportShown",weekKey);
    setTimeout(()=>openReport(prevKey,history[prevKey],"Your previous week's report"),250);
  }
}
function render() {
  const s=stats(state);
  $("#weekCount").textContent=`${s.targetMet}/${s.trainingDays}`;
  $("#weekPercent").textContent=`${s.pct}%`;
  $("#weekBar").style.width=`${s.pct}%`;
  $("#weekCaption").textContent=`${s.done} of ${s.total} activities checked`;
  $("#weekStart").textContent=`Week of ${new Date(weekKey+"T00:00:00").toLocaleDateString(undefined,{month:"short",day:"numeric",year:"numeric"})}`;

  $("#dayTabs").innerHTML=workouts.map((w,i)=>{
    const p=progress(i);
    return `<button class="day-tab ${i===activeDay?"active":""}" data-day="${i}">
      <span>${w.short}</span><small>${p.done}/${p.total}</small>${p.pct===100?'<b class="tab-check">✓</b>':""}</button>`;
  }).join("");

  const w=workouts[activeDay], p=progress(activeDay), rest=activeDay===REST_DAY_INDEX;
  $("#dayTitle").textContent=w.title;
  $("#dayMeta").textContent=`${w.day} · ${w.duration} · ${w.focus}`;
  $("#dayCount").textContent=`${p.done}/${p.total} done`;
  $("#dayBar").style.width=`${p.pct}%`;
  $("#exerciseList").innerHTML=w.items.map((item,i)=>`
    <label class="exercise ${state[activeDay]?.[i]?"checked":""}">
      <input type="checkbox" data-item="${i}" ${state[activeDay]?.[i]?"checked":""}>
      <span class="checkmark"></span>
      <span class="exercise-copy"><strong>${item[0]}</strong>
      <span class="details">${item[1]} · Rest: ${item[2]}</span>
      <span class="tip">${item[3]}</span></span>
    </label>`).join("");
  const met=rest||p.done>=DAILY_TARGET;
  $("#dayDone").textContent=rest?"Rest day — recovery is part of the plan.":met?
    `Daily minimum reached: ${p.done}/${DAILY_TARGET} activities.`:
    `${DAILY_TARGET-p.done} more ${DAILY_TARGET-p.done===1?"activity":"activities"} to reach today's minimum of ${DAILY_TARGET}.`;
  $("#dayDone").classList.toggle("success",met);
  $("#todayBtn").disabled=activeDay===(new Date().getDay()+6)%7;
}
$("#dayTabs").addEventListener("click",e=>{
  const b=e.target.closest("[data-day]"); if(!b)return;
  activeDay=Number(b.dataset.day); render();
});
$("#exerciseList").addEventListener("change",e=>{
  if(!e.target.matches('input[type="checkbox"]'))return;
  const i=Number(e.target.dataset.item);
  state[activeDay] ||= {};
  if(e.target.checked)state[activeDay][i]=true;else delete state[activeDay][i];
  save();render();
});
$("#todayBtn").addEventListener("click",()=>{activeDay=(new Date().getDay()+6)%7;render();});
$("#reportBtn").addEventListener("click",()=>openReport(weekKey,state,"This week's report"));
$("#closeReport").addEventListener("click",()=>$("#reportDialog").close());
$("#resetBtn").addEventListener("click",()=>{
  if(confirm("Reset all checkmarks for this week? Your saved reports from earlier weeks will remain.")){
    state={};save();render();
  }
});
$("#installHelp").addEventListener("click",()=>alert("In Chrome, tap ⋮ then choose Install app or Add to Home screen."));
render();
maybeShowLastWeek();
