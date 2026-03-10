# Network Log Collector API 🌐

API desenvolvida para centralização e análise de logs de ativos de rede, utilizando Node.js e PostgreSQL. O projeto simula a função de um servidor de Syslog estruturado.

## 🚀 Funcionalidades
- **Ingestão de Logs:** Recebe eventos via requisições POST.
- **Persistência:** Armazenamento estruturado no PostgreSQL para histórico e auditoria.
- **Análise:** Endpoint GET para consulta e visualização dos eventos registrados.

## 🛠️ Tecnologias
- **Backend:** Node.js com Express
- **Banco de Dados:** PostgreSQL (Persistência Relacional)
- **Segurança:** Variáveis de ambiente com `dotenv` e proteção de rotas.

## 📈 Teste Prático (PowerShell)
Para simular um log de rede no Windows, use o comando:
```powershell
$dados = @{ ip_origem="192.168.1.50"; nivel_severidade="WARNING"; mensagem="Falha de login SSH" } | ConvertTo-Json
Invoke-RestMethod -Uri "http://localhost:3000/api/logs" -Method Post -Body $dados -ContentType "application/json"
