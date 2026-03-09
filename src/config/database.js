const mongoose = require('mongoose');

// Conecta ao MongoDB usando a URI do .env
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB conectado com sucesso');
  } catch (error) {
    console.error('Erro ao conectar ao MongoDB:', error.message);
    process.exit(1); // Encerra a aplicação se não conseguir conectar
  }
};

module.exports = connectDB;
