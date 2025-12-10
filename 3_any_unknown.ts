let x: any;
x = 1;
console.log(x);

let y: unknown = 1;
// Using type assertion before performing an operation
if (typeof y == 'number') {
    console.log(y + 2);
}
else if (typeof y == 'string') {
    console.log(y.length);
}

console.log(y)

let result: string = (y as string) + 'hello';
console.log(result);

function processFeedback(input: any): void {
    console.log(`Processing input: ${input}`);
}
processFeedback(5);
processFeedback('hello');
processFeedback(new Blob());