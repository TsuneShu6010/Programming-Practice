console.log("第2章");

console.log("条件分岐");
let age = 3;
if(age >= 18){
    console.log("成人しています。");
} else if(age < 5) {
    console.log("幼児です。");
} else {
    console.log("未成年です。");
}

console.log("倫理演算子と比較演算子の応用");

let a = 15;
let b = true;
if(a > 10 && b === true){
    console.log("条件を満たしています。");
}

let c = "ドラゴンボール";
if (c === "ドラゴンボール" || c ==="NARUTO"){
    console.log("どちらかが当てはまります。");
}

let d = false;
if(!d){
    console.log("高校生ではありません。");
}

console.log("三項演算子");
let e =20;
let f = e >= 18? "成人":"未成年";
console.log(f);

console.log("switch文");
let day ="月曜日";
switch(day){
    case "月曜日":
        console.log("月曜日です。");
        break;

    case "土曜日":
    case "日曜日":
        console.log("休日です。");
        break;

    default:
        console.log("ほかの曜日です");
        break;
}

console.log("演習1");
let g = 20;

if(g >= 18){
    console.log("成人");
}else{
    console.log("未成年");
}

console.log("演習2");
let score =70;

if(score >= 80){
    console.log("A");
}else if(score >= 60){
    console.log("B");
}else{
    console.log("C");
}

console.log("演習3");
let userName = "user";
let passWord = 1234;

if(userName === "user" && passWord == 1234){
    console.log("ログイン成功");
}else{
    console.log("ログイン失敗");
}

console.log("演習4");
let h = "土曜日";
let day2 = "金曜日";

if(h === "土曜日" || day2 === "日曜日"){
    console.log("休日");
}else{
    console.log("平日");
}

console.log("発展課題");
let age2 = 25;
let hasLicense = true;
let day3 = "日曜日";

if (age2 >= 18 && hasLicense === true && (day3 === "土曜日" || day3 === "日曜日")){
    console.log("休日に運転できます。");
} else if (age2 >= 18 && hasLicense === true && (day3 === "月曜日" || day3 === "火曜日" || day3 === "水曜日" || day3 === "木曜日" || day3 === "金曜日")){
    console.log("平日に運転できます。");
}else if (age2 >= 18 && hasLicense === false){
    console.log("免許が必要です。");
}else{
    console.log("年齢条件を満たしていません");
}