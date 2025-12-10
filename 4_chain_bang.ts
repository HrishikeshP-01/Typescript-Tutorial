const y = [{ name: 'Hrishi' }, { name: 'bob' }];
const z = y.pop()?.name; // Optional Chaining
console.log(z);

const x = y.pop()!.name; // Bang operator
console.log(x);