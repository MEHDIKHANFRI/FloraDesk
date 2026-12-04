# FloraDesk — Gestion de pépinière

FloraDesk est une application web qui aide une pépinière à gérer son inventaire et à consulter la météo d’une ville. Le projet utilise JavaScript Vanilla, sans framework.

**Dépôt GitHub :** [FloraDesk — Gestion de pépinière et météo agricole](https://github.com/MEHDIKHANFRI/FloraDesk-Gestion-de-Pepiniere-Meteo-Agricole)

## Fonctionnalités

- Afficher les plantes depuis `plants.json`.
- Ajouter, modifier et supprimer une plante.
- Signaler les plantes dont le stock est inférieur ou égal à 5.
- Rechercher une plante par son nom.
- Filtrer par catégorie et trier par nom, prix ou quantité.
- Afficher les indicateurs du stock sur le tableau de bord.
- Consulter la météo d’une ville avec l’API Open-Meteo.
- Garder les changements de l’inventaire dans `localStorage`.
- Utiliser l’application sur ordinateur, tablette et téléphone.

## Technologies utilisées

- HTML5
- Tailwind CSS
- JavaScript Vanilla avec modules ES
- JSON
- `fetch`, `async/await` et `localStorage`
- API Open-Meteo
- Git et GitHub

## Captures d’écran

Ajoutez les deux images dans un dossier `captures` à la racine du projet :

### Tableau de bord

![Tableau de bord de FloraDesk](./img/Capture%20d%27%C3%A9cran%202026-12-04%20162054.png)

### Inventaire des plantes

![Page Inventaire de FloraDesk](./img/Capture%20d%27%C3%A9cran%202026-12-04%20162010.png)

## Lancement du projet

1. Clonez le dépôt :

   ```bash
   git clone https://github.com/MEHDIKHANFRI/FloraDesk-Gestion-de-Pepiniere-Meteo-Agricole.git
   ```

2. Ouvrez le dossier dans Visual Studio Code.
3. Lancez `index.html` avec l’extension **Live Server**.
4. Ouvrez la page servie par Live Server dans votre navigateur.

Live Server est nécessaire pour charger `plants.json` avec `fetch`. Une connexion Internet est nécessaire pour charger Tailwind CSS et les données météo.
