

const addText = document.querySelector("#addText");
const btn = document.querySelector("#btn");
const todoList = document.querySelector("#todoList");

let editTodo = null;

btn.addEventListener("click",()=>{
      const inputText = addText.value.trim();
      if(inputText.length  <= 0){
        alert("Empty Todo");
        return ;
      }
        //add+edit logic 
      
      if(btn.value === "Edit"){
        editTodo = inputText;
        btn.value = "Add";
        editTodo = null;
        saveTodos();
        return ;
    }

      const li = document.createElement("li");
       const p = document.createElement("p");
       p.innerHTML = inputText;
       li.appendChild(p);

       const editBtn = document.createElement("button");
       editBtn.classList.add("ebtn");
       editBtn.innerText = "Edit";
       li.appendChild(editBtn);

       const deleteBtn = document.createElement("button");
       deleteBtn.innerText = "Delete";
       deleteBtn.classList.add("dltBtn");
       li.appendChild(deleteBtn);
       deleteBtn.addEventListener("click",()=>{
        alert(" Your todo is deleted");
       });

       todoList.appendChild(li);
       addText.value = "";

       //for save
       saveTodos();
      
});
//delete logic
    todoList.addEventListener("click",(e)=>{
            if(e.target.innerText === "Delete"){
        todoList.removeChild(e.target.parentElement);
        saveTodos();
    }
          //edit logic

     if(e.target.innerText === "Edit"){
        addText.value = e.target.previousElementSibling.innerText;
        addText.focus();
        btn.value = "Edit";
        editTodo = e;
}});

//add by enter key 


addText.addEventListener("keydown",(e)=>{
    if(e.key === "Enter"){
        btn.click();
    }
});

// for local storage 
function saveTodos(){
    const todos = [];
    document.querySelectorAll("#todoList li p").forEach(p => {
        todos.push(p.innerText);
    });
    localStorage.setItem("todos",JSON.stringify(todos));
}

   window.addEventListener("DOMContentLoaded", () => {
   const data = JSON.parse(localStorage.getItem("todos"));

  if(data){
    data.forEach(todo => {
      const li = document.createElement("li");

      const p = document.createElement("p");
      p.innerText = todo;
      li.appendChild(p);

      const editBtn = document.createElement("button");
      editBtn.innerText = "Edit";
      editBtn.classList.add("ebtn");
      li.appendChild(editBtn);

      const deleteBtn = document.createElement("button");
      deleteBtn.innerText = "Delete";
      deleteBtn.classList.add("dltBtn");
      li.appendChild(deleteBtn);

      todoList.appendChild(li);
    });
  }
});

