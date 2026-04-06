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
  taskList.addEventListener("dragover", (e) => {
    e.preventDefault();
    const afterElement = getDragAfterElement(taskList, e.clientY);

    if (afterElement) {
      taskList.insertBefore(draggedItem, afterElement);
    } else { // if the mouse is not over any of the task items (under them all).
      taskList.appendChild(draggedItem);
    }
  });
  taskList.addEventListener("drop", () => {
    if (draggedItem) {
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

// clientY = y position of mouse for the top of element.
function getDragAfterElement(elementsContainer, clientY) {
  // get all draggable elements except the one that is currently being dragged
  const draggableElements = [
    ...elementsContainer.querySelectorAll(".task-item:not(.dragging)"), // ... = spread operator
  ];

  // accumulator: (result of previous iterations), currentValue: (current iteration).
  // .reduce(( accumulator , currentValue) => { ... }, { initialValue });
  // will return the element that is closest to the mouse.
  let closestElement = draggableElements.reduce(
    (previousClosestElement, currentElement) => {
      // getBoundingClientRect() returns a DOMRect object which provides information
      // about the size of an element and its position relative to the viewport (visible area of the document).
      const box = currentElement.getBoundingClientRect();

      // offset is the distance from the middle of the element to the mouse.
      const offset = clientY - box.top - box.height / 2; // box.top - box.height / 2 => the middle of the element from the top.
      if (offset < 0 && offset > previousClosestElement.offset) {
        // to get the element that is closest to the mouse.
        return { offset: offset, element: currentElement }; // closestElement = { offset: offset, element: element }
      } else { // if the mouse is under the current element.
        return previousClosestElement;
      }
    },
    { offset: Number.NEGATIVE_INFINITY }, // the initial value for the reduce method to start with.
  );

  return closestElement.element;
}
