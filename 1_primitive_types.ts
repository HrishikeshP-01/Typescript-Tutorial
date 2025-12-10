// Number
let x: number;

x = 1;
console.log(x);
x = -1;
console.log(x);
x = 0;
console.log(x);
x = Infinity;
console.log(x);
x = -Infinity;
console.log(x);
x = 3.14;
console.log(x);

// String
let y: string;
y = 'hello';
console.log(y)

// Template string / Template literal
let z = 10;
y = `Hello: ${z}` // Template literal
console.log(y)

// Boolean
let a: boolean;
a = true;
console.log(a);

// Null - Use wherever you want to define something as empty
let b = null; // Type becomes any & this omits type checking
console.log(b);
b = 2;
console.log(b);

// Undefined - Use wherever you aren't sure of the type & need a placeholder
let c = undefined; // Type becomes any & this omits type checking
console.log(c);
c = 2;
console.log(c);
