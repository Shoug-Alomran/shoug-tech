(() => {
  const plan = window.ARCH_PLAN;
  const host = document.querySelector("#plan");
  const key = "psu-architecture-plan-completed-v1";
  let done = new Set(JSON.parse(localStorage.getItem(key) || "[]"));
  function render() {
    document.querySelector("#progress").textContent = `${done.size} courses complete`;
    const card = course => `<label class="course ${done.has(course[0]) ? "completed" : ""}"><input type="checkbox" data-code="${course[0]}" ${done.has(course[0]) ? "checked" : ""}><span class="code">${course[0]}</span><span class="name">${course[1]}${course[3]?.length ? `<small>Prerequisites: ${course[3].join(", ")}</small>` : ""}</span></label>`;
    host.innerHTML = plan.semesters.map(semester => `<section class="semester"><h2>Semester ${semester.number}</h2>${semester.courses.map(card).join("")}${semester.choice ? `<p class="note">${semester.choice}</p>` : ""}</section>`).join("");
    host.querySelectorAll("input[data-code]").forEach(input => input.addEventListener("change", () => {
      input.checked ? done.add(input.dataset.code) : done.delete(input.dataset.code);
      localStorage.setItem(key, JSON.stringify([...done])); render();
    }));
  }
  document.querySelector("#reset").addEventListener("click", () => { done.clear(); localStorage.removeItem(key); render(); });
  render();
})();
