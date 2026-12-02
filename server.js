require('dotenv').config();
const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');

const app = express();
app.use(cors());
app.use(express.json());

const SECRET = process.env.JWT_SECRET || 'chave_secreta_pie2';

let doadores = [
  { id: 1, nome: 'Ana Paula Costa', telefone: '(18) 99999-1111', email: 'ana.costa@email.com' },
  { id: 2, nome: 'Carlos Eduardo Rocha', telefone: '(18) 99999-2222', email: 'carlos.rocha@email.com' }
];

let doacoes = [
  { id: 1, doador_id: 1, descricao: 'Cestas basicas', quantidade: 5, data_doacao: '2026-11-20' },
  { id: 2, doador_id: 2, descricao: 'Cobertores', quantidade: 10, data_doacao: '2026-11-25' }
];

app.post('/api/login', (req, res) => {
  const { email, senha } = req.body;
  if (email === 'voluntario@maossolidarias.org.br' && senha === 'demo123') {
    const token = jwt.sign({ email }, SECRET, { expiresIn: '2h' });
    return res.json({ token, usuario: 'Voluntário Demo' });
  }
  return res.status(401).json({ erro: 'Credenciais inválidas' });
});

function autenticar(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).json({ erro: 'Token não fornecido' });
  try {
    jwt.verify(auth.replace('Bearer ', ''), SECRET);
    next();
  } catch {
    res.status(401).json({ erro: 'Token inválido ou expirado' });
  }
}

app.get('/api/doadores', autenticar, (req, res) => res.json(doadores));
app.post('/api/doadores', autenticar, (req, res) => {
  const novo = { id: Date.now(), ...req.body };
  doadores.push(novo);
  res.status(201).json(novo);
});

app.get('/api/doacoes', autenticar, (req, res) => res.json(doacoes));
app.post('/api/doacoes', autenticar, (req, res) => {
  const nova = { id: Date.now(), ...req.body };
  doacoes.push(nova);
  res.status(201).json(nova);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`API rodando na porta ${PORT}`));
