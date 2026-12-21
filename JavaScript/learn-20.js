/*基本構造*/
let assets = [
  {
    id: "PC-001",
    name: "ノートPC",
    status: "使用中",
    price: 100000,
  },
  {
    id: "PC-002",
    name: "デスクトップPC",
    status: "保管中",
    price: 150000,
  },
  {
    id: "PC-003",
    name: "ゲーミングPC",
    status: "修理中",
    price: 180000,
  },
];

console.log("演習1");
assets.forEach((as, index) => {
  console.log("番号:" + index + "," + as.id);
  console.log("機器名称:" + as.name);
  console.log("使用状況:" + as.status);
  console.log("購入金額:" + as.price);
});

console.log("演習2");
let A = assets.filter((a) => {
  return a.status === "使用中";
});
console.log(A);

console.log("演習3");
let B = assets.map((b) => {
  return b.name;
});
console.log(B);

console.log("演習4");
let C = assets.reduce((sum, c) => {
  return sum + c.price;
}, 0);
console.log("合計:" + C);

console.log("演習5");
let D = assets.find((d) => {
  return d.id === "PC-002";
});
console.log(D.id);
console.log(D.name);
console.log(D.status);
console.log(D.price);

console.log("応用問題");
let asset = assets
  .filter((sta) => {
    return sta.status === "保管中";
  })
  .reduce((sum, pri) => {
    return sum + pri.price;
  }, 0);
console.log(asset);
