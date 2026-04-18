// Middleware de validación para productos y mensajes

const validateProduct = (req, res, next) => {
    const { nombre, categoria, marca, precio, stock } = req.body;
    
    if (!nombre || nombre.trim() === '') {
        return res.status(400).json({ message: 'El nombre es requerido' });
    }
    if (!categoria || categoria.trim() === '') {
        return res.status(400).json({ message: 'La categoría es requerida' });
    }
    if (!marca || marca.trim() === '') {
        return res.status(400).json({ message: 'La marca es requerida' });
    }
    if (!precio || precio <= 0) {
        return res.status(400).json({ message: 'El precio debe ser mayor a 0' });
    }
    if (!stock || stock < 0) {
        return res.status(400).json({ message: 'El stock no puede ser negativo' });
    }
    
    next();
};

const validateMessage = (req, res, next) => {
    const { nombre, correo, asunto, mensaje } = req.body;
    
    if (!nombre || nombre.trim() === '') {
        return res.status(400).json({ message: 'El nombre es requerido' });
    }
    if (!correo || !correo.includes('@')) {
        return res.status(400).json({ message: 'Correo electrónico válido es requerido' });
    }
    if (!asunto || asunto.trim() === '') {
        return res.status(400).json({ message: 'El asunto es requerido' });
    }
    if (!mensaje || mensaje.trim() === '') {
        return res.status(400).json({ message: 'El mensaje es requerido' });
    }
    
    next();
};

module.exports = { validateProduct, validateMessage };