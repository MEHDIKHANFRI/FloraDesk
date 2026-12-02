import { fetchdata } from "./data.js";

const plants = await fetchdata("./plants.json");

import { menu } from "./ui.js";
menu();

import { affichagePlants } from "./inventaire.js";
affichagePlants(plants);

import { affichageTableBord } from "./Tableau-bord.js";
affichageTableBord();

import { dialogue } from "./dialogue.js";
dialogue();

import { validation } from "./validation.js";
import {ajouter, modifier, supprimer } from "./gestion.js";

ajouter(plants,  affichagePlants, validation);
modifier(plants);
supprimer(plants,affichagePlants);

import{filter} from "./filtrage.js"
filter(plants);

import { loadweather, searchcity } from "./apiMeteo.js";
