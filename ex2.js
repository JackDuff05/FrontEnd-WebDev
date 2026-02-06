var Tasks = /** @class */ (function () {
    function Tasks() {
        this.myTasks = [];
    }
    Tasks.prototype.addTask = function (task) {
        this.myTasks.push(task);
        console.log(task + " has been added to my Task list.");
        return this.myTasks.length;
    };
    Tasks.prototype.listAllTasks = function () {
        for (var i = 0; i < this.myTasks.length; i++) {
            console.log("Task: " + this.myTasks[i] + " is in my Task list.");
        }
    };
    Tasks.prototype.deleteTasks = function (task) {
        var index = this.myTasks.indexOf(task); //search through array
        if (index === -1) {
            console.log(task + " is not in my Task list.");
        }
        else {
            this.myTasks.splice(index, 1);
            console.log(task + " has been removed from my Task list.");
        }
        return this.myTasks.length;
    };
    return Tasks;
}());
var myTodo = new Tasks();
myTodo.addTask("Sleep");
myTodo.addTask("Eat");
myTodo.listAllTasks();
myTodo.deleteTasks("Stuff");
myTodo.deleteTasks("Eat");
