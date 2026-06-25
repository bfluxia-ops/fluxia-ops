const express = require('express');
const axios = require('axios');
const app = express();

app.use(express.json());

const VERIFY_TOKEN = 'fluxia2024';
const MAKE_WEBHOOK_URL = 'https://hook.us2.make.com/m392o0cq4v4hyg5irk528wttqr9uzked';

// Verificação do webhook pelo Meta
app.get('/webhook', (req, res) => {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];
  if (mode === 'subscribe' && token === VERIFY_TOKEN) {
    res.status(200).send(challenge);
  } else {
    res.sendStatus(403);
  }
});

// Recebe mensagens e repassa para o Make
app.post('/webhook', async (req, res) => {
  res.sendStatus(200);
  try {
    await axios.post(MAKE_WEBHOOK_URL, req.body);
  } catch (e) {
    console.error('Erro ao repassar para Make:', e.message);
  }
});

app.listen(process.env.PORT || 3000, () => console.log('Webhook rodando!'));
