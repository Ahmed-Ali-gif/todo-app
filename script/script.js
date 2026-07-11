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
const getInptValue = () => {
  if (inpt.value.length > 30) {
    message.innerText = "30 characters limt";
  } else {
    let li = document.createElement("li");
    let value = inpt.value.trim();
    li.innerHTML = `${value} <button class="dlelteBtn">Complete</button>`;
    li.classList.add("list");
    listBox.append(li);
    console.log(value);
    
  }
};
btn.addEventListener("click", () => {
  if (inpt.value.length != 0) {
    getInptValue();
  } else listBox.innerText = "";
});

const removeBtn = (e) => {
  let removeChild = e.target;
  removeChild.remove();
};
listBox.addEventListener("click", (e) => {
  removeBtn(e);
});
