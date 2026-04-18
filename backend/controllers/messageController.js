const db = require('../config/db');

const saveMessage = async (req, res) => {
    try {
        const { nombre, correo, asunto, mensaje } = req.body;
        
        const [result] = await db.query(
            'INSERT INTO messages (nombre, correo, asunto, mensaje) VALUES (?, ?, ?, ?)',
            [nombre, correo, asunto, mensaje]
        );
        
        res.status(201).json({ id: result.insertId, message: 'Mensaje enviado correctamente' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { saveMessage };