const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const tasksBox = document.getElementById("tasksBox");

addBtn.addEventListener("click", ()=> {
    let input = taskInput.value.trim();
    if (!input) return;

    const li = document.createElement('li');
    li.textContent = input;
    li.className = "font-medium text-lg text-gray-800 p-2 bg-gray-50 border border-gray-200 rounded-lg w-full flex items-center justify-between";
    li.innerHTML = ` 
        <span>${input}</span>
        <button class="text-lg bg-red-500 text-white px-3 py-2 rounded-lg ml-2">حدف</button>
    `;

    li.querySelector("button").addEventListener("click", ()=> {li.remove()});

    tasksBox.appendChild(li);
    taskInput.value = "" ;
})