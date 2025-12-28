//---------------- Theame or Body Background color Change ------------------------

let bg_body_color = document.querySelector("body")
let bg_btn_color = document.querySelector("#theame")

let bg_controll = 0;

bg_btn_color.addEventListener("click", function () {

    if (bg_controll == 0) {
        bg_body_color.style.backgroundColor = "#3fa581ff"
        bg_btn_color.style.backgroundColor = "white"
        bg_btn_color.style.color = "black"
        bg_controll = 1;

        bg_btn_color.innerHTML = "Light"
    }
    else {
        bg_body_color.style.backgroundColor = "beige"
        bg_btn_color.style.backgroundColor = "black"
        bg_btn_color.style.color = "white"
        bg_controll = 0;

        bg_btn_color.innerHTML = "Dark"
    }
})


//----------------------------------after click the start btn. hide other btn ---------------------------
function startgame() {
    document.getElementById("startbtn").style.display = "none";
    document.getElementById("edit_btn").style.display = "none"
    document.getElementById("rollbtn").style.display = "inline-block";

    document.querySelector("h2").innerHTML = "Game Started";
}


//---------------------------------- Edit the Players Name ---------------------------
//Player Names Set Default 
let player1 = "Player1";
let player2 = "Player2";

function editNames() {

    player1 = prompt("change player 1 name");
    player2 = prompt("change player 2 name");

    if (player1.length < 1 || player2.length < 1) {
        alert("please enter valid name");
        return;
    }

    document.querySelector("p.player1")
        .innerHTML = player1;

    document.querySelector("p.player2")
        .innerHTML = player2;

    // set new names on score counter top right side
    document.getElementById("scoreText1").innerHTML = player1 + " : " + score1;
    document.getElementById("scoreText2").innerHTML = player2 + " : " + score2;
}


// ----------------------- Declear the veriables for rounds and score.-----------------------------
let round = 0;
let score1 = 0;
let score2 = 0;



//    ------------------------- Dice Roller Function---------------------
function rollthedice() {

    round++;

    // select audio element from html and start from 0 then play
    let sound = document.getElementById("diceSound");

    sound.currentTime = 0;
    sound.play();

    // images change with help of random function. generated number will set on attribute and display random image ----------------------------

    let diceNum1 = document.querySelector(".img1");
    let diceNum2 = document.querySelector(".img2");

    diceNum1.setAttribute("src", "diceroll.gif")
    diceNum2.setAttribute("src", "diceroll.gif")

    let result = document.querySelector("h2")

    setTimeout(() => {
        // generate the random number with help of Math.random.
        let randomNum1 = Math.floor(Math.random() * 6) + 1;
        let randomNum2 = Math.floor(Math.random() * 6) + 1;

        // Set attribute in src="dice n.png" with help of setAttribute. 
        diceNum1.setAttribute('src', 'dice' + randomNum1 + '.png');
        diceNum2.setAttribute('src', 'dice' + randomNum2 + '.png');



        if (randomNum1 == randomNum2) {
            result.innerHTML = "Round " + round + "/5";
        }
        else if (randomNum1 < randomNum2) {
            score2++; // Score barhaya

            // NIYE LINE ADD KAREIN: Screen par P2 ka score update karein
            document.getElementById("scoreText2").innerHTML = player2 + " : " + score2;
            result.innerHTML = "Round " + round + "/5  ";
        }
        else {
            score1++; // Score barhaya

            // NAYI LINE ADD KAREIN: Screen par P1 ka score update karein
            document.getElementById("scoreText1").innerHTML = player1 + " : " + score1;
            result.innerHTML = "Round " + round + "/5  ";
        }



        if (round == 5) {

            // hide the roll dice btn after 5 rounds complete
            document.getElementById("rollbtn").style.display = "none";

            // this function works for 5 round and 5 round display again start btn
            setTimeout(() => {


                if (score1 > score2) {
                    showModal(player1 + " won!");
                    document.getElementById("draw_match").innerHTML = "🎉 Congratulations 🎉";
                } else if (score2 > score1) {
                    showModal(player2 + " won!");
                    document.getElementById("draw_match").innerHTML = "🎉 Congratulations 🎉";
                } else {
                    showModal("Game Draw!");
                    document.getElementById("draw_match").innerHTML = "Well Played! 🤝";
                }

            }, 300);

        }

    }, 1000);
}



//  ------------------------------------- Modal Box Functions-------------------------------------

function showModal(message) {

    let winsound = document.getElementById("winSound");

    winsound.currentTime = 0;
    winsound.play();


    document.getElementById("winnerText").innerHTML = message;
    document.getElementById("winnerModal").style.display = "flex";
}


// ------------- Close modal box after click the again -------------

function closeModal() {
    document.getElementById("winnerModal").style.display = "none";

    // Reset game after modal close
    round = 0;
    score1 = 0;
    score2 = 0;

    document.getElementById("startbtn").style.display = "inline";
    document.getElementById("edit_btn").style.display = "inline";
    document.getElementById("rollbtn").style.display = "none";

    // Reset dice images
    document.querySelector(".img1").setAttribute("src", "dice6.png");
    document.querySelector(".img2").setAttribute("src", "dice6.png");

    // reset the counter score
    document.getElementById("scoreText1").innerHTML = player1 + " : 0";
    document.getElementById("scoreText2").innerHTML = player2 + " : 0";

    // Reset header text
    document.querySelector("h2").innerHTML = "Let's Play";
}



