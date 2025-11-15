const express = require('express');
const router = express.Router();
const User = require('../models/userModel');

/**
 * @swagger
 * /usuarios:
 *   get:
 *     summary: Obtiene todos los usuarios
 *     description: Devuelve una lista con todos los usuarios registrados en la base de datos.
 *     responses:
 *       200:
 *         description: Lista de usuarios obtenida exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 count:
 *                   type: number
 *                   example: 5
 *                 users:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       _id:
 *                         type: string
 *                         example: 64f8a1b2c3d4e5f6789a0b1c
 *                       nombre:
 *                         type: string
 *                         example: Juan
 *                       lastName:
 *                         type: string
 *                         example: Pérez
 *                       createdAt:
 *                         type: string
 *                         format: date-time
 *                         example: 2024-01-15T10:30:00.000Z
 *       500:
 *         description: Error interno del servidor
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: Error al obtener los usuarios
 */
// GET /usuarios
router.get('/usuarios', async (req, res) => {
  try {
    console.log('Obteniendo todos los usuarios...');
    
    const users = await User.find({}).sort({ createdAt: -1 }); // Ordenar por fecha de creación descendente
    
    res.json({
      success: true,
      count: users.length,
      users
    });
  } catch (err) {
    console.error('Error al obtener usuarios:', err);
    res.status(500).json({ error: 'Error al obtener los usuarios' });
  }
});

/**
 * @swagger
 * /buscar-usuario:
 *   get:
 *     summary: Busca un usuario por su nombre
 *     description: Devuelve la información del usuario si existe.
 *     parameters:
 *       - in: query
 *         name: nombre
 *         required: true
 *         description: Nombre del usuario a buscar
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Resultado de la búsqueda
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 found:
 *                   type: boolean
 *                   example: true
 *                 user:
 *                   type: object
 *                   properties:
 *                     nombre:
 *                       type: string
 *                       example: Juan
 *                     lastName:
 *                       type: string
 *                       example: Pérez
 *                     createdAt:
 *                       type: string
 *                       format: date-time
 *                       example: 2024-01-15T10:30:00.000Z
 */
// GET /buscar-usuario?nombre=Juan
router.get('/buscar-usuario', async (req, res) => {
  const { nombre } = req.query;

  console.log('Buscando usuario con nombre:', nombre);

  if (!nombre) {
    return res.status(400).json({ error: 'Debes proporcionar un nombre' });
  }

  try {
    const user = await User.findOne({ nombre: new RegExp(`^${nombre}$`, 'i') });
    if (user) {
      res.json({ found: true, user });
    } else {
      res.json({ found: false, message: 'Usuario no encontrado' });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al buscar el usuario' });
  }
});

module.exports = router;