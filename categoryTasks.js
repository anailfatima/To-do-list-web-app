
document.addEventListener("DOMContentLoaded", () => {
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let selectedCategoryTasks =
    JSON.parse(localStorage.getItem("categorySelected")) || [];

let categoryTasksContainer = document.querySelector(
    ".categoryTasksContainer"
);

let threeDotsIcon = `<svg class="threeDotsIcon" fill="#000000" version="1.1" id="Capa_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 30 30" xml:space="preserve">
    <g>
	<g>
		<path d="M4.01,10.99C1.795,10.99,0,12.786,0,15c0,2.215,1.795,4.01,4.01,4.01c2.215,0,4.01-1.795,4.01-4.01C8.02,12.786,6.225,10.99,4.01,10.99z M4.01,17.229c-1.229,0-2.228-1-2.228-2.229c0-1.229,0.999-2.228,2.228-2.228S6.238,13.771,6.238,15C6.238,16.229,5.238,17.229,4.01,17.229z"/>
		<path d="M15,10.99c-2.215,0-4.01,1.795-4.01,4.01s1.795,4.01,4.01,4.01s4.01-1.795,4.01-4.01C19.01,12.786,17.215,10.99,15,10.99zM15,17.229c-1.229,0-2.228-1-2.228-2.229c0-1.229,0.999-2.228,2.228-2.228c1.229,0,2.229,0.999,2.229,2.228C17.229,16.229,16.229,17.229,15,17.229z"/>
		<path d="M25.99,10.99c-2.215,0-4.01,1.795-4.01,4.01s1.795,4.01,4.01,4.01S30,17.215,30,15C30,12.786,28.205,10.99,25.99,10.99z M25.99,17.229c-1.229,0-2.227-1-2.227-2.229c0-1.229,0.998-2.228,2.227-2.228s2.228,0.999,2.228,2.228C28.218,16.229,27.218,17.229,25.99,17.229z"/>
	</g>
    </g>
</svg>`;

selectedCategoryTasks.forEach((task) => {
    let date = task.date;

    //create div of one category task
let categoryTaskDiv = document.createElement("div");
categoryTaskDiv.classList.add("categoryTaskDiv");

    //inserting task name
    let categoryTaskName = document.createElement("h2");
    categoryTaskName.classList.add("categoryTaskName");
    categoryTaskName.innerText = task.name;
    categoryTaskDiv.appendChild(categoryTaskName);

    //inserting task detail
    let taskDetail = document.createElement("span");
    taskDetail.classList.add("taskDetail");
    taskDetail.innerText = task.detail;
    categoryTaskDiv.appendChild(taskDetail);

    //inserting task date
    let categoryTaskDate = document.createElement("span");
    categoryTaskDate.classList.add("categoryTaskDate");
    categoryTaskDate.innerText = date;
    categoryTaskDiv.appendChild(categoryTaskDate);

    //inserting task time
    let categoryTaskTime = document.createElement("span");
    categoryTaskTime.classList.add("categoryTaskTime");
    categoryTaskTime.innerText = task.time;
    categoryTaskDiv.appendChild(categoryTaskTime);

    //inserting 3 dots button
    let threeDotsButton = document.createElement("button");
    threeDotsButton.classList.add("threeDotsButton");

    //inserting 3 dots icon
    let threeDotsIconSVG = document.createElement("div");
    threeDotsIconSVG.classList.add("threeDotsIcon");
    threeDotsIconSVG.innerHTML = threeDotsIcon;
    threeDotsButton.appendChild(threeDotsIconSVG);

    //inserting drop down in 3 dots button
    let dropdown = document.createElement("div");
    dropdown.classList.add("dropdown");

    //inserting delete button in dropdown
    let deleteButton = document.createElement("button");
    deleteButton.classList.add("deleteButton");
    deleteButton.innerText = "Delete";

    //working of delete button
    deleteButton.addEventListener("click", (e)=>{
        e.stopPropagation();
        
        categoryTaskDiv.remove();

        selectedCategoryTasks = selectedCategoryTasks.filter((categoryTask) => {
        return categoryTask.name !== task.name;
        });
        
        tasks=tasks.filter((allTasks) => {
            return !(allTasks.name === task.name && allTasks.category === task.category);
        })

        //reducing the total task count by 1 when a task is deleted
        let count = Number(localStorage.getItem("count")) || 0;
        count--;
        
        localStorage.setItem("count", count);
        localStorage.setItem("tasks", JSON.stringify(tasks));
        localStorage.setItem("categorySelected",JSON.stringify(selectedCategoryTasks)
        );
    })

    dropdown.appendChild(deleteButton);

    //inserting edit button in drop down
    let editButton = document.createElement("button");
    editButton.classList.add("editButton");
    editButton.innerText = "Edit";

    //working in edit button
    editButton.addEventListener("click", (e) => {
        localStorage.setItem("editTask", JSON.stringify(task));
        window.location.href = "addTasks.html";
    })

    dropdown.appendChild(editButton);


    //inserting completed button
    let completedButton = document.createElement("button");
    completedButton.classList.add("completedButton");

    dropdown.appendChild(completedButton);
    
    if (task.completed)
    {
    completedButton.innerText = "Incomplete";
    }
    else
    {
    completedButton.innerText = "Completed";
    }
    saveStatus(task, categoryTaskDiv);

    completedButton.addEventListener("click", () => {
        if (completedButton.innerText === "Completed") {
            markTaskCompleted(task, tasks, categoryTaskDiv);
            completedButton.innerText = "Incomplete";
        }

        else
        {
            markTaskInComplete(task, tasks, categoryTaskDiv);
            completedButton.innerText = "Completed";
        }
    })
threeDotsButton.appendChild(dropdown);

    //delete and update dropdown when 3 dots button is clicked
    threeDotsButton.addEventListener("click", () => {
        if (dropdown.style.display === "none" || dropdown.style.display === "") {
            dropdown.style.display = "block";
        }
        else
        {
            dropdown.style.display = "none";
        }
    });

    categoryTaskDiv.appendChild(threeDotsButton);
    categoryTasksContainer.appendChild(categoryTaskDiv);
});
});
