import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import jwt from 'jsonwebtoken';

import User from '../models/User.js';

dotenv.config();

const register = async (req, res) => {
  try {
    const { email, name, password } = req.body;
    const user = await User.create({
      email,
      name,
      password: bcrypt.hashSync(password, +process.env.BYCRYPT_ROUNDS),
    });
    
    const token = jwt.sign({ id: user.id, name: user.name, role: user.role }, process.env.JWT_SECRET);

    res.status(201).json({ token });

  } catch (error) {
    console.log(error);
    res.status(500).json({ error: 'Error al registrar el usuario' });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ where: { email } });

    if (!user) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }

    const passwordDB = await user.getDataValue('password');
    const passwordMatch = bcrypt.compareSync(password, passwordDB);

    if (!passwordMatch) {
      return res.status(401).json({ error: 'Contraseña incorrecta' });
    }

    const token = jwt.sign({ id: user.id, name: user.name, role: user.role }, process.env.JWT_SECRET);

    res.status(200).json({ token });

  } catch (error) {
    res.status(500).json({ error: 'Error al ingresar al usuario' });
  }
};

export { register, login };