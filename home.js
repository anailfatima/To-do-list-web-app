let goToAllTasks = () => {
    window.location.href = "allTasks.html";
};

document.addEventListener("DOMContentLoaded", () => {
    let calendarIcon = `<svg id="calendarIcon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M2 12C2 8.22876 2 6.34315 3.17157 5.17157C4.34315 4 6.22876 4 10 4H14C17.7712 4 19.6569 4 20.8284 5.17157C22 6.34315 22 8.22876 22 12V14C22 17.7712 22 19.6569 20.8284 20.8284C19.6569 22 17.7712 22 14 22H10C6.22876 22 4.34315 22 3.17157 20.8284C2 19.6569 2 17.7712 2 14V12Z"stroke-width="1.5"/>
            <path d="M7 4V2.5"  stroke-width="1.5" stroke-linecap="round"/>
            <path d="M17 4V2.5" stroke-width="1.5" stroke-linecap="round"/>
            <path d="M2.5 9H21.5"stroke-width="1.5" stroke-linecap="round"/>
            <path d="M18 17C18 17.5523 17.5523 18 17 18C16.4477 18 16 17.5523 16 17C16 16.4477 16.4477 16 17 16C17.5523 16 18 16.4477 18 17Z" />
            <path d="M18 13C18 13.5523 17.5523 14 17 14C16.4477 14 16 13.5523 16 13C16 12.4477 16.4477 12 17 12C17.5523 12 18 12.4477 18 13Z" />
            <path d="M13 17C13 17.5523 12.5523 18 12 18C11.4477 18 11 17.5523 11 17C11 16.4477 11.4477 16 12 16C12.5523 16 13 16.4477 13 17Z" />
            <path d="M13 13C13 13.5523 12.5523 14 12 14C11.4477 14 11 13.5523 11 13C11 12.4477 11.4477 12 12 12C12.5523 12 13 12.4477 13 13Z" />
            <path d="M8 17C8 17.5523 7.55228 18 7 18C6.44772 18 6 17.5523 6 17C6 16.4477 6.44772 16 7 16C7.55228 16 8 16.4477 8 17Z" />
            <path d="M8 13C8 13.5523 7.55228 14 7 14C6.44772 14 6 13.5523 6 13C6 12.4477 6.44772 12 7 12C7.55228 12 8 12.4477 8 13Z" />
        </svg>`;
    
    let clockIcon = ` <svg id="timeIcon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M20.75 13.25C20.75 18.08 16.83 22 12 22C7.17 22 3.25 18.08 3.25 13.25C3.25 8.42 7.17 4.5 12 4.5C16.83 4.5 20.75 8.42 20.75 13.25Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M12 8V13"  stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M9 2H15"  stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>`;
    
    let threeDotsIcon = `<svg class="threeDotsIcon" fill="#000000" version="1.1" id="Capa_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 30 30" xml:space="preserve">
    <g>
	<g>
		<path d="M4.01,10.99C1.795,10.99,0,12.786,0,15c0,2.215,1.795,4.01,4.01,4.01c2.215,0,4.01-1.795,4.01-4.01C8.02,12.786,6.225,10.99,4.01,10.99z M4.01,17.229c-1.229,0-2.228-1-2.228-2.229c0-1.229,0.999-2.228,2.228-2.228S6.238,13.771,6.238,15C6.238,16.229,5.238,17.229,4.01,17.229z"/>
		<path d="M15,10.99c-2.215,0-4.01,1.795-4.01,4.01s1.795,4.01,4.01,4.01s4.01-1.795,4.01-4.01C19.01,12.786,17.215,10.99,15,10.99zM15,17.229c-1.229,0-2.228-1-2.228-2.229c0-1.229,0.999-2.228,2.228-2.228c1.229,0,2.229,0.999,2.229,2.228C17.229,16.229,16.229,17.229,15,17.229z"/>
		<path d="M25.99,10.99c-2.215,0-4.01,1.795-4.01,4.01s1.795,4.01,4.01,4.01S30,17.215,30,15C30,12.786,28.205,10.99,25.99,10.99z M25.99,17.229c-1.229,0-2.227-1-2.227-2.229c0-1.229,0.998-2.228,2.227-2.228s2.228,0.999,2.228,2.228C28.218,16.229,27.218,17.229,25.99,17.229z"/>
	</g>
    </g>
</svg>`;
    
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    // Get today's date in yyyy-mm-dd format
    let today = new Date().toISOString().split("T")[0];

    let todayTasks = tasks.filter((task)=>
    {
        return task.date === today;
    });


    // Grab the container where today's tasks will show
    let container = document.querySelector(".todayTasksContainer");

    if (container) {
    if (todayTasks.length===0) {
        let noTaskToday = document.createElement("h3");
        noTaskToday.classList.add("noTaskToday")
        noTaskToday.innerText = "No Task Today!"
        
        container.appendChild(noTaskToday);
    }

    // Clear old tasks first (to avoid duplicates if function is called again)
    // container.innerHTML = "";

    todayTasks.forEach((todayTask) => {

        let todayTaskDiv = document.createElement("div");
        todayTaskDiv.classList.add("todayTaskDiv");

        let timeNday = document.createElement("div");
        timeNday.id = "timeNday";

        //inserting calendar Icon
        let calendarIconSVG = document.createElement("div");
        calendarIconSVG.innerHTML = calendarIcon;
        
        timeNday.appendChild(calendarIconSVG);

        //inserting "today" text
        let todayText = document.createElement("span");
        todayText.id = "calendarText";
        todayText.innerText = "Today";

        timeNday.appendChild(todayText);

        //inserting time icon
        let clockIconSVG = document.createElement("div");
        clockIconSVG.innerHTML = clockIcon;

        timeNday.appendChild(clockIconSVG);

        //inserting time
        let time = document.createElement("div");
        time.id = "time";
        time.innerText = todayTask.time;

        timeNday.appendChild(time);


        //inserting task name
        let taskName = document.createElement("div");
        taskName.id = "taskName";
        taskName.innerText = todayTask.name;

        //inserting task details
        let details = document.createElement("span");
        details.id = "TaskDetails";
        details.innerText = todayTask.detail;

        //inserting three dots icon
        // let threeDotsIconSVG = document.createElement("div");
        // threeDotsIconSVG.innerHTML = threeDotsIcon;

        //inserting checkbox
        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.value = "checked";
        checkbox.classList.add("checkBox");

        saveStatus(todayTask, todayTaskDiv);
        
        // let tasks2 = JSON.parse(localStorage.getItem("tasks"));
        // todayTask=tasks2.find((task2) => {
        //     return task2.name === todayTask.name && task2.category === todayTask.category;
        // })
            
    checkbox.checked = todayTask.completed === true;
        checkbox.addEventListener("change", () => {
            if (checkbox.checked) {
            markTaskCompleted(todayTask, tasks, todayTaskDiv);
            } else {
            markTaskInComplete(todayTask, tasks, todayTaskDiv);
            }
        });
        
        todayTaskDiv.appendChild(checkbox);
        todayTaskDiv.appendChild(timeNday);
        todayTaskDiv.appendChild(taskName);
        todayTaskDiv.appendChild(details);
        //todayTaskDiv.appendChild(threeDotsIconSVG);
        container.appendChild(todayTaskDiv);

    });
    }
    else {
        console.log("Today Tasks Parent Container Not Found!");
    }
    
});
