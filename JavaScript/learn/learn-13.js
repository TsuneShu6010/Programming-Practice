let a = ["リンゴ", "ミカン", "ブドウ"];
for (let i = 0; i < a.length; i++) {
  console.log(a[i]);
}

console.log("演習1");
let c = [10, 20, 30, 40];
c.forEach(function (c) {
  console.log(c);
});

console.log("演習2");
let d = ["赤", "青", "黄"];
d.forEach((d) => {
  console.log(d);
});

console.log("演習3");
let e = ["犬", "猿", "雉"];
e.forEach(function (e, index) {
  console.log(index + ":" + e);
});

console.log("演習4");
let f = ["pc-01", "pc-02", "pc-03"];
f.forEach((f, index) => {
  console.log(index + 1 + "番：" + f);
});

console.log("実践課題");
let employees = ["EMP-001", "EMP-002", "EMP-003", "EMP-004", "EMP-005"];
employees.forEach((employees, index) => {
  console.log(index + 1 + "番：" + employees);
});

console.log("応用課題");
let aseets = ["PC-01", "PC-02", "MONITOR-001", "MONITOR-002"];
aseets.forEach((aseets, index) => {
  console.log(index + 1 + "番：" + aseets);
});
