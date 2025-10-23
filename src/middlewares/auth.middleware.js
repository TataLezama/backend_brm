import jwt from 'jsonwebtoken';
import User from '../models/User.js';

export const authMiddleware = async (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'Token no proporcionado' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findByPk(decoded.id);

    if (!user) return res.status(401).json({ message: 'Usuario no encontrado' });

    req.user = user;
    next();
  } catch (err) {
    res.status(401).json({ message: 'Token inválido' });
  }
};

export const adminMiddleware = (req, res, next) => {
  if (!req.user)
    return res.status(401).json({ message: 'Usuario no autenticado' });

  if (req.user.role !== 'admin')
    return res.status(403).json({ message: 'Acceso solo para administradores' });

  next();
};
