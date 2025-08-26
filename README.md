# 🛒 Digital Store - E-commerce de Productos Digitales

Una plataforma completa de e-commerce para la venta de productos digitales como ebooks, cursos, templates y licencias.

## 🚀 Características

- **Autenticación completa**: Login, registro y gestión de perfiles
- **Panel de administración**: Gestión de productos, usuarios y órdenes
- **Carrito de compras**: Funcionalidad completa de carrito
- **Pagos con Stripe**: Integración para procesamiento de pagos
- **Productos digitales**: Ebooks, cursos, templates y licencias
- **Diseño responsive**: Optimizado para móviles y desktop
- **Modo offline**: Funciona sin conexión a base de datos

## 🛠️ Tecnologías

### Frontend
- **React 18** - Framework principal
- **React Router** - Navegación
- **Tailwind CSS** - Estilos
- **Axios** - Cliente HTTP
- **React Hot Toast** - Notificaciones
- **Lucide React** - Iconos

### Backend
- **Node.js** - Runtime
- **Express.js** - Framework web
- **MongoDB** - Base de datos
- **Mongoose** - ODM
- **JWT** - Autenticación
- **bcryptjs** - Encriptación
- **Stripe** - Pagos
- **Multer** - Subida de archivos

## 📦 Instalación

### Prerrequisitos
- Node.js (v14 o superior)
- MongoDB (local o Atlas)
- Cuenta de Stripe (opcional)

### 1. Clonar el repositorio
```bash
git clone https://github.com/tu-usuario/digital-store.git
cd digital-store
```

### 2. Instalar dependencias
```bash
npm run install-all
```

### 3. Configurar variables de entorno
```bash
# Copiar archivo de ejemplo
cp server/env.example server/.env

# Editar server/.env con tus configuraciones
```

### 4. Configurar MongoDB
```bash
# Opción 1: MongoDB local
# Instalar MongoDB Community Edition

# Opción 2: MongoDB Atlas
# Crear cluster en MongoDB Atlas y obtener URI
```

### 5. Poblar base de datos (opcional)
```bash
cd server
npm run seed
npm run seed-admin
```

### 6. Iniciar aplicación
```bash
npm run dev
```

## 🔧 Configuración

### Variables de entorno (server/.env)
```env
# Server Configuration
PORT=5000
NODE_ENV=development

# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/digital-store

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# Stripe Configuration
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key_here
STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key_here
```

## 🚀 Despliegue

### Render (Recomendado)

1. **Conectar repositorio**
   - Ve a [Render](https://render.com)
   - Conecta tu repositorio de GitHub

2. **Configurar servicio web**
   - **Build Command**: `npm run install-all && npm run build`
   - **Start Command**: `npm start`
   - **Environment Variables**: Configura las variables de entorno

3. **Configurar base de datos**
   - Crea una base de datos MongoDB en Render
   - Actualiza `MONGODB_URI` en las variables de entorno

### Heroku
```bash
# Instalar Heroku CLI
heroku create tu-app-name
heroku config:set MONGODB_URI=tu-mongodb-uri
git push heroku main
```

### Vercel
```bash
# Instalar Vercel CLI
npm i -g vercel
vercel
```

## 📱 Uso

### Credenciales de administrador
- **Email**: `admin@digitalstore.com`
- **Contraseña**: `admin123`

### Funcionalidades principales
- **Productos**: Ver, buscar y filtrar productos
- **Carrito**: Agregar productos y gestionar carrito
- **Checkout**: Proceso de pago con Stripe
- **Perfil**: Gestionar información personal
- **Admin**: Panel de administración completo

## 📁 Estructura del proyecto

```
digital-store/
├── client/                 # Frontend React
│   ├── public/
│   ├── src/
│   │   ├── components/     # Componentes reutilizables
│   │   ├── contexts/       # Contextos de React
│   │   ├── pages/          # Páginas de la aplicación
│   │   │   └── admin/      # Páginas de administración
│   │   └── App.js
│   └── package.json
├── server/                 # Backend Node.js
│   ├── models/             # Modelos de MongoDB
│   ├── routes/             # Rutas de la API
│   ├── middleware/         # Middleware personalizado
│   ├── index.js
│   └── package.json
├── package.json
└── README.md
```

## 🔒 Seguridad

- Autenticación JWT
- Encriptación de contraseñas con bcrypt
- Validación de datos con express-validator
- CORS configurado
- Variables de entorno para datos sensibles

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para detalles.

## 🆘 Soporte

Si tienes problemas o preguntas:

1. Revisa la [documentación](docs/)
2. Busca en los [issues](https://github.com/tu-usuario/digital-store/issues)
3. Crea un nuevo issue

## 🎯 Roadmap

- [ ] Sistema de reseñas y calificaciones
- [ ] Notificaciones por email
- [ ] Dashboard de analytics
- [ ] Sistema de cupones
- [ ] Integración con más gateways de pago
- [ ] App móvil nativa

---

**Desarrollado con ❤️ por [Tu Nombre]**
