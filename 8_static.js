var Dog = /** @class */ (function () {
    function Dog(name) {
        this.name = name;
        Dog.instanceCount++;
    }
    Dog.decreaseCount = function () {
        Dog.instanceCount--;
    };
    Dog.instanceCount = 0;
    return Dog;
}());
var perry = new Dog('Perry');
console.log(Dog.instanceCount);
var jerry = new Dog('Jerry');
console.log(Dog.instanceCount);
Dog.decreaseCount();
console.log(Dog.instanceCount);
