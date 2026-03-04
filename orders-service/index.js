const express = require("express");
const axios = require("axios");
const db = require("./db");

const app = express();
app.use(express.json());

app.post("/orders", async (req, res) => {
  const { user_id, product, quantity } = req.body;

  // Validar se o usuário existe no users-service
  try {
    const userResponse = await axios.get(
      `http://localhost:3000/users/${user_id}`,
    );

    if (!userResponse.data) {
      return res.status(404).json({ message: "Usuário não encontrado" });
    }
  } catch (error) {
    if (error.response && error.response.status === 404) {
      return res.status(404).json({ message: "Usuário não encontrado" });
    }
    return res
      .status(500)
      .json({ error: "Erro ao validar usuário", details: error.message });
  }

  // Criar o pedido
  db.run(
    `INSERT INTO orders (user_id, product, quantity) VALUES (?, ?, ?)`,
    [user_id, product, quantity],
    function (err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      res.status(201).json({
        id: this.lastID,
        user_id,
        product,
        quantity,
      });
    },
  );
});

app.get("/orders", (req, res) => {
  db.all(`SELECT * FROM orders`, [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json(rows);
  });
});

app.get("/orders/:id", (req, res) => {
  db.get(`SELECT * FROM orders WHERE id = ?`, [req.params.id], (err, row) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    if (!row) {
      return res.status(404).json({ message: "Pedido não encontrado" });
    }

    res.json(row);
  });
});

// Listar pedidos de um usuário específico
app.get("/users/:userId/orders", async (req, res) => {
  const { userId } = req.params;

  // Validar se o usuário existe
  try {
    await axios.get(`http://localhost:3000/users/${userId}`);
  } catch (error) {
    if (error.response && error.response.status === 404) {
      return res.status(404).json({ message: "Usuário não encontrado" });
    }
    return res.status(500).json({ error: "Erro ao validar usuário" });
  }

  // Buscar pedidos do usuário
  db.all(`SELECT * FROM orders WHERE user_id = ?`, [userId], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json(rows);
  });
});

app.delete("/orders/:id", (req, res) => {
  db.run(`DELETE FROM orders WHERE id = ?`, [req.params.id], function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    if (this.changes === 0) {
      return res.status(404).json({ message: "Pedido não encontrado" });
    }

    res.json({ message: "Pedido deletado" });
  });
});

app.listen(3001, () => {
  console.log("server rodando na porta 3001");
});
