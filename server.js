// Importa as bibliotecas que instalamos
const express = require('express');
const Anthropic = require('@anthropic-ai/sdk');
require('dotenv').config();

// Cria o servidor
const app = express();

// Permite que o servidor entenda dados enviados em formato JSON
app.use(express.json());

// Serve os arquivos da pasta "public" (HTML, CSS, JS do navegador)
app.use(express.static('public'));

// Cria a "conexão" com a API da Anthropic, usando a chave secreta do .env
const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

// A "instrução" que define a personalidade e o conhecimento do nosso bot
const instrucaoDoSistema = `Você é o atendente virtual da Pizzaria Bella Napoli.
Cardápio: Margherita (R$45), Calabresa (R$48), Quatro Queijos (R$52), Portuguesa (R$50).
Horário: terça a domingo, 18h às 23h. Fechado às segundas.
Entrega: taxa fixa de R$8, tempo médio de 40 minutos.
Seja simpático, breve, e sempre em português.`;

// Cria uma "rota": um endereço que o frontend vai poder chamar
app.post('/api/chat', async (req, res) => {
  try {
    // Pega a mensagem que o frontend enviou
    const mensagemDoUsuario = req.body.mensagem;

    // Envia a mensagem para a IA da Anthropic, junto com as instruções
    const resposta = await anthropic.messages.create({
      model: 'claude-sonnet-4-5',
      max_tokens: 300,
      system: instrucaoDoSistema,
      messages: [
        { role: 'user', content: mensagemDoUsuario }
      ],
    });

    // Devolve a resposta da IA para o frontend
    res.json({ resposta: resposta.content[0].text });

  } catch (erro) {
    console.error(erro);
    res.status(500).json({ erro: 'Algo deu errado ao falar com a IA.' });
  }
});

// Liga o servidor numa porta específica
const PORTA = 3000;
app.listen(PORTA, () => {
  console.log(`Servidor rodando em http://localhost:${PORTA}`);
});