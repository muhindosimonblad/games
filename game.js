//number game

function machinechoice(min,max){
  return Math.floor(Math.random()*(max-min+1))+min;
}
function checkguess(){
    const secret = machinechoice(1, 10);
    const guessinput = document.getElementById("guess");
    const resultText = document.getElementById("result");
    const guess = parseInt(guessinput.value);


    if (guess === secret){
        resultText.textContent = "💕👍\n Correct! The number was " + secret;
        resultText.style.color = "green";
        resultText.style.fontSize = "30px"
    }else{
        resultText.textContent = "\n😒😒\n Wrong! The number was " + secret;
        resultText.style.color = "red";
        resultText.style.fontSize = "30px"
    }
 }
 document.getElementById("guess").addEventListener("keydown",function(event){
        if(event.key === "Enter"){
            event.preventDefault();
            checkguess();
        }
    });


