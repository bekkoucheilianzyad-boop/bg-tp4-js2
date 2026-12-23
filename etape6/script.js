"use strict";

// TP4 Partie 2 : les numéros ci-dessous désignent les diapositives du TP fourni.
// Le numéro des diapositives du cours magistral n'est pas présent dans le PDF reçu.

// Étape 6 — Suppression et fonctionnalités supplémentaires (TP4, diapositives 58 à 63).
// Trois ajouts personnels : recherche par nom, tri par points, sélection/désélection globale.
const persons = [
    { nom: "nom-1", prenom: "prenom-1", points: 5 },
    { nom: "nom-2", prenom: "prenom-2", points: 10 },
    { nom: "nom-3", prenom: "prenom-3", points: 15 }
];

let lignes = 0;
let total_points = 0;
let sortAscending = true;

function doInsertRowTable(num, nom, prenom, points) {
    const tbody = document.querySelector("#persons_table tbody");
    const row = document.createElement("tr");
    row.innerHTML = `
        <td class="col_number">${num}</td>
        <td class="col_text"></td>
        <td class="col_text"></td>
        <td class="col_points">${points}</td>
        <td class="col_chkbox"><input type="checkbox" aria-label="Sélectionner cette personne"></td>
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

function doNewData() {
    const nomInput = document.getElementById("input_nom");
    const prenomInput = document.getElementById("input_prenom");
    const pointsInput = document.getElementById("input_points");
    const message = document.getElementById("message");

    const nom = nomInput.value.trim();
    const prenom = prenomInput.value.trim();
    const pointsText = pointsInput.value.trim();
    const points = Number(pointsText);

    if (nom === "" || prenom === "" || pointsText === "") {
        message.textContent = "Veuillez remplir tous les champs.";
        return;
    }
    if (!Number.isFinite(points) || points < 0) {
        message.textContent = "Les points doivent être un nombre positif ou nul.";
        return;
    }

    persons.push({ nom: nom, prenom: prenom, points: points });
    doInsert(nom, prenom, points);

    nomInput.value = "";
    prenomInput.value = "";
    pointsInput.value = "";
    message.textContent = "Personne ajoutée avec succès.";
    nomInput.focus();
}

function consoleTableau() {
    console.log(persons);
}

// Supprime les lignes cochées, ainsi que les personnes correspondantes dans persons.
function deleteRow() {
    if (lignes === 0) {
        document.getElementById("message").textContent = "Le tableau est vide.";
        return;
    }

    const tbody = document.querySelector("#persons_table tbody");
    const rows = Array.from(tbody.querySelectorAll("tr"));
    const selectedRows = rows.filter(function (row) {
        return row.querySelector(".col_chkbox input").checked;
    });

    if (selectedRows.length === 0) {
        document.getElementById("message").textContent = "Sélectionnez au moins une ligne !";
        return;
    }

    if (!window.confirm("Confirmer la suppression des lignes sélectionnées ?")) {
        return;
    }

    // Parcours à rebours : les indices restent corrects lors des suppressions.
    for (let i = rows.length - 1; i >= 0; i--) {
        const checkbox = rows[i].querySelector(".col_chkbox input");
        if (checkbox.checked) {
            const personIndex = Number(rows[i].dataset.personIndex);
            persons.splice(personIndex, 1);
            rows[i].remove();
        }
    }

    // Recalcule le nombre et le total à partir des données restantes.
    lignes = persons.length;
    total_points = 0;
    for (const person of persons) {
        total_points += Number(person.points);
    }

    // Renumérote les lignes et réassocie chaque ligne à son index dans persons.
    const remainingRows = tbody.querySelectorAll("tr");
    remainingRows.forEach(function (row, index) {
        row.cells[0].textContent = index + 1;
        row.dataset.personIndex = index;
    });

    update_summary();
    document.getElementById("message").textContent = "Suppression effectuée.";
    applySearch();
}

// Recherche (fonctionnalité supplémentaire 1).
function applySearch() {
    const searchValue = document.getElementById("search_name").value.trim().toLowerCase();
    const rows = document.querySelectorAll("#persons_table tbody tr");

    rows.forEach(function (row) {
        const name = row.cells[1].textContent.toLowerCase();
        row.hidden = !name.includes(searchValue);
    });
}

// Tri par points (fonctionnalité supplémentaire 2).
function sortByPoints() {
    persons.sort(function (a, b) {
        return sortAscending ? a.points - b.points : b.points - a.points;
    });
    sortAscending = !sortAscending;
    renderPersons();
    document.getElementById("btn_sort").textContent =
        sortAscending ? "Trier par points ↑" : "Trier par points ↓";
    applySearch();
}

// Sélection/désélection de toutes les cases (fonctionnalité supplémentaire 3).
function toggleAllSelection() {
    const checkboxes = document.querySelectorAll("#persons_table tbody .col_chkbox input");
    const shouldSelectAll = Array.from(checkboxes).some(function (checkbox) {
        return !checkbox.checked;
    });
    checkboxes.forEach(function (checkbox) {
        checkbox.checked = shouldSelectAll;
    });
    document.getElementById("btn_select_all").textContent =
        shouldSelectAll ? "Tout désélectionner" : "Tout sélectionner";
}

// Reconstruit les lignes après le tri, en gardant persons comme source de vérité.
function renderPersons() {
    const tbody = document.querySelector("#persons_table tbody");
    tbody.innerHTML = "";
    lignes = 0;
    total_points = 0;

    persons.forEach(function (person, index) {
        lignes++;
        total_points += Number(person.points);
        doInsertRowTable(lignes, person.nom, person.prenom, person.points);
        tbody.lastElementChild.dataset.personIndex = index;
    });
    update_summary();
}

// Ajoute un index de personne à chaque ligne dès l'initialisation.
function init() {
    renderPersons();
}

document.getElementById("btn_add").addEventListener("click", doNewData);
document.getElementById("btn_console").addEventListener("click", consoleTableau);
document.getElementById("btn_delete").addEventListener("click", deleteRow);
document.getElementById("search_name").addEventListener("input", applySearch);
document.getElementById("btn_sort").addEventListener("click", sortByPoints);
document.getElementById("btn_select_all").addEventListener("click", toggleAllSelection);

init();
