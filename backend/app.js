require('dotenv').config();

const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');
const path = require('path');

const app = express();

// ================== MIDDLEWARE ==================
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// static folder
app.use(express.static(path.join(__dirname, 'public')));

// 🔥 static images FIX
app.use('/images', express.static(path.join(__dirname, 'public/assets/images')));
// ================== DB ==================
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'dbcofeshop'
});

db.connect(err => {
    if (err) {
        console.log("DB ERROR:", err);
    } else {
        console.log("DB CONNECTED");
    }
});

// ================== RESPONSE HELPER ==================
const sendResponse = (res, status, success, message, data = null) => {
    res.status(status).json({ success, message, data });
};

// ================== AUTH ==================
app.post('/api/auth/register', (req, res) => {

    const { nama, email, password } = req.body;

    if (!nama || !email || !password) {
        return sendResponse(res, 400, false, "Semua field wajib diisi");
    }

    if (password.length < 6) {
        return sendResponse(res, 400, false, "Password minimal 6 karakter");
    }

    db.query("SELECT * FROM users WHERE email = ?", [email], (err, result) => {

        if (err) return sendResponse(res, 500, false, "Database error");

        if (result.length > 0) {
            return sendResponse(res, 400, false, "Email sudah terdaftar");
        }

        db.query(
            "INSERT INTO users (nama, email, password, role) VALUES (?, ?, ?, 'user')",
            [nama, email, password],
            (err) => {
                if (err) return sendResponse(res, 500, false, "Gagal register");

                sendResponse(res, 201, true, "Register berhasil");
            }
        );
    });
});

app.post('/api/auth/login', (req, res) => {

    const { email, password } = req.body;

    if (!email || !password) {
        return sendResponse(res, 400, false, "Email & password wajib diisi");
    }

    db.query(
        "SELECT * FROM users WHERE email = ? AND password = ?",
        [email, password],
        (err, result) => {

            if (err) return sendResponse(res, 500, false, "Database error");

            if (result.length === 0) {
                return sendResponse(res, 401, false, "Email atau password salah");
            }

            const user = result[0];

            sendResponse(res, 200, true, "Login berhasil", {
                id: user.id,
                nama: user.nama,
                email: user.email,
                role: user.role
            });
        }
    );
});

// ================== PRODUCTS ==================
app.get('/api/products', (req, res) => {

    db.query("SELECT * FROM products", (err, result) => {

        if (err) return sendResponse(res, 500, false, "Gagal ambil produk");

        sendResponse(res, 200, true, "Data produk", result);
    });
});

app.put('/api/products/:id', (req, res) => {

    const { id } = req.params;
    const { name, price, description } = req.body;

    db.query(
        "UPDATE products SET nama=?, harga=?, deskripsi=? WHERE id=?",
        [name, price, description, id],
        (err) => {
            if (err) return sendResponse(res, 500, false, "Gagal update");

            sendResponse(res, 200, true, "Produk diupdate");
        }
    );
});

app.delete('/api/products/:id', (req, res) => {

    const { id } = req.params;

    db.query("DELETE FROM products WHERE id = ?", [id], (err) => {

        if (err) return sendResponse(res, 500, false, "Gagal hapus");

        sendResponse(res, 200, true, "Produk dihapus");
    });
});

// ================== ORDERS ==================
app.post('/api/orders', (req, res) => {

    const { user_id, total } = req.body;

    if (!user_id || !total) {
        return sendResponse(res, 400, false, "Data tidak lengkap");
    }

    db.query(
        "INSERT INTO orders (user_id, total, status) VALUES (?, ?, 'pending')",
        [user_id, total],
        (err) => {

            if (err) {
                console.log("ERROR ORDER:", err);
                return sendResponse(res, 500, false, err.sqlMessage);
            }

            sendResponse(res, 200, true, "Order berhasil");
        }
    );
});

app.get('/api/orders', (req, res) => {

    db.query(`
        SELECT 
            o.id,
            u.nama AS nama_pelanggan,
            o.total,
            o.status,
            o.created_at
        FROM orders o
        JOIN users u ON o.user_id = u.id
        ORDER BY o.id DESC
    `, (err, result) => {

        if (err) return sendResponse(res, 500, false, "Gagal ambil orders");

        sendResponse(res, 200, true, "Data orders", result);
    });
});

app.put('/api/orders/:id', (req, res) => {

    const { id } = req.params;
    const { status } = req.body;

    db.query(
        "UPDATE orders SET status = ? WHERE id = ?",
        [status, id],
        (err) => {

            if (err) return sendResponse(res, 500, false, "Gagal update status");

            sendResponse(res, 200, true, "Status updated");
        }
    );
});

// ================== DASHBOARD ==================
app.get('/api/dashboard/stats', (req, res) => {

    const stats = {};

    db.query("SELECT COUNT(*) AS total FROM products", (err, result) => {
        if (err) return sendResponse(res, 500, false, "Error");

        stats.totalProducts = result[0].total;

        db.query("SELECT COUNT(*) AS total FROM orders", (err, result) => {
            if (err) return sendResponse(res, 500, false, "Error");

            stats.totalOrders = result[0].total;

            db.query("SELECT SUM(total) AS total FROM orders", (err, result) => {
                if (err) return sendResponse(res, 500, false, "Error");

                stats.totalRevenue = result[0].total || 0;

                res.json({
                    success: true,
                    ...stats
                });
            });
        });
    });
});

// ================== RUN ==================
app.listen(3000, () => {
    console.log("Server jalan di http://localhost:3000");
});