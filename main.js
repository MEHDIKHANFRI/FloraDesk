import { fetchdata } from "./data.js";

const plants = await fetchdata("./plants.json");

import { menu } from "./ui.js";
menu();

import { affichagePlants } from "./inventaire.js";

import { affichageTableBord } from "./Tableau-bord.js";
affichageTableBord();

import { dialogue } from "./dialogue.js";
import { validation } from "./validation.js";
import {ajouter, modifier, supprimer } from "./gestion.js";
import{filter} from "./filtrage.js"


import { loadweather, searchcity } from "./apiMeteo.js";
if (document.querySelector("#meteoForm")) {
  searchcity();
  loadweather("Safi");
}

if (document.querySelector("#plants")) {
  affichagePlants(plants);
  dialogue();
  ajouter(plants, affichagePlants, validation);
  modifier(plants);
  supprimer(plants, affichagePlants);
  filter(plants);
}





