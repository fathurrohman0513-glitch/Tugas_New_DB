const Pool = require("pg").Pool;

const db = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

db.query("SELECT NOW()", (err, res) => {
  if (err) {
    console.error("Koneksi ke database gagal:", err);
  } else {
    console.log("Koneksi ke database berhasil:", res.rows[0]);
  }
});

db.query(
  `CREATE TABLE IF NOT EXISTS pods (
    id SERIAL PRIMARY KEY,
    jenis VARCHAR(100) NOT NULL,
    harga INT NOT NULL,
    stock INT
);`,
  (err, res) => {
    if (err) {
      console.error("Gagal membuat tabel pods:", err);
    } else {
      console.log("Tabel pods berhasil dibuat atau sudah ada.");
    }
  },
);

module.exports = db;
