function add(x: number, y: number) {
    return x + y; // Since we specify the parameter type, TS infers the return type so we don't have to explicitly mention the type
}

function add2(x: number, y: number) {
    if (x == 0) {
        return "invalid";
    }
    return x + y;
    // Now it infers the type as: number | "invalid"
}

// However it's always best to declare the return type of the function
function add3(x: number, y: number): number | string {
    if (x == 0) {
        return "invalid";
    }
    return x + y;
}

// Optional parameters
function makeName(firstName: string, lastName: string, middleName?: string) {
    if (middleName) {
        return firstName + " " + middleName + " " + lastName;
    }
    return firstName + " " + lastName;
}
console.log(makeName('Hal', 'Jordan'));
console.log(makeName('J', 'K', 'F'));

// Passing function as parameters
// Using the arrow operator method
function CallMakeName(func: (f: string, l: string, m?: string) => string, firstName: string, lastName: string, middleName?: string): string{
    return func(firstName, lastName, middleName);
}
console.log(CallMakeName(makeName, 'Clark', 'Kent'));

// While defining the funciton parameter-> 
// fn_name: (param1: type, param2: type) => output_type


function mul(x: number, y: number): number {
    return x * y;
}
function div(x: number, y: number): number {
    return x / y;
}
function callFuns(funcs: ((x: number, y: number) => number)[], values: [number, number][]): number[] {
    let result = [] as number[];
    for (let i = 0; i < funcs.length; i++) {
        let args: [number, number] = values?.[i];
        let op = funcs[i](args[0], args[1]);
        result.push(op);
    }
    return result;
}
let r = callFuns([mul, div], [[1, 2], [4, 2]])
console.log(r);

// Rest parameter
// When you want to pass any number of parameters to a function
function sum(...numbers: number[]) { // Here we say that sum function can accept any number of parameters & they'll be stored as an array called numbers of type number[] &
    let result: number = 0;
    for (let i = 0; i < numbers.length; i++) {
        result = result + numbers?.[i];
    }
    return result;
}

console.log(sum());
console.log(sum(1));
console.log(sum(1, 2));