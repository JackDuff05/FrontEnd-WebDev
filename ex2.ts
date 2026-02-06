interface myInterface {
    myTasks: string[];
    addTask(task: string): number;
    listAllTasks(): void;
    deleteTasks(task: string): number;
}
class Tasks implements myInterface { //class that implements myInterface 
    constructor() { } //constructor to initialize task  list
    myTasks: string[] = [];

    addTask(task: string): number { //add task method 
        this.myTasks.push(task);
        console.log(task + " has been added to my Task list.");
        return this.myTasks.length;
    }

    listAllTasks(): void { //list task method 
        for (let i = 0; i < this.myTasks.length; i++) {
            console.log("Task: " + this.myTasks[i] + " is in my Task list.")
        }
    }

    deleteTasks(task: string): number { //delete task method 

        let index: number = this.myTasks.indexOf(task); //search through array

        if (index === -1) {
            console.log(task + " is not in my Task list.")
        } else {
            this.myTasks.splice(index, 1);
            console.log(task + " has been removed from my Task list.")
        }
        return this.myTasks.length;
    }
}

//create instance
let myTodo = new Tasks();
myTodo.addTask("Sleep");
myTodo.addTask("Eat");
myTodo.listAllTasks();
myTodo.deleteTasks("Stuff");
myTodo.deleteTasks("Eat");



