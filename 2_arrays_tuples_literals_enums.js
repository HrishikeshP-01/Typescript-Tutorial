// Arrays
var arr = [1, 2, 3];
console.log(arr);
var xyz = [4, 5, 6];
console.log(xyz);
var mno = [['hello'], ['user']];
console.log(mno);
// Tuple
var coord = [1, 2];
console.log(coord);
// Array of tuples
var abc = [[1, 2], [2, 3]];
console.log(abc);
// Literals
// If a variable can only be assigned a value from a set of values we can use literals like so:
var direction;
direction = 'north';
console.log(direction);
// Enums
// Numeric enums where values are automatically mapped
var Size;
(function (Size) {
    Size[Size["Small"] = 0] = "Small";
    Size[Size["Medium"] = 1] = "Medium";
    Size[Size["Large"] = 2] = "Large";
})(Size || (Size = {}));
var y = Size.Large;
console.log(y);
var m = 0; // m->Small
console.log(m);
// Numeric enum where values are explicitly mapped
var Price;
(function (Price) {
    Price[Price["Basic"] = 100] = "Basic";
    Price[Price["Large"] = 150] = "Large";
    Price[Price["ExtraLarge"] = 200] = "ExtraLarge";
})(Price || (Price = {}));
var n = Price.Basic;
console.log(n);
// Numeric enum where we set an offset
var Badges;
(function (Badges) {
    Badges[Badges["A"] = 100] = "A";
    Badges[Badges["B"] = 101] = "B";
    Badges[Badges["C"] = 102] = "C";
    Badges[Badges["D"] = 103] = "D";
})(Badges || (Badges = {}));
console.log(Badges.D);
// String enum
var ShirtSizes;
(function (ShirtSizes) {
    ShirtSizes["small"] = "SM";
    ShirtSizes["medium"] = "M";
    ShirtSizes["large"] = "L";
})(ShirtSizes || (ShirtSizes = {}));
console.log(ShirtSizes.small);
