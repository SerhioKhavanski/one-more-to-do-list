export function addTask(tasks,title){
    let newId = tasks[tasks.length - 1].id 
    newId++
    tasks.push({id:newId, title:title,isDone: false})
}

export function editTask(task){
    task.title = prompt("измените таск")
}

export function deleteTask(tasks,currentTask){
    tasks.splice(currentTask,1)
}

export function doneTask(tasks,currentTask,isDone){
    tasks[currentTask].isDone = isDone
}