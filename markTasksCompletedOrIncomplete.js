//renders the completed badge when navigates from another screen to the home page
let saveStatus = (todayTask, todayTaskDiv) => {
    if (todayTask.completed === true)
        {
            if (!todayTaskDiv.querySelector(".completedBadge")) {

            //add completed badge
            let completedBadge = document.createElement("div");
            completedBadge.innerText = "Completed";
            completedBadge.classList.add("completedBadge");
            todayTaskDiv.appendChild(completedBadge);
            }
        }
};

//shows completed badge on the task div if it's checked by the user
var markTaskCompleted = ((taskCompleted, tasks,todayTaskDiv) => {
    tasks.forEach((taskC)=>{
        if (taskC.name === taskCompleted.name && taskC.category === taskCompleted.category)
        {
            taskC.completed = true;

            //checks if the task is already marked completed
            {
                if (!todayTaskDiv.querySelector(".completedBadge")) {

                    //add completed badge
                    let completedBadge = document.createElement("div");
                    completedBadge.innerText = "Completed";
                    completedBadge.classList.add("completedBadge");
                    todayTaskDiv.appendChild(completedBadge);
                }
            }
    }
    })
    localStorage.setItem("tasks", JSON.stringify(tasks));
})

//removes completed badge on the task div if it's unchecked by the user
var markTaskInComplete = ((todayTask, tasks, todayTaskDiv) => {

    tasks.forEach((taskC) => {
        if (taskC.name === todayTask.name && taskC.category === todayTask.category) {
            taskC.completed = false;
        }
    })

    localStorage.setItem("tasks",JSON.stringify (tasks));

    if (todayTaskDiv.querySelector(".completedBadge")) {
        let completedBadge = todayTaskDiv.querySelector(".completedBadge");
        completedBadge.remove();
    }

})