//your JS code here. If required.
let mystatus = document.getElementById("status");
let myBtn = document.getElementById("enterBtn");

let stats = true;

myBtn.addEventListener("click", ()=>{
	mystatus.innerHTML = "<h1>Entered Metaverse</h1>";
	stats = false;
})