import { addTask,editTask,deleteTask,doneTask } from "./actions.js"

export function getForm(tasks,render){
    const form = document.createElement('form')
    const taskText = document.createElement ('input')
    taskText.type = "text"
    taskText.placeholder = "введите текст"
    const add = document.createElement('button')
    add.type = "button"
    add.textContent = "Add task" 
    form.append(taskText, add)
    add.addEventListener('click',()=>{
        addTask(tasks,taskText.value)
        render()
    })
    return form
}


export function getTask(task,tasks,render) {
    const item = document.createElement('li')
    item.dataset.id = task.id
    const doneMarker = document.createElement('input')
    doneMarker.type="checkbox"
    doneMarker.checked = task.isDone

    const edit = document.createElement('button')
    edit.type = "button"
    edit.textContent="edit"
    edit.addEventListener('click',() =>{
        editTask(task)
        render()
    })
    const del = document.createElement('button')
    del.type = "button"
    del.textContent="del"
    del.addEventListener('click',()=>{
        const currentTask = tasks.findIndex(task=>task.id === Number(item.dataset.id))
        deleteTask(tasks,currentTask)
        render()
    })
    item.textContent = task.title
    item.append(doneMarker,edit,del)

    if(doneMarker.checked){
        edit.remove()
    }
    doneMarker.addEventListener('click', ()=>{
        const currentTask = tasks.findIndex(task=>task.id === Number(item.dataset.id))
        doneTask(tasks,currentTask,doneMarker.checked)
        render()
    })
    return item
}

