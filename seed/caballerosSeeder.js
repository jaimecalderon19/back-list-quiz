const User = require('../models/userModel');

const usuariosIniciales = [
  {
    nombre: 'Juan',
    lastName: 'Pérez'
  },
  {
    nombre: 'María',
    lastName: 'García'
  },
  {
    nombre: 'Carlos',
    lastName: 'Rodríguez'
  },
  {
    nombre: 'Ana',
    lastName: 'López'
  },
  {
    nombre: 'Pedro',
    lastName: 'Martínez'
  },
];

const seedUsers = async () => {
  try {
    const count = await User.countDocuments();

    if (count === 0) {
      await User.insertMany(usuariosIniciales);
      console.log('🌟 Usuarios iniciales insertados correctamente.');
    } else {
      console.log('⚠️ Ya existen usuarios en la base de datos, no se insertaron nuevos.');
    }
  } catch (error) {
    console.error('❌ Error al insertar los usuarios iniciales:', error.message);
  }
};

module.exports = seedUsers;