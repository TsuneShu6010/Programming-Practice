/*find,findindexによるデータ検索*/
console.log("find:配列内から条件に一致する最初の要素を取得する。");
let a = [10, 20, 30, 40, 50];
let aa = a.find((number) => {
  return number > 25;
});
console.log(aa);

console.log("findindex:条件に一致する最初の要素のインデックス番号を取得する");
let ab = a.findIndex((number) => {
  return number > 25;
});
console.log(ab);
/*find:一致しないとundefind,findindex:-1,filter:空の配列で出力*/
/*例*/
let A = [
  { id: "pc1", name: "ノートPC", status: "使用中" },
  { id: "pc2", name: "デスクトップPC", status: "保管中" },
  { id: "pc3", name: "ノートPC", status: "修理中" },
];
let AA = A.find((com) => {
  return com.id === "pc2";
});
console.log(AA);

let AB = A.findIndex((com) => {
  return com.id === "pc2";
});
console.log(AB);

console.log(" ");
console.log("演習1");
let numbers = [10, 20, 30, 40, 50];
let big = numbers.find((number) => {
  return number > 20;
});
console.log(big);

console.log("演習2");
let index = numbers.findIndex((number) => {
  return number > 40;
});
console.log(index);

console.log("演習3");
let computers = [
  { id: "PC-001", name: "ノートPC", status: "使用中" },
  { id: "PC-002", name: "デスクトップPC", status: "保管中" },
  { id: "PC-003", name: "ノートPC", status: "修理中" },
];
let sta = computers.find((status) => {
  return status.status === "修理中";
});
console.log(sta);

console.log("演習4");
let assets = [
  { id: "PC-001", name: "ノートPC", status: "使用中" },
  { id: "MONITOR-001", name: "液晶モニター", status: "保管中" },
  { id: "PC-002", name: "デスクトップPC", status: "使用中" },
];
let ind = assets.findIndex((id) => {
  return id.id === "MONITOR-001";
});
console.log(ind);

console.log("演習5");
let Assets = [
  { id: "PC-001", name: "ノートPC", status: "使用中" },
  { id: "PC-002", name: "デスクトップPC", status: "保管中" },
  { id: "PC-003", name: "ゲーミングPC", status: "修理中" },
];
let PC = Assets.find((pc) => {
  return pc.id === "PC-003";
});

console.log(PC.id);
console.log(PC.name);
console.log(PC.status);
