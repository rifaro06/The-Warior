const db = require('../config/db');

// ================== LOGIN ==================
exports.prosesLogin = async (req, res) => {
    const { email, password } = req.body;
    
    try {
        // Menggunakan await untuk mengambil data user
        const [rows] = await db.execute(
            'SELECT id, nama, email, role FROM users WHERE email = ? AND password = ?',
            [email, password]
        );

        if (rows.length > 0) {
            const user = rows[0];
            // Kirim data user lengkap termasuk role-nya
            res.status(200).json({ 
                success: true, 
                message: "Login Berhasil", 
                user: {
                    id: user.id,
                    nama: user.nama,
                    email: user.email,
                    role: user.role
                } 
            });
        } else {
            res.status(401).json({ success: false, message: "Email atau Password salah" });
        }
    } catch (error) {
        console.error("Login Error:", error);
        res.status(500).json({ success: false, message: "Terjadi kesalahan pada server" });
    }
};

// ================== REGISTER ==================
exports.prosesRegister = async (req, res) => {
    
    const { nama, email, password } = req.body;
    const role = 'user'; 

    if (!nama || !email || !password) {
        return res.status(400).json({ success: false, message: "Semua kolom harus diisi" });
    }

    try {
        // Cek apakah email sudah terdaftar
        const [existingUser] = await db.execute('SELECT email FROM users WHERE email = ?', [email]);
        if (existingUser.length > 0) {
            return res.status(400).json({ success: false, message: "Email sudah digunakan" });
        }

        // Simpan user baru
        await db.execute(
            'INSERT INTO users (nama, email, password, role) VALUES (?, ?, ?, ?)',
            [nama, email, password, role]
        );

        res.status(201).json({ success: true, message: "Berhasil Daftar! Silakan Login." });
    } catch (error) {
        console.error("Register Error:", error);
        res.status(500).json({ success: false, message: "Server error saat mendaftar" });
    }
};