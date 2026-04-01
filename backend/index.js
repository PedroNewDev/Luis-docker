const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Armazenamento em memória
let jogadores = [
  { id: 1, nome: 'LeBron James', time: 'Lakers', pontos: 28.5, assistencias: 7.3, rebotes: 8.1 },
  { id: 2, nome: 'Stephen Curry', time: 'Warriors', pontos: 32.1, assistencias: 6.5, rebotes: 5.2 },
  { id: 3, nome: 'Giannis Antetokounmpo', time: 'Bucks', pontos: 30.4, assistencias: 5.8, rebotes: 11.2 },
  { id: 4, nome: 'Luka Doncic', time: 'Mavericks', pontos: 29.8, assistencias: 9.1, rebotes: 8.6 },
];
let proximoId = 5;

// GET /health
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    servico: 'basquete-backend',
    timestamp: new Date().toISOString(),
  });
});

// GET /jogadores
app.get('/jogadores', (req, res) => {
  res.json(jogadores);
});

// GET /jogadores/:id
app.get('/jogadores/:id', (req, res) => {
  const jogador = jogadores.find(j => j.id === parseInt(req.params.id));
  if (!jogador) return res.status(404).json({ erro: 'Jogador não encontrado.' });
  res.json(jogador);
});

// POST /jogadores
app.post('/jogadores', (req, res) => {
  const { nome, time, pontos, assistencias, rebotes } = req.body;
  if (!nome || !time) {
    return res.status(400).json({ erro: 'Os campos "nome" e "time" são obrigatórios.' });
  }
  const novo = {
    id: proximoId++,
    nome: nome.trim(),
    time: time.trim(),
    pontos: parseFloat(pontos) || 0,
    assistencias: parseFloat(assistencias) || 0,
    rebotes: parseFloat(rebotes) || 0,
  };
  jogadores.push(novo);
  res.status(201).json(novo);
});

// DELETE /jogadores/:id
app.delete('/jogadores/:id', (req, res) => {
  const index = jogadores.findIndex(j => j.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ erro: 'Jogador não encontrado.' });
  jogadores.splice(index, 1);
  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`[Backend] Servidor de Basquete rodando na porta ${PORT}`);
  console.log(`[Backend] Endpoints disponíveis:`);
  console.log(`  GET    /health`);
  console.log(`  GET    /jogadores`);
  console.log(`  GET    /jogadores/:id`);
  console.log(`  POST   /jogadores`);
  console.log(`  DELETE /jogadores/:id`);
});
