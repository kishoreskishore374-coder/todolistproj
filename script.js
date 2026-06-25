function addTask() {
    let input = document.getElementById("taskInput");
    let task = input.value;

    if (task === "hg   ") {
        alert("Enter a task!");
        return;
    }

    let li = document.createElement("li");
    li.textContent = task;

    li.onclick = function() {
        li.style.textDecoration =
            li.style.textDecoration === "line-through"
            ? "none"
            : "line-through";
    };

    document.getElementById("taskList").appendChild(li);
    input.value = "";
} 