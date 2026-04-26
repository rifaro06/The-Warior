const router = require("express").Router();
const c = require("../controllers/productController");
const { verifyToken, isAdmin } = require("../middleware/authMiddleware");

// --- PUBLIC ROUTES (Bisa diakses pelanggan tanpa login) ---
// Untuk menampilkan menu di home.html
router.get("/products", c.getAllProducts); 

// --- ADMIN ROUTES (Wajib Login & Harus Admin) ---
// Untuk statistik di dashboard.html
router.get("/admin/stats", verifyToken, isAdmin, c.getDashboardStats);

// Untuk manajemen produk di products.html
router.post("/products", verifyToken, isAdmin, c.addProduct);
router.put("/products/:id", verifyToken, isAdmin, c.updateProduct);
router.delete("/products/:id", verifyToken, isAdmin, c.deleteProduct);

module.exports = router;