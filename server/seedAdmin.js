const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

async function seedAdmin() {
  try {
    console.log('🚀 Creando cuenta de administrador...\n');
    
    // Intentar conectar a MongoDB
    try {
      await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/digital-store');
      console.log('✅ Conectado a MongoDB');

      // Verificar si el admin ya existe
      const existingAdmin = await User.findOne({ email: 'admin@digitalstore.com' });
      
      if (existingAdmin) {
        console.log('⚠️ La cuenta de administrador ya existe');
        console.log('📧 Email: admin@digitalstore.com');
        console.log('🔑 Contraseña: admin123');
        process.exit(0);
      }

      // Crear cuenta de administrador
      const adminUser = new User({
        name: 'Administrador',
        email: 'admin@digitalstore.com',
        password: 'admin123',
        role: 'admin'
      });

      await adminUser.save();
      console.log('✅ Cuenta de administrador creada exitosamente');
      console.log('\n🔑 Credenciales de administrador:');
      console.log('📧 Email: admin@digitalstore.com');
      console.log('🔑 Contraseña: admin123');
      console.log('\n💡 Usa estas credenciales para acceder al panel de administración');

    } catch (mongoError) {
      console.log('⚠️ No se pudo conectar a MongoDB');
      console.log('\n🔑 Credenciales de administrador (cuando conectes MongoDB):');
      console.log('📧 Email: admin@digitalstore.com');
      console.log('🔑 Contraseña: admin123');
      console.log('\n💡 Para conectar a MongoDB:');
      console.log('1. Instala MongoDB localmente o usa MongoDB Atlas');
      console.log('2. Configura MONGODB_URI en server/.env');
      console.log('3. Ejecuta: npm run seed-admin');
    }

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

// Ejecutar el script
seedAdmin();
