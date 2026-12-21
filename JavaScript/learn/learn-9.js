console.log("break,continue文");

//繰り返し処理を途中で終了させる
for (let i = 1; i <= 10; i++) {
  if (i === 5) {
    break;
  }
  console.log(i);
}

//現在の処理をスキップし、次の処理に進む
for (let j = 1; j <= 5; j++) {
  if (j === 3) {
    continue;
  }
  console.log(j);
}

//実践1
console.log("実践1");
for (let a = 1; a <= 10; a++) {
  if (a === 5) {
    break;
  }
  console.log(a);
}

//実践2
console.log("実践2");
for (let b = 1; b <= 10; b++) {
  if (b % 2 != 0) {
    continue;
  }
  console.log(b);
}

//応用問題
console.log("応用問題");
for (let c = 1; c <= 20; c++) {
  if (c % 3 != 0) {
    continue;
  }
  if (c == 15) {
    break;
  }
  console.log(c);
}
