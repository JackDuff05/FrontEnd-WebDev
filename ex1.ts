let myTasks: string[] = [];  // create the array

let addTask = (task: string): number => {
    myTasks.push(task); //push array to the function

    console.log(task + " has been added to my task list."); //
    return myTasks.length;
}

function listAllTasks(): void { //list tasks 
    //confirm all tasks
    for (let i = 0; i < myTasks.length; i++) {
        console.log("Task " + myTasks[i] + " is in my Task list.")
    }

}

function deleteTasks(task: string): number { //delete tasks 

    let index: number = myTasks.indexOf(task); //search through array

    if (index === -1) {
        console.log(task + " is not in my Task list.")
    } else {
        myTasks.splice(index, 1);
        console.log(task+" has been removed from my Task list.")
    }
    return myTasks.length;
}

addTask("Word");
addTask("Eat");
listAllTasks();

deleteTasks("Stuff");
deleteTasks("Eat");