import express from "express";
import mysql from "mysql2";
import path from "path";
import { fileURLToPath } from "url";

// En ES Modules no existe __dirname, así que se reconstruye
const __dirname = path.dirname(fileURLToPath(import.meta.url));

const app = express();

app.use(express.json());
app.use(express.static(__dirname));

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "1019988694",
  database: "login_db",
});

db.connect((err) => {
  if (err) return console.error("Error de conexión:", err);
  console.log("Conectado a MySQL");
});


app.post("/login", (req, res) => {
  const { username, password } = req.body;
  db.query(
    "SELECT * FROM usuarios WHERE username = ? AND password = ?",
    [username, password],
    (err, results) => {
      if (err) return res.status(500).json({ ok: false });
      if (results.length > 0) return res.status(200).json({ ok: true });
      res.status(401).json({ ok: false });
    },
  );
});

app.listen(3000, () => console.log("Servidor en http://localhost:3000"));
