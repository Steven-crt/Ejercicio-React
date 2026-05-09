const mongoose = require('mongoose');
const { db } = require('../config');

const url = `mongodb://${db.host}:${db.port}/${db.database}`;

const connection = mongoose.connect(url)
    .then(() => {
        console.log('¡Conexión exitosa a MongoDB!');
    })
    .catch((err) => {
        console.error('Error de conexión:', err.message);
    });

module.exports = connection;