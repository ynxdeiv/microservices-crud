const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./orders.db", (err) => {
  if (err) {
    console.error("Erro ao conectar no banco", err.message);
  } else {
    console.log("Banco de pedidos conectado");
  }
});

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      product TEXT NOT NULL,
      quantity INTEGER NOT NULL
    )
  `);
});

module.exports = db;
