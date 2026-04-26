const cartModel = require('../models/cartModel');

const getCart = (req, res) => {
    const user_id = req.params.user_id;

    cartModel.getCart(user_id, (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
};

module.exports = { getCart };