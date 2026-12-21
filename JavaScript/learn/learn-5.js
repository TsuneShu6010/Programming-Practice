console.log("第2章後半");

const age = 20;
const hasLicense = false;

//ifの中にif、boolearnを利用
if (age >= 18) {
  if (hasLicense) {
    console.log("運転できます。");
  } //else {
  //console.log("免許が必要です。");
  //}
  if (!hasLicense) {
    console.log("免許を持っていません");
  }

  console.log("年齢条件OK");
} else {
  console.log("年齢条件に達していません。");
}

//!の利用
const isLoggedIn = false;
if (!isLoggedIn) {
  console.log("ログインしてください。");
}

//条件式の整理
const age2 = 25;
const hasLicese2 = true;

if (age2 >= 18 && hasLicense) {
  console.log("運転できます。");
}

//三項演算子
const result = age2 >= 18 ? "成人" : "未成年";
console.log(result);

const point = 70;
const score = point >= 60 ? "合格" : "不合格";
console.log(score);

//switch
const week = "月曜日";
switch (week) {
  case "日曜日":
  case "土曜日":
    console.log("休日");
    break;

  default:
    console.log("仕事の日");
    break;
}

//演習
const d = 20;

if (d >= 18) {
  console.log(d + "歳:1500円");
} else if (d >= 13) {
  console.log(d + "歳:800円");
} else {
  console.log(d + "歳:500円");
}

let isLoggeIn = false;
if (isLoggeIn) {
  console.log("ログイン済みです");
}
if (!isLoggeIn) {
  console.log("ログインしてください");
}

const e = "火曜日";
switch (e) {
  case "日曜日":
  case "土曜日":
    console.log("休日");
    break;

  default:
    console.log("平日");
    break;
}

let stock = 5;
if (stock >= 10) {
  console.log("在庫は十分です");
} else if (stock >= 1) {
  console.log("在庫が少なくなっています");
} else {
  console.log("売り切れです");
}

//発展課題
let isLogged = true;
let stock2 = 3;
let price = 5000;
let mony = 7000;

if (isLoggedIn === true && stock2 >= 1 && mony >= price) {
  console.log("購入できます");
} else if (isLoggedIn === true && stock2 >= 1 && mony <= price) {
  console.log("残高が不足しています");
} else if (isLoggedIn === true && stock2 == 0) {
  console.log("売り切れです");
} else {
  console.log("ログインしてください");
}
