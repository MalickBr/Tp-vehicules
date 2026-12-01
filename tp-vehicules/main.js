// Lancer ce fichier dans le terminal : node main.js

import { vehicules } from "./vehicules.js";

console.log(vehicules);

// ===== Partie 1 · Afficher un véhicule =====

//1.1
const  premier = (`${vehicules[0].marque} ${vehicules[0].modele} (${vehicules[0].annee}) . ${vehicules[0].prix}`);
console.log(premier);

//1.2
const etat = ((vehicules[0].disponible)?`Disponible` : `vendu`);
console.log(etat);

//1.3
console.log(vehicules[6].annee >=2020 && "Récent");

//1.4

console.log((vehicules[0].entretien)? vehicules[0].entretien.garage : "Aucun entretien")
console.log((vehicules[1].entretien)? vehicules[1].entretien.garage : "Aucun entretien")


//1.5
console.log((vehicules[4].km)?? "Non concerné")
console.log((vehicules[5].km)?? "Non concerné")

// ===== Partie 2 · Fonctions =====
//2.1
const decrire = (vehicules) => `${vehicules.marque} ${vehicules.modele} (${vehicules.annee})`;
console.log(decrire(vehicules[0]))

//2.2
const estabordable = (vehicules) => (vehicules.prix < 15000)?true:false;
console.log(estabordable(vehicules[0]))
console.log(estabordable(vehicules[2]))

//2.3
/*let pourcentage = 10;
const appliquerRemise = (prix, pourcentage) => (prix = prix - prix*0.1);
console.log(appliquerRemise(6900))
console.log(appliquerRemise(6900,20)) //PAS BON */

/*function appliquerRemise(prix, pourcentage = 10){
    nouveauPrix =  prix (1 - pourcentage/100)

    return nouveauPrix
}

console.log(appliquerRemise(6900), appliquerRemise(6900, 20))*/


//2.4
const creerVehicule = (type, marque, modele) => ({ type, marque, modele, disponible: true });
console.log(creerVehicule("moto", "Kawasaki", "Z650"))

//2.5 

const pourChaque = (liste, action) => {
  for (const element of liste) {
    action(element);
  }
}



// ===== Partie 3 · Destructuring, spread et immutabilité =====


// ===== Partie 4 · Interroger la collection =====

//test git version 2
// ===== Partie 5 · Modules =====
// (créez utils.js, puis importez ici)


// ===== Bonus =====
