const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

const dataFile = path.join(__dirname, '../Dados/alunos.json');

const lerAlunos = () => {
    if (!fs.existsSync(dataFile)) fs.writeFileSync(dataFile, '[]');
    return JSON.parse(fs.readFileSync(dataFile));
};

const salvarAlunos = (dados) => {
    fs.writeFileSync(dataFile, JSON.stringify(dados, null, 2));
};

router.get('/', (req, res) => {
    const alunos = lerAlunos();
    res.json(alunos);
});

router.post('/', (req, res) => {
    const alunos = lerAlunos();
    const novoAluno = req.body;
    alunos.push(novoAluno);
    salvarAlunos(alunos);
    res.status(201).json({ mensagem: 'Aluno cadastrado com sucesso!' });
});

router.put('/:matricula', (req, res) => {
    const { matricula } = req.params;
    const alunos = lerAlunos();
    const index = alunos.findIndex(a => a.matricula === matricula);

    if (index !== -1) {
        alunos[index] = req.body;
        salvarAlunos(alunos);
        res.json({ mensagem: 'Aluno atualizado com sucesso!' });
    } else {
        res.status(404).json({ mensagem: 'Aluno não encontrado.' });
    }
});

router.delete('/:matricula', (req, res) => {
    const { matricula } = req.params;
    let alunos = lerAlunos();
    alunos = alunos.filter(a => a.matricula !== matricula);
    salvarAlunos(alunos);
    res.json({ mensagem: 'Aluno removido com sucesso!' });
});

module.exports = router;
