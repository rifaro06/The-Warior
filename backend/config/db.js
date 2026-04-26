const mysql = require('mysql2');
require('dotenv').config(); // Pastikan library dotenv sudah terinstall (npm install dotenv)

// 1. Konfigurasi Pool
// Menggunakan variabel dari .env agar lebih aman, jika tidak ada pakai default
const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'dbcofeshop',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    enableKeepAlive: true,
    keepAliveInitialDelay: 0
});

// 2. Tes Koneksi Awal
// Ini akan langsung memberitahu kamu jika MySQL mati atau DB tidak ditemukan
pool.getConnection((err, connection) => {
    if (err) {
        if (err.code === 'PROTOCOL_CONNECTION_LOST') {
            console.error('❌ Database connection was closed.');
        }
        if (err.code === 'ER_CON_COUNT_ERROR') {
            console.error('❌ Database has too many connections.');
        }
        if (err.code === 'ECONNREFUSED') {
            console.error('❌ Database connection was refused (Cek XAMPP!).');
        }
        if (err.code === 'ER_BAD_DB_ERROR') {
            console.error('❌ Database tidak ditemukan (Cek Nama DB!).');
        }
        console.error('Detail Error:', err.message);
    } else {
        console.log('✅ DB CONNECTED (MariaDB)');
        connection.release(); // Sangat penting: lepaskan koneksi kembali ke pool
    }
});

// 3. Ekspor dengan dukungan Promise
// Ini supaya kamu bisa pakai: await db.execute(...) di controller
const db = pool.promise();

module.exports = db;