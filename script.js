function calculate(){

let x = document.getElementById("xValues").value.split(",").map(Number);
let y = document.getElementById("yValues").value.split(",").map(Number);
let xp = parseFloat(document.getElementById("xPoint").value);

let n = x.length;

let result = 0;

document.getElementById("steps").innerHTML="";
document.getElementById("result").innerHTML="Calculating...";

let i=0;

function showStep(){

if(i>=n){

document.getElementById("result").innerHTML =
"Interpolated Value = " + result.toFixed(4);

return;

}

let term=y[i];

let text="L"+i+" = "+y[i];

for(let j=0;j<n;j++){

if(i!=j){

term *= (xp-x[j])/(x[i]-x[j]);

text += " × (("+xp+"-"+x[j]+")/("+x[i]+"-"+x[j]+"))";

}

}

result += term;

let step=document.createElement("div");

step.className="stepCard";

step.innerHTML=text+" = "+term.toFixed(4);

document.getElementById("steps").appendChild(step);

i++;

setTimeout(showStep,1200);

}

showStep();

}