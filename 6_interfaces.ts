interface Person {
    name: string;
    age: number;
    gender?: string;
    hello: () => void; // fn that takes no parameters & return type is void
}

// Examples of an object implementing an interface
const person: Person = {
    name: 'H',
    age: 24,
    hello: function () { console.log(`${name} says hello`);}
}

const person2: Person = {
    name: 'M',
    age: 26,
    gender: 'female',
    hello: function () { console.log(`${name} says hi`);}
}

// Inheritance in interfaces
interface Employee extends Person {
    employeeId: number;
    company: string;
}

// Example of an object implementing an interface
const person3: Employee = {
    name: 'X',
    age: 24,
    hello: function () { },
    employeeId: 123,
    company:'SLB'
}

console.log(person2);
console.log(person3);


// Example of a class implementing an interface
class Citizen implements Person {
    name: string;
    age: number;
    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }
    hello(): void {
        console.log(`Hi I am citizen ${name}`);
    }
    citizen_fn(): void {
        console.log('Accessible only to objects of type Citizen');
    }
}

// We can now access all the fns & variables by creating an object of type Citizen
let a: Citizen = new Citizen("A", 10);
a.citizen_fn();
// We can also cast an object as Person while creating an object of type Citizen
let b: Person = new Citizen('B', 20);
//b.citizen_fn() won't work as B is cast as Person