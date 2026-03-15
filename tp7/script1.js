let nombre_a_deviner = Math.floor(Math.random() * 100) + 1;
let nbr_tentative = 0;

function checkGuess(){
    let nombre_utilisateur = document.getElementById("guessField").value;
    let msg = document.getElementById("message");
        if (nombre_utilisateur < 1 || nombre_utilisateur>100){
            msg.textContent = "Il faut entrer un nombre entier entre 1 et 100";
        } else if (nombre_utilisateur == nombre_a_deviner){
            msg.textContent = "Bravo, vous avez deviné le nombre !";
        } else if (nombre_utilisateur < nombre_a_deviner){
            msg.textContent = "Trop bas, essayez encore.";
        } else {
            msg.textContent = "Trop haut, essayez encore.";
        }
        nbr_tentative++;
    console.log("trop de tentative")
    if (nbr_tentative == 5) {
        alert(`stop ! Il fallait deveiner ${nombre_a_deviner}`);
        nombre_a_deviner = Math.floor(Math.random() * 100) + 1;
        nbr_tentative = 0;
        msg.textContent = "";
        document.getElementById("guessField").value="";
        document.getElementById("bouton").hidden = true;
    }



}

