let computers = ["pc-01", "pc-02", "pc-03"];
/*オブジェクトの構造*/
let a = { id: "pc-1", name: "ノートPC", status: "使用中" };

/*オブジェクトの値取得*/
console.log(a.id);
console.log(a.name);
console.log(a.status);

/*プロパティ値の変更*/
a.status = "更新中";
console.log("statusを変更");
console.log(a.status);

/*新プロパティの追加*/
a.type = "PC";
console.log("typeを追加");
console.log(a);

/*プロパティ削除*/
delete a.status;
console.log("statusを削除");
console.log(a);

console.log("演習問題");
console.log("演習1");
let PC = { id: "PC-001", name: "デスクトップPC", status: "使用中" };
console.log(PC);

console.log("演習2");
let moniter = { id: "MONITER-001", name: "液晶モニター", status: "保管中" };
console.log(moniter.id);
console.log(moniter.name);
console.log(moniter.status);

console.log("演習3");
let computer = { id: "PC-002", name: "ノートPC", status: "使用中" };
computer.status = "修理中";
console.log(computer);

console.log("演習4");
let keyboard = { id: "keyboard", name: "キーボード" };
keyboard.status = "使用中";
console.log(keyboard);

console.log("演習5");
let mouse = { id: "MOUSE-001", name: "マウス", status: "保管中" };
delete mouse.status;
console.log(mouse);

console.log("応用課題");
let pc = { id: "PC-003", name: "ノートPC", type: "PC", status: "使用中" };
console.log(pc);
pc.status = "修理中";
pc.location = "東京都オフィス";
console.log(pc);
