const express = require('express');
const app = express();
const cors = require('cors');
const bodyParser = require('body-parser');
const alunoRoutes = require('./Rotas/alunoRoutes');

app.use(cors());
app.use(bodyParser.json());
app.use(express.static('Public'));

app.use('/api/alunos', alunoRoutes);

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
