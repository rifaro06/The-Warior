const db = require('../config/db');

const getCart = (user_id, callback) => {
    db.query(`
        SELECT carts.*, products.nama, products.harga
        FROM carts
        JOIN products ON products.id = carts.product_id
        WHERE carts.user_id = ?
    `, [user_id], callback);
};

module.exports = { getCart };