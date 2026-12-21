//配列
let a = ["pc-01", "pc-02", "pc-03"];
console.log(a[0]);
//オブジェクト
let b = {
  id: "pc-04",
  name: "ノートPC",
  status: "使用中",
};
console.log(b.name);
//上記２つの組み合わせ
let c = [
  { id: "pc-05", name: "デスクトップPC", status: "使用中" },
  { id: "pc-06", name: "ノートPC", status: "保管中" },
  { id: "pc-07", name: "ゲーミングPC", status: "修理中" },
];
console.log(c);
console.log(c[1].status);
//複数オブジェクト処理
let d = [
  { id: "pc-08", name: "デスクトップPC", status: "修理中" },
  { id: "pc-09", name: "ゲーミングPC", status: "使用中" },
];
d.forEach((d) => {
  console.log(d.name);
});
//複数プロパティ表示
let e = [
  { id: "mouse", name: "マウス", status: "電池切れ" },
  { id: "keyboard", name: "キーボード", status: "使用中" },
  { id: "hub", name: "ハブ", status: "故障中" },
];
e.forEach((e, index) => {
  console.log("番号" + (index + 1));
  console.log("備品名:" + e.id);
  console.log("機器名称:" + e.name);
  console.log("使用状況:" + e.status);
});

console.log("以下は演習問題");
/*演習1*/
let computer = [
  { id: "PC-001", name: "ノートPC", status: "使用中" },
  { id: "PC-002", name: "デスクトップPC", status: "保管中" },
  { id: "PC-003", name: "ノートPC", status: "修理中" },
];

/*演習2"*/
console.log(computer[0]);
console.log(computer[1]);
console.log(computer[2]);

/*演習3*/
console.log(computer[0].id);
console.log(computer[1].name);
console.log(computer[2].status);

/*演習4*/
computer.forEach((computer) => {
  console.log(computer.name);
});

/*演習5*/
computer.forEach((computer, index) => {
  console.log("番号:" + (index + 1));
  console.log("管理番号:" + computer.id);
  console.log("機器名称:" + computer.name);
  console.log("使用状況:" + computer.status);
});
