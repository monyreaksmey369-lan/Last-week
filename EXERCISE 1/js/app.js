let container1 = document.getElementById("container1");
let container2 = document.getElementById("container2");
let container3 = document.getElementById("container3");

//  1- Move the item 3 to the second container
const item3 = container1.children[2];
container2.appendChild(item3);

//  2- Remove item 4
const item4=container2.children[0];
item4.remove();
   
// 3- Create a new item 10 and add it to container 3
let newItem10 = document.createElement("div");
newItem10.className = "item";
newItem10.textContent = "10";
container3.appendChild(newItem10);


//  4- Set all items located in a blue container to red
// YOUR COde
let blueContainers = document.querySelectorAll(".containerBlue");

blueContainers.forEach(container => {
  let blueItems = container.querySelectorAll(".item");
  blueItems.forEach(item => {
    item.style.color = "red";
  });
});