function addTask() {

  let taskInput = document.getElementById("taskinput");
  let task = taskInput.value;

  let pri = document.getElementById("priority").value;
  let d = document.getElementById("date").value;

  if (task.trim() === "") {
    alert("Enter a task!");
    return;
  }

  let li = document.createElement("li");

  let span = document.createElement("span");

  if (d === "") {
    span.textContent = `${task} (${pri})`;
  } else {
    span.textContent = `${task} (${pri}) - ${d}`;
  }

  // Priority color
  if (pri === "high") {
    li.style.backgroundColor = "red";
  } else if (pri === "med") {
    li.style.backgroundColor = "orange";
  } else {
    li.style.backgroundColor = "blue";
  }

  // Delete button
  let btn = document.createElement("button");
  btn.textContent = "Delete";
  btn.className = "two";

  li.appendChild(span);
  li.appendChild(btn);

  document.getElementById("tasklist").appendChild(li);

  // clear input

  saveData();
}

// ✅ Event Delegation (IMPORTANT FIX)
document.getElementById("tasklist").addEventListener("click", function(e) {

  // DELETE
  if (e.target.tagName === "BUTTON") {
    e.target.parentElement.remove();
    saveData();
  }

  // TOGGLE
  else {
    let li = e.target.closest("li");

    if (!li) return;

    if (li.style.textDecoration === "line-through") {
      li.style.textDecoration = "none";
    } else {
      li.style.textDecoration = "line-through";
    }

    saveData();
  }
});

// Save to localStorage
function saveData() {
  localStorage.setItem("tasks", document.getElementById("tasklist").innerHTML);
}

// Load tasks on refresh
window.onload = function () {
  document.getElementById("tasklist").innerHTML =
    localStorage.getItem("tasks") || "";
};