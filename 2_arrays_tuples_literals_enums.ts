// Arrays
var arr = [1, 2, 3];
console.log(arr);

var xyz: number[] = [4, 5, 6];
console.log(xyz);

var mno: string[][] = [['hello'], ['user']];
console.log(mno);

// Tuple
var coord: [number, number] = [1, 2];
console.log(coord);

// Array of tuples
var abc: [number, number][] = [[1, 2], [2, 3]];
console.log(abc);

// Literals
// If a variable can only be assigned a value from a set of values we can use literals like so:
let direction: 'north' | 'south' | 'east' | 'west';
direction = 'north';
console.log(direction);

// Enums
// Numeric enums where values are automatically mapped
enum Size {
    Small,
    Medium,
    Large
}
let y: Size = Size.Large;
console.log(y);

let m: Size = 0; // m->Small
console.log(m);

// Numeric enum where values are explicitly mapped
enum Price {
    Basic = 100,
    Large = 150,
    ExtraLarge = 200
}
let n: Price = Price.Basic;
console.log(n);

// Numeric enum where we set an offset
enum Badges {
    A = 100,
    B,
    C,
    D
}

console.log(Badges.D);

// String enum
enum ShirtSizes {
    small = 'SM',
    medium = 'M',
    large = 'L'
}
console.log(ShirtSizes.small);