const btnDecrease=document.getElementById("decrease");
const btnIncrease=document.getElementById("increase");
const valueEl=document.getElementById("value");
const warningEl = document.getElementById("warning");


let count=0;

btnIncrease.addEventListener("click",increaseValue);
btnDecrease.addEventListener("click",decreaseValue);

function increaseValue(){
warningEl.textContent = "";
  count++;
  valueEl.textContent=count;
}
function decreaseValue(){
    warningEl.textContent = "";
    count--;
    if(count<0){
        warningEl.textContent = "THE COUNTER DOES NOT TAKE NEGATIVE VALUE";
        count++;
    }
    valueEl.textContent=count;
    
}


