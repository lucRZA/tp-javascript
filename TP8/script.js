document.addEventListener("DOMContentLoaded", afficherCommentaires());
function afficherCommentaires(){
    const container = document.querySelector(".commentaires");
    for (let i = 0; i < commentaires_utilisateurs.length; i++){
        const commentairesDiv = document.createElement("div");
        commentairesDiv.classList.add("comment");

        const commentaires = commentaires_utilisateurs[i];
        if (commentaires.online == true){
            const commentairesTitre = document.createElement("h3");
            commentairesTitre.innerText = `${commentaires.titre}`;

            const commentairesText = document.createElement("p");
            commentairesText.innerText = `${commentaires.texte}`;


            commentairesDiv.appendChild(commentairesTitre);
            commentairesDiv.appendChild(commentairesText);
           container.appendChild(commentairesDiv);
        }
    }

}

document.addEventListener("DOMContentLoaded", afficherProduits());
function afficherProduits(){
    const container = document.querySelector(".grille");
    for (let i = 0; i < mes_produits.length; i++){
        const produit = mes_produits[i];
        if (produit.online == true){
            const produitDiv = document.createElement("div");
            produitDiv.classList.add("produit");

            const produitTitre = document.createElement("h2");
            produitTitre.innerText = `${produit.nom}`;

            const produitDesc = document.createElement("p");
            produitDesc.innerText = `${produit.desc}`;

            const produitLien = document.createElement("a");
            produitLien.setAttribute("href", `desc_produit.html?id=${i}`);
            produitLien.setAttribute("target", "_blank");
            produitLien.classList.add("lien-image");

            const produitImg = document.createElement("img");
            produitImg.setAttribute("src", `${produit.img}`);
            produitImg.setAttribute("alt", `${produit.alt}`);

            produitLien.appendChild(produitImg);

            const produitPrix = document.createElement("p");
            produitPrix.innerText = `Prix : ${produit.prix}€`

            const produitBouton = document.createElement("button");
            produitBouton.innerText = "Ajouter au panier";

            produitDiv.appendChild(produitTitre);
            produitDiv.appendChild(produitDesc);
            produitDiv.appendChild(produitLien);
            produitDiv.appendChild(produitPrix);
            produitDiv.appendChild(produitBouton);

            container.appendChild(produitDiv);
        }
    }
}
