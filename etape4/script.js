"use strict";

// TP4 Partie 2 : les numéros ci-dessous désignent les diapositives du TP fourni.
// Le numéro des diapositives du cours magistral n'est pas présent dans le PDF reçu.

// Étape 4 — Résumé du tableau (TP4, diapositives 32 à 45).
const persons = [
    { nom: "nom-1", prenom: "prenom-1", points: 5 },
    { nom: "nom-2", prenom: "prenom-2", points: 10 },
    { nom: "nom-3", prenom: "prenom-3", points: 15 }
];

let lignes = 0;
let total_points = 0;

// Insère une ligne dans le DOM.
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
    row.cells[1].textContent = nom;
    row.cells[2].textContent = prenom;
    tbody.appendChild(row);
}

// Ajoute une personne, met à jour les compteurs, puis actualise le résumé.
function doInsert(nom, prenom, points) {
    lignes++;
    total_points += Number(points);
    doInsertRowTable(lignes, nom, prenom, points);
    update_summary();
}

// Modifie le contenu des éléments du résumé avec innerText.
function update_summary() {
    document.getElementById("p1").innerText = lignes + " ligne(s)";
    document.getElementById("p3").innerText = "Totale point(s)= " + total_points;
}

// Initialise le tableau depuis persons.
function init() {
    for (const person of persons) {
        doInsert(person.nom, person.prenom, person.points);
    }
}

function consoleTableau() {
    console.log(persons);
}

document.getElementById("btn_add").addEventListener("click", function () {
    doInsert("nom", "prenom", 10);
});
document.getElementById("btn_console").addEventListener("click", consoleTableau);

init();
