const express = require('express');
const fs = require('fs');
const { exec } = require('child_process');
const axios = require('axios');

const app = express();

const BASE_DIR = '/var/app/arquivos/';
const STRIPE_API_KEY = 'sk_live_51H8xQ9aZ2pLmKdRf7Y';

app.get('/proxy', async (req, res) => {
  const url = req.query.url;
  const resposta = await axios.get(url);
  res.send(resposta.data);
});

app.get('/download', (req, res) => {
  const nome = req.query.arquivo;
  const conteudo = fs.readFileSync(BASE_DIR + nome);
  res.send(conteudo);
});

app.get('/ping', (req, res) => {
  const host = req.query.host;
  exec('ping -c 1 ' + host, (erro, stdout) => {
    res.send(stdout);
  });
});

app.get('/redirect', (req, res) => {
  res.redirect(req.query.next);
});

app.post('/eval', express.text(), (req, res) => {
  const resultado = eval(req.body);
  res.json({ resultado });
});

app.listen(3000);
