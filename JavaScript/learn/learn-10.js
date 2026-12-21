//ネストしたループ
for (let i = 1; i <= 3; i++) {
  for (let j = 1; j <= 2; j++) {
    console.log("i:" + i + ", j:" + j);
  }
}
//breakも利用可能
for (let m = 1; m <= 3; m++) {
  for (let n = 1; n <= 3; n++) {
    if (n == 2) {
      break;
    }
    console.log("m:" + m + ", n:" + n);
  }
}
//実践1
console.log("実践1");
for (let a = 1; a <= 3; a++) {
  for (let b = 1; b <= 2; b++) {
    console.log("a:" + a + ", b:" + b);
  }
}
//実践2
console.log("実践2");
let x = 0;
for (let c = 1; c <= 5; c++) {
  for (let d = 1; d <= 5; d++) {
    x = c * d;
    console.log(c + "*" + d + "=" + x);
  }
}
//実践3
console.log("実践3");
for (let e = 1; e <= 5; e++) {
  for (let f = 1; f <= 5; f++) {
    if (f === 3) {
      break;
    }
    console.log("e:" + e + ", f:" + f);
  }
}
//実践4
let y = 0;
console.log("実践4");
for (let g = 1; g <= 4; g++) {
  for (let h = 1; h <= 5; h++) {
    y = g * h;
    if (y % 2 !== 0) {
      continue;
    }
    console.log(g + "*" + h + "=" + y);
  }
}
