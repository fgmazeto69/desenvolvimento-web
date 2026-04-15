const input = document.getElementById("taskInput");
const button = document.getElementById("addBtn");
const list = document.getElementById("taskList");


button.addEventListener("click", () => {
    const text = input.value.trim();

    if (text === "") return;

    const li = document.createElement("li");

    
    li.innerHTML = `<input type="checkbox"> <span>${text}</span>`;

    list.appendChild(li);

    input.value = "";
});


list.addEventListener("click", (event) => {
    const li = event.target.closest("li");

    if (!li) return;

    
    if (event.target.tagName === "INPUT") {
        li.classList.toggle("completed");
    } 
   
    else {
        li.remove();
    }
});