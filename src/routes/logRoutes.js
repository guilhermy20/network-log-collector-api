const express = require('express');
const router = express.Router();
const { receberLog, listarLogs } = require('../controllers/logController');

// Rota POST (para receber logs do PowerShell/Rede)
router.post('/', receberLog);

// Rota GET (para o navegador listar os logs)
router.get('/', listarLogs);

module.exports = router;