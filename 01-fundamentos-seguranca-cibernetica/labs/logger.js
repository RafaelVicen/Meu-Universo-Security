const fs = require('fs');
const users = ['rafael', 'admin', 'guest', 'dev_user'];
const actions = ['LOGIN_SUCCESS', 'FAILED_LOGIN', 'ADMIN_ACCESS', 'FILE_READ'];

function generateLog() {
    const timestamp = new Date().toISOString();
    const user = users[Math.floor(Math.random() * users.length)];
    const action = actions[Math.floor(Math.random() * actions.length)];
    const logEntry = `[${timestamp}] USER: ${user} | ACTION: ${action}\n`;

    fs.appendFileSync('access.log', logEntry);
    console.log('Log gerado:', logEntry.trim());
}

console.log('🚀 Gerador de logs iniciado... (CTRL+C para parar)');
setInterval(generateLog, 2000);
