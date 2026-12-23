"use strict";

// TP4 Partie 2 : les numéros ci-dessous désignent les diapositives du TP fourni.
// Le numéro des diapositives du cours magistral n'est pas présent dans le PDF reçu.

// Étape 3 — Initialisation depuis un tableau d'objets (TP4, diapositives 17 à 30).
// Tableau d'objets : chaque personne possède un nom, un prénom et des points.
const persons = [
    { nom: "nom-1", prenom: "prenom-1", points: 5 },
    { nom: "nom-2", prenom: "prenom-2", points: 10 },
    { nom: "nom-3", prenom: "prenom-3", points: 15 }
];

let lignes = 0;

// Crée et ajoute une ligne HTML au tableau.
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

// Incrémente le compteur et transmet les données à la fonction d'insertion DOM.
function doInsert(nom, prenom, points) {
    lignes++;
    doInsertRowTable(lignes, nom, prenom, points);
}

// Parcourt le tableau persons avec for...of et insère chaque personne.
function init() {
    for (const person of persons) {
        doInsert(person.nom, person.prenom, person.points);
    }
}

// Affiche le tableau d'objets dans la console.
function consoleTableau() {
    console.log(persons);
}

// Événements des boutons.
document.getElementById("btn_add").addEventListener("click", function () {
    doInsert("nom", "prenom", 10);
});
document.getElementById("btn_console").addEventListener("click", consoleTableau);

// L'initialisation est lancée après la déclaration des fonctions.
init();
