import './style.css'
import tasks from './data.js'
import { getForm,getTask } from './ui.js'


const root = document.getElementById('root')
const heading = document.createElement('h1')
heading.textContent = "Список задач"
const taskList =document.createElement('ul')

root.append(heading,getForm(tasks,render),taskList)

function render(){
    taskList.innerHTML = ""
    tasks.forEach(task =>{
        taskList.append(getTask(task,tasks,render))
    })
}
render()

