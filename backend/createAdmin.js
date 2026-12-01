// createAdmin.js
// Script pour créer un compte admin local
const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();
const Personne = require('./models/Personne');

async function main() {
  const { MONGO_URI, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
  if (!MONGO_URI || !ADMIN_PASSWORD) {
    throw new Error('MONGO_URI and ADMIN_PASSWORD must be configured');
  }

  await mongoose.connect(MONGO_URI);
  const email = ADMIN_EMAIL || 'admin@example.com';
  const password = ADMIN_PASSWORD;
  const exists = await Personne.findOne({ email });
  if (exists) {
    console.log('Admin déjà existant');
    process.exit(0);
  }
  const admin = new Personne({
    nom: 'Admin',
    prenom: 'Super',
    email,
    password,
    telephone: '0600000000',
    role: 'admin',
    actif: true
  });
  await admin.save();
  console.log('Admin créé');
  process.exit(0);
}

main();
