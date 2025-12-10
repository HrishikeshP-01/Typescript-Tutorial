function demo(x) {
    if (typeof x == 'number') {
        return x;
    }
    return 0;
}
// Method 2
// Using instanceof
var Dog = /** @class */ (function () {
    function Dog(name) {
        this.name = name;
    }
    return Dog;
}());
var Cat = /** @class */ (function () {
    function Cat(name) {
        this.cat_name = name;
    }
    return Cat;
}());
function isCatOrDog(x) {
    if (x instanceof Cat) {
        return 'cat';
    }
    return 'dog';
}
// Method 3 
// Using the in keyword
function isDogorCat(x) {
    if ('cat_name' in x) {
        return 'cat';
    }
    return 'dog';
}
// Method 4
// Using is keyword to create a custom typeguard
function isCat(x) {
    return x.cat_name != undefined;
}
// by defining the return type as x is Cat -> We are telling that this funciton returns whether or not x is the type Cat
// We then check if x is the type Cat by casting it as a Cat & checking if the cat_name parameter is valid
// The fn isCat() is a custom type guard
