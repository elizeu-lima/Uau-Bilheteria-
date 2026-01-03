require('dotenv').config();

const app = require('./src/app');
const iniciarLimpeza = require('./src/jobs/limpezaReservas');

const PORT = process.env.PORT || 3001;

iniciarLimpeza();

app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando na porta ${PORT}`);
});

