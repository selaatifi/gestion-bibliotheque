const API_URL = "http://127.0.0.1:8000/api/livres";

async function chargerLivres() {
    try {
        const response = await fetch(API_URL, {
            headers: {
                "Accept": "application/json"
            }
        });

        if (!response.ok) {
            throw new Error("Impossible de charger les livres");
        }

        const resultat = await response.json();

        afficherLivres(resultat.data);

    } catch (error) {
        afficherMessage(error.message, "danger");
    }
}
function afficherLivres(livres) {
    const tableau = document.getElementById("listeLivres");

    tableau.replaceChildren();

    livres.forEach(livre => {
        const ligne = tableau.insertRow();

        const valeurs = [
            livre.id,
            livre.titre,
            livre.auteur,
            livre.prix,
            livre.quantite
        ];

        valeurs.forEach(valeur => {
            ligne.insertCell().textContent = valeur;
        });

        const actions = ligne.insertCell();

        const modifier = document.createElement("button");
        modifier.textContent = "Modifier";
        modifier.className = "btn btn-warning btn-sm me-2";
        modifier.onclick = () => modifierLivre(livre.id);

        const supprimer = document.createElement("button");
        supprimer.textContent = "Supprimer";
        supprimer.className = "btn btn-danger btn-sm";
        supprimer.onclick = () => supprimerLivre(livre.id);

        actions.append(modifier, supprimer);
    });
}
document.getElementById("livreForm")
    .addEventListener("submit", async function (event) {

        event.preventDefault();

        const id = document.getElementById("livreId").value;

        const livre = {
            titre: document.getElementById("titre").value,
            auteur: document.getElementById("auteur").value,
            prix: Number(document.getElementById("prix").value),
            quantite: Number(
                document.getElementById("quantite").value
            )
        };

        const url = id ? `${API_URL}/${id}` : API_URL;
        const methode = id ? "PUT" : "POST";

        try {
            const response = await fetch(url, {
                method: methode,
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify(livre)
            });

            const resultat = await response.json();

            if (!response.ok) {
                const erreurs = resultat.errors
                    ? Object.values(resultat.errors).flat().join(" ")
                    : resultat.message;

                throw new Error(erreurs || "Erreur");
            }

            afficherMessage(
                id ? "Livre modifié avec succès"
                   : "Livre ajouté avec succès",
                "success"
            );

            reinitialiserFormulaire();
            chargerLivres();

        } catch (error) {
            afficherMessage(error.message, "danger");
        }
    });
    async function modifierLivre(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            headers: {
                "Accept": "application/json"
            }
        });

        if (!response.ok) {
            throw new Error("Livre introuvable");
        }

        const resultat = await response.json();
        const livre = resultat.data;

        document.getElementById("livreId").value = livre.id;
        document.getElementById("titre").value = livre.titre;
        document.getElementById("auteur").value = livre.auteur;
        document.getElementById("prix").value = livre.prix;
        document.getElementById("quantite").value = livre.quantite;

        document.getElementById("formTitle").textContent =
            "Modifier un livre";

    } catch (error) {
        afficherMessage(error.message, "danger");
    }
}
async function supprimerLivre(id) {

    const confirmation = confirm(
        "Voulez-vous vraiment supprimer ce livre ?"
    );

    if (!confirmation) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE",
            headers: {
                "Accept": "application/json"
            }
        });

        if (!response.ok) {
            throw new Error("Impossible de supprimer le livre");
        }

        afficherMessage(
            "Livre supprimé avec succès",
            "success"
        );

        chargerLivres();

    } catch (error) {
        afficherMessage(error.message, "danger");
    }
}
function afficherMessage(message, type) {
    const zone = document.getElementById("message");

    zone.className = `alert alert-${type}`;
    zone.textContent = message;
}

function reinitialiserFormulaire() {
    document.getElementById("livreForm").reset();

    document.getElementById("livreId").value = "";

    document.getElementById("formTitle").textContent =
        "Ajouter un livre";
}

document.getElementById("annuler")
    .addEventListener("click", reinitialiserFormulaire);

chargerLivres();