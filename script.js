let number = parseInt(prompt("Enter a number to start Countdown :"));

if(isNaN(number)){
    alert("Enter a valid number.");
} else {
    let count = number;
    let intervalId= setInterval(() => {
        console.log(count);
        count--;
        if(count<0){
            console.log("CountDown Finished!");
            clearInterval(intervalId);
        }
    }, 1000);
}