const sqlite3 = require("sqlite3").verbose();

// Abrir / crear base de datos
const db = new sqlite3.Database("./mi_base.db", (err) => {
  if (err) {
    console.error("Error al conectar con la base:", err.message);
  } else {
    console.log("Base de datos conectada correctamente.");
  }
});

// Crear tabla si no existe
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS usuarios (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL,
      edad INTEGER NOT NULL
    )
  `);
});

module.exports = db;
