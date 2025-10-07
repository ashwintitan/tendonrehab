
// Simple single-file app logic
const exercisesLibrary = {
  "Isometric Quad Hold": {
    steps: [
      "Sit with leg straight and a resistance band looped around the ankle.",
      "Press the back of your knee down and tighten the quad, hold 6-10 seconds.",
      "Repeat 5 times. Progress by increasing hold time gradually."
    ],
    img: "img/isometric.svg"
  },
  "Straight Leg Raise": {
    steps: [
      "Lie flat on your back, non-injured knee bent, injured leg straight.",
      "Tighten your thigh and lift the straight leg ~30 cm, hold 2-3 seconds, lower slowly.",
      "Do 3 sets of 10-15 reps."
    ],
    img: "img/legraise.svg"
  },
  "Seated Resistance Band Knee Extension": {
    steps: [
      "Sit on a chair, tie band to a stable object and loop ankle.",
      "Extend knee against band tension slowly, hold 1-2s at end range, lower with control.",
      "3 sets of 8-12 reps. Progress by using stronger band."
    ],
    img: "img/extension.svg"
  },
  "Clamshell (hip support)": {
    steps:[
      "Lie on your side with knees bent and a loop band above knees.",
      "Keep feet together, open top knee, squeeze glutes, hold 1-2s, lower slowly.",
      "Do 2-3 sets 10-15 reps per side."
    ],
    img: "img/clamshell.svg"
  }
};

// Default weekly template (4 days)
const defaultWeek = [
  {name: "Day 1 — Intro / Pain mod", items: ["Isometric Quad Hold", "Seated Resistance Band Knee Extension"]},
  {name: "Day 2 — Strength", items: ["Straight Leg Raise", "Clamshell (hip support)"]},
  {name: "Day 3 — Load", items: ["Seated Resistance Band Knee Extension", "Isometric Quad Hold"]},
  {name: "Day 4 — Progression", items: ["Straight Leg Raise", "Clamshell (hip support)"]}
];

const STORAGE_KEY = "ashwin_rehab_v1";

function loadState(){
  const raw = localStorage.getItem(STORAGE_KEY);
  if(raw) return JSON.parse(raw);
  // initial state
  return {
    weekNumber: 1,
    weeks: {
      "1": defaultWeek
    },
    progress: {} // keys: week:day:index => boolean
  };
}

function saveState(state){ localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }

let state = loadState();

function renderClinicalNotes(){
  const notes = [
    "Eccentric and isometric exercises, plus progressive loading, are commonly recommended for patellar tendinopathy.",
    "Strengthening the quadriceps and hip abductors helps reduce load on the patellar tendon.",
    "Start gently — pain is normal but stop if severe pain occurs — progress slowly.",
    "This app stores progress locally; consult a physiotherapist for personalised dosing."
  ];
  const ul = document.getElementById('clinical-notes');
  ul.innerHTML = "";
  notes.forEach((n, i) => {
    const li = document.createElement('li');
    li.textContent = n;
    ul.appendChild(li);
  });
}

function ensureWeek(weekNum){
  if(!state.weeks[weekNum]){
    // clone defaultWeek to create new week
    state.weeks[weekNum] = JSON.parse(JSON.stringify(defaultWeek));
    saveState(state);
  }
}

function render(){
  const daysEl = document.getElementById('days');
  daysEl.innerHTML = "";
  const weekNum = document.getElementById('week-select').value || "1";
  ensureWeek(weekNum);
  const week = state.weeks[weekNum];

  week.forEach((day, dIndex) => {
    const card = document.createElement('article');
    card.className = "card";
    const heading = document.createElement('h3');
    heading.textContent = day.name;
    card.appendChild(heading);
    const meta = document.createElement('div');
    meta.className = 'meta small-muted';
    meta.textContent = `Week ${weekNum} • Day ${dIndex+1}`;
    card.appendChild(meta);

    const exList = document.createElement('div');
    exList.className = 'exercises';
    day.items.forEach((exName, exIndex) => {
      const exData = exercisesLibrary[exName] || {steps:["See details"], img:"img/extension.svg"};
      const ex = document.createElement('div');
      ex.className = 'exercise';
      ex.innerHTML = `
        <img src="${exData.img}" alt="${exName} placeholder">
        <div class="desc">
          <strong>${exName}</strong>
          <p class="small-muted">${exData.steps[0]}</p>
          <details>
            <summary class="small-muted">Show steps</summary>
            <ol>${exData.steps.map(s=>"<li>"+s+"</li>").join('')}</ol>
          </details>
          <div class="checklist">
            <label><input type="checkbox" data-week="${weekNum}" data-day="${dIndex}" data-idx="${exIndex}"> Mark done</label>
          </div>
        </div>
      `;
      exList.appendChild(ex);
    });

    card.appendChild(exList);

    const controls = document.createElement('div');
    controls.className = 'controls';
    const shiftBtn = document.createElement('button');
    shiftBtn.textContent = 'Shift this day → next day';
    shiftBtn.onclick = ()=>{ shiftDay(weekNum, dIndex); };
    const clearBtn = document.createElement('button');
    clearBtn.textContent = 'Clear checks for this day';
    clearBtn.onclick = ()=>{ clearDayChecks(weekNum, dIndex); render(); };
    controls.appendChild(shiftBtn);
    controls.appendChild(clearBtn);
    card.appendChild(controls);

    daysEl.appendChild(card);
  });

  // restore checkboxes from progress
  document.querySelectorAll('input[type="checkbox"]').forEach(cb => {
    const key = progressKey(cb.dataset.week, cb.dataset.day, cb.dataset.idx);
    cb.checked = !!state.progress[key];
    cb.onchange = (e)=>{
      state.progress[key] = e.target.checked;
      saveState(state);
    }
  });
  renderClinicalNotes();
}

function progressKey(week, day, idx){ return `${week}:${day}:${idx}`; }

function clearDayChecks(week, day){
  Object.keys(state.progress).forEach(k=>{
    if(k.startsWith(week+":"+day+":")) delete state.progress[k];
  });
  saveState(state);
  alert('Cleared checks for that day.');
}

function shiftDay(week, dayIndex){
  // rotate right from dayIndex to end, wrapping last to dayIndex
  const weekNum = document.getElementById('week-select').value || "1";
  ensureWeek(weekNum);
  const arr = state.weeks[weekNum];
  const slice = arr.slice(dayIndex);
  if(slice.length < 2){
    alert('Nothing to shift.');
    return;
  }
  const last = slice.pop();
  slice.unshift(last); // rotate right
  for(let i=dayIndex;i<arr.length;i++){
    arr[i] = slice[i-dayIndex];
  }
  // Move progress booleans along with exercises (rotate progress keys similarly).
  const newProgress = {};
  Object.keys(state.progress).forEach(k=>{
    if(k.startsWith(weekNum+':')){
      // format week:day:idx
      const parts = k.split(':');
      const wk = parts[0], d = parseInt(parts[1]), idx = parts[2];
      if(d >= dayIndex){
        // compute new day after rotation
        const rel = d - dayIndex;
        const newRel = (rel + 1) % (arr.length - dayIndex);
        const newDay = dayIndex + newRel;
        const newKey = `${wk}:${newDay}:${idx}`;
        newProgress[newKey] = state.progress[k];
      } else {
        newProgress[k] = state.progress[k];
      }
    } else {
      newProgress[k] = state.progress[k];
    }
  });
  state.progress = {...newProgress};
  saveState(state);
  alert('Shifted workouts forward for the rest of the week (rotation).');
  render();
}

document.getElementById('week-select').addEventListener('change', e=>{
  const w = e.target.value;
  ensureWeek(w);
  state.weekNumber = Number(w);
  saveState(state);
  render();
});

document.getElementById('reset-week').addEventListener('click', ()=>{
  if(confirm('Reset this week to default template and clear progress for this week?')){
    const w = document.getElementById('week-select').value;
    state.weeks[w] = JSON.parse(JSON.stringify(defaultWeek));
    // clear progress keys for this week
    Object.keys(state.progress).forEach(k=>{
      if(k.startsWith(w+':')) delete state.progress[k];
    });
    saveState(state);
    render();
  }
});

document.getElementById('export').addEventListener('click', ()=>{
  const dataStr = JSON.stringify(state, null, 2);
  const blob = new Blob([dataStr], {type:'application/json'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `ashwin_rehab_week${state.weekNumber}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
});

render();
