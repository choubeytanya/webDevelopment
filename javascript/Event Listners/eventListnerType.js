//inline event listener
let handleClick = () => {
  alert("First button clicked!");
};

//2nd way to add event listener.
let button = document.getElementById("btn2");
button.onclick = function () {
  alert("Second button clicked!");
};

//3rd way to add event listener.
let button3 = document.getElementById("btn3");
button3.addEventListener("click", () => {
  alert("Third button clicked!");
});

//change event
let input1 = document.getElementById("input1");
input1.addEventListener("change", () => {
  alert(input1.value);
});

//keyup event
let input2 = document.getElementById("input2");
input2.addEventListener("keyup", () => {
  console.log(input2.value);
});

//submit event
let form = document.getElementById("form");
//let n = document.getElementById("name");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  //console.log(n.value);
  console.log(e.target[0].value);
});

//mousedown and mouseup event
let mp = document.getElementById("mousepress");
mp.addEventListener("mousedown", (e) => {
  mp.style.backgroundColor = "red";
});
mp.addEventListener("mouseup", (e) => {
  mp.style.backgroundColor = "green";
});

//mouseover and mouseout event
let md = document.getElementById("mousedrag");
md.addEventListener("mouseover", (e) => {
  md.style.backgroundColor = "pink";
});
md.addEventListener("mouseout", (e) => {
  md.style.backgroundColor = "blue";
});

//mousemove event
let mm = document.getElementById("mousemove");
mm.addEventListener("mousemove", (e) => {
  mm.innerHTML = `X: ${e.offsetX} Y: ${e.offsetY}`;
});

let cm=document.getElementById("contextmenu");
let list=document.getElementById("list");
cm.addEventListener("contextmenu",(e)=>{
  e.preventDefault();
  console.log("right click triggered")
  list.style.position="absolute";
  list.style.display="block";
  list.style.left=`${e.offsetX}px`;
  list.style.top=`${e.offsetY}px`;
});