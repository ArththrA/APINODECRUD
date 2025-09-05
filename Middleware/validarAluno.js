module.exports = (req, res, next) => {
    const { nome, cpf, telefone, email, matricula } = req.body;
    if (!nome || !cpf || !telefone || !email || !matricula) {
        return res.status(400).json({ mensagem: 'Campos obrigatórios faltando.' });
    }
    next();
};
