console.log("while文の基本");
//実践1
console.log("実践1");
let i = 1;
while (i <= 5) {
  console.log(i);
  i++;
}
//実践2
console.log("実践2");
let count = 5;
while (count >= 1) {
  console.log(count);
  count--;
}
//実践3
console.log("実践3");
let total = 0;
let n = 1;
while (n <= 10) {
  total += n;
  n++;
}
console.log("合計:" + total);
//演習問題
//演習1
console.log("演習1");
let a = 1;
while (a <= 10) {
  console.log(a);
  a++;
}

//演習2
console.log("演習2");
let b = 1;
while (b <= 20) {
  if (b % 2 == 0) {
    console.log(b);
  }
  b++;
}

//演習3
console.log("演習3");
let c = 1;
let sum = 0;
while (c <= 20) {
  sum += c;
  console.log(c + "回,合計:" + sum);
  c++;
}

//演習4
console.log("演習4");
let d = 10;
while (d >= 1) {
  console.log(d);
  if (d == 1) {
    console.log("開始！");
  }
  d--;
}
