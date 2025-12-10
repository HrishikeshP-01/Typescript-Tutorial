var x;
x = 1;
console.log(x);
var y = 1;
// Using type assertion before performing an operation
if (typeof y == 'number') {
    console.log(y + 2);
}
else if (typeof y == 'string') {
    console.log(y.length);
}
console.log(y);
var result = y + 'hello';
console.log(result);
function processFeedback(input) {
    console.log("Processing input: ".concat(input));
}
processFeedback(5);
processFeedback('hello');
processFeedback(new Blob());
