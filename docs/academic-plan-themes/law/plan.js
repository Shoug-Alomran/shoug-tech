(() => {
  const plan = window.LAW_PLAN;
  const host = document.querySelector("#plan");
  const theme = document.body.dataset.theme;
  const key = "psu-law-plan-completed-v1";
  const trackKey = "psu-law-plan-track-v1";
  let done = new Set(JSON.parse(localStorage.getItem(key) || "[]"));
  const requestedTrack = new URLSearchParams(location.search).get("track");
  let activeTrack = requestedTrack !== null && /^[0-3]$/.test(requestedTrack)
    ? Number(requestedTrack)
    : Number(localStorage.getItem(trackKey) || 0);
  const allCourses = () => [...plan.semesters.flatMap(s => s.courses.filter(c => c[0] !== "HIST 153")), ...plan.tracks[activeTrack].courses, plan.coop];
  function render() {
    const courses = allCourses();
    const earned = courses.filter(c => done.has(c[0])).reduce((n,c) => n+c[2],0);
    const total = courses.reduce((n,c) => n+c[2],0);
    document.querySelector("#progress").innerHTML = `<strong>${earned}</strong> / ${total} credits · ${done.size} courses complete`;
    const card = (c) => `<label class="course ${done.has(c[0]) ? "completed" : ""}"><input type="checkbox" data-code="${c[0]}" ${done.has(c[0]) ? "checked" : ""}><span class="code">${c[0]}</span><span class="name">${c[1]}${c[3]?.length ? `<small>Prerequisite: ${c[3].join(", ")}</small>` : ""}</span><b>${c[2]} cr</b></label>`;
    let html = plan.semesters.map(s => `<section class="semester"><h2>Year ${s.year} · Semester ${s.term}</h2>${s.courses.map(card).join("")}${s.choice ? `<p class="note">${s.choice}</p>` : ""}</section>`).join("");
    html += `<section class="semester track"><h2>Year 4 · Semester 1 — ${plan.tracks[activeTrack].name} track</h2>${plan.tracks[activeTrack].courses.map(card).join("")}<p class="note">Select the specialization shown in the official plan.</p></section>`;
    html += `<section class="semester"><h2>Year 4 · Semester 2 — Cooperative training</h2>${card(plan.coop)}</section>`;
    host.innerHTML = html;
    host.querySelectorAll("input[data-code]").forEach(input => input.addEventListener("change", () => { input.checked ? done.add(input.dataset.code) : done.delete(input.dataset.code); localStorage.setItem(key, JSON.stringify([...done])); render(); }));
    document.querySelector("#track").value = String(activeTrack);
  }
  document.querySelector("#track").addEventListener("change", e => { activeTrack = Number(e.target.value); localStorage.setItem(trackKey, String(activeTrack)); render(); });
  document.querySelector("#reset").addEventListener("click", () => { done.clear(); localStorage.removeItem(key); render(); });
  render();
})();
