//課題１
console.log("課題1");
for (let i = 0; i < 5; i++) {
  console.log(i);
}

//課題2
console.log("課題2");
for (let j = 0; j <= 10; j++) {
  console.log(j);
}

//課題3
console.log("課題3");
for (let k = 5; k >= 1; k--) {
  console.log(k);
}

//課題4
console.log("課題4");
for (let l = 1; l <= 5; l++) {
  console.log(l * 2);
}

//演習課題
console.log("演習1");

let total = 0;
for (let m = 1; m <= 5; m++) {
  total = total + m;
}
console.log(total);

console.log("演習2");

let sum = 0;
for (let n = 1; n <= 10; n++) {
  sum += n;
}
console.log(sum);

console.log("演習3");

for (let o = 1; o <= 10; o++) {
  if (o % 2 == 0) {
    console.log(o);
  }
}

console.log("演習4");

for (let o = 1; o <= 15; o++) {
  if (o % 2 !== 0) {
    console.log(o);
  }
}
