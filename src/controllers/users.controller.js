import User from '../models/User.js';

const getUserById = async (id) => {
  try {
    const user = await User.findByPk(id);
    return user;
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener el usuario' });
  }
};

export { getUserById };