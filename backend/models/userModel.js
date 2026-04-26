const db = require('../config/db');

const getUsers = (callback) => {
    db.query('SELECT id, nama, email, role FROM users', callback);
};

const loginUser = (email, password, callback) => {
    db.query(
        'SELECT id, nama, email, role FROM users WHERE email = ? AND password = ?',
        [email, password],
        callback
    );
};

module.exports = { getUsers, loginUser };