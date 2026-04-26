const db = require('../config/db');

// 1. Ambil Statistik untuk Dashboard
exports.getDashboardStats = async (req, res) => {
    try {
        // Menggunakan nama kolom 'total_duit' agar konsisten
        const [prod] = await db.query("SELECT COUNT(*) as total FROM products");
        const [ord] = await db.query("SELECT COUNT(*) as total FROM orders");
        const [rev] = await db.query("SELECT SUM(total) as total_duit FROM orders");
        
        const [recent] = await db.query(`
            SELECT orders.id, users.nama as customer_nama, orders.total 
            FROM orders 
            JOIN users ON orders.user_id = users.id 
            ORDER BY orders.id DESC LIMIT 5
        `);

        res.json({
            success: true,
            totalProducts: prod[0].total || 0,
            totalOrders: ord[0].total || 0,
            totalRevenue: rev[0].total_duit || 0,
            recentOrders: recent
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// 2. Ambil Semua Produk
exports.getAllProducts = async (req, res) => {
    try {
        // Mengambil semua kolom termasuk category_id dan image_url untuk keperluan filter di frontend
        const [products] = await db.query("SELECT * FROM products ORDER BY id DESC");
        res.json({ success: true, data: products });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// 3. Tambah Produk (LENGKAP dengan Category & Image)
exports.addProduct = async (req, res) => {
    try {
        // Menggunakan 'nama' sesuai request kamu
        // Sertakan category_id dan image_url supaya tampilan di Home tetap bagus
        const { nama, harga, deskripsi, category_id, image_url } = req.body; 
        
        const sql = "INSERT INTO products (nama, harga, deskripsi, category_id, image_url) VALUES (?, ?, ?, ?, ?)";
        await db.query(sql, [nama, harga, deskripsi, category_id, image_url]);
        
        res.json({ success: true, message: "Produk berhasil ditambah" });
    } catch (error) {
        console.error("Database Error:", error.message);
        res.status(500).json({ success: false, message: error.message });
    }
};

// 4. Update Produk (Tambahan agar lengkap)
exports.updateProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const { nama, harga, deskripsi, category_id, image_url } = req.body;
        
        const sql = "UPDATE products SET nama=?, harga=?, deskripsi=?, category_id=?, image_url=? WHERE id=?";
        await db.query(sql, [nama, harga, deskripsi, category_id, image_url, id]);
        
        res.json({ success: true, message: "Produk berhasil diperbarui" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// 5. Hapus Produk
exports.deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;
        await db.query("DELETE FROM products WHERE id = ?", [id]);
        res.json({ success: true, message: "Produk berhasil dihapus" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};