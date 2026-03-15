function changerTitre() {
    let titre_utilisateur = prompt("Quel titre voulez-vous ?")
    document.getElementById("titrePrincipal").innerHTML = titre_utilisateur;
}
function changerPara() {
    let paragraphe = prompt("Quel paragraphe voulez-vous ?")
    document.getElementById("premierParagraphe").innerHTML = paragraphe;
}
function ajouterPara() {
    let nouveau_paragraphe  = document.createElement("p");
    let texte_paragraphe = prompt("Ecrivez votre texte");
    nouveau_paragraphe.innerHTML = texte_paragraphe;
    document.body.appendChild(nouveau_paragraphe);
}
function ajouterCouleurTitre() {
    document.getElementsByTagName("h1")[0].style.color = "red";
    document.getElementsByTagName("h1")[1].style.color = "blue";
}
function changerStyle() {
    let titre_h1 = document.querySelectorAll("h1");
    for (T of titre_h1){
        T.style.fontFamily = "Arial";
        T.style.fontSize = "50px";
        T.style.color = "blue";
    }
}