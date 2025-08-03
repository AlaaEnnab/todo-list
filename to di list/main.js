const inputTask = document.getElementById('input-task');
const taskList = document.getElementById('task-list');
const btn = document.querySelector('.btn');
const showAllBtn = document.getElementById('show-all');
const showCompletedBtn = document.getElementById('show-completed');
const showUncompletedBtn = document.getElementById('show-uncompleted');
// Add new value to the list
function addTask(){
    let taskValue = inputTask.value;
    if(!taskValue){
        alert("Enter a task,plz.")

    } else{
        let listItem = document.createElement('li');
        let span = document.createElement('span');
       
        listItem.innerHTML = taskValue;
        taskList.appendChild(listItem);

        span.innerHTML = "&times;";
        listItem.appendChild(span);
    }
    // clear input after adding a new task
    inputTask.value = "";
    setTask();
       
}
// Add task when click to Add button
btn.addEventListener("click",addTask);

taskList.addEventListener("click", function(e) {
    if (e.target.tagName === "LI") {
        e.target.classList.toggle("checked");
        setTask();
    } else if (e.target.tagName === "SPAN") {
        e.target.parentElement.remove();
        setTask();
    }
});


showAllBtn.addEventListener("click", () => {
    const tasks = taskList.querySelectorAll("li");
    tasks.forEach(task => {
        task.style.display = "list-item";
    });
});

showCompletedBtn.addEventListener("click", () => {
    const tasks = taskList.querySelectorAll("li");
    tasks.forEach(task => {
        if (task.classList.contains("checked")) {
            task.style.display = "list-item";
        } else {
            task.style.display = "none";
        }
    });
});

showUncompletedBtn.addEventListener("click", () => {
    const tasks = taskList.querySelectorAll("li");
    tasks.forEach(task => {
        if (!task.classList.contains("checked")) {
            task.style.display = "list-item";
        } else {
            task.style.display = "none";
        }
    });
});
setTask();

// Add functionality when click enter it will add new task
inputTask.addEventListener("keydown", function(e)
{
    if (e.key ==="Enter"){
        addTask();
    }
})

//  Save data to local storge
function setTask(){
    localStorage.setItem("lists", taskList.innerHTML);
}

// load the saved tasks from local storge
function loadTask(){
    taskList.innerHTML = localStorage.getItem("lists");
}
loadTask();