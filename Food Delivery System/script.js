let total = 0;

function orderFood(food, price){

const list = document.getElementById("orderList");

const item = document.createElement("li");

item.innerHTML = food + " - Rs." + price;

list.appendChild(item);

total += price;

document.getElementById("total").innerHTML =
"Total: Rs." + total;

}