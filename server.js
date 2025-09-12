const express = require("express");
const path = require("path");
const alunoRoutes = require("./Rotas/alunoRoutes");
const logger = require("./Middleware/logger"); // se renomear

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(logger); // se renomear
app.use(express.static(path.join(__dirname, "Public")));
app.use("/api/alunos", alunoRoutes);

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});