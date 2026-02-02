const express = require('express');
const router = express.Router();
const productosController = require('../controller/productosController');
const validarToken = require('../middleware/validarToken');

// Rutas públicas
router.get('/', productosController.getProductos);
router.get('/:id', productosController.getProductoById);
router.get('/categoria/:category', productosController.getProductosByCategory);
router.get('/ofertas/todas', productosController.getOfertas);

// Rutas protegidas (admin)
router.post('/', validarToken, productosController.createProducto);
router.put('/:id', validarToken, productosController.updateProducto);
router.delete('/:id', validarToken, productosController.deleteProducto);

module.exports = router;