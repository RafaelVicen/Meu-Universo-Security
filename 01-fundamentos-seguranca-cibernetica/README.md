#  Lab: Simulador de Logs & Auditoria de Segurança

Este diretório contém ferramentas desenvolvidas em **Node.js** para aplicar os conceitos de **Monitoramento** e **Auditoria** do Módulo 1 do Certificado do Google.

##  Projetos & Labs

### 1. Auditor de Logs Simples (Node.js)
- **Onde:** `01-fundamentos-seguranca-cibernetica/labs/`
- **O que faz:** Simula a geração de logs de sistema e realiza auditoria automática em busca de falhas de login e acessos administrativos não autorizados.

---

## 📝 Descrição das Ferramentas

### 1. Gerador de Logs (`logger.js`)
Este script atua como um sistema em produção (servidor ou aplicação) que gera eventos contínuos. Ele utiliza o módulo `fs` do Node.js para escrever no arquivo `access.log`.
- **Eventos Gerados:** `LOGIN_SUCCESS`, `FAILED_LOGIN`, `ADMIN_ACCESS`, `FILE_READ`.
- **Frequência:** Gera um novo log a cada 2000ms (2 segundos).

### 2. Auditor de Segurança (`auditor.js`)
Este script simula o trabalho de um **Analista de Segurança**. Ele realiza uma varredura (parsing) no arquivo de log em busca de **Indicadores de Comprometimento (IoC)**.
- **Palavras-chave Monitoradas:** `FAILED_LOGIN` (possível ataque de força bruta) e `ADMIN_ACCESS` (monitoramento de privilégios elevados).
- **Saída:** Alertas em tempo real no terminal sempre que uma ameaça é detectada.

---

## 🚀 Como Executar (Git Bash / Windows)

### Passo 1: Iniciar o Monitoramento (Gerador)
Abra um terminal e execute:
```bash
node logger.js