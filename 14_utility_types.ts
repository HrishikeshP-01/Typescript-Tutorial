// Partial
interface Todo {
    title: string;
    description: string;
}

const updateTodo = (todo: Partial<Todo>) => {
    todo.description = 'Updated';
}

// Readonly

const myTodo: Readonly<Todo> = {
    title: 'Todo',
    description: 'X'
}

// myTodo.description ='Y' is not possible as it's read only

// Record
let todos: Record <number, Todo > = {
    1: { title: 'A', description: 'Y' },
    2: { title: 'B', description: 'Z' }
};


// Pick
interface BookComplete {
    title: string
    author: string,
    isbn: number
}

type BookPartial = Pick<BookComplete, 'title' | 'isbn'>
let b = {
    title: 'Old man & the sea',
    isbn: 1233
}

type Author = Omit<BookComplete, 'title' | 'isbn'>;
let a = {
    author: 'Hemingway'
}