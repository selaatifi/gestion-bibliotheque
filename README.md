# Gestion de bibliothèque

## Description du projet

Ce projet est une application Web de gestion de bibliothèque permettant de consulter, ajouter, modifier et supprimer des livres.

Il repose sur une architecture client-serveur dans laquelle le frontend communique avec le backend Laravel à travers une API REST utilisant le format JSON.

## Technologies utilisées

- Backend : PHP et Laravel
- Frontend : HTML, CSS et JavaScript
- Base de données : MySQL / MariaDB
- ORM : Eloquent
- Tests API : Postman
- Gestion des versions : Git et GitHub

## Fonctionnalités

- Consulter la liste des livres.
- Consulter un livre par son identifiant.
- Ajouter un nouveau livre.
- Modifier les informations d'un livre.
- Supprimer un livre.
- Valider les données saisies.
- Retourner des réponses JSON et des statuts HTTP adaptés.

## Installation et lancement

### 1. Installation du backend

Se placer dans le dossier backend :

`cd backend`

Installer les dépendances :

`composer install`

Créer le fichier `.env` à partir de `.env.example`, puis configurer la connexion à la base de données.

Générer la clé de l'application :

`php artisan key:generate`

Créer la base de données `bibliotheque` dans phpMyAdmin, puis exécuter les migrations :

`php artisan migrate`

Démarrer le serveur Laravel :

`php artisan serve`

Le backend est accessible à l'adresse :

http://127.0.0.1:8000

### 2. Lancement du frontend

Ouvrir le fichier `frontend/index.html` avec l'extension Live Server de VS Code.

Le frontend est accessible sur le port 5500.

## Routes de l'API REST

| Méthode | Route | Description |
|---|---|---|
| GET | /api/livres | Consulter tous les livres |
| GET | /api/livres/{id} | Consulter un livre |
| POST | /api/livres | Ajouter un livre |
| PUT | /api/livres/{id} | Modifier entièrement un livre |
| PATCH | /api/livres/{id} | Modifier partiellement un livre |
| DELETE | /api/livres/{id} | Supprimer un livre |

## Statuts HTTP

| Statut | Signification |
|---|---|
| 200 | Opération réussie |
| 201 | Livre créé avec succès |
| 404 | Livre introuvable |
| 422 | Données invalides |

## Tests et validation

Les fonctionnalités de l'API sont testées avec Postman. La cohérence des données est vérifiée entre le frontend, les réponses JSON et la base de données à l'aide de phpMyAdmin.

## Gestion des versions

Le projet utilise Git et GitHub pour organiser le développement en plusieurs branches :

- main : version stable du projet.
- dev : intégration des fonctionnalités.
- feature : développement des différentes fonctionnalités.