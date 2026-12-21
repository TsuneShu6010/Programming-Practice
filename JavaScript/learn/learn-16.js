/*filterの使用(条件に合うもののみ出力)
true:要素に新しい配列を追加 false:要素に新しい配列を追加しない*/
let a = [10, 20, 30, 40, 50];
let A = a.filter((number) => {
  return number >= 30;
});
console.log(A);

/*条件を指定した抽出*/
let b = [1, 2, 3, 4, 5, 6];
let B = b.filter((number) => {
  return number % 2 === 0; //偶数のみを抽出
});
console.log(B);

/*オブジェクト配列とfilter()*/
let c = [
  { id: "pc-001", name: "ノートPC", status: "使用中" },
  { id: "pc-002", name: "デスクトップPC", status: "保管中" },
  { id: "pc-003", name: "ノートPC", status: "使用中" },
];
let C = c.filter((c) => {
  return c.status === "使用中"; //使用中のもののみ抽出
});
console.log(C);

/*filter()とforEach()*/
let d = [
  { id: "pc-001", name: "ノートPC", status: "使用中" },
  { id: "pc-002", name: "デスクトップPC", status: "保管中" },
  { id: "pc-003", name: "ノートPC", status: "使用中" },
];
let D = d.filter((com) => {
  return com.status === "使用中"; //使用中のもののみ抽出
});

D.forEach((com) => {
  console.log(com.id + ":" + "使用中");
});

//演習課題
let numbers = [10, 20, 30, 40, 50];
let result = numbers.filter((numbers) => {
  return numbers >= 30;
});
console.log(result);

let number = [1, 2, 3, 4, 5, 6, 7, 8];
let eve = number.filter((number) => {
  return number % 2 === 0;
});
console.log(eve);

let computer = [
  { id: "PC-001", name: "ノートPC", status: "使用中" },
  { id: "PC-002", name: "デスクトップPC", status: "保管中" },
  { id: "PC-003", name: "ノートPC", status: "修理中" },
  { id: "PC-004", name: "デスクトップPC", status: "使用中" },
];
let sta = computer.filter((x) => {
  return x.status === "使用中";
});
console.log(sta);

let tus = computer.filter((y) => {
  return y.status === "保管中";
});
tus.forEach((tus) => {
  console.log("管理番号:" + tus.id);
  console.log("機器名称:" + tus.name);
  console.log("使用状況:" + tus.status);
});

let assets = [
  { id: "PC-001", name: "ノートPC", status: "使用中" },
  { id: "PC-002", name: "デスクトップPC", status: "保管中" },
  { id: "MONITOR-001", name: "液晶モニター", status: "使用中" },
  { id: "PC-003", name: "ノートPC", status: "修理中" },
  { id: "MONITOR-002", name: "液晶モニター", status: "保管中" },
];

let st = assets.filter((z) => {
  return z.status === "保管中";
});

console.log(st);
st.forEach((st, index) => {
  console.log("番号" + (index + 1));
  console.log("管理番号:" + st.id);
  console.log("機器名称:" + st.name);
  console.log("使用状況:" + st.status);
});
