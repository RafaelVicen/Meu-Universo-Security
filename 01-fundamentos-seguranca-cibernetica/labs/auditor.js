const fs = require('fs');
const LOG_FILE = 'access.log';
const CRITICAL_KEYWORDS = ['FAILED_LOGIN', 'ADMIN_ACCESS'];

function runAudit() {
    if (!fs.existsSync(LOG_FILE)) {
        console.log(" Arquivo de log não encontrado. Execute o logger.js primeiro.");
        return;
    }

    console.log(' Iniciando Auditoria de Segurança...');
    const data = fs.readFileSync(LOG_FILE, 'utf8');
    const lines = data.split('\n');
    let alerts = 0;

    lines.forEach(line => {
        CRITICAL_KEYWORDS.forEach(keyword => {
            if (line.includes(keyword)) {
                console.log(`⚠️ ALERTA: ${line}`);
                alerts++;
            }
        });
    });
    console.log(`\n✅ Auditoria finalizada. ${alerts} eventos suspeitos encontrados.`);
}
runAudit();
