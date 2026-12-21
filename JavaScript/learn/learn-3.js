//和差積商と余り
let a = 20;
let b = 10;

console.log(a+b);
console.log(a-b);
console.log(a*b);
console.log(a/b);
console.log(a%b);

//比較
let c = 10;
let d = 15;

console.log(c > d);
console.log(c < d);
console.log(c >= d);
console.log(c <= d);

//==と===
console.log(10 == "10");
console.log( 10 === "10");

//number
let num = "100";
console.log(typeof num);

num = Number(num);
console.log(typeof num);
console.log(num + 50);

//string
let score = 90;
console.log(typeof score);

score = String(score);
console.log(typeof score);
console.log(score + 20);

//Boolear
console.log(Boolean(1));
console.log(Boolean(0));

console.log(Boolean(""));
console.log(Boolean("JavaScript"));

console.log(Boolean(null));
console.log(Boolean(undefined));

//演習
let e = 980;
let f = 0.1;
let g = e + e * f;

console.log("商品価格: " + e + "円");
console.log("消費税率: " + f *100 +"%");

g = String(g);

console.log("税込み価格: " + g + "円");

//発展課題
console.log("5" * 2);
console.log("5" - 2);
console.log("5" / 2);
console.log("5" + 2); 