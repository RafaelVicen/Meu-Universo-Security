### 🔍 Auditoria Nativa (Linux/Git Bash)
Além do script Node.js, podemos realizar auditorias rápidas usando comandos nativos:

```bash
# Buscar E-mails (PII) no log
grep -E "[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}" access.log

# Monitorar falhas em tempo real
tail -f access.log | grep "FAILED_LOGIN"