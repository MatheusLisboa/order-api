const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: [true, 'username é obrigatório'],
    unique: true,
    trim: true,
  },
  password: {
    type: String,
    required: [true, 'password é obrigatório'],
    minlength: [6, 'password deve ter pelo menos 6 caracteres'],
  },
});

// Antes de salvar, criptografa a senha automaticamente
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

// Método para comparar senha informada com a armazenada
userSchema.methods.comparePassword = function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
