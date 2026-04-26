const db = require('../config/db'); // Mengambil koneksi database

exports.getStats = async (req, res) => {
    try {
        // 1. Menghitung JUMLAH JENIS PRODUK (Menu Kopi)
        // Pakai COUNT agar hasilnya 5 (sesuai menu kamu), bukan 12
        const [productRows] = await db.query("SELECT COUNT(*) as total FROM products");
        const totalProducts = productRows[0].total;

        // 2. Menghitung JUMLAH PESANAN
        const [orderRows] = await db.query("SELECT COUNT(*) as total FROM orders");
        const totalOrders = orderRows[0].total;

        // 3. Menghitung TOTAL PENDAPATAN
        const [revenueRows] = await db.query("SELECT SUM(price) as total FROM orders");
        const totalRevenue = revenueRows[0].total || 0;

        // 4. Mengambil 5 PESANAN TERAKHIR untuk tabel
        const [recentOrders] = await db.query(
            "SELECT id, name as customer_nama, price as total FROM orders ORDER BY id DESC LIMIT 5"
        );

        // Mengirim data ke Frontend
        res.json({
            success: true,
            totalProducts,
            totalOrders,
            totalRevenue,
            recentOrders
        });
    } catch (error) {
        console.error("Error Dashboard:", error);
        res.status(500).json({
            success: false,
            message: "Gagal mengambil data statistik"
        });
    }
};