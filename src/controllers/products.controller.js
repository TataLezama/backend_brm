import Product from '../models/Product.js';

const getAllProducts = async (req, res) => {
  try {
    const products = await Product.findAll();
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener todos los productos' });
  }
};

const getProductById = async (id) => {
  try {
    const product = await Product.findByPk(id);
    return product;
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener el producto' });
  }
};

const createProduct = async (req, res) => {
  try {
    const { name, price, stock, batchNumber } = req.body;
    const product = await Product.create({
      name,
      price,
      stock,
      batchNumber,
    });
    res.status(201).json(product);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: 'Error al crear el producto' });
  }
};

const updateProduct = async (req, res) => {
  try {
    const product = await getProductById(req.params.id);

    if (!product)
      return res.status(404).json({ error: 'Producto no encontrado' });

    const { name, price, stock, batchNumber } = req.body;

    const productUpdate = {
      ...product,
      name,
      price,
      stock,
      batchNumber,
    }

    const productDB = await Product.update(productUpdate, {
      where: { id: req.params.id },
      returning: true,
    });

    res.status(200).json(productDB);
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar el producto' });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const product = await getProductById(req.params.id);

    if (!product)
      return res.status(404).json({ error: 'Producto no encontrado' });

    const productDB = await Product.destroy({
      where: { id: product.id },
      returning: true,
    });

    res.status(200).json(productDB);
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar el producto' });
  }
};

export { getAllProducts, createProduct, updateProduct, deleteProduct };