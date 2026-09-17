// ============================================================
// M201 - Jeu de donnees : collection produits (base boutique)
// 20 produits - 5 categories - 4 produits par categorie
// A coller dans le shell de Compass (bouton "Open MongoDB shell")
// Formateur : SALHI ABDERRAHMAN
// ============================================================

use boutique

// Repartir d'une collection vide (supprime les essais precedents)
db.produits.drop()

db.produits.insertMany([
  // ---------- Peripherique : marque, connexion ----------
  { nom: "Souris sans fil",   categorie: "Peripherique", prix: 220, stock: 35, marque: "Logitech", connexion: "Bluetooth" },
  { nom: "Clavier mecanique", categorie: "Peripherique", prix: 450, stock: 12, marque: "Redragon", connexion: "USB" },
  { nom: "Casque audio",      categorie: "Peripherique", prix: 680, stock: 8,  marque: "Sony",     connexion: "Bluetooth" },
  { nom: "Webcam HD",         categorie: "Peripherique", prix: 390, stock: 0,  marque: "Logitech", connexion: "USB" },

  // ---------- Ordinateur : processeur, memoire, stockage ----------
  { nom: "PC portable 15 pouces", categorie: "Ordinateur", prix: 6490, stock: 10, processeur: "Intel Core i5", memoire: "16 Go", stockage: "512 Go SSD" },
  { nom: "PC portable 14 pouces", categorie: "Ordinateur", prix: 8990, stock: 5,  processeur: "Intel Core i7", memoire: "16 Go", stockage: "1 To SSD" },
  { nom: "PC de bureau",          categorie: "Ordinateur", prix: 5490, stock: 7,  processeur: "AMD Ryzen 5",   memoire: "8 Go",  stockage: "512 Go SSD" },
  { nom: "Mini PC",               categorie: "Ordinateur", prix: 3290, stock: 15, processeur: "Intel Core i3", memoire: "8 Go",  stockage: "256 Go SSD" },

  // ---------- Vetement : taille, couleur, matiere ----------
  { nom: "T-shirt coton",     categorie: "Vetement", prix: 149, stock: 50, taille: "M",  couleur: "Blanc", matiere: "Coton" },
  { nom: "Sweat a capuche",   categorie: "Vetement", prix: 299, stock: 25, taille: "L",  couleur: "Gris",  matiere: "Coton" },
  { nom: "Veste impermeable", categorie: "Vetement", prix: 549, stock: 14, taille: "XL", couleur: "Noir",  matiere: "Polyester" },
  { nom: "Jean slim",         categorie: "Vetement", prix: 349, stock: 30, taille: "M",  couleur: "Bleu",  matiere: "Denim" },

  // ---------- Livre : auteur, pages, editeur ----------
  { nom: "Le Petit Prince",            categorie: "Livre", prix: 65,  stock: 40, auteur: "Antoine de Saint-Exupery", pages: 96,  editeur: "Gallimard" },
  { nom: "Python pour tous",           categorie: "Livre", prix: 250, stock: 0,  auteur: "Charles Severance",        pages: 242, editeur: "Eyrolles" },
  { nom: "L'Alchimiste",               categorie: "Livre", prix: 120, stock: 22, auteur: "Paulo Coelho",             pages: 192, editeur: "J'ai lu" },
  { nom: "Les bases de donnees NoSQL", categorie: "Livre", prix: 380, stock: 9,  auteur: "Rudi Bruchez",             pages: 320, editeur: "Eyrolles" },

  // ---------- Alimentaire : poids, origine ----------
  { nom: "Cafe moulu 500g",     categorie: "Alimentaire", prix: 85,  stock: 60, poids: "500 g",  origine: "Bresil" },
  { nom: "The vert 250g",       categorie: "Alimentaire", prix: 55,  stock: 80, poids: "250 g",  origine: "Chine" },
  { nom: "Huile d'argan 250ml", categorie: "Alimentaire", prix: 180, stock: 20, poids: "250 ml", origine: "Maroc" },
  { nom: "Miel de thym 500g",   categorie: "Alimentaire", prix: 140, stock: 18, poids: "500 g",  origine: "Maroc" }
])

// Verification du chargement
db.produits.countDocuments()          // 20
db.produits.distinct("categorie")     // [ 'Alimentaire', 'Livre', 'Ordinateur', 'Peripherique', 'Vetement' ]
