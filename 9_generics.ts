class DataStore<T>{
    private items: T[] = [];

    addItem(item: T): void {
        this.items.push(item);
    }

    getItem(index: number): T {
        return this.items[index];
    }

    removeItem(index: number): void {
        this.items.splice(index, 1);
    }

    getAllItems(): T[] {
        return this.items;
    }
}

let string_dt: DataStore<string> = new DataStore<string>();
string_dt.addItem('H');
string_dt.addItem('R');
console.log(string_dt.getAllItems());

let number_dt: DataStore<number> = new DataStore<number>();
number_dt.addItem(1);
console.log(number_dt.getItem(0));

interface User {
    name: string;
    id: number;
}
let user_dt: DataStore<User> = new DataStore<User>();
user_dt.addItem({
    name: 'H',
    id:1
})
user_dt.addItem({
    name: 'R',
    id: 2
})
console.log(user_dt.getAllItems());

// Using generic functions
function getValue<K, V>(key: K, value1: V, value2: V): V {
    if (key) {
        console.log(value1);
    }
    else {
        console.log(value2);
    }
}

getValue('hello', 1, 2);
getValue<string, number>('X', 3, 4);