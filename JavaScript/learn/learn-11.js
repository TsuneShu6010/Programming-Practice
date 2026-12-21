let fruits = ["リンゴ", "ミカン", "ブドウ"];
fruits[1] = "スイカ";

console.log(fruits[0]);
console.log(fruits[1]);
console.log(fruits[2]);
console.log(fruits.length);

/*let score = [10, 20, 30, 40, 50];
for (let i = 0; i < score.length; i++) {
  console.log(score[i]);
}*/

console.log("実践1");
let number = [10, 20, 30, 40, 50];
console.log(number);

console.log("実践2");
let colors = ["赤", "青", "黄", "緑", "白"];
console.log(colors[0]);
console.log(colors[2]);
console.log(colors[4]);

console.log("実践3");
let animals = ["犬", "猫", "鳥"];
animals[1] = "兎";
console.log(animals);

console.log("実践4");
let score = [70, 85, 90, 60, 95, 80];
console.log(score.length);

console.log("実践5");
let numbers = [3, 6, 9, 12, 15];
for (let j = 0; j < numbers.length; j++) {
  console.log(numbers[j]);
}

console.log("応用課題");
let scores = [70, 80, 90, 60, 100];
let total = 0;

console.log(scores);
for (let k = 0; k < scores.length; k++) {
  total += scores[k];
}
console.log("合計:" + total);
