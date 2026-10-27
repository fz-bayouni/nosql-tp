# Rapport de travaux pratiques NoSQL : MongoDB

**Auteure :** Fatima Zahra Bayouni  
**Date :** 27 octobre 2026

## 1. Présentation

Ce dépôt regroupe deux scripts réalisés pendant les travaux pratiques sur les bases de données NoSQL. Les deux utilisent la base MongoDB `boutique`, mais ils correspondent à deux exercices différents. Le premier crée un jeu de données de produits. Le second interroge une collection de commandes avec PyMongo et mesure le temps de quelques requêtes.

Aucune base MongoDB complète n'accompagne le dépôt. Les scripts supposent qu'un serveur MongoDB local écoute sur le port 27017.

## 2. Script `jeu_donnees_produits.js`

### 2.1 Objectif et fonctionnement

Ce script est prévu pour être collé dans le shell de MongoDB Compass. Il commence par sélectionner la base `boutique` avec `use boutique`, puis supprime la collection `produits` avec `db.produits.drop()` afin de repartir d'une collection vide. Il insère ensuite 20 documents avec `insertMany`.

Chaque document possède les champs communs `nom`, `categorie`, `prix` et `stock`. Les autres champs dépendent de la catégorie :

| Catégorie | Nombre de produits | Champs spécifiques |
|---|---:|---|
| Peripherique | 4 | `marque`, `connexion` |
| Ordinateur | 4 | `processeur`, `memoire`, `stockage` |
| Vetement | 4 | `taille`, `couleur`, `matiere` |
| Livre | 4 | `auteur`, `pages`, `editeur` |
| Alimentaire | 4 | `poids`, `origine` |

Cette organisation illustre l'intérêt du modèle documentaire : les documents d'une même collection n'ont pas besoin de partager exactement les mêmes champs. Un livre possède un auteur et un nombre de pages, alors qu'un ordinateur possède un processeur et une capacité de stockage.

### 2.2 Vérification du chargement

À la fin du script, deux commandes permettent de contrôler le résultat :

```javascript
db.produits.countDocuments()
db.produits.distinct("categorie")
```

La première doit retourner 20 documents. La seconde retourne les cinq catégories présentes : Alimentaire, Livre, Ordinateur, Peripherique et Vetement. Les noms de catégories sont écrits sans accents dans le script.

Parmi les 20 produits, deux ont un stock égal à zéro : la Webcam HD dans la catégorie Peripherique et le livre Python pour tous. Les prix vont de 55 MAD pour le thé vert à 8 990 MAD pour le PC portable 14 pouces.

## 3. Script `benchmark_pymongo.py`

### 3.1 Provenance du fichier

Ce script s'appelait `Redis Project.py` dans les fichiers d'origine. Comme il utilise uniquement MongoDB et la bibliothèque `pymongo`, il a été renommé `benchmark_pymongo.py` pour que son nom corresponde à son contenu. Le code n'a pas été modifié lors de ce renommage.

### 3.2 Connexion et collection

Le script crée un client PyMongo avec l'URI `mongodb://localhost:27017/`, puis sélectionne la collection `boutique.commandes`. Il affiche d'abord le nombre de documents présents avec `count_documents({})`.

La collection `commandes` doit déjà exister. Elle n'est pas créée par le script `jeu_donnees_produits.js`, qui travaille sur la collection `produits`.

### 3.3 Fonctions de requêtage

Le script définit trois fonctions principales.

**Recherche d'une commande par référence.** La fonction `commande_par_reference` utilise `find_one({"reference": reference})`. Le script recherche la référence `CMD-073412` et affiche le document trouvé.

**Chiffre d'affaires par catégorie.** La fonction `chiffre_affaires_par_categorie` utilise un pipeline d'agrégation. Elle regroupe les documents par `categorie`, additionne le champ `montant` dans `montant_total`, puis trie les résultats par montant décroissant.

```python
{ "$group": { "_id": "$categorie", "montant_total": { "$sum": "$montant" } } },
{ "$sort": { "montant_total": -1 } }
```

**Top cinq des villes.** La fonction `top_ville` regroupe les commandes par `client.ville`, compte le nombre de commandes avec `$sum: 1`, trie par nombre décroissant et limite le résultat à cinq villes.

### 3.4 Mesure des temps d'exécution

La fonction `mesurer` exécute une fonction 100 fois et renvoie :

```python
(end - start) / repetitions / 1000
```

Elle est utilisée pour mesurer la recherche par référence, le chiffre d'affaires par catégorie et le top cinq des villes. Le libellé affiché ne précise pas l'unité. La formule divise le temps total en secondes par le nombre de répétitions, puis par 1000. Pour interpréter les valeurs, il faut donc se référer directement à cette formule. Aucun résultat chiffré n'est enregistré dans le dépôt, car les temps dépendent de la machine et de la taille de la collection.

## 4. Utilisation

Pour charger les produits, il faut démarrer MongoDB, ouvrir le shell MongoDB Compass, coller le contenu de `jeu_donnees_produits.js` et l'exécuter. Le script affiche le nombre de documents et les catégories présentes.

Pour lancer le benchmark, il faut installer PyMongo puis exécuter le script Python :

```bash
pip install pymongo
python benchmark_pymongo.py
```

La collection `boutique.commandes` doit contenir des documents avec les champs `reference`, `categorie`, `montant` et `client.ville` pour que les requêtes fonctionnent.

## 5. Conclusion

Le premier script montre comment créer une collection hétérogène avec MongoDB et vérifier son contenu. Le second montre comment utiliser PyMongo pour compter, rechercher, agréger et mesurer des requêtes. Les deux exercices sont complémentaires : l'un porte sur l'écriture et la structure des documents, l'autre sur la lecture et l'analyse des données.
