const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const Favorite = require('../models/Favorite');
const { client } = require('../config/redis');
const cache = require('../middleware/cacheMiddleware');

router.post('/add', protect, async (req, res) => {
  const { pokemonId, name, types, image } = req.body;

  try {
    const favoriteExists = await Favorite.findOne({
        user: req.user._id,
        pokemonId: pokemonId
    });

    if (favoriteExists) {
        return res.status(400).json({ message: 'Pokemon already in favorites' });
    }

    const favorite = await Favorite.create({
      user: req.user._id,
      pokemonId,
      name,
      types,
      image
    });

    const cacheKey = `cache:/api/favorites/list:${req.user._id}`;
    await client.del(cacheKey);

    res.status(201).json(favorite);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.delete('/remove/:pokemonId', protect, async (req, res) => {
  try {
    const favorite = await Favorite.findOneAndDelete({
        user: req.user._id,
        pokemonId: req.params.pokemonId
    });

    if (favorite) {
      const cacheKey = `cache:/api/favorites/list:${req.user._id}`;
      await client.del(cacheKey);

      res.json({ message: 'Pokemon removed from favorites' });
    } else {
      res.status(404).json({ message: 'Favorite not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/list', protect, cache(3600), async (req, res) => {
  try {
    const favorites = await Favorite.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(favorites);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
