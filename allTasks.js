document.addEventListener("DOMContentLoaded", () => {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  let allTasksContainer = document.querySelector("#allTasksContainer");

  let categoryColors = {};

  //creates random background colors for each category block
  function getRandomColor() {
    // Hue ranges:
    // 280–340 → pinks, magentas
    // 160–250 → mint, aqua, lavender, blue
    let ranges = [
      [280, 340], // girlie pink/magenta
      [160, 250], // cool mint/blue/lavender
    ];

    // pick one range randomly from 'ranges' array and store that range in 'range' array
    let range = ranges[Math.floor(Math.random() * ranges.length)];

    //based on the selected range hue is set
    let hue = Math.floor(Math.random() * (range[1] - range[0] + 1)) + range[0];

    let saturation = Math.floor(Math.random() * 30) + 60; // 60–90% → vivid but soft
    let lightness = Math.floor(Math.random() * 20) + 70; // 70–90% → pastel/girlie vibe

    return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
  }

  let grouped = {}; //creates empty object "grouped" to group the tasks by categories in "grouped" object

  tasks.forEach((task) => {
    if (!grouped[task.category]) {
      grouped[task.category] = []; //each category holds an array of tasks
    }
    grouped[task.category].push(task);
  });

  for (let category in grouped) { //loops over all the keys (category) of grouped object
    let block = document.createElement("button"); //creates block(div) of each category
    block.classList.add("category-block"); //add styling to the category block

    if (!categoryColors[category]) {
      categoryColors[category] = getRandomColor();
    }
    block.style.backgroundColor = categoryColors[category];

    let heading = document.createElement("h2");
    heading.innerText = category; //add category name
    heading.classList.add("category-heading"); //add styling to the category name

    block.appendChild(heading); //add styled category name to the respective categpry block

    allTasksContainer.appendChild(block); //adds the category block to the parent container of all tasks


    //click on a category block
    block.addEventListener("click", () => {
      localStorage.setItem("categorySelected", JSON.stringify(grouped[category]));
      window.location.href = "categoryTasks.html";
    })
  }


})
