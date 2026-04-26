const userModel = require('../models/userModel');

const getAllUsers = (req, res) => {
    userModel.getUsers((err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
};

const login = (req, res) => {
    const { email, password } = req.body;

    userModel.loginUser(email, password, (err, results) => {
        if (err) return res.status(500).json(err);
        if (results.length === 0) {
            return res.status(401).json({ message: 'Login gagal' });
        }
        res.json(results[0]);
    });
};

module.exports = { getAllUsers, login };