// Method 1
// Using type assertion
type StringOrNumber = string | number;
function demo(x: StringOrNumber): number {
    if (typeof x == 'number') {
        return x;
    }
    return 0;
}

// Method 2
// Using instanceof
class Dog {
    name: string;
    constructor(name: string) {
        this.name = name;
    }
}

class Cat {
    cat_name: string;
    constructor(name: string) {
        this.cat_name = name;
    }
}

function isCatOrDog(x: Cat | Dog): string {
    if (x instanceof Cat) { return 'cat'; }
    return 'dog';
}

// Method 3 
// Using the in keyword
function isDogorCat(x: Cat | Dog): string {
    if ('cat_name' in x) { return 'cat'; }
    return 'dog';
}

// Method 4
// Using is keyword to create a custom typeguard
function isCat(x: Cat | Dog): x is Cat {
    return (x as Cat).cat_name != undefined;
}
// by defining the return type as x is Cat -> We are telling that this funciton returns whether or not x is the type Cat
// We then check if x is the type Cat by casting it as a Cat & checking if the cat_name parameter is valid
// The fn isCat() is a custom type guard