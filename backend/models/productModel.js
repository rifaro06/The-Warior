const db = require('../config/db');

const getProducts = (callback) => {
    db.query(`
        SELECT products.*, categories.nama as kategori
        FROM products
        LEFT JOIN categories ON categories.id = products.category_id
    `, callback);
};

module.exports = { getProducts };