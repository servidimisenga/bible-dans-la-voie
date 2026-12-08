
/* =========================================
   1. NOMS COMPLETS DES 66 LIVRES
========================================= */

const nomsFrancais = {
    Gen: "Genèse",
    Exod: "Exode",
    Lev: "Lévitique",
    Num: "Nombres",
    Deut: "Deutéronome",
    Josh: "Josué",
    Judg: "Juges",
    Ruth: "Ruth",
    "1Sam": "1 Samuel",
    "2Sam": "2 Samuel",
    "1Kgs": "1 Rois",
    "2Kgs": "2 Rois",
    "1Chr": "1 Chroniques",
    "2Chr": "2 Chroniques",
    Ezra: "Esdras",
    Neh: "Néhémie",
    Esth: "Esther",
    Job: "Job",
    Ps: "Psaumes",
    Prov: "Proverbes",
    Eccl: "Ecclésiaste",
    Song: "Cantique des cantiques",
    Isa: "Ésaïe",
    Jer: "Jérémie",
    Lam: "Lamentations",
    Ezek: "Ézéchiel",
    Dan: "Daniel",
    Hos: "Osée",
    Joel: "Joël",
    Amos: "Amos",
    Obad: "Abdias",
    Jonah: "Jonas",
    Mic: "Michée",
    Nah: "Nahum",
    Hab: "Habacuc",
    Zeph: "Sophonie",
    Hag: "Aggée",
    Zech: "Zacharie",
    Mal: "Malachie",
    Matt: "Matthieu",
    Mark: "Marc",
    Luke: "Luc",
    John: "Jean",
    Acts: "Actes",
    Rom: "Romains",
    "1Cor": "1 Corinthiens",
    "2Cor": "2 Corinthiens",
    Gal: "Galates",
    Eph: "Éphésiens",
    Phil: "Philippiens",
    Col: "Colossiens",
    "1Thess": "1 Thessaloniciens",
    "2Thess": "2 Thessaloniciens",
    "1Tim": "1 Timothée",
    "2Tim": "2 Timothée",
    Titus: "Tite",
    Phlm: "Philémon",
    Heb: "Hébreux",
    Jas: "Jacques",
    "1Pet": "1 Pierre",
    "2Pet": "2 Pierre",
    "1John": "1 Jean",
    "2John": "2 Jean",
    "3John": "3 Jean",
    Jude: "Jude",
    Rev: "Apocalypse"
};

function obtenirNomLivre(livre) {
    return nomsFrancais[livre.book] || livre.book;
}

/* =========================================
   2. VARIABLES PRINCIPALES
========================================= */

let bible = null;
let recueil = null;
let livreSelectionne = null;
let tailleTexte = 18;

/* =========================================
   3. AFFICHER UNE PAGE DE LA BIBLE
========================================= */

function afficherPageBible(page) {

    const pages = [
        "page-livres",
        "page-chapitres",
        "page-lecture"
    ];

    pages.forEach(function(id) {

        const element = document.getElementById(id);

        if (element) {
            element.style.display = "none";
        }

    });

    const pageDemandee = document.getElementById(page);

    if (pageDemandee) {
        pageDemandee.style.display = "block";
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

/* =========================================
   4. BOUTON OUVRIR LA BIBLE
========================================= */

const boutonCommencer = document.getElementById("commencer");

if (boutonCommencer) {

    boutonCommencer.addEventListener("click", function() {

        afficherPageBible("page-livres");

    });

}

/* =========================================
   5. CHARGER LA BIBLE
========================================= */

async function chargerBible() {

    try {

        const reponse = await fetch("data/lsg.json");

        if (!reponse.ok) {
            throw new Error("Impossible de trouver data/lsg.json");
        }

        bible = await reponse.json();

        if (!bible.books || !Array.isArray(bible.books)) {
            throw new Error("Le format du fichier Bible est incorrect.");
        }

        console.log("Bible chargée avec succès !");
        console.log("Nombre de livres :", bible.books.length);

        afficherLivres();

    } catch (erreur) {

        console.error("Erreur de chargement de la Bible :", erreur);

        const ancien = document.getElementById("liste-ancien");

        if (ancien) {
            ancien.textContent = "Impossible de charger la Bible.";
        }

    }

}

/* =========================================
   6. AFFICHER LES 66 LIVRES
========================================= */

function afficherLivres() {

    const ancien = document.getElementById("liste-ancien");
    const nouveau = document.getElementById("liste-nouveau");

    if (!ancien || !nouveau) {

        console.error("Les espaces des livres sont introuvables.");
        return;

    }

    ancien.innerHTML = "";
    nouveau.innerHTML = "";

    bible.books.forEach(function(livre) {

        const boutonLivre = document.createElement("button");

        boutonLivre.className = "bouton-livre";
        boutonLivre.textContent = obtenirNomLivre(livre);

        boutonLivre.addEventListener("click", function() {

            ouvrirLivre(livre);

        });

        if (livre.testament === "OT") {

            ancien.appendChild(boutonLivre);

        } else if (livre.testament === "NT") {

            nouveau.appendChild(boutonLivre);

        }

    });

}

/* =========================================
   7. OUVRIR UN LIVRE
========================================= */

function ouvrirLivre(livre) {

    livreSelectionne = livre;

    const titre = document.getElementById("titre-livre");

    if (titre) {
        titre.textContent = obtenirNomLivre(livre);
    }

    afficherChapitres(livre);

    afficherPageBible("page-chapitres");

}

/* =========================================
   8. AFFICHER LES CHAPITRES
========================================= */

function afficherChapitres(livre) {

    const liste = document.getElementById("liste-chapitres");

    if (!liste) {
        console.error("La liste des chapitres est introuvable.");
        return;
    }

    liste.innerHTML = "";

    livre.chapters.forEach(function(chapitre) {

        const bouton = document.createElement("button");

        bouton.className = "bouton-chapitre";
        bouton.textContent = chapitre.chapter;

        bouton.addEventListener("click", function() {

            ouvrirChapitre(livre, chapitre);

        });

        liste.appendChild(bouton);

    });

}

/* =========================================
   9. OUVRIR UN CHAPITRE
========================================= */

function ouvrirChapitre(livre, chapitre) {

    afficherVersets(livre, chapitre);

    const boutonRetour = document.getElementById("retour-chapitres");

    if (boutonRetour) {

        boutonRetour.textContent =
            "Chapitre " + chapitre.chapter + " ▾";

    }

    afficherPageBible("page-lecture");

}

/* =========================================
   10. AFFICHER TOUS LES VERSETS
========================================= */

function afficherVersets(livre, chapitre) {

    const espace = document.getElementById("versets");

    if (!espace) {
        console.error("L'espace de lecture est introuvable.");
        return;
    }

    espace.innerHTML = "";

    const titre = document.createElement("h3");

    titre.textContent =
        obtenirNomLivre(livre) +
        " - Chapitre " +
        chapitre.chapter;

    espace.appendChild(titre);

    chapitre.verses.forEach(function(verset) {

        const paragraphe = document.createElement("p");

        paragraphe.className = "verset";

        paragraphe.textContent =
            verset.number + ". " + verset.text;

        espace.appendChild(paragraphe);

    });

    espace.style.fontSize = tailleTexte + "px";

}

/* =========================================
   11. RETOUR À LA LISTE DES LIVRES
========================================= */

const boutonRetourLivres = document.getElementById("retour-livres");

if (boutonRetourLivres) {

    boutonRetourLivres.addEventListener("click", function() {

        afficherPageBible("page-livres");

    });

}

/* =========================================
   12. RETOUR AUX CHAPITRES
========================================= */

const boutonRetourChapitres = document.getElementById("retour-chapitres");

if (boutonRetourChapitres) {

    boutonRetourChapitres.addEventListener("click", function() {

        afficherPageBible("page-chapitres");

    });

}

/* =========================================
   13. RECHERCHE BIBLIQUE
========================================= */

function rechercherVersets() {

    if (!bible) {
        return;
    }

    const champ = document.getElementById("recherche");
    const resultats = document.getElementById("resultats-recherche");

    if (!champ || !resultats) {
        return;
    }

    const recherche = champ.value.toLowerCase().trim();

    resultats.innerHTML = "";

    if (recherche === "") {

        resultats.textContent =
            "Veuillez écrire un mot à rechercher.";

        return;

    }

    let nombreResultats = 0;

    bible.books.forEach(function(livre) {

        livre.chapters.forEach(function(chapitre) {

            chapitre.verses.forEach(function(verset) {

                if (
                    verset.text.toLowerCase().includes(recherche)
                ) {

                    const paragraphe = document.createElement("p");

                    paragraphe.textContent =
                        obtenirNomLivre(livre) + " " +
                        chapitre.chapter + ":" +
                        verset.number + " — " +
                        verset.text;

                    paragraphe.style.cursor = "pointer";

                    paragraphe.addEventListener("click", function() {

                        ouvrirLivre(livre);
                        ouvrirChapitre(livre, chapitre);

                    });

                    resultats.appendChild(paragraphe);

                    nombreResultats++;

                }

            });

        });

    });

    if (nombreResultats === 0) {

        resultats.textContent = "Aucun verset trouvé.";

    }

}

/* =========================================
   14. BOUTON DE RECHERCHE
========================================= */

const boutonRecherche = document.getElementById("bouton-recherche");

if (boutonRecherche) {

    boutonRecherche.addEventListener("click", rechercherVersets);

}

const champRecherche = document.getElementById("recherche");

if (champRecherche) {

    champRecherche.addEventListener("keydown", function(evenement) {

        if (evenement.key === "Enter") {
            rechercherVersets();
        }

    });

}

/* =========================================
   15. CHARGER LE RECUEIL DE CHANTS
========================================= */

async function chargerChants() {

    try {

        const reponse = await fetch("data/chants.json");

        if (!reponse.ok) {
            throw new Error("Impossible de trouver data/chants.json");
        }

        recueil = await reponse.json();

        if (!recueil.chants || !Array.isArray(recueil.chants)) {
            throw new Error("Le format du recueil est incorrect.");
        }

        console.log("Recueil chargé avec succès !");
        console.log("Nombre de chants :", recueil.chants.length);

        afficherChants(recueil.chants);

    } catch (erreur) {

        console.error("Erreur de chargement des chants :", erreur);

        const liste = document.getElementById("liste-chants");

        if (liste) {
            liste.textContent = "Impossible de charger la liste des chants.";
        }

    }

}

/* =========================================
   16. AFFICHER LA LISTE DES CHANTS
========================================= */

function afficherChants(chants) {

    const liste = document.getElementById("liste-chants");

    if (!liste) {
        console.error("La liste des chants est introuvable.");
        return;
    }

    liste.innerHTML = "";

    chants.forEach(function(chant) {

        const bouton = document.createElement("button");

        bouton.className = "bouton-chant";

        bouton.textContent =
            chant.numero + " - " + chant.titre;

        liste.appendChild(bouton);

    });

}

/* =========================================
   17. NAVIGATION RECUEIL / BIBLE / PARAMÈTRES
========================================= */

const boutonsNavigation = document.querySelectorAll(".bouton-navigation");

boutonsNavigation.forEach(function(bouton) {

    bouton.addEventListener("click", function() {

        const identifiant = bouton.dataset.onglet;

        const ongletDemande = document.getElementById(identifiant);

        if (!ongletDemande) {
            console.error("Onglet introuvable :", identifiant);
            return;
        }

        document.querySelectorAll(".onglet").forEach(function(onglet) {

            onglet.classList.remove("actif");

        });

        ongletDemande.classList.add("actif");

        boutonsNavigation.forEach(function(element) {

            element.classList.remove("selectionne");

        });

        bouton.classList.add("selectionne");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

});

/* =========================================
   18. MODE SOMBRE AVEC MÉMORISATION
========================================= */

const boutonModeSombre = document.getElementById("mode-sombre");

const modeSombreEnregistre = localStorage.getItem("modeSombre");

if (modeSombreEnregistre === "active") {

    document.body.classList.add("mode-sombre");

    if (boutonModeSombre) {
        boutonModeSombre.checked = true;
    }

}

if (boutonModeSombre) {

    boutonModeSombre.addEventListener("change", function() {

        document.body.classList.toggle(
            "mode-sombre",
            boutonModeSombre.checked
        );

        localStorage.setItem(
            "modeSombre",
            boutonModeSombre.checked ? "active" : "desactive"
        );

    });

}

/* =========================================
   19. TAILLE DES TEXTES
========================================= */

function modifierTailleTexte() {

    document.querySelectorAll(
        "#versets, #resultats-recherche, #liste-chants"
    ).forEach(function(element) {

        element.style.fontSize = tailleTexte + "px";

    });

}
const boutonTextePlus = document.getElementById("texte-plus");
const boutonTexteMoins = document.getElementById("texte-moins");

if (boutonTextePlus) {

    boutonTextePlus.addEventListener("click", function() {

        if (tailleTexte < 30) {

            tailleTexte += 2;
            modifierTailleTexte();

        }

    });

}

if (boutonTexteMoins) {

    boutonTexteMoins.addEventListener("click", function() {

        if (tailleTexte > 10) {

            tailleTexte -= 2;
            modifierTailleTexte();

        }

    });

}

/* =========================================
   20. DÉMARRAGE DE L'APPLICATION
========================================= */

chargerBible();
chargerChants();
