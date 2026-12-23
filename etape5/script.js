"use strict";

// TP4 Partie 2 : les numéros ci-dessous désignent les diapositives du TP fourni.
// Le numéro des diapositives du cours magistral n'est pas présent dans le PDF reçu.

// Étape 5 — Saisie par formulaire (TP4, diapositives 47 à 57).
const persons = [
    { nom: "nom-1", prenom: "prenom-1", points: 5 },
    { nom: "nom-2", prenom: "prenom-2", points: 10 },
    { nom: "nom-3", prenom: "prenom-3", points: 15 }
];

let lignes = 0;
let total_points = 0;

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

function doInsert(nom, prenom, points) {
    lignes++;
    total_points += Number(points);
    doInsertRowTable(lignes, nom, prenom, points);
    update_summary();
}

function update_summary() {
    document.getElementById("p1").innerText = lignes + " ligne(s)";
    document.getElementById("p3").innerText = "Totale point(s)= " + total_points;
}

function init() {
    for (const person of persons) {
        doInsert(person.nom, person.prenom, person.points);
    }
}

// Lit les champs, vérifie leur contenu, insère dans le tableau et dans persons.
function doNewData() {
    const nomInput = document.getElementById("input_nom");
    const prenomInput = document.getElementById("input_prenom");
    const pointsInput = document.getElementById("input_points");
    const message = document.getElementById("message");

    const nom = nomInput.value.trim();
    const prenom = prenomInput.value.trim();
    const pointsText = pointsInput.value.trim();
    const points = Number(pointsText);

    // Contrôle de saisie : aucun champ ne doit être vide.
    if (nom === "" || prenom === "" || pointsText === "") {
        message.textContent = "Veuillez remplir tous les champs.";
        return;
    }

    // Contrôle supplémentaire : points doit être un nombre positif ou nul.
    if (!Number.isFinite(points) || points < 0) {
        message.textContent = "Les points doivent être un nombre positif ou nul.";
        return;
    }

    doInsert(nom, prenom, points);
    persons.push({ nom: nom, prenom: prenom, points: points });

    // Vide les champs après l'insertion.
    nomInput.value = "";
    prenomInput.value = "";
    pointsInput.value = "";
    message.textContent = "Personne ajoutée avec succès.";
    nomInput.focus();
}

function consoleTableau() {
    console.log(persons);
}

document.getElementById("btn_add").addEventListener("click", doNewData);
document.getElementById("btn_console").addEventListener("click", consoleTableau);

init();
