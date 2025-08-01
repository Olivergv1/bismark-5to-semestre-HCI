# 🎵 Weeksound

Una aplicación web de recomendación musical que sugiere géneros basados en el día de la semana y tu estado de ánimo actual.

## 🚀 Características

- **Sistema de recomendaciones inteligente**: Combina el día de la semana con tu estado de ánimo
- **Reproductor musical integrado**: Reproduce música local por géneros
- **Autenticación segura**: Sistema de registro y login con contraseñas encriptadas
- **Encuestas personalizadas**: Captura preferencias musicales y estado emocional
- **Integración externa**: Enlaces a Spotify y YouTube
- **Síntesis de voz**: Lee las recomendaciones en voz alta

## 🛠️ Tecnologías

### Backend

- **Node.js** con Express.js
- **PostgreSQL** como base de datos
- **bcrypt** para encriptación de contraseñas
- **CORS** para manejo de orígenes cruzados

### Frontend

- **HTML5, CSS3, JavaScript** vanilla
- **Web Audio API** para reproducción
- **Speech Synthesis API** para texto a voz
- **LocalStorage** para persistencia del cliente

## 📋 Prerrequisitos

- Node.js (v14 o superior)
- PostgreSQL (v12 o superior)
- NPM o Yarn

## 🔧 Instalación

1. **Clonar el repositorio**

   ```bash
   git clone https://github.com/triunix/weeksound.git
   cd weeksound
   ```

2. **Instalar dependencias**

   ```bash
   npm install
   ```

3. **Configurar variables de entorno**

   ```bash
   cp .env.example .env
   # Editar .env con tus configuraciones
   ```

4. **Configurar la base de datos**

   ```bash
   # Crear la base de datos
   createdb weeksound

   # Ejecutar el schema
   psql -U tu_usuario -d weeksound -f database/schema.sql
   ```

5. **Iniciar el servidor**

   ```bash
   npm run dev  # Para desarrollo
   # o
   npm start    # Para producción
   ```

6. **Acceder a la aplicación**
   ```
   http://localhost:3000
   ```

## 📁 Estructura del Proyecto

```
weeksound/
├── backend/
│   ├── server.js           # Servidor principal
│   ├── db.js              # Configuración de base de datos
│   └── routes/            # Rutas de la API
├── frontend/              # Interfaz de usuario
│   ├── *.html            # Páginas web
│   ├── scripts/          # JavaScript del cliente
│   └── static/           # CSS e imágenes
├── database/
│   └── schema.sql        # Esquema de la base de datos
├── musica/               # Biblioteca musical por géneros
└── .env.example         # Plantilla de variables de entorno
```

## 🎯 Uso

1. **Registro/Login**: Crea una cuenta o inicia sesión
2. **Encuesta**: Completa tu perfil musical y estado de ánimo
3. **Disfruta**: Recibe recomendaciones personalizadas
4. **Explora**: Usa el reproductor o visita plataformas externas

## 🎵 Géneros por Día

- **Domingo**: Acústica
- **Lunes**: Electrónica
- **Martes**: Rock
- **Miércoles**: Pop
- **Jueves**: Reggaeton
- **Viernes**: Baladas
- **Sábado**: Vallenato

## 🔒 Seguridad

- Contraseñas encriptadas con bcrypt
- Validación de entrada en cliente y servidor
- Consultas SQL parametrizadas
- Configuración CORS específica

## 📊 API Endpoints

### Autenticación

- `POST /api/auth/registro` - Registro de usuario
- `POST /api/auth/login` - Inicio de sesión

### Encuestas

- `POST /api/encuesta/responder` - Enviar respuesta
- `GET /api/encuesta/historial/:id` - Obtener historial

### Música

- `GET /api/canciones/:genero` - Lista de canciones

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📝 Licencia

Este proyecto está bajo la Licencia ISC. Ver `LICENSE` para más detalles.

## 👥 Autor

**Triunix** - [GitHub](https://github.com/triunix)

## 🙏 Agradecimientos

- Inspirado en la conexión entre música y emociones
- Comunidad de desarrolladores open source
- Plataformas musicales como Spotify y YouTube

---

⭐ ¡No olvides dar una estrella si te gustó el proyecto!
