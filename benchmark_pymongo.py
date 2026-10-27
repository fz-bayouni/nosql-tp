from pymongo import MongoClient
import time


client=MongoClient("mongodb://localhost:27017/")
col=client["boutique"]["commandes"]

print(col.count_documents({}))

def commande_par_reference(reference):
    return col.find_one({"reference": reference})

print(commande_par_reference("CMD-073412"))

def   chiffre_affaires_par_categorie() :
  return col.aggregate([
       { "$group": {
"_id": "$categorie",
"montant_total": { "$sum": "$montant" }
} }, { "$sort": { "montant_total": -1 } }])
print(list(chiffre_affaires_par_categorie()))

def top_ville(n=5):
  return col.aggregate([
        { "$group": {
 "_id": "$client.ville",
 "nb_commandes": { "$sum": 1 }
 } }, { "$sort": { "nb_commandes": -1 } }, { "$limit": n } ])

print(list(top_ville()))

def mesurer(fonction,repetitions=100):
  start=time.perf_counter()
  for i in range(repetitions):
    fonction()
  end=time.perf_counter()
  return (end - start) / repetitions / 1000

print("Temps d'exécution de la fonction chiffre_affaires_par_categorie : ", mesurer(chiffre_affaires_par_categorie))
print("Temps d'exécution de la fonction top_ville : ", mesurer(top_ville))
print("Temps d'exécution de la fonction commande_par_reference : ", mesurer(lambda: commande_par_reference("CMD-073412")))