// let h1 = document.getElementById('title');
// let color = prompt("Введите цвет (red, blue или green):");
// console.log(color); 
// if (color === "red" || color === "blue" || color === "green") {
//     document.body.style.backgroundColor = color;
//     h1.innerText = "Фон изменён на " + color;
// } else {
//     alert("Ошибка Введите корректный цвет");
// }





let red = document.getElementById('red-light');
let yellow = document.getElementById('yellow-light');
let green = document.getElementById('green-light');
let text = document.getElementById('signal-text');


let action = prompt("Введите цвет светофора (Красный, Желтый, Зеленый):").toLowerCase();


if (action === "красный") {
    red.style.backgroundColor = "red"; 
    text.innerText = "STOP";           
    text.style.color = "red";          
} 
else if (action === "желтый") {
    yellow.style.backgroundColor = "yellow";
    text.innerText = "WAIT";
    text.style.color = "yellow";
} 
else if (action === "зеленый") {
    green.style.backgroundColor = "green";
    text.innerText = "GO";
    text.style.color = "green";
} 
else {
    text.innerText = "Некорректный сигнал!";
}