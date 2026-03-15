let database = JSON.parse(localStorage.getItem("database")) || [];

const phonePattern = /^[0-9]/;
const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
document.getElementById("myForm").onsubmit = validateForm;

function validateForm() {
    let isValid = true
    const name = document.getElementById("nom_utilisateur");
    const email = document.getElementById("email_utilisateur");
    const phone = document.getElementById("tel_utilisateur");
    document.getElementById("errorName").innerText = "";
    document.getElementById("errorEmail").innerText = "";
    document.getElementById("errorEmail").innerText = "";
    // si le champs "non" est vide alors le formulaire n'est pas valide
    if (name.ariaValueMax.trim() == ""){
        document.getElementById("errorName").innerText = "le champ nom est obligatoire";
        isValid = false;
    }

    // si le champs "email" n'a pas le bon format, alors le formulaire n est pas valide
    if(!emailPattern.test(email.value)) {
        document.getElementById("errorEmail").innerText = "Veuillez entrer un email valide";
        isValid = false;
    }

    // si le champs "telephone" n'a pas le bon format, alors le formulaire n est pas valide
    if(phone.value &&! phonePattern.test(phone.value)){
        document.getElementById("errorPhone").innerText = "Le numéro de telephone ne doit contenir que des chiffres";
        isValid = false;
    }

    if (isValid === true){
        // cree un nouvel utilisateur
        const newUser = {
            name : name.value,
            email: email.value,
            phone: phone.value
        };

        //ajouter l utilisateur a la liste database puis au localstorage
        database.push(newUser);
        localStorage.setItem("database", JSON.stringify(database));

        //fonction qui permet d afficher un message de confirmation
        confirmerInscription();

        //reinitialise le formulaire
        document.getElementById("myForm").reset();

    }

    return false;
}
function confirmerInscription(){
    const messageBox = document.getElementById("messageBox");
    messageBox.innerText = "Utilisateur créé avec succés";
    messageBox.style.display = "block";// afficher le message de confirmation
    setTimeout(()=> {messageBox.style.display = "none";}, 3000); // apres 3 secondes
}

document.getElementById("voirReponse").onclick = voirUtilisateurs;

function voirUtilisateurs() {
    window.open("utilisateurs.html", "_blank");
}
