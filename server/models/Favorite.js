const mongoose = require('mongoose');

const FavoriteSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  pokemonId: {
    type: Number,
    required: true
  },
  name: {
    type: String,
    required: true
  },
  types: [{
    type: String
  }],
  image: {
    type: String,
    required: true
  }
}, { timestamps: true });
FavoriteSchema.index({ user: 1, pokemonId: 1 }, { unique: true });

module.exports = mongoose.model('Favorite', FavoriteSchema);
