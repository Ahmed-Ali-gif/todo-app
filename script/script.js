const inpt = document.querySelector("#inpt");
const btn = document.querySelector(".btn");
const listBox = document.querySelector(".listBox");
const message = document.querySelector(".message");
let storeTasks = [];
let gettingData;
let li;
const getInptValue = () => {
  if (inpt.value.length > 30) {
    message.innerText = "30 characters limit";
  } else {
    // store tasks in an array
    storeTasks.push(inpt.value);
    storeTasks = [...[...new Set(storeTasks)]];
    // store array in localstorage
    localStorage.setItem("storeTasks", JSON.stringify(storeTasks));
    // getting data from localstorage
     gettingData = JSON.parse(localStorage.getItem("storeTasks")) || [];
    console.log(gettingData);
    
    let value = inpt.value.trim();
    li = document.createElement("li");
    li.innerHTML = `${value} <button class="deleteBtn">Delete</button>`;
    li.classList.add("list");
    listBox.append(li);
  }
};
btn.addEventListener("click", () => {
  if (inpt.value.length != 0) {
    getInptValue();
  } else listBox.innerText = "";
});

const removeBtn = (e) => {
 if( e.target.classList.contains("deleteBtn")){
    e.target.parentElement.remove();
  }
};
listBox.addEventListener("click", (e) => {
  removeBtn(e);
});