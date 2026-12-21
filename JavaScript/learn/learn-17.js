/*map()による配列加工*/
let a = [10, 20, 30];
console.log(a);
let A = a.map((a) => {
  return a * 2; /*数値を2倍に変換*/
});
console.log(A);

/*オブジェクト配列での利用*/
let b = [
  { id: "001", name: "ノートPC", status: "使用中" },
  { id: "002", name: "デスクトップPC", status: "保管中" },
  { id: "003", name: "ノートPC", status: "更新中" },
];
let B = b.map((b) => {
  return b.name; /*nameを変換する*/
});
console.log(B);

/*filter()との組み合わせ*/
let c = [
  { id: "001", name: "ノートPC", status: "更新中" },
  { id: "002", name: "デスクトップPC", status: "使用中" },
  { id: "003", name: "ノートPC", status: "使用中" },
];

let C = c
  .filter((c) => {
    return c.status === "使用中"; /*使用中のみを抽出*/
  })
  .map((c) => {
    return c.id; /*IDを変換する*/
  });

console.log(C);

console.log(" ");
console.log("演習1");
let numbers = [5, 10, 15, 10];
console.log(numbers);
let times = numbers.map((numbers) => {
  return numbers * 3;
});
console.log(times);

console.log("演習2");
let assets = [
  { id: "PC-001", name: "ノートPC", status: "使用中" },
  { id: "PC-002", name: "デスクトップPC", status: "保管中" },
  { id: "Monitor-001", name: "液晶モニター", status: "使用中" },
];
let names = assets.map((assets) => {
  return assets.name;
});
console.log(names);

console.log("演習3");
let number = assets
  .filter((assets) => {
    return assets.status === "使用中";
  })
  .map((assets) => {
    return assets.id;
  });
console.log(number);
