const diceemoji = ["⚀","⚁","⚂","⚃","⚄","⚅"];

function rolldice(){

    const die1 = Math.floor(Math.random()*6)+1;
    const die2 = Math.floor(Math.random()*6)+1;

    const total = die1 + die2;

    const resulttext = document.getElementById("diceresult");
    const emojibox = document.getElementById("diceemoji");

    resulttext.textContent = `You rolled ${die1} + ${die2} = ${total}`;

    emojibox.textContent = diceemoji[die1-1] + " " + diceemoji[die2-1];

    if(total === 7 || total === 11){
        resulttext.style.color="green";
        resulttext.textContent += ": 🎉 Lucky!";
    }else if(die1 === 6 && die2 === 6){
         resulttext.style.fontSize="2em";
        resulttext.style.color="purple";
        resulttext.textContent += ": 💕you deserve a kiss";
    }
    else if(total === 2){
        resulttext.style.fontSize="2em";
        resulttext.style.color="red";
        resulttext.textContent += ": 😮 Snake Eyes!";
    }
    else{
        resulttext.style.fontSize="2em";
        resulttext.style.color="black";
        resulttext.textContent += ": 💀 Black!";
    }
}