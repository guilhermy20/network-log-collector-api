const express = require('express');
const cors = require('cors');

const logRoutes = require('./src/routes/logRoutes');
const app = express();
const PORT = 3000;

// --- Middlewares Essenciais ---
// Permite que outras aplicações acessem nossa API
app.use(cors());
app.use(express.json()); 
// --- Rotas ---
// Rota de Health Check (Teste de Saúde da API)
app.get('/api/status', (req, res) => {
    res.json({ 
        status: 'Online',
        message: 'API de Coleta de Logs operando com sucesso!' 
    });
});

app.use('/api/logs', logRoutes);
// --- Inicialização do Servidor ---
app.listen(PORT, () => {
    console.log(`[Servidor] Ativo e escutando na porta ${PORT}`);
    console.log(`[Dica] Acesse: http://localhost:${PORT}/api/status`);
});