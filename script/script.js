const inpt = document.querySelector("#inpt");
const btn = document.querySelector(".btn");
const listBox = document.querySelector(".listBox");
const message = document.querySelector(".message");
// let arr = [];
// btn.addEventListener("click",()=>{
//   arr.push(inpt.value)
//   arr = [...new Set(arr)]
//   console.log(arr);
//   localStorage.setItem("list", arr)
//   let li = document.createElement("li")
//   li.innerText = inpt.value;
//   li.classList.add("list")
//   box.append(li)
//   localStorage.setItem("arrayItems", JSON.stringify(arr))
// })
let storeTasks = [];
let gettingData;
let li;
const getInptValue = () => {
  if (inpt.value.length > 30) {
    message.innerText = "30 characters limt";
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
    li.innerHTML = `${value} <button class="dlelteBtn">Delete</button>`;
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
 if( e.target.classList.contains("dlelteBtn")){
    e.target.parentElement.remove();
  }
};
listBox.addEventListener("click", (e) => {
  removeBtn(e);
});