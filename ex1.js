var myTasks = []; // create the array
var addTask = function (task) {
    myTasks.push(task); //push array to the function
    console.log(task + " has been added to my task list."); //
    return myTasks.length;
};
function listAllTasks() {
    //confirm all tasks
    for (var i = 0; i < myTasks.length; i++) {
        console.log("Task " + myTasks[i] + " is in my Task list.");
    }
}
function deleteTasks(task) {
    var index = myTasks.indexOf(task); //search through array
    if (index === -1) {
        console.log(task + " is not in my Task list.");
    }
    else {
        myTasks.splice(index, 1);
        console.log(task + " has been removed from ym Task list.");
    }
    return myTasks.length;
}
addTask("Word");
addTask("Eat");
listAllTasks();
deleteTasks("Stuff");
deleteTasks("Eat");
