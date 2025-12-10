var DataStore = /** @class */ (function () {
    function DataStore() {
        this.items = [];
    }
    DataStore.prototype.addItem = function (item) {
        this.items.push(item);
    };
    DataStore.prototype.getItem = function (index) {
        return this.items[index];
    };
    DataStore.prototype.removeItem = function (index) {
        this.items.splice(index, 1);
    };
    DataStore.prototype.getAllItems = function () {
        return this.items;
    };
    return DataStore;
}());
var string_dt = new DataStore();
string_dt.addItem('H');
string_dt.addItem('R');
console.log(string_dt.getAllItems());
var number_dt = new DataStore();
number_dt.addItem(1);
console.log(number_dt.getItem(0));
var user_dt = new DataStore();
user_dt.addItem({
    name: 'H',
    id: 1
});
user_dt.addItem({
    name: 'R',
    id: 2
});
console.log(user_dt.getAllItems());
