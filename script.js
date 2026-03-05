let energy = 0;

let light = false;
let fan = false;
let ac = false;

function toggleDevice(device){

if(device=="light"){
light = !light;

if(light){
energy += 1;
document.getElementById("lightStatus").innerHTML="ON";
}
else{
document.getElementById("lightStatus").innerHTML="OFF";
}
}

if(device=="fan"){
fan = !fan;

if(fan){
energy += 2;
document.getElementById("fanStatus").innerHTML="ON";
}
else{
document.getElementById("fanStatus").innerHTML="OFF";
}
}

if(device=="ac"){
ac = !ac;

if(ac){
energy += 5;
document.getElementById("acStatus").innerHTML="ON";
}
else{
document.getElementById("acStatus").innerHTML="OFF";
}
}

document.getElementById("energy").innerHTML = energy;
if(energy > 10){
document.getElementById("warning").innerHTML="⚠ High Energy Usage";
}
}