const db = require('../config/db');

// 1. Ambil Semua Pesanan (Untuk Halaman Pesanan Masuk)
exports.getAllOrders = async (req, res) => {
    try {
        const [orders] = await db.query(`
            SELECT orders.id, users.nama as customer_name, orders.total, orders.created_at 
            FROM orders 
            JOIN users ON orders.user_id = users.id 
            ORDER BY orders.id DESC
        `);
        res.json({ success: true, data: orders });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// 2. Simpan Pesanan Baru (Dari Fitur Checkout)
exports.createOrder = async (req, res) => {
    try {
        const { user_id, total, items } = req.body;
        
        const [result] = await db.query("INSERT INTO orders (user_id, total) VALUES (?, ?)", [user_id, total]);
        const orderId = result.insertId;

        for (let item of items) {
            await db.query(
                "INSERT INTO order_items (order_id, product_id, qty, price) VALUES (?, ?, ?, ?)", 
                [orderId, item.id, item.qty, item.price] // Pastikan ini item.qty sesuai kiriman frontend
            );
        }

        res.json({ success: true, message: "Pesanan berhasil dibuat", orderId });
    } catch (error) {
        console.error("Gagal Checkout:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};
// 3. Hapus Pesanan
exports.deleteOrder = async (req, res) => {
    try {
        const { id } = req.params;
        // Hapus detailnya dulu (Foreign Key)
        await db.query("DELETE FROM order_items WHERE order_id = ?", [id]);
        // Hapus pesanan utamanya
        const [result] = await db.query("DELETE FROM orders WHERE id = ?", [id]);

        if (result.affectedRows > 0) {
            res.json({ success: true, message: "Pesanan berhasil dihapus" });
        } else {
            res.status(404).json({ success: false, message: "Pesanan tidak ditemukan" });
        }
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Ambil rincian item dalam satu pesanan
exports.getOrderDetail = async (req, res) => {
    try {
        const { id } = req.params;
        // Saya ubah 'quantity' menjadi 'qty' di bawah ini
        const [items] = await db.query(`
            SELECT products.nama, order_items.qty, order_items.price 
            FROM order_items 
            JOIN products ON order_items.product_id = products.id 
            WHERE order_items.order_id = ?`, [id]);
        
        res.json({ success: true, data: items });
    } catch (error) {
        console.error("Error Detail Backend:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};