const taux ={
    eurToUsd: 1.16,
    usdToEur: 0.86
};
document.getElementById("convert").onclick = function() {
    const montant = document.getElementById("montant").value;
    const devise = document.getElementById("devise").value;
    const res = montant * taux[devise];
    document.getElementById("res").innerText = `Resultat: ${res}`;
};