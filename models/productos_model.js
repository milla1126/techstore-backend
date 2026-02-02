const mongoose = require('mongoose');

const variantSchema = new mongoose.Schema({
  type: { // Ej: 'color', 'size', 'model'
    type: String,
    required: true,
    trim: true
  },
  options: [{ // Ej: ['rojo', 'azul', 'verde']
    type: String,
    required: true
  }],
  priceAdjustment: { // Ajuste de precio por variante
    type: Number,
    default: 0
  }
});

const productoSchema = new mongoose.Schema({
  // Campos principales (iguales al frontend)
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  category: {
    type: String,
    required: true,
    index: true // Para búsquedas rápidas
  },
  
  // Imágenes
  image: {
    type: String,
    default: 'https://images.unsplash.com/photo-1550091589-ebf69173c03?w=508&q=80'
  },
  images: [{
    type: String
  }],
  
  // Inventario y disponibilidad
  stock: {
    type: Number,
    required: true,
    min: 0,
    default: 0
  },
  isAvailable: {
    type: Boolean,
    default: true
  },
  
  // Categorías especiales
  isOffer: {
    type: Boolean,
    default: false
  },
  isNew: {
    type: Boolean,
    default: false
  },
  type: { // 'costo' para paquetes, 'individual' para productos simples
    type: String,
    enum: ['individual', 'costo', 'subscription'],
    default: 'individual'
  },
  isSubscription: {
    type: Boolean,
    default: false
  },
  
  // Variantes (MUY IMPORTANTE para tu frontend)
  variants: [variantSchema],
  
  // Especies/Tags
  species: [{
    type: String
  }],
  tags: [{
    type: String
  }],
  
  // Rating y reviews
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  reviews: [{
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario' },
    rating: Number,
    comment: String,
    createdAt: { type: Date, default: Date.now }
  }],
  
  // Metadatos
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Actualizar fecha de modificación
productoSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Producto', productoSchema);