var updateTodo = function (todo) {
    todo.description = 'Updated';
};
// Readonly
var myTodo = {
    title: 'Todo',
    description: 'X'
};
// myTodo.description ='Y' is not possible as it's read only
// Record
var todos = {
    1: { title: 'A', description: 'Y' },
    2: { title: 'B', description: 'Z' }
};
var b = {
    title: 'Old man & the sea',
    isbn: 1233
};
var a = {
    author: 'Hemingway'
};
