const Producto = require('../models/productos_model');

// Obtener todos los productos (con filtros)
exports.getProductos = async (req, res) => {
  try {
    const { 
      category, 
      search, 
      sort = 'newest', 
      limit = 20, 
      page = 1,
      offer,
      type 
    } = req.query;
    
    let query = {};
    
    // Filtros
    if (category && category !== 'Todos') {
      query.category = category;
    }
    
    if (search) {
      query.name = { $regex: search, $options: 'i' };
    }
    
    if (offer === 'true') {
      query.isOffer = true;
    }
    
    if (type) {
      query.type = type;
    }
    
    // Paginación
    const skip = (page - 1) * limit;
    
    // Ordenamiento (como en tu frontend)
    let sortOption = {};
    switch(sort) {
      case 'price_asc':
        sortOption.price = 1;
        break;
      case 'price_desc':
        sortOption.price = -1;
        break;
      case 'newest':
        sortOption.createdAt = -1;
        break;
      case 'rating':
        sortOption.rating = -1;
        break;
      default:
        sortOption.createdAt = -1;
    }
    
    const productos = await Producto.find(query)
      .sort(sortOption)
      .skip(skip)
      .limit(parseInt(limit))
      .select('-__v'); // Excluir campo __v
    
    const total = await Producto.countDocuments(query);
    
    // Transformar para frontend (agregar id numérico si es necesario)
    const productosFormateados = productos.map(producto => ({
      id: producto._id, // Mantener ObjectId o convertirlo
      ...producto._doc,
      _id: undefined // Ocultar _id original
    }));
    
    res.json({
      success: true,
      count: productos.length,
      total,
      pages: Math.ceil(total / limit),
      currentPage: parseInt(page),
      productos: productosFormateados
    });
    
  } catch (error) {
    console.error('Error al obtener productos:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error al obtener productos',
      error: error.message 
    });
  }
};

// Obtener producto por ID
exports.getProductoById = async (req, res) => {
  try {
    const producto = await Producto.findById(req.params.id);
    
    if (!producto) {
      return res.status(404).json({ 
        success: false, 
        message: 'Producto no encontrado' 
      });
    }
    
    // Formatear para frontend
    const productoFormateado = {
      id: producto._id,
      ...producto._doc,
      _id: undefined
    };
    
    res.json({ 
      success: true, 
      producto: productoFormateado 
    });
    
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Error al obtener producto',
      error: error.message 
    });
  }
};

// Crear producto
exports.createProducto = async (req, res) => {
  try {
    const producto = new Producto(req.body);
    await producto.save();
    
    res.status(201).json({ 
      success: true, 
      producto: {
        id: producto._id,
        ...producto._doc,
        _id: undefined
      }
    });
    
  } catch (error) {
    res.status(400).json({ 
      success: false, 
      message: 'Error al crear producto',
      error: error.message 
    });
  }
};

// Actualizar producto
exports.updateProducto = async (req, res) => {
  try {
    const producto = await Producto.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!producto) {
      return res.status(404).json({ 
        success: false, 
        message: 'Producto no encontrado' 
      });
    }
    
    res.json({ 
      success: true, 
      producto: {
        id: producto._id,
        ...producto._doc,
        _id: undefined
      }
    });
    
  } catch (error) {
    res.status(400).json({ 
      success: false, 
      message: 'Error al actualizar producto',
      error: error.message 
    });
  }
};

// Eliminar producto
exports.deleteProducto = async (req, res) => {
  try {
    const producto = await Producto.findByIdAndDelete(req.params.id);
    
    if (!producto) {
      return res.status(404).json({ 
        success: false, 
        message: 'Producto no encontrado' 
      });
    }
    
    res.json({ 
      success: true, 
      message: 'Producto eliminado correctamente' 
    });
    
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Error al eliminar producto',
      error: error.message 
    });
  }
};

// Búsqueda por categorías (para tu filtro)
exports.getProductosByCategory = async (req, res) => {
  try {
    const { category } = req.params;
    const productos = await Producto.find({ category });
    
    res.json({ 
      success: true, 
      productos: productos.map(p => ({
        id: p._id,
        ...p._doc,
        _id: undefined
      }))
    });
    
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Error al filtrar productos',
      error: error.message 
    });
  }
};

// Productos en oferta
exports.getOfertas = async (req, res) => {
  try {
    const productos = await Producto.find({ isOffer: true });
    
    res.json({ 
      success: true, 
      productos: productos.map(p => ({
        id: p._id,
        ...p._doc,
        _id: undefined
      }))
    });
    
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Error al obtener ofertas',
      error: error.message 
    });
  }
};