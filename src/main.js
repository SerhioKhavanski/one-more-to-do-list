import './style.css'
const tasks = [
  {  id:1, title: "Купить продукты на неделю", isDone: false },
  {  id:2, title: "Полить цветы", isDone: true },
  {  id:3, title: "Сходить на тренировку", isDone: false },
]

let newId = tasks[tasks.length - 1].id 
const root = document.getElementById('root')
const heading = document.createElement('h1')
heading.textContent = "Список задач"
const createTask = document.createElement('div')
const taskText = document.createElement ('input')
taskText.type = "text"
taskText.placeholder = "введите текст"
const addTask = document.createElement('button')
addTask.type = "button"
addTask.textContent = "Add task" 
createTask.append(taskText, addTask)
root.append(heading,createTask)
const taskList =document.createElement('ul')
addTask.addEventListener('click',()=>{
    if(taskText.value.length < 4){
        alert("Введите нормально таск")
    }
    else{
        newId++
        tasks.push({id:newId, title:taskText.value,isDone: false})
        render()
    }
})


function getTask(task) {
    const item = document.createElement('li')
    item.dataset.id = task.id
    const doneMarker = document.createElement('input')
    doneMarker.type="checkbox"
    doneMarker.checked = task.isDone

    const edit = document.createElement('button')
    edit.type = "button"
    edit.textContent="edit"
    edit.addEventListener('click',() =>{
        task.title = prompt("измените таск")
        render()
    })
    const del = document.createElement('button')
    del.type = "button"
    del.textContent="del"
    del.addEventListener('click',()=>{
        const currentTask = tasks.findIndex(task=>task.id === Number(item.dataset.id))
        console.log(currentTask);
        tasks.splice(currentTask,1)
        render()
    })
    item.textContent = task.title
    item.append(doneMarker,edit,del)

    if(doneMarker.checked){
        edit.remove()
    }
    doneMarker.addEventListener('click', ()=>{
        const currentTask = tasks.findIndex(task=>task.id === Number(item.dataset.id))
        tasks[currentTask].isDone = doneMarker.checked
        render()
    })
    return item
}


function render(){
    taskList.innerHTML = ""
    tasks.forEach(task =>{
        taskList.append(getTask(task))
    })
}
render()

root.append(taskList)