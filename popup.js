const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".panel");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((item) => item.classList.toggle("active", item === tab));
    panels.forEach((panel) => panel.classList.toggle("active", panel.id === tab.dataset.tab));
  });
});

const checkboxes = [...document.querySelectorAll("#tasks input[type='checkbox']")];
const progress = document.getElementById("progress");
const bar = document.getElementById("progress-bar");
const storageKey = "eaTransportChecklist";

function updateProgress() {
  const done = checkboxes.filter((box) => box.checked).length;
  progress.textContent = `${done}/${checkboxes.length}`;
  bar.style.width = `${(done / checkboxes.length) * 100}%`;
  localStorage.setItem(storageKey, JSON.stringify(checkboxes.map((box) => box.checked)));
}

try {
  const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
  checkboxes.forEach((box, index) => { box.checked = Boolean(saved[index]); });
} catch (_) {
  localStorage.removeItem(storageKey);
}

checkboxes.forEach((box) => box.addEventListener("change", updateProgress));
document.getElementById("reset").addEventListener("click", () => {
  checkboxes.forEach((box) => { box.checked = false; });
  updateProgress();
});
updateProgress();