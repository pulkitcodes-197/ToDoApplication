const input = document.querySelector("#task");
const list = document.querySelector("#taskList");
const deleteAllBtn = document.querySelector("#deleteAll");

const updateDeleteAllBtnState = () => {
 
  deleteAllBtn.style.display = list.children.length > 0 ? "block" : "none";
};


const addTask = () => {
 
  const taskText = input.value.trim();

  
  if (taskText === "") {
    alert("please enter a task");
    return; 
  }

 
  const newli = document.createElement("li");

 
  const taskSpan = document.createElement("span");
  taskSpan.textContent = taskText; 
  const removeBtn = document.createElement("button");
  removeBtn.textContent = "Remove";

  
  removeBtn.onclick = () => {
   
    list.removeChild(newli);

   
    updateDeleteAllBtnState();
  };

  
  newli.appendChild(taskSpan);
  newli.appendChild(removeBtn);

 
  list.appendChild(newli);

 
  input.value = "";
 
  updateDeleteAllBtnState();
};


const deleteAll = () => {

  list.innerHTML = "";
 
  updateDeleteAllBtnState();
};

updateDeleteAllBtnState();