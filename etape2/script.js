"use strict";

// TP4 Partie 2 : les numéros ci-dessous désignent les diapositives du TP fourni.
// Le numéro des diapositives du cours magistral n'est pas présent dans le PDF reçu.

// Étape 2 — Insertion d'une ligne (TP4, diapositives 12 à 15).
// DOM : getElementById récupère le corps du tableau (notion DOM à référencer
// avec le numéro de slide du cours magistral si votre enseignant l'exige).

function doInsertRowTable(num, nom, prenom, points) {
    const tbody = document.querySelector("#persons_table tbody");
    const row = document.createElement("tr");

    row.innerHTML = `
        <td class="col_number">${num}</td>
        <td class="col_text"></td>
        <td class="col_text"></td>
        <td class="col_points">${points}</td>
        <td class="col_chkbox"><input type="checkbox"></td>
    `;
    // textContent insère le texte comme texte, sans interpréter du HTML.
    row.cells[1].textContent = nom;
    row.cells[2].textContent = prenom;

    // appendChild ajoute la nouvelle ligne à la fin du tableau.
    tbody.appendChild(row);
}

// L'événement click du bouton déclenche l'ajout des données fixes demandées.
document.getElementById("btn_add").addEventListener("click", function () {
    doInsertRowTable(99, "nom", "prenom", 10);
});
