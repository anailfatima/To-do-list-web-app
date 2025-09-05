let goToAddTasks = () => {
    window.location.href = "addTasks.html";
}

document.addEventListener("DOMContentLoaded", () => {
  //when edit task button is clicked for a task then to edit the task following is used
  let editTask = JSON.parse(localStorage.getItem("editTask"));

  if (editTask) {
    document.querySelector("#categoryNameInput").value = editTask.category;
    document.querySelector("#taskNameInput").value = editTask.name;
    document.querySelector("#taskDateInput").value = editTask.date;
    document.querySelector("#taskTimeInput").value = editTask.time;
    document.querySelector("#taskDetailInput").value = editTask.detail;
  }

  // let addTasks = () => {: without this wrapper function error is being shown on the console that the event
  //listener can't read the null value
  //}

  //to create new tasks in the list
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  let form = document.querySelector("#addTasksForm");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    let categorys = document.querySelector("#categoryNameInput").value;

    let names = document.querySelector("#taskNameInput").value;

    let dates = document.querySelector("#taskDateInput").value;

    let times = document.querySelector("#taskTimeInput").value;

    let details = document.querySelector("#taskDetailInput").value;

    let newTask = {
      category: categorys,
      name: names,
      date: dates,
      time: times,
      detail: details,
    };

    //The following outer IF is for edit task button while the outer ELSE is for add tasks button
    let flag = false;
    if (editTask) {
      tasks = tasks.map((t) => {
        if (t.name === editTask.name && t.category === editTask.category) {
          flag = true;
          return newTask;
        } else {
          return t;
        }
      });

      if (flag === true) {
        localStorage.setItem("tasks", JSON.stringify(tasks));
        localStorage.removeItem("editTask");
        alert("Task Updated");
        form.reset();
        window.location.href = "allTasks.html";
      } else {
        alert("Category or Name can't be updated!");
      }
    }

    //This else is for add tasks button
    else {
      let count = Number(localStorage.getItem("count")) || 0;
      tasks.push(newTask);

      count++;
      localStorage.setItem("tasks", JSON.stringify(tasks));
      localStorage.setItem("count", count);

      alert("New Task Created");
      form.reset();
      window.location.href = "home.html";
    }
  });
})
