// Examples of an object implementing an interface
var person = {
    name: 'H',
    age: 24,
    hello: function () { console.log("".concat(name, " says hello")); }
};
var person2 = {
    name: 'M',
    age: 26,
    gender: 'female',
    hello: function () { console.log("".concat(name, " says hi")); }
};
// Example of an object implementing an interface
var person3 = {
    name: 'X',
    age: 24,
    hello: function () { },
    employeeId: 123,
    company: 'SLB'
};
console.log(person2);
console.log(person3);
// Example of a class implementing an interface
var Citizen = /** @class */ (function () {
    function Citizen(name, age) {
        this.name = name;
        this.age = age;
    }
    Citizen.prototype.hello = function () {
        console.log("Hi I am citizen ".concat(name));
    };
    Citizen.prototype.citizen_fn = function () {
        console.log('Accessible only to objects of type Citizen');
    };
    return Citizen;
}());
// We can now access all the fns & variables by creating an object of type Citizen
var a = new Citizen("A", 10);
a.citizen_fn();
// We can also cast an object as Person while creating an object of type Citizen
var b = new Citizen('B', 20);
//b.citizen_fn() won't work as B is cast as Person
