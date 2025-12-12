// src/server.ts
import express from "express";
import path from "path";
import fs from "fs";
import bodyParser from "body-parser";

// ---------- EJERCICIO 2 ----------
// Enumeraciones de géneros y países de películas
enum Genre {
  Accion = "Acción",
  Comedia = "Comedia",
  Drama = "Drama",
  CienciaFiccion = "Ciencia ficción",
  Terror = "Terror"
}

enum Country {
  VZLA = "Venezuela",
  UK = "Reino Unido",
  Francia = "Francia",
  Japon = "Japón",
  Mexico = "México"
}

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));

const PUBLIC_DIR = path.join(__dirname, "..", "public");
app.use("/static", express.static(PUBLIC_DIR));

// ---------- EJERCICIO 1 ----------
// Vista 1: formulario
app.get("/", (req, res) => {
  res.sendFile(path.join(PUBLIC_DIR, "form.html"));
});

// Guardar animal enviado
let lastSubmittedAnimal: string | null = null;
app.post("/submit-animal", (req, res) => {
  const animal = (req.body.animal || "").trim();
  lastSubmittedAnimal = animal || null;
  res.redirect("/show");
});

// Vista 2: mostrar animal
app.get("/show", (req, res) => {
  const templatePath = path.join(PUBLIC_DIR, "show.html");
  let html = fs.readFileSync(templatePath, "utf-8");
  const display = lastSubmittedAnimal ? lastSubmittedAnimal : "No se ha enviado ningún animal aún";
  html = html.replace("{{ANIMAL}}", escapeHtml(display));
  res.send(html);
});

// ---------- EJERCICIO 2 ----------
// Mostrar enums
app.get("/enums", (req, res) => {
  const templatePath = path.join(PUBLIC_DIR, "enums.html");
  let html = fs.readFileSync(templatePath, "utf-8");

  const genreList = Object.values(Genre).map(g => `<li>${g}</li>`).join("");
  const countryList = Object.values(Country).map(c => `<li>${c}</li>`).join("");

  html = html.replace("{{GENRE_LIST}}", genreList);
  html = html.replace("{{COUNTRY_LIST}}", countryList);

  res.send(html);
});

// Helper para escapar texto y evitar inyecciones
function escapeHtml(str: string) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor en http://localhost:${PORT}`);
});
