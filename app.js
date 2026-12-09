
const workouts = [{"day": "Monday", "short": "MON", "title": "Full Body Strength + Rope", "duration": "45–60 min", "focus": "Squat, row, press and hinge", "items": [["Jump rope intervals", "5 rounds · 45 sec on / 30 sec easy", "30 sec", "Light, quiet hops. Substitute marching if needed."], ["Dumbbell goblet squat", "3 × 8–12 reps", "75–90 sec", "Hold one dumbbell close to your chest; use a comfortable depth."], ["Dumbbell Romanian deadlift", "3 × 10–12 reps", "75–90 sec", "Hold both weights; push hips back and keep your spine neutral."], ["Dumbbell bent-over row", "3 × 10–12 reps", "60–75 sec", "Hinge at the hips and pull elbows toward your ribs."], ["Dumbbell floor press", "3 × 8–12 reps", "60–90 sec", "Lie on the floor and press smoothly; don't bounce your elbows."], ["Dumbbell curl", "2 × 10–12 reps", "45–60 sec", "Keep elbows near your sides and lower slowly."]]}, {"day": "Tuesday", "short": "TUE", "title": "Cardio + Core", "duration": "45–50 min", "focus": "Rope intervals and trunk stability", "items": [["Jump rope intervals", "8 rounds · 45 sec on / 30 sec rest", "30 sec", "Alternate basic bounce and boxer step; stay relaxed."], ["Dead bug", "3 × 8–10 each side", "45 sec", "Move slowly and keep your lower back gently anchored."], ["Dumbbell suitcase march", "3 × 30–40 sec each side", "45 sec", "Hold one dumbbell at your side; resist leaning."], ["Plank", "3 × 30–45 sec", "45 sec", "Keep a straight line; stop before your hips sag."], ["Bird dog", "2 × 10 each side", "30–45 sec", "Reach opposite arm and leg without twisting."]]}, {"day": "Wednesday", "short": "WED", "title": "Upper Body", "duration": "45–60 min", "focus": "Push, pull, shoulders and arms", "items": [["Jump rope warm-up", "4 rounds · 40 sec on / 30 sec easy", "30 sec", "Moderate pace; keep it comfortable."], ["Dumbbell floor press", "3 × 8–12 reps", "75 sec", "Use a controlled lowering phase."], ["One-arm dumbbell row", "3 × 10–12 each side", "60 sec", "Support your free hand on a stable surface."], ["Dumbbell shoulder press", "3 × 8–10 reps", "75 sec", "Use both 10 kg weights only if smooth; otherwise use one or a lighter option."], ["Dumbbell lateral raise", "2 × 10–15 reps", "45 sec", "10 kg may be too heavy; use no weight or a lighter option. Don't swing."], ["Hammer curl", "2 × 10–12 reps", "45 sec", "Keep a neutral grip and avoid rocking."], ["Overhead triceps extension", "2 × 10–12 reps", "45 sec", "Use one dumbbell held securely with both hands."]]}, {"day": "Thursday", "short": "THU", "title": "Active Recovery", "duration": "20–30 min", "focus": "Easy movement and mobility", "items": [["Easy walk", "15–20 minutes", "—", "Comfortable pace; you should be able to talk."], ["Mobility flow", "5–10 minutes", "—", "Gentle ankle, hip, chest and shoulder mobility."], ["Optional easy rope", "3 × 30 sec", "30 sec", "Only if your joints feel good; otherwise skip."]]}, {"day": "Friday", "short": "FRI", "title": "Lower Body + Rope", "duration": "45–60 min", "focus": "Squat pattern, hinge and glutes", "items": [["Jump rope intervals", "5 rounds · 45 sec on / 30 sec easy", "30 sec", "Use low, quiet hops; substitute marching if needed."], ["Dumbbell goblet squat", "3 × 8–12 reps", "75–90 sec", "Brace gently; knees track in line with toes."], ["Dumbbell Romanian deadlift", "3 × 10–12 reps", "75–90 sec", "Push hips back and keep your back neutral."], ["Reverse lunge", "2–3 × 8–10 each leg", "60–75 sec", "Start with bodyweight; add dumbbells only if stable and pain-free."], ["Dumbbell glute bridge", "3 × 12–15 reps", "60 sec", "Place one dumbbell securely across your hips."], ["Standing calf raise", "2 × 12–15 reps", "45 sec", "Hold support for balance; rise and lower slowly."]]}, {"day": "Saturday", "short": "SAT", "title": "Full Body Conditioning", "duration": "45–55 min", "focus": "Moderate circuit and rope", "items": [["Jump rope", "6 rounds · 40 sec on / 30 sec rest", "30 sec", "Moderate rhythm; avoid all-out sprinting."], ["Goblet squat", "3 × 10 reps", "45–60 sec", "Smooth, controlled repetitions."], ["Bent-over row", "3 × 10 reps", "45–60 sec", "Keep your torso steady."], ["Dumbbell floor press", "3 × 10 reps", "45–60 sec", "Press and lower with control."], ["Dumbbell Romanian deadlift", "3 × 10 reps", "45–60 sec", "Maintain a neutral back."], ["Farmer carry", "3 × 30–45 sec", "45 sec", "Walk tall holding both dumbbells; use a clear path."]]}, {"day": "Sunday", "short": "SUN", "title": "Rest Day", "duration": "Recovery", "focus": "Rest and recover", "items": [["Full rest", "Take the day off from structured training.", "—", "Optional gentle walking is fine."], ["Gentle mobility (optional)", "5–10 minutes", "—", "Keep it comfortable; no hard workout today."]]}];
const STORE_KEY = "dumbbellRopeTracker.v1";
const $ = (sel) => document.querySelector(sel);

function mondayKey(date = new Date()) {
  const d = new Date(date);
  d.setHours(0,0,0,0);
  const offset = (d.getDay() + 6) % 7;
  d.setDate(d.getDate() - offset);
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
}
function loadState() {
  try {
    const all = JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
    return all[mondayKey()] || {};
  } catch { return {}; }
}
let state = loadState();
let activeDay = todayIndex();
function todayIndex() {
  const day = (new Date().getDay() + 6) % 7;
  return day;
}
function saveState() {
  let all = {};
  try { all = JSON.parse(localStorage.getItem(STORE_KEY) || "{}"); } catch {}
  all[mondayKey()] = state;
  localStorage.setItem(STORE_KEY, JSON.stringify(all));
}
function isChecked(dayIndex, itemIndex) {
  return !!(state[dayIndex] && state[dayIndex][itemIndex]);
}
function dayProgress(i) {
  const total = workouts[i].items.length;
  const done = workouts[i].items.filter((_,j)=>isChecked(i,j)).length;
  return {done,total,pct: total ? Math.round(done/total*100) : 0};
}
function render() {
  const completed = workouts.filter((_,i)=>dayProgress(i).pct === 100).length;
  const totalDone = workouts.reduce((n,_,i)=>n+dayProgress(i).done,0);
  const totalItems = workouts.reduce((n,w)=>n+w.items.length,0);
  $("#weekCount").textContent = `${completed}/7`;
  $("#weekPercent").textContent = `${Math.round(totalDone/totalItems*100)}%`;
  $("#weekBar").style.width = `${totalDone/totalItems*100}%`;
  $("#weekCaption").textContent = `${totalDone} of ${totalItems} activities checked`;
  $("#dayTabs").innerHTML = workouts.map((w,i)=>{
    const p=dayProgress(i);
    return `<button class="day-tab ${i===activeDay?"active":""}" data-day="${i}" aria-label="${w.day}, ${p.done} of ${p.total} complete">
      <span>${w.short}</span><small>${p.done}/${p.total}</small>${p.pct===100?'<b class="tab-check">✓</b>':''}
    </button>`;
  }).join("");
  const w=workouts[activeDay], p=dayProgress(activeDay);
  $("#dayTitle").textContent=w.title;
  $("#dayMeta").textContent=`${w.day} · ${w.duration} · ${w.focus}`;
  $("#dayCount").textContent=`${p.done}/${p.total} done`;
  $("#dayBar").style.width=`${p.pct}%`;
  $("#exerciseList").innerHTML=w.items.map((item,j)=>`
    <label class="exercise ${isChecked(activeDay,j)?"checked":""}">
      <input type="checkbox" data-item="${j}" ${isChecked(activeDay,j)?"checked":""}>
      <span class="checkmark" aria-hidden="true"></span>
      <span class="exercise-copy">
        <strong>${item[0]}</strong>
        <span class="details">${item[1]} <i>·</i> Rest: ${item[2]}</span>
        <span class="tip">${item[3]}</span>
      </span>
    </label>`).join("");
  $("#dayDone").textContent=p.pct===100?"Day completed — great work!":"Keep going — every checked activity counts.";
  $("#dayDone").classList.toggle("success",p.pct===100);
  $("#todayBtn").disabled=activeDay===todayIndex();
  $("#weekStart").textContent=`Week of ${new Date(mondayKey()+"T00:00:00").toLocaleDateString(undefined,{month:"short",day:"numeric",year:"numeric"})}`;
}
$("#dayTabs").addEventListener("click",e=>{
  const btn=e.target.closest("[data-day]");
  if(!btn)return;
  activeDay=Number(btn.dataset.day); render();
});
$("#exerciseList").addEventListener("change",e=>{
  if(!e.target.matches('input[type="checkbox"]'))return;
  const j=Number(e.target.dataset.item);
  state[activeDay] ||= {};
  if(e.target.checked) state[activeDay][j]=true;
  else delete state[activeDay][j];
  saveState(); render();
});
$("#todayBtn").addEventListener("click",()=>{activeDay=todayIndex();render();});
$("#resetBtn").addEventListener("click",()=>{
  if(confirm("Reset all checkmarks for this week? This cannot be undone.")){
    state={};saveState();render();
  }
});
$("#installHelp").addEventListener("click",()=>{
  alert("To install: open this site in Chrome, tap the ⋮ menu, then choose 'Add to Home screen' or 'Install app' if available.");
});
render();
