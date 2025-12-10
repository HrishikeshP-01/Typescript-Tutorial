class Dog {
    static instanceCount: number = 0;
    name: string;
    constructor(name: string) {
        this.name = name; // This keyword here refers to the instance of the class
        Dog.instanceCount++;
    }

    static decreaseCount() {
        Dog.instanceCount--;
        this.instanceCount--; // Using this keyword also works as static methods can only access the class so this here refers to the class
    }
}

let perry: Dog = new Dog('Perry');
console.log(Dog.instanceCount);
let jerry: Dog = new Dog('Jerry');
console.log(Dog.instanceCount);
Dog.decreaseCount();
console.log(Dog.instanceCount);