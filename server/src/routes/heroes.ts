// server/src/routes/heroes.ts
import express from 'express';
import Hero from '../models/Hero';
import { auth, isAdmin } from '../middleware/auth';
import { upload } from '../utils/multer';
import { uploadToCloudinary, deleteFromCloudinary } from '../utils/cloudinary';
import fs from 'fs';

const router = express.Router();

// ... (les autres imports et routes restent inchangés)

// server/src/routes/heroes.ts
router.get('/', async (req, res) => {
  const { nom, alias, univers, tri } = req.query;
  const query: any = {};

  // Filtre par nom (recherche partielle et insensible à la casse)
  if (nom) {
    query.nom = { $regex: nom, $options: 'i' };
  }

  // Filtre par alias (recherche dans le tableau des alias)
  if (alias) {
    query.alias = { $in: [new RegExp(alias as string, 'i')] };
  }

  // Filtre par univers
  if (univers) {
    query.univers = univers;
  }

  // Tri des résultats
  let sortOption: any = { createdAt: -1 }; // Tri par défaut : date décroissante
  if (tri === 'alphabetique') {
    sortOption = { nom: 1 }; // Tri alphabétique ascendant
  } else if (tri === 'date-croissante') {
    sortOption = { createdAt: 1 }; // Tri par date ascendante
  }

  try {
    const heroes = await Hero.find(query).sort(sortOption);
    res.json(heroes);
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
});


// Créer un héros avec upload d'image
router.post('/', auth, isAdmin, upload.single('image'), async (req, res) => {
  try {
    let imageUrl = '';
    if (req.file) {
      imageUrl = await uploadToCloudinary(req.file.path);
      fs.unlinkSync(req.file.path); // Supprime le fichier local après upload
    }

    const { nom, univers, pouvoirs, description } = req.body;
    const hero = new Hero({
      nom,
      univers,
      pouvoirs: pouvoirs.split(','),
      description,
      imageUrl,
    });
    await hero.save();
    res.status(201).json(hero);
  } catch (err) {
    res.status(400).json({ message: 'Erreur lors de la création' });
  }
});

// Mettre à jour un héros avec upload d'image
router.put('/:id', auth, isAdmin, upload.single('image'), async (req, res) => {
  const { id } = req.params;
  try {
    const hero = await Hero.findById(id);
    if (!hero) return res.status(404).json({ message: 'Héros non trouvé' });

    // Supprimer l'ancienne image si elle existe
    if (hero.imageUrl && req.file) {
      await deleteFromCloudinary(hero.imageUrl);
    }

    // Upload de la nouvelle image
    let imageUrl = hero.imageUrl;
    if (req.file) {
      imageUrl = await uploadToCloudinary(req.file.path);
      fs.unlinkSync(req.file.path);
    }

    // Mettre à jour les données
    const updatedHero = await Hero.findByIdAndUpdate(
      id,
      { ...req.body, pouvoirs: req.body.pouvoirs.split(','), imageUrl },
      { new: true }
    );
    res.json(updatedHero);
  } catch (err) {
    res.status(400).json({ message: 'Erreur lors de la mise à jour' });
  }
});

// Supprimer un héros et son image
router.delete('/:id', auth, isAdmin, async (req, res) => {
  const { id } = req.params;
  try {
    const hero = await Hero.findByIdAndDelete(id);
    if (!hero) return res.status(404).json({ message: 'Héros non trouvé' });

    // Supprimer l'image associée
    if (hero.imageUrl) {
      await deleteFromCloudinary(hero.imageUrl);
    }

    res.json({ message: 'Héros supprimé' });
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
});

export default router;
