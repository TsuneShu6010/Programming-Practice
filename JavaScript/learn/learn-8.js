console.log("do...while文");

//5以上なら1回も行われない
let a = 6;
while (a <= 5) {
  console.log(a);
  a++;
}

//最低でも1回行われる
let b = 5;
do {
  console.log(b);
  b--;
} while (b >= 1);

//条件がfaleseの場合
let c = 7;
do {
  console.log(c);
} while (c < 5);

//演習1
console.log("演習１");
let d = 1;
do {
  console.log(d);
  d++;
} while (d <= 10);

//演習2
console.log("演習2");
let e = 1;
do {
  if (e % 2 != 0) {
    console.log(e);
  }
  e++;
} while (e <= 15);

//演習3
console.log("演習3");
let f = 1;
let sum = 0;
do {
  sum += f;
  f++;
} while (f <= 10);
console.log("合計：" + sum);

//演習4
console.log("演習4");
let value = 10;
do {
  console.log(value);
  value++;
} while (value < 5);
