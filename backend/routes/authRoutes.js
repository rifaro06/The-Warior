const express = require("express");
const router = express.Router();
const db = require("../config/db");

// REGISTER
router.post("/register", (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.json({ success: false, message: "Data tidak lengkap" });
    }

    const sql = "INSERT INTO users (nama, email, password) VALUES (?, ?, ?)";

    db.query(sql, [name, email, password], (err, result) => {
        if (err) {
            console.log(err);
            return res.json({ success: false, message: "Email sudah digunakan!" });
        }

        res.json({ success: true, message: "Register berhasil!" });
    });
});

// LOGIN
router.post("/login", (req, res) => {
    const { email, password } = req.body;

    const sql = "SELECT * FROM users WHERE email = ? AND password = ?";

    db.query(sql, [email, password], (err, result) => {
        if (err) return res.json({ success: false });

        if (result.length > 0) {
            res.json({
                success: true,
                user: result[0]
            });
        } else {
            res.json({
                success: false,
                message: "Email atau password salah"
            });
        }
    });
});

module.exports = router;