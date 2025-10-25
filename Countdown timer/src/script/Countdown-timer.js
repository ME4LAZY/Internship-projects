"use strict";
let countdownInterval;

function StartCountdown(){
    clearInterval(countdownInterval);

    const input = document.getElementById("Datetime").value;
    const endDate = new Date(input).getTime();
    
    if(!input || isNaN(endDate)){
        alert("Please select a valid date and time.")
        return;
    }

    countdownInterval = setInterval( ()=> {
        const now = new Date().getTime();
        const timeLeft = endDate - now;
        
        if(timeLeft <= 0){
            clearInterval(countdownInterval);
            document.getElementById("days").innerHTML = `00 <span class="label">Days</span>`;
            document.getElementById("hours").innerHTML = `00 <span class="label">Hours</span>`;
            document.getElementById("minutes").innerHTML = `00 <span class="label">Minutes</span>`;
            document.getElementById("seconds").innerHTML = `00 <span class="label">Seconds</span>`;
            alert("Time's up!");
            return;
        }

        const days = Math.round(timeLeft/(1000 * 60 * 60 *24));
        const hours = Math.round((timeLeft % (1000 * 60 * 60 *24))/(1000 * 60 * 60));
        const minutes = Math.round((timeLeft % (1000 * 60 *60))/ (1000 * 60));
        const seconds = Math.round((timeLeft % (1000 *60)) / 1000);

        document.getElementById("days").innerHTML = `${days} <span class="label">Days</span>`;
        document.getElementById("hours").innerHTML = `${hours} <span class="label">Hours</span>`;
        document.getElementById("minutes").innerHTML = `${minutes} <span class="label">Minutes</span>`;
        document.getElementById("seconds").innerHTML = `${seconds} <span class="label">Seconds</span>`;
    }, 1000);
}

