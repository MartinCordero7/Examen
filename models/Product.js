const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  serialnumber: {
    type: String,
    required: true,
    trim: true
  },
  brand: {
    type: String,
    default: '',
    trim: true
  },
  model: {
    type: String,
    default: '',
    trim: true
  },
  amount: {
    type: Number,
    default: 0
  },

  price: {
    type: Boolean,
    default: 0
  }
});

// Add virtual `id` field so API consumers can rely on `product.id` (maps to MongoDB _id)
productSchema.virtual('id').get(function() {
  return this._id ? this._id.toString() : undefined;
});

// Ensure virtuals are included when converting documents to JSON or Objects
productSchema.set('toJSON', {
  virtuals: true,
  versionKey: false
});

productSchema.set('toObject', {
  virtuals: true,
  versionKey: false
});

module.exports = mongoose.model('VinylRecords', productSchema);
