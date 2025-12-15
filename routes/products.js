const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// GET /api/products - list products
router.get('/', async (req, res) => {
  try {
    const products = await Product.find().sort({ fechaCreacion: -1 });
    res.json(products);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/products/:id
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json(product);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// POST /api/products - create new product
router.post('/', async (req, res) => {
  try {
    const serialnumber = (req.body.serialnumber || '').trim();
    const brand = (req.body.brand || '').trim();
    const model = (req.body.model || '').trim();
    const price = Number(req.body.price ?? req.body.precio);
    const amount = Number.isFinite(Number(req.body.amount)) ? Number(req.body.amount) : 0;

    if (!serialnumber) {
      return res.status(400).json({ error: 'serialnumber is required' });
    }
    if (!Number.isFinite(price) || price < 0) {
      return res.status(400).json({ error: 'price must be a non-negative number' });
    }
    if (amount < 0 || !Number.isFinite(amount)) {
      return res.status(400).json({ error: 'amount must be non-negative' });
    }

    const stock = Number.isFinite(Number(req.body.stock)) ? Number(req.body.stock) : 0;
    if (stock < 0) {
      return res.status(400).json({ error: 'stock must be non-negative' });
    }

    const descuento = Number.isFinite(Number(req.body.descuento)) ? Number(req.body.descuento) : 0;
    if (descuento < 0 || descuento > 100) {
      return res.status(400).json({ error: 'descuento must be between 0 and 100' });
    }

    const categoria = (req.body.categoria || '').trim();
    const imagen = (req.body.imagen || '').trim();
    const descripcion = (req.body.descripcion || '').trim();

    const product = new Product({
      serialnumber,
      brand,
      model,
      amount,
      price,
    });

    const saved = await product.save();
    res.status(201).json(saved);
  } catch (err) {
    console.error('Error creating product:', err);
    res.status(400).json({ error: 'Invalid product data' });
  }
});

// PUT /api/products/:id - update product
router.put('/:id', async (req, res) => {
  try {
    const update = { ...req.body, fechaModificacion: new Date() };

    if (update.price === undefined && update.precio !== undefined) {
      update.price = update.precio;
    }
    if (update.price !== undefined) {
      const price = Number(update.price);
      if (!Number.isFinite(price) || price < 0) return res.status(400).json({ error: 'price must be non-negative' });
      update.price = price;
    }
    
    if (update.serialnumber !== undefined) update.serialnumber = String(update.serialnumber).trim();
    if (update.brand !== undefined) update.brand = String(update.brand).trim();
    if (update.model !== undefined) update.model = String(update.model).trim();

    const updated = await Product.findByIdAndUpdate(req.params.id, update, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ error: 'Product not found' });
    res.json(updated);
  } catch (err) {
    console.error('Product update error:', err);
    res.status(400).json({ error: 'Invalid update' });
  }
});

// DELETE /api/products/:id - delete product
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Product.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Product not found' });
    res.json({ success: true });
  } catch (err) {
    console.error('Product delete error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
