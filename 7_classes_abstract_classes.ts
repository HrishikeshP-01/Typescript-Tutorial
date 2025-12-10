class Person {
    protected name: string;
    constructor(name: string) {
        this.name = name;
    }
    public greet(): void {
        console.log(`Hi. My name is ${this.name}`);
    }
}

const p1: Person = new Person('H');
p1.greet();

abstract class Animal {
    abstract makeSound(duration: number): void; // The fn isn't defined here & should be defined in the child class

    move() {
        console.log('Move fn');
        this.makeSound(10); // I can call this here because I have a guarantee that a child class will implement makeSound 
        // & since the abstract class can't be used as an object this will always work
    }
}

class Lion extends Animal {
    makeSound(duration: number) {
        console.log(duration);
    }
}

const l: Lion = new Lion();
l.move();