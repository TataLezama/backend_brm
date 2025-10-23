import Product from '../models/Product.js';

const findProductById = async (id) => {
  try {
    const product = await Product.findByPk(id);
    return product;
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener el producto' });
  }
};

const getAllProducts = async (req, res) => {
  try {
    const products = await Product.findAll();

    res.status(200).json(products);

  } catch (error) {
    res.status(500).json({ error: 'Error al obtener todos los productos' });
  }
};

const getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await findProductById(id);

    if ( !product )
        return res.status(404).json({ error: 'El producto no existe' });
    
    res.status(200).json(product);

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
    if ( error.parent?.code === '23505' ) {
      return res.status(400).json({ error: 'El batchNumber ya está registrado' });
    } else {
      res.status(500).json({ error: 'Error al crear el producto' });
    }
  }
};

const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await findProductById(id);

    if (!product)
      return res.status(404).json({ error: 'El producto no existe' });

    const { name, price, stock, batchNumber } = req.body;

    const productUpdate = {
      ...product,
      name,
      price,
      stock,
      batchNumber,
    }

    const productDB = await Product.update(productUpdate, {
      where: { id: id },
      returning: true,
    });

    res.status(200).json(productDB);
  } catch (error) {
    if(error.parent?.code === '23505') {
      return res.status(400).json({ error: 'El batchNumber ya está registrado' });
    } else {
      res.status(500).json({ error: 'Error al actualizar el producto' });
    }
  }
};

const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await findProductById(id);

    if (!product)
      return res.status(404).json({ error: 'El producto no existe' });

    const productDB = await Product.destroy({
      where: { id: product.id },
      returning: true,
    });

    res.status(200).json(productDB);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: 'Error al eliminar el producto' });
  }
};

export { getAllProducts, getProductById, createProduct, updateProduct, deleteProduct };