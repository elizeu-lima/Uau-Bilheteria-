// src/jobs/limpezaReservas.js
const cron = require('node-cron');
const { Pedido, Setor } = require('../models');
const { Op } = require('sequelize');

const iniciarLimpeza = () => {
  // Roda a cada 1 minuto
  cron.schedule('* * * * *', async () => {
    console.log('Verificando reservas expiradas...');
    
    const agora = new Date();

    try {
      // Busca pedidos pendentes que passaram do tempo
      const pedidosExpirados = await Pedido.findAll({
        where: {
          status: 'pendente',
          expira_em: { [Op.lt]: agora }
        }
      });

      for (let pedido of pedidosExpirados) {
        // 1. Marcar como expirado
        pedido.status = 'expirado';
        await pedido.save();
        
        // 2. Aqui você poderia disparar um log ou evento
        console.log(`Pedido ${pedido.id} expirou e os itens foram liberados.`);
      }
    } catch (error) {
      console.error('Erro na limpeza de reservas:', error);
    }
  });
};

module.exports = iniciarLimpeza;