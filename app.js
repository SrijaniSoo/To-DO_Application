let todoList=JSON.parse(localStorage.getItem('todoList'))||[
    {
        item:'web development and machine learning and Ai', 
        dueDate:'4/08/2025',
        completed:false,
    }, 
    {
        item:'bread',
        dueDate:'4/07/2025',
        completed:false,
    }
];//create an array named todoList that holds all the to-do items. Each elements inside todoList is an object with two properties: item and dueDate.

displayItem();//this will display all the existing items in the array. If there is no element in the array it will show empty.


// Function to save current list to Local Storage
function saveToLocalStorage() {
    localStorage.setItem('todoList', JSON.stringify(todoList));
}

//function for adding new todo
function addTodo(){
    let inputElement=document.querySelector('#todo-input');//Finds HTML element with the id='todo-input'.This where the user types the task name.
    //here inputElement is a variable that represents text input field in the DOM.
    let dateElement=document.querySelector('#todo-date');////Finds HTML element with the id='todo-date'.This where the user types the date.
    //same for dateElement.
    let todoItem=inputElement.value;//now todoItem is a variable that stores the actual text that is stored inside inputElement
    let todoDate=dateElement.value;//same like inputElement
    

    //if both the fields are not filled it show the alert and return
    if(todoItem==='' || todoDate===''){
        alert("Please enter a task and select a due date");
        return;
    }
    
    todoList.push({item:todoItem,dueDate:todoDate,completed:false});//now we add the new item and date in the todoList array
    
    // Save updated list
    saveToLocalStorage();

    inputElement.value='';//now clear the input box
    dateElement.value='';//clear the date box too.

    displayItem();//it will update the display list on the page by including new items.
}

// Function to toggle completion status
function toggleTaskStatus(index) {
  todoList[index].completed = !todoList[index].completed; // toggle true/false
  saveToLocalStorage(); // Save updated status
  displayItem();
}


// Function to delete a todo
function deleteTodo(index) {
    todoList.splice(index, 1);
    saveToLocalStorage(); // Save updated list
    displayItem();
}


//function for display the todo
function displayItem(){
    let containerElement=document.querySelector('.todo-container');//find the HTML element where the list of task will be shown and store it a variable containerElement

    let newHtml='';//newHTML is a variable which first initilized with an empty string that will later be filled with HTML for each to-do item.

    for(let i=0;i<todoList.length;i++)//this loop will run from 0 to how many items in this array
    {
        let {item,dueDate,completed}=todoList[i];//here we use de-structuring to extract the item and dueDate from each object in the array and store them in two variable item and dueDate

        //adds new HTML code to the newHtml string for each to-do item
        newHtml+=`<div class="todo-items">
        <input type="checkbox" class="todo-checkbox" onclick="toggleTaskStatus(${i})" ${completed ? 'checked' : ''}>

      <span class="task-text ${completed ? 'completed' : ''}">${item}</span>
      <span class="task-date ${completed ? 'completed' : ''}">${dueDate}</span>

        <!--  -> create a delete button next to it -->
        <button class="btn-delete" 
        onclick="todoList.splice(${i},1);    <!--onlick of delete button todoList.splice(i,1) remove 1 item from the array at index i-->
        displayItem();     <!--and again refresh the list after deletion-->
        "><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"/></svg></button>
        </div>
        `;  
    }
    containerElement.innerHTML=newHtml;
    //Takes the complete newHtml string (which now has all the <span>s and <button>s for every to-do)and inserts it inside the .todo-container element in the HTML page.
    // This visually updates the to-do list on the screen.
}