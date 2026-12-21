/*reduce():配列の各要素を順に処理、最終的に1つの値にまとめる*/
let a = [10, 20, 30, 40];
let A = a.reduce((sum, number) => {
  return sum + number;
}, 0);
/*0の役割:初期値を０にするため*/
console.log(A);

/*オブジェクト配列での利用*/
let b = [
  { id: "001", name: "pc1", price: 1000 },
  { id: "002", name: "pc2", price: 1200 },
  { id: "003", name: "pc3", price: 1300 },
];
let B = b.reduce((sum, b) => {
  return sum + b.price;
}, 0);
console.log(B);

/*filter,map,reduceの組み合わせ*/
let c = [
  { id: "004", name: "pc4", status: "使用中", price: 1200 },
  { id: "005", name: "pc5", status: "保管中", price: 1400 },
  { id: "006", name: "pc6", status: "使用中", price: 1400 },
];
let C = c
  .filter((c) => {
    return c.status === "使用中";
  })
  .reduce((sum, c) => {
    return sum + c.price;
  }, 0);
console.log(C);

/*演習問題*/
/*演習1*/
let numbers = [10, 20, 30, 40, 50];
let total = numbers.reduce((sum, number) => {
  return sum + number;
}, 0);
console.log(total);

/*演習2*/
let assets = [
  { id: "pc-001", nem: "ノートPC", price: 100000 },
  { id: "pc-002", name: "デスクトップPC", price: 150000 },
  { id: "pc-003", name: "ノートPC", price: 120000 },
  { id: "pc-004", name: "デスクトップPC", price: 180000 },
];
let totals = assets.reduce((sum, computer) => {
  return sum + computer.price;
}, 0);
console.log(totals);

/*演習3*/
let Assets = [
  { id: "pc-001", name: "ノートPC", status: "使用中", price: 100000 },
  { id: "pc-002", name: "デスクトップPC", status: "保管中", price: 150000 },
  { id: "pc-003", name: "ノートPC", status: "修理中", price: 120000 },
  { id: "pc-001", name: "デスクトップPC", status: "保管中", price: 180000 },
];
let Total = Assets.filter((computer) => {
  return computer.status === "保管中";
}).reduce((sum, computer) => {
  return sum + computer.price;
}, 0);
console.log(Total);

/*演習4*/
let Asset = [
  { id: "PC-001", status: "使用中" },
  { id: "PC-002", status: "保管中" },
  { id: "PC-003", status: "使用中" },
  { id: "MONITOR-001", status: "使用中" },
  { id: "PC-004", status: "修理中" },
];
let Sta = Asset.reduce((sum, asset) => {
  /*Assetのstatusが"使用中"のみをカウントする */
  if (asset.status === "使用中") {
    return sum + 1;
  } else {
    return sum;
  }
}, 0);
console.log(Sta);
