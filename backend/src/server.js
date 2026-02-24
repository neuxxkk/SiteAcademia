const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const dotenv = require('dotenv');

dotenv.config();

const authRoutes = require('./routes/auth.routes');
const modalidadeRoutes = require('./routes/modalidades.routes');
const professorRoutes = require('./routes/professores.routes');
const turmaRoutes = require('./routes/turmas.routes');
const matriculaRoutes = require('./routes/matriculas.routes');
const pagamentoRoutes = require('./routes/pagamentos.routes');
const alunoRoutes = require('./routes/alunos.routes');
const dashboardRoutes = require('./routes/dashboard.routes');

const app = express();

// Security
app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));

// Rate limiting global
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 min
  max: 100
});
app.use(limiter);

// Body parsing
app.use(express.json());

// Routes
app.use('/auth', authRoutes);
app.use('/modalidades', modalidadeRoutes);
app.use('/professores', professorRoutes);
app.use('/turmas', turmaRoutes);
app.use('/matriculas', matriculaRoutes);
app.use('/pagamentos', pagamentoRoutes);
app.use('/alunos', alunoRoutes);
app.use('/dashboard', dashboardRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Error handler global
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    error: err.message || 'Erro interno do servidor'
  });
});

// Iniciar jobs agendados
const { iniciarJobs } = require('./jobs/gerarPagamentosMensais');
iniciarJobs();

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`🏋️ Backend rodando na porta ${PORT}`);
});

module.exports = app;
