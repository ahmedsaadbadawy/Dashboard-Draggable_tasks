const aside = document.querySelector("aside");
const toggleMenu = document.querySelector(".toggle-menu");

toggleMenu.addEventListener("click", () => {
  aside.classList.toggle("hidden");
});

// ---------------
// drag and drop
const taskItems = document.querySelectorAll(".task-item");
const notStartedZone = document.querySelector("#not-started-zone");
const inProgressZone = document.querySelector("#in-progress-zone");
const doneZone = document.querySelector("#done-zone");
const notStartedItemsCount = document.querySelector(".not-started-items-count");
const inProgressItemsCount = document.querySelector(".in-progress-items-count");
const doneItemsCount = document.querySelector(".done-items-count");

let draggedItem = null;

updateTasksListCounts();

taskItems.forEach((item) => {
  item.addEventListener("dragstart", () => {
    draggedItem = item;
  });
});

notStartedZone.addEventListener("dragover", (e) => e.preventDefault());
notStartedZone.addEventListener("drop", () => {
  if (draggedItem) {
    notStartedZone.appendChild(draggedItem);
    updateTasksListCounts();
    draggedItem = null;
  }
});

inProgressZone.addEventListener("dragover", (e) => e.preventDefault());
inProgressZone.addEventListener("drop", () => {
  if (draggedItem) {
    inProgressZone.appendChild(draggedItem);
    updateTasksListCounts();
    draggedItem = null;
  }
});

doneZone.addEventListener("dragover", (e) => e.preventDefault());
doneZone.addEventListener("drop", () => {
  if (draggedItem) {
    doneZone.appendChild(draggedItem);
    updateTasksListCounts();
    draggedItem = null;
  }
});

function updateTasksListCounts() {
  notStartedItemsCount.textContent = notStartedZone.children.length;
  inProgressItemsCount.textContent = inProgressZone.children.length;
  doneItemsCount.textContent = doneZone.children.length;
}


