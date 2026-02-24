const cron = require('node-cron');
const pagamentoService = require('../services/pagamento.service');

function iniciarJobs() {
    // Gerar pagamentos mensais - dia 1 de cada mês às 00:05
    cron.schedule('5 0 1 * *', async () => {
        console.log('⏰ [CRON] Gerando pagamentos mensais...');
        try {
            const result = await pagamentoService.gerarPagamentosMensais();
            console.log(`✅ [CRON] ${result.criados} pagamentos gerados para ${result.mes}`);
        } catch (error) {
            console.error('❌ [CRON] Erro ao gerar pagamentos:', error);
        }
    });

    // Marcar pagamentos atrasados - todo dia 11 às 00:10
    cron.schedule('10 0 11 * *', async () => {
        console.log('⏰ [CRON] Verificando pagamentos atrasados...');
        try {
            const result = await pagamentoService.marcarAtrasados();
            console.log(`✅ [CRON] ${result.atualizados} pagamentos marcados como atrasados`);
        } catch (error) {
            console.error('❌ [CRON] Erro ao marcar atrasados:', error);
        }
    });

    console.log('📅 Jobs agendados: geração mensal (dia 1) e check de atraso (dia 11)');
}

module.exports = { iniciarJobs };
