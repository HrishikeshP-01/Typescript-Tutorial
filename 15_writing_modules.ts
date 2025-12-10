// Method 1
// Named Export - Use the export keyword
export function add(a: number, b: number): number {
    return a + b;
}

function sub(a: number, b: number): number {
    return a - b;
}

function mul(a: number, b: number): number {
    return a * b;
}

export function div(a: number, b: number): number {
    return a / b;
}

// To export multiple fns in a single line
export { mul, sub } // Also a named export

export const PI = 3.14;

function test(){
    console.log('Test');
}

export default test; // Default export