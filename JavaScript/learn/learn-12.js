let fruits = ["リンゴ", "ミカン", "ブドウ"];
fruits.splice(1, 0);

let deleted = fruits.pop();
let shifted = fruits.shift();
fruits.push("バナナ");
fruits.unshift("イチゴ");

console.log(deleted);
console.log(fruits);
console.log(fruits.indexOf("ミカン"));
console.log(fruits.includes("バナナ"));

let number = [10, 20, 30];
number.push(40, 50);
console.log(number);

//演習1
console.log("演習1");
let a = ["リンゴ", "ミカン", "ブドウ"];
a.push("バナナ");
console.log(a);

let b = a.pop();
console.log(b);
console.log(a);

//演習2
console.log("演習2");
let c = [20, 30, 40];
c.unshift(10);
console.log(c);

let d = c.shift();
console.log(d);
console.log(c);

//演習3
console.log("演習3");
let e = ["赤", "青", "黄", "緑", "白"];
console.log(e);

console.log(e.indexOf("黄"));
console.log(e.indexOf("黒"));

//演習4
console.log("演習4");
let f = ["犬", "猫", "鳥", "兎"];
console.log(f);

console.log(f.includes("猫"));
console.log(f.includes("ライオン"));

//演習5
console.log("演習5");
let g = ["りんご", "みかん", "ぶどう", "バナナ"];
console.log(g);

g.splice(1, 1);
console.log(g);
g.splice(1, 0, "もも");
console.log(g);

//応用課題
console.log("応用課題");
let computer = ["pc-001", "pc-002", "pc-003"];

computer.push("pc-004");
console.log(computer.includes("pc-002"));
console.log(computer.indexOf("pc-003"));
computer.splice(0, 1);
console.log(computer);
