const pool = require('../config/db');

// Função para receber e salvar um novo log
const receberLog = async (req, res) => {
    // Extraímos os dados que virão no corpo (body) da requisição
    const { ip_origem, nivel_severidade, mensagem } = req.body;

    // Validação básica de entrada
    if (!ip_origem || !nivel_severidade || !mensagem) {
        return res.status(400).json({ 
            erro: 'Campos obrigatórios ausentes. Informe ip_origem, nivel_severidade e mensagem.' 
        });
    }

    try {
        // Query SQL para inserir no Postgres
        // O uso de $1, $2, $3 (parâmetros) protege o banco contra ataques de SQL Injection
        const query = `
            INSERT INTO logs_entrada (ip_origem, nivel_severidade, mensagem) 
            VALUES ($1, $2, $3) RETURNING *;
        `;
        const values = [ip_origem, nivel_severidade, mensagem];

        // Executa a query
        const resultado = await pool.query(query, values);

        // Retorna sucesso e o log que acabou de ser salvo
        return res.status(201).json({
            sucesso: true,
            mensagem: 'Log registrado com sucesso!',
            dados: resultado.rows[0]
        });

    } catch (erro) {
        console.error('[Controller] Erro ao salvar log:', erro);
        return res.status(500).json({ erro: 'Erro interno no servidor ao processar o log.' });
    }
};

module.exports = { receberLog };

// Função para o navegador buscar os logs no banco
const listarLogs = async (req, res) => {
    try {
        const query = 'SELECT * FROM logs_entrada ORDER BY data_registro DESC;';
        const resultado = await pool.query(query);
        return res.status(200).json(resultado.rows);
    } catch (erro) {
        console.error('[Controller] Erro ao buscar logs:', erro);
        return res.status(500).json({ erro: 'Erro interno ao buscar logs.' });
    }
};

// Atualize a exportação no final do arquivo para incluir a nova função:
module.exports = { receberLog, listarLogs };