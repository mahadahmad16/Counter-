const decreasebtn = document.getElementById('decrease');
const reset = document.getElementById('reset');
const increasebtn = document.getElementById('increase');

const count = document.getElementById('counterlabel');

let counter = 0;

increasebtn.onclick = function(){
    counter++;
    count.textContent = counter;
}


decreasebtn.onclick = function(){
    counter--;
    count.textContent = counter;
}

reset.onclick = function(){
    counter = 0;
    count.textContent = counter;
}