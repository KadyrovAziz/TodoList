const headerDate=document.getElementById('header-date');
const headerTime=document.getElementById('header-time');
const formGroup=document.getElementById('form-group');
const listGroup=document.getElementById('listGroup');
const Modal=document.getElementById('modal');
const faClose=document.getElementById('faClose');
const darkOverlay=document.getElementById('dark_overlay');
// const modalInput=document.getElementById('modal-input');
const modalEvent=document.getElementById('modal-Event');
const modalBody=document.getElementById('modal-body');

let todos=localStorage.getItem('list') ? JSON.parse(localStorage.getItem('list')):[];

let editIndex;

if(todos.length)
    showTodos();

function showMessage(where, name){
    const errorMessage=document.getElementById(`${where}`);
    errorMessage.textContent=name;
    setTimeout(()=>{
        errorMessage.textContent='';
    },2500);
}

function showTodos(){
    listGroup.innerHTML='';
    todos.forEach((element,index) => {
        const completedClass=element.completed ? 'completed':'';
        listGroup.innerHTML+=`
        <li class="list-group-item d-flex justify-content-between ${completedClass}" ondblclick="completed(${index})">${element.text} 
        <div>
            <small>${element.time}</small>
            <i class="fas fa-edit text-warning" onclick="showModal(${index});"></i>
            <i class="fas fa-trash text-danger" onclick="deleteTodos(${index});"></i>
        </div>
        </li>
    `;
    });
}
function close(){
    Modal.classList.add('hidden');
    darkOverlay.classList.add('hidden');
}
function open(){
    Modal.classList.remove('hidden');
    darkOverlay.classList.remove('hidden');
}
function deleteTodos(id){
    todos.splice(id,1);
    setTodos();
    showTodos();
}
function showModal(id){
    editIndex=id;
    open();
}

function completed(id){
    todos[id].completed=!todos[id].completed;
    setTodos();
    showTodos();
}
function getTime(){
    const now= new Date();
    const year=now.getFullYear();
    const month=String((now.getMonth())+1).padStart(2,'0');
    const date=String(now.getDate()).padStart(2,'0');
    const hour=String(now.getHours()).padStart(2,'0');
    const minute=String(now.getMinutes()).padStart(2,'0');
    const second=String(now.getSeconds()).padStart(2,'0');
    return `${hour}:${minute}, ${date}.${month}.${year}`;
}
function setTodos(){
    localStorage.setItem('list',JSON.stringify(todos));
}
setInterval(()=>{
    const now=new Date();
    const year=now.getFullYear();
    const month=now.getMonth();
    const date=now.getDate();
    const hour=now.getHours();
    const minute=now.getMinutes();
    const second=now.getSeconds();
    const a=[
        'January',
        'February',
        'March',
        'April',
        'May',
        'June',
        'July',
        'August',
        'September',
        'October',
        'November',
        'December'
    ];
    headerDate.textContent=`${String(date).padStart(2,'0')} ${a[month]}, ${year}`;
    headerTime.textContent=`${String(hour).padStart(2,'0')}:${String(minute).padStart(2,'0')}:${String(second).padStart(2,'0')}`;
},1000);

faClose.addEventListener('click',()=>{
    close();
});

formGroup.addEventListener('submit',(e)=>{
    e.preventDefault();
    const todoText=formGroup['form-input'].value.trim();
    if(todoText){
        todos.push({text:todoText, time:getTime(),completed:false});
        setTodos();
        showTodos();
    }
    else{
        showMessage('error-message','Please,Enter Some Todo...')
    }

    formGroup.reset();

});

modalEvent.addEventListener('submit',(e)=>{
    e.preventDefault();
    const todoText=modalEvent['modal-input'].value.trim();
    if(todoText){
        todos.splice(editIndex,1,{text:todoText, time:getTime(),completed:todos[editIndex].completed});
        setTodos();
        showTodos();
        close();
    }
    else{
        showMessage('modal-error','Please,Enter Some Todo...')
    }

    modalEvent.reset();
    
});