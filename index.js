const express = require("express");
const db = require("./database");
const app = express();

app.use(express.json());

// GET saludo
app.get("/saludo", (req, res) => {
  res.send("Hola desde el servidor con Express!");
});

// POST — crear usuario en la base de datos
app.post("/usuario", (req, res) => {
  const { nombre, edad } = req.body;

  if (!nombre || !edad) {
    return res.status(400).json({ error: "Faltan datos: nombre y edad" });
  }

  const sql = `INSERT INTO usuarios (nombre, edad) VALUES (?, ?)`;

  db.run(sql, [nombre, edad], function (err) {
    if (err) {
      return res.status(500).json({ error: "Error al insertar usuario" });
    }

    res.json({
      mensaje: "Usuario guardado correctamente",
      usuario: {
        id: this.lastID,
        nombre,
        edad
      }
    });
  });
});

// GET — obtener lista de usuarios
app.get("/usuarios", (req, res) => {
  db.all("SELECT * FROM usuarios", [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: "Error al consultar usuarios" });
    }

    res.json(rows);
  });
});

// GET — suma con parámetros
app.get("/suma/:num1/:num2", (req, res) => {
  const num1 = Number(req.params.num1);
  const num2 = Number(req.params.num2);

  if (isNaN(num1) || isNaN(num2)) {
    return res.status(400).json({ error: "Los parámetros deben ser números" });
  }

  res.json({
    num1,
    num2,
    resultado: num1 + num2
  });
});

// Servidor
app.listen(3000, () => {
  console.log("Servidor corriendo en http://localhost:3000");
});
