console.log("中間課題");

//step1
let userName = "山田";
let age = 65;
const isLogged = true;
const hasTicket = true;
const day = "日曜日";

console.log("氏名:" + userName);
console.log("曜日:" + day);

//step7
switch (day) {
  case "土曜日":
  case "日曜日":
    //step5：step2,3,4をまとめる
    if (isLogged && age >= 12 && hasTicket) {
      console.log("イベントに参加できます");

      //step6
      if (age >= 65) {
        console.log("料金:500円");
      } else if (age < 65 && age >= 18) {
        console.log("料金:1000円");
      } else {
        console.log("料金:700");
      }
    } else if (isLogged && age >= 12 && !hasTicket) {
      console.log("チケットが必要です");
    } else if (isLogged && age < 12) {
      console.log("年齢条件を満たしていません");
    } else {
      console.log("ログインしてください");
    }
    console.log("");
    break;

  case "月曜日":
  case "火曜日":
  case "水曜日":
  case "木曜日":
  case "金曜日":
    console.log("平日は開催していません");
    break;
}

//step2
//if (!isLogged) {
//console.log("ログインしてください");
//} else if (age < 12) {
//console.log("年齢条件を満たしていません");
//} else {
//console.log("イベントに参加できます");
//}

//step3
//if (age < 12) {
//console.log("年齢条件を満たしていません");
//} else {
//console.log("年齢条件を満たしています");
//}

//step4
//if (hasTicket) {
//console.log("所持しています");
//} else {
//console.log("未所持です");
//}
