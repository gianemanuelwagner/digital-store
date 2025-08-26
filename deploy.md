# 🚀 Guía de Despliegue - Digital Store

## 📋 Pasos para subir a GitHub y desplegar en Render

### 1. Inicializar Git y subir a GitHub

```bash
# Inicializar repositorio Git
git init

# Agregar todos los archivos
git add .

# Hacer commit inicial
git commit -m "Initial commit: Digital Store e-commerce"

# Crear repositorio en GitHub (desde la web)
# Luego conectar el repositorio local
git remote add origin https://github.com/TU_USUARIO/digital-store.git

# Subir a GitHub
git branch -M main
git push -u origin main
```

### 2. Configurar Render

1. **Ir a [Render.com](https://render.com)**
2. **Crear cuenta o iniciar sesión**
3. **Conectar repositorio de GitHub**
4. **Crear nuevo Web Service**

### 3. Configuración del Web Service en Render

#### Configuración básica:
- **Name**: `digital-store-backend`
- **Environment**: `Node`
- **Region**: `Oregon (US West)`
- **Branch**: `main`
- **Root Directory**: `/` (dejar vacío)

#### Build & Deploy:
- **Build Command**: `npm run install-all && npm run build`
- **Start Command**: `npm start`

#### Environment Variables:
```
NODE_ENV=production
PORT=10000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/digital-store
JWT_SECRET=tu-super-secret-jwt-key-cambia-esto-en-produccion
STRIPE_SECRET_KEY=sk_test_tu_stripe_secret_key_aqui
STRIPE_PUBLISHABLE_KEY=pk_test_tu_stripe_publishable_key_aqui
```

### 4. Configurar Base de Datos MongoDB

#### Opción A: MongoDB Atlas (Recomendado)
1. Crear cuenta en [MongoDB Atlas](https://mongodb.com/atlas)
2. Crear cluster gratuito
3. Configurar red de acceso (0.0.0.0/0 para desarrollo)
4. Crear usuario de base de datos
5. Obtener URI de conexión
6. Actualizar `MONGODB_URI` en Render

#### Opción B: Base de datos en Render
1. En Render, crear nuevo servicio de tipo "MongoDB"
2. Usar la URI proporcionada por Render

### 5. Configurar Stripe (Opcional)

1. Crear cuenta en [Stripe](https://stripe.com)
2. Obtener claves de API desde el dashboard
3. Usar claves de test para desarrollo
4. Actualizar variables de entorno en Render

### 6. Poblar Base de Datos

Una vez desplegado, puedes poblar la base de datos:

```bash
# Conectar a tu servidor desplegado
curl -X POST https://tu-app.onrender.com/api/admin/seed
```

O usar las credenciales de administrador:
- **Email**: `admin@digitalstore.com`
- **Contraseña**: `admin123`

### 7. Verificar Despliegue

1. **Probar la aplicación**: Visitar la URL de Render
2. **Verificar endpoints**: 
   - `https://tu-app.onrender.com/api/products`
   - `https://tu-app.onrender.com/api/auth/login`
3. **Probar login de administrador**
4. **Verificar productos**

### 8. Configurar Dominio Personalizado (Opcional)

1. En Render, ir a Settings > Custom Domains
2. Agregar tu dominio
3. Configurar DNS según las instrucciones

## 🔧 Troubleshooting

### Problemas comunes:

1. **Error de build**: Verificar que todas las dependencias estén en package.json
2. **Error de conexión a MongoDB**: Verificar URI y configuración de red
3. **Error de puerto**: Verificar variable PORT en Render
4. **Error de CORS**: Verificar configuración de CORS en el servidor

### Logs útiles:
```bash
# Ver logs en Render
# Ir a tu servicio > Logs
```

## 📱 URLs importantes

- **Aplicación**: `https://tu-app.onrender.com`
- **API**: `https://tu-app.onrender.com/api`
- **Admin**: `https://tu-app.onrender.com/admin`

## 🎉 ¡Listo!

Tu aplicación Digital Store estará desplegada y funcionando en Render.

---

**Nota**: Recuerda cambiar las claves de JWT y Stripe por claves de producción cuando estés listo para lanzar.
