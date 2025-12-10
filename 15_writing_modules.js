"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.add = add;
exports.div = div;
exports.mul = mul;
exports.sub = sub;
// Method 1
// Named Export - Use the export keyword
function add(a, b) {
    return a + b;
}
function sub(a, b) {
    return a - b;
}
function mul(a, b) {
    return a * b;
}
function div(a, b) {
    return a / b;
}
function test() {
    console.log('Test');
}
exports.default = test; // Default export
