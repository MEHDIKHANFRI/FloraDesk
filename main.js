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
validation(plants,affichagePlants);

import {modifier, supprimer } from "./gestion.js";
modifier(plants);
supprimer(plants,affichagePlants);