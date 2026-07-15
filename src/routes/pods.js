const express = require("express");
const router = express.Router();
const db = require("../lib/db");

const podsData = [];

// GET /users
router.get("/", async (req, res) => {
  const { jenis, harga, stock } = req.query;
  const data = await db.query("SELECT * FROM pods");
  res.json(data.rows);
});

//post in router
router.post("/", async (req, res) => {
  console.log("Menerima request POST /pods dengan body:", req.body);

  //creaate user in database
  const { jenis, harga, stock } = req.body;

  //validate if email already exists in database
  const podsExists = await db.query("SELECT * FROM pods WHERE jenis = $1", [
    jenis,
  ]);
  if (podsExists.rows.length > 0) {
    return res.status(400).json({ error: "Jenis ini sudah digunakan" });
  }

  const createPods = await db.query(
    "INSERT INTO pods (jenis, harga, stock) VALUES ($1, $2, $3) RETURNING *",
    [jenis, harga, stock],
  );
  res.status(201).json(createPods.rows[0]);
});

//delete
router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  console.log("Menerima request DELETE /pods by id:", req.params.id);
  const hapusPods = await db.query(
    "DELETE FROM pods WHERE id = $1 RETURNING *",
    [id],
  );
  const podsId = parseInt(req.params.id);
  const podsIndex = podsData.findIndex((pods) => pods.id === podsId);
  if (hapusPods === -1) {
    return res.status(404).json({ error: " Jenis pods ini tidak ditemukan " });
  }
  podsData.splice(podsIndex, 1);
  res.status(204).send();
});

//update
router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const { jenis, harga, stock } = req.body;
  console.log("Menerima request UPDATE /pods by id:", "data baru", req.body);

  const updatePods = await db.query(
    "UPDATE pods SET jenis = $1, harga = $2, stock = $3 WHERE id = $4 RETURNING *",
    [jenis, harga, stock, id],
  );
  if (updatePods.rows.length === 0) {
    return res.status(404).json({ error: "Jenis tidak bisa terupdate" });
  }
  res.json({ Pesan: "Jenis terupdate", pods_terupdate: updatePods.rows[0] });
});

module.exports = router;
