const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const productsRoutes = require('./routes/products');
const messagesRoutes = require('./routes/messages');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/products', productsRoutes);
app.use('/api/messages', messagesRoutes);

// Ruta de prueba
app.get('/', (req, res) => {
    res.json({ message: 'API de Videojuegos funcionando 🎮' });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});