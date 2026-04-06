let digitalclock = document.querySelector("#digitalclock")
let updateTime = setInterval(() => {
    const time = new Date().toLocaleTimeString()
    digitalclock.innerHTML = time;
}, 1000);



let secondclock = document.querySelector("#second");
let secondCount = 0;



let milliSecondClock = document.querySelector("#millisecond");
let milliSecondCount = 0;


let startBtn = document.getElementById('start');
startBtn.addEventListener("click", function(){

    mySecondCount = setInterval(() => {
        secondclock.innerHTML = secondCount++;
    },1000);

    myMilliSecondCount = setInterval (() => {
        milliSecondClock.innerHTML = milliSecondCount++;
    }, 100);

});



let stopBtn = document.getElementById('stop');
stopBtn.addEventListener("click", function (){
    clearInterval(myMilliSecondCount);
    clearInterval(mySecondCount);
})


let resetBtn = document.getElementById('reset');
resetBtn.addEventListener('click', function () {
    document.getElementById('hour').innerHTML = "00";
    document.getElementById('minute').innerHTML = "00";
    document.getElementById('second').innerHTML = "00";
    document.getElementById('millisecond').innerHTML = "00";
});