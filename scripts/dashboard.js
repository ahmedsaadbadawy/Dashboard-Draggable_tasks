const aside = document.querySelector("aside");
const toggleMenu = document.querySelector(".toggle-menu");

toggleMenu.addEventListener("click", () => {
  aside.classList.toggle("hidden");
});

// ---------------
// drag and drop
const taskItems = document.querySelectorAll(".task-item");
const notStartedList = document.querySelector("#not-started-list");
const inProgressList = document.querySelector("#in-progress-list");
const doneList = document.querySelector("#done-list");
const notStartedItemsCount = document.querySelector(".not-started-items-count");
const inProgressItemsCount = document.querySelector(".in-progress-items-count");
const doneItemsCount = document.querySelector(".done-items-count");

let draggedItem = null;

updateTasksListCounts();

// when dragging an item starts.
taskItems.forEach((item) => {
  item.addEventListener("dragstart", () => {
    item.classList.add("dragging");
    draggedItem = item;
  });
});

var taskLists = [notStartedList, inProgressList, doneList];

taskLists.forEach((taskList) => {
  taskList.addEventListener("dragover", (e) => e.preventDefault());
  taskList.addEventListener("drop", () => {
    if (draggedItem) {
      taskList.appendChild(draggedItem);
      draggedItem.classList.remove("dragging");
      updateTasksListCounts();
      draggedItem = null;
    }
  });
});

function updateTasksListCounts() {
  notStartedItemsCount.textContent = notStartedList.children.length;
  inProgressItemsCount.textContent = inProgressList.children.length;
  doneItemsCount.textContent = doneList.children.length;
}


