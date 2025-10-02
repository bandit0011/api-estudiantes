const express = require("express");
const app = express();
const PORT = 3000;

// Middleware para interpretar JSON
app.use(express.json());

// Base de datos simulada (array en memoria)
let estudiantes = [
  { id: 1, nombre: "Ana", edad: 20 },
  { id: 2, nombre: "Luis", edad: 22 }
];

// Rutas CRUD

// 1. GET → Listar estudiantes
app.get("/estudiantes", (req, res) => {
  res.json(estudiantes);
});

// 2. POST → Crear estudiante
app.post("/estudiantes", (req, res) => {
  const nuevo = {
    id: estudiantes.length + 1,
    nombre: req.body.nombre,
    edad: req.body.edad
  };
  estudiantes.push(nuevo);
  res.status(201).json(nuevo);
});

// 3. PUT → Actualizar estudiante por ID
app.put("/estudiantes/:id", (req, res) => {
  const { id } = req.params;
  const estudiante = estudiantes.find(e => e.id == id);

  if (!estudiante) {
    return res.status(404).json({ error: "Estudiante no encontrado" });
  }

  estudiante.nombre = req.body.nombre || estudiante.nombre;
  estudiante.edad = req.body.edad || estudiante.edad;

  res.json(estudiante);
});

// 4. DELETE → Eliminar estudiante por ID
app.delete("/estudiantes/:id", (req, res) => {
  const { id } = req.params;
  estudiantes = estudiantes.filter(e => e.id != id);
  res.json({ mensaje: "Estudiante eliminado" });
});

// Servidor escuchando
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
