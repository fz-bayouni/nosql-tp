# Travaux pratiques NoSQL avec MongoDB

## Présentation

Ce dépôt regroupe deux petits scripts réalisés pendant mes travaux pratiques sur les bases de données NoSQL. Ils servent tous les deux à manipuler une base MongoDB nommée `boutique`, mais ils ne font pas partie du même exercice.

## Contenu

1. `jeu_donnees_produits.js` : script à coller dans le shell MongoDB Compass. Il recrée la collection `boutique.produits` et insère 20 produits répartis dans 5 catégories (Périphérique, Ordinateur, Vêtement, Livre et Alimentaire). Les documents n'ont pas tous les mêmes champs : un ordinateur a un processeur et une mémoire, un livre a un auteur et un éditeur, etc. Le script affiche ensuite le nombre de documents et les catégories présentes.
2. `benchmark_pymongo.py` : script Python qui se connecte à `mongodb://localhost:27017/` avec `pymongo`. Il utilise la collection `boutique.commandes`, affiche le nombre de commandes, cherche la commande `CMD-073412`, calcule le chiffre d'affaires par catégorie et le top 5 des villes, puis mesure le temps moyen de ces requêtes sur 100 répétitions.

## Remarque sur le nom du script Python

Le script `benchmark_pymongo.py` s'appelait `Redis Project.py` dans mes fichiers d'origine. Comme il utilise uniquement MongoDB et `pymongo`, je l'ai renommé pour que le nom corresponde à son contenu.

## Utilisation

1. Démarrer un serveur MongoDB local sur le port 27017.
2. Pour le jeu de données, ouvrir `jeu_donnees_produits.js` dans le shell MongoDB Compass et exécuter tout le script.
3. Pour le benchmark, installer `pymongo` avec `pip install pymongo`, puis lancer `python benchmark_pymongo.py`. La collection `boutique.commandes` doit déjà contenir des données.
