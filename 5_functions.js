function add(x, y) {
    return x + y; // Since we specify the parameter type, TS infers the return type so we don't have to explicitly mention the type
}
function add2(x, y) {
    if (x == 0) {
        return "invalid";
    }
    return x + y;
    // Now it infers the type as: number | "invalid"
}
// However it's always best to declare the return type of the function
function add3(x, y) {
    if (x == 0) {
        return "invalid";
    }
    return x + y;
}
// Optional parameters
function makeName(firstName, lastName, middleName) {
    if (middleName) {
        return firstName + " " + middleName + " " + lastName;
    }
    return firstName + " " + lastName;
}
console.log(makeName('Hal', 'Jordan'));
console.log(makeName('J', 'K', 'F'));
// Passing function as parameters
// Using the arrow operator method
function CallMakeName(func, firstName, lastName, middleName) {
    return func(firstName, lastName, middleName);
}
console.log(CallMakeName(makeName, 'Clark', 'Kent'));
// While defining the funciton parameter-> 
// fn_name: (param1: type, param2: type) => output_type
function mul(x, y) {
    return x * y;
}
function div(x, y) {
    return x / y;
}
function callFuns(funcs, values) {
    var result = [];
    for (var i = 0; i < funcs.length; i++) {
        var args = values === null || values === void 0 ? void 0 : values[i];
        var op = funcs[i](args[0], args[1]);
        result.push(op);
    }
    return result;
}
var r = callFuns([mul, div], [[1, 2], [4, 2]]);
console.log(r);
// Rest parameter
// When you want to pass any number of parameters to a function
function sum() {
    var numbers = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        numbers[_i] = arguments[_i];
    }
    var result = 0;
    for (var i = 0; i < numbers.length; i++) {
        result = result + (numbers === null || numbers === void 0 ? void 0 : numbers[i]);
    }
    return result;
}
console.log(sum());
console.log(sum(1));
console.log(sum(1, 2));
