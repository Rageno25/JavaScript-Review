const toDoList = [];
const toDoListFinal = JSON.parse(localStorage.getItem('todo-list')) || [];

function addToList(){
    const input = document.querySelector('.todo-input');
    toDoList.push(input.value);
    console.log(toDoList);
    input.value = '';
}

function addToListLoop(){
    const input = document.querySelector('.todo2-input');
    const loopList = document.querySelector('.loop-list');
    loopList.innerHTML = '';

    toDoList.push(input.value);
    
    for (let i = 0;  i < toDoList.length; i++) {
        loopList.innerHTML += `<p>${toDoList[i]}</p>`;
    }

    input.value = '';
}

function addToListLast(){
    const name = document.querySelector('.todo3-input').value;
    const date = document.querySelector('.todo3-date').value;

    toDoListFinal.push({ name,
                         date }
    );

    updateList();
}

function updateList(){
    localStorage.setItem('todo-list', JSON.stringify(toDoListFinal));
    const loopList = document.querySelector('.loop-list-last');
    loopList.innerHTML = ``;

    for (let i = 0; i < toDoListFinal.length; i++) {
        const { name, date } = toDoListFinal[i];
        loopList.innerHTML += `<div class="todo-row">
                               <div>${name}</div>
                               <div>${date}</div>
                               <button class="delete-button" onclick="
                                   toDoListFinal.splice(${i}, 1);
                                   updateList();
                               ">Delete</button>
                               </div>`
    }
}

updateList();