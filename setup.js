const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Configurando Digital Store...\n');

// Check if Node.js is installed
try {
  const nodeVersion = execSync('node --version', { encoding: 'utf8' });
  console.log(`✅ Node.js ${nodeVersion.trim()} detectado`);
} catch (error) {
  console.error('❌ Node.js no está instalado. Por favor instala Node.js v14 o superior.');
  process.exit(1);
}

// Install root dependencies
console.log('\n📦 Instalando dependencias del proyecto principal...');
try {
  execSync('npm install', { stdio: 'inherit' });
  console.log('✅ Dependencias del proyecto principal instaladas');
} catch (error) {
  console.error('❌ Error instalando dependencias del proyecto principal');
  process.exit(1);
}

// Install server dependencies
console.log('\n📦 Instalando dependencias del servidor...');
try {
  execSync('cd server && npm install', { stdio: 'inherit' });
  console.log('✅ Dependencias del servidor instaladas');
} catch (error) {
  console.error('❌ Error instalando dependencias del servidor');
  process.exit(1);
}

// Install client dependencies
console.log('\n📦 Instalando dependencias del cliente...');
try {
  execSync('cd client && npm install', { stdio: 'inherit' });
  console.log('✅ Dependencias del cliente instaladas');
} catch (error) {
  console.error('❌ Error instalando dependencias del cliente');
  process.exit(1);
}

// Create .env file if it doesn't exist
const envPath = path.join(__dirname, 'server', '.env');
const envExamplePath = path.join(__dirname, 'server', 'env.example');

if (!fs.existsSync(envPath) && fs.existsSync(envExamplePath)) {
  console.log('\n📝 Creando archivo de configuración .env...');
  try {
    fs.copyFileSync(envExamplePath, envPath);
    console.log('✅ Archivo .env creado');
    console.log('⚠️  Recuerda configurar las variables de entorno en server/.env');
  } catch (error) {
    console.error('❌ Error creando archivo .env');
  }
}

console.log('\n🎉 ¡Configuración completada!');
console.log('\n📋 Próximos pasos:');
console.log('1. Configura MongoDB (local o Atlas)');
console.log('2. Edita server/.env con tus configuraciones');
console.log('3. Configura Stripe para pagos (opcional)');
console.log('4. Ejecuta "npm run dev" para iniciar la aplicación');
console.log('\n🌐 La aplicación estará disponible en:');
console.log('   - Frontend: http://localhost:3000');
console.log('   - Backend: http://localhost:5000');
console.log('\n📚 Consulta el README.md para más información');
