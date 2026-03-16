function login(){
window.location="map.html"
}

function goCharging(){
window.location="charging.html"
}

function navigate(coords){
let url="https://www.google.com/maps/dir/?api=1&destination="+coords
window.open(url,"_blank")
}

function reserveStation(name){

let time = prompt("Enter reservation time")

if(time){

alert("Station "+name+" reserved at "+time)

}

}

if(document.getElementById("map")){

let map = L.map('map').setView([13.0827,80.2707],10)

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map)

let stations=[

["Anna Nagar",13.0850,80.2101],
["OMR Tech Park",12.9120,80.2279],
["Airport Station",12.9941,80.1709],
["Marina Beach",13.0475,80.2824],
["Velachery",12.9815,80.2180],
["Tambaram",12.9249,80.1275],
["Mahabalipuram",12.6269,80.1920],
["Vandalur",12.8790,80.0809],
["Porur",13.0381,80.1565],
["Chengalpattu",12.6819,79.9833]

]

stations.forEach(function(s){

let marker=L.marker([s[1],s[2]]).addTo(map)

marker.bindPopup(

"<b>"+s[0]+"</b><br>"+
"<button onclick='reserveStation(\""+s[0]+"\")'>Reserve</button><br>"+
"<button onclick='navigate(\""+s[1]+","+s[2]+"\")'>Route</button><br>"+
"<button onclick='goCharging()'>Start Charging</button>"

)

})

}

let battery=40
let energy=0
let tariff=130
let time=0

function startCharging(){

let canvas=document.getElementById("graph")
let ctx=canvas.getContext("2d")

let x=0

let charge=setInterval(function(){

if(battery<100){

battery++
energy+=0.2
time++

let cost=energy*tariff

document.getElementById("battery").innerText=battery
document.getElementById("energy").innerText=energy.toFixed(2)
document.getElementById("cost").innerText=cost.toFixed(2)

let circumference=502
let offset=circumference-(battery/100)*circumference
document.getElementById("progress").style.strokeDashoffset=offset

ctx.fillStyle="#2ecc71"
ctx.fillRect(x,200-battery,4,battery)

x+=4

}

else{

clearInterval(charge)

document.getElementById("alertBox").style.display="block"

alert("Charging Complete")

localStorage.setItem("energy",energy.toFixed(2))
localStorage.setItem("cost",(energy*tariff).toFixed(2))
localStorage.setItem("time",time)

setTimeout(function(){

window.location="analysis.html"

},3000)

}

},500)

}