const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config();

const sampleProducts = [
  {
    title: "Guía Completa de React 2024",
    description: "Aprende React desde cero hasta avanzado. Incluye hooks, context, routing, y mejores prácticas. Perfecto para desarrolladores que quieren dominar React.",
    price: 29.99,
    category: "ebook",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=300&fit=crop",
    downloadUrl: "https://example.com/react-guide.pdf",
    fileSize: "15.2 MB",
    author: "Carlos Rodríguez",
    tags: ["react", "javascript", "frontend", "web development"],
    featured: true,
    rating: 4.8,
    salesCount: 1250
  },
  {
    title: "Curso de Node.js y Express",
    description: "Desarrollo backend completo con Node.js, Express, MongoDB y JWT. Construye APIs RESTful profesionales.",
    price: 49.99,
    category: "course",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=300&fit=crop",
    downloadUrl: "https://example.com/nodejs-course.zip",
    fileSize: "2.1 GB",
    duration: "12 horas",
    author: "María González",
    tags: ["nodejs", "express", "mongodb", "backend", "api"],
    featured: true,
    rating: 4.9,
    salesCount: 890
  },
  {
    title: "Template WordPress Premium",
    description: "Template moderno y responsive para WordPress. Incluye múltiples layouts, SEO optimizado y soporte premium.",
    price: 19.99,
    category: "template",
    image: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=400&h=300&fit=crop",
    downloadUrl: "https://example.com/wordpress-template.zip",
    fileSize: "8.5 MB",
    author: "Ana Martínez",
    tags: ["wordpress", "template", "responsive", "seo"],
    featured: false,
    rating: 4.6,
    salesCount: 567
  },
  {
    title: "Licencia de Iconos Premium",
    description: "Pack de 1000+ iconos vectoriales en formato SVG y PNG. Perfecto para proyectos web y móviles.",
    price: 9.99,
    category: "license",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop",
    downloadUrl: "https://example.com/icons-pack.zip",
    fileSize: "45.2 MB",
    author: "Luis Fernández",
    tags: ["iconos", "svg", "vector", "diseño"],
    featured: false,
    rating: 4.7,
    salesCount: 2340
  },
  {
    title: "Ebook: JavaScript Avanzado",
    description: "Domina JavaScript moderno con ES6+, async/await, módulos y patrones de diseño avanzados.",
    price: 24.99,
    category: "ebook",
    image: "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=400&h=300&fit=crop",
    downloadUrl: "https://example.com/javascript-advanced.pdf",
    fileSize: "8.7 MB",
    author: "Pedro Sánchez",
    tags: ["javascript", "es6", "async", "patrones"],
    featured: true,
    rating: 4.8,
    salesCount: 1567
  },
  {
    title: "Curso de Python para Data Science",
    description: "Aprende Python, pandas, numpy, matplotlib y scikit-learn para análisis de datos y machine learning.",
    price: 39.99,
    category: "course",
    image: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=400&h=300&fit=crop",
    downloadUrl: "https://example.com/python-data-science.zip",
    fileSize: "3.2 GB",
    duration: "18 horas",
    author: "Sofia López",
    tags: ["python", "data science", "pandas", "machine learning"],
    featured: true,
    rating: 4.9,
    salesCount: 723
  },
  {
    title: "Template HTML5 Moderno",
    description: "Template HTML5 con CSS3 y JavaScript vanilla. Diseño moderno, responsive y optimizado para SEO.",
    price: 14.99,
    category: "template",
    image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=400&h=300&fit=crop",
    downloadUrl: "https://example.com/html5-template.zip",
    fileSize: "2.8 MB",
    author: "Roberto Díaz",
    tags: ["html5", "css3", "javascript", "responsive"],
    featured: false,
    rating: 4.5,
    salesCount: 445
  },
  {
    title: "Licencia de Fuentes Premium",
    description: "Colección de 50 fuentes premium para uso comercial. Incluye fuentes serif, sans-serif y display.",
    price: 12.99,
    category: "license",
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=300&fit=crop",
    downloadUrl: "https://example.com/premium-fonts.zip",
    fileSize: "12.3 MB",
    author: "Carmen Ruiz",
    tags: ["fuentes", "tipografía", "diseño", "comercial"],
    featured: false,
    rating: 4.6,
    salesCount: 892
  }
];

async function seedProducts() {
  try {
    console.log('🚀 Iniciando población de productos...\n');
    
    // Intentar conectar a MongoDB
    try {
      await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/digital-store');
      console.log('✅ Conectado a MongoDB');

      // Limpiar productos existentes
      await Product.deleteMany({});
      console.log('🗑️ Productos existentes eliminados');

      // Insertar productos de ejemplo
      const products = await Product.insertMany(sampleProducts);
      console.log(`✅ ${products.length} productos agregados exitosamente`);

      // Mostrar productos agregados
      console.log('\n📦 Productos agregados:');
      products.forEach(product => {
        console.log(`- ${product.title} ($${product.price})`);
      });

      console.log('\n🎉 ¡Base de datos poblada exitosamente!');
    } catch (mongoError) {
      console.log('⚠️ No se pudo conectar a MongoDB. Mostrando productos que se agregarían:');
      console.log('\n📦 Productos que se agregarían:');
      sampleProducts.forEach(product => {
        console.log(`- ${product.title} ($${product.price}) - ${product.category}`);
      });
      console.log('\n💡 Para conectar a MongoDB:');
      console.log('1. Instala MongoDB localmente o usa MongoDB Atlas');
      console.log('2. Configura MONGODB_URI en server/.env');
      console.log('3. Ejecuta: npm run seed');
    }

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

// Ejecutar el script
seedProducts();
