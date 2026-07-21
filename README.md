# Bella Napoli — Chatbot de Atendimento

Chatbot de atendimento ao cliente para uma pizzaria fictícia, com IA de verdade (Claude, da Anthropic) respondendo perguntas sobre cardápio, horário e entrega. Projeto de portfólio, full-stack: frontend em HTML/CSS/JS e backend em Node.js.

![preview](./preview.png)

## ✨ Sobre o projeto

O bot atua como atendente virtual da **Bella Napoli**, uma pizzaria fictícia. Ele recebe as mensagens do usuário, envia para a API da Anthropic junto com um "system prompt" contendo as informações do negócio (cardápio, preços, horário de funcionamento, taxa de entrega), e devolve a resposta gerada pela IA em tempo real.

Alguns destaques da interface:
- Indicador de "digitando..." animado, enquanto a resposta da IA é gerada
- Balões de mensagem diferenciados por remetente (usuário e bot)
- Design dark mode, com identidade visual própria

A chave de API fica protegida no backend (nunca exposta no navegador), seguindo boas práticas de segurança.

## 🛠️ Tecnologias

**Frontend:**
- HTML5, CSS3 (Flexbox, animações via `@keyframes`)
- JavaScript puro (`fetch`, manipulação de DOM)

**Backend:**
- Node.js
- Express (servidor)
- dotenv (variáveis de ambiente)
- SDK oficial da Anthropic (`@anthropic-ai/sdk`)

## 📁 Estrutura
pizzaria-chatbot/
├── server.js
├── package.json
├── .env.example
└── public/
├── index.html
├── style.css
├── script.js
└── favicon.svg

## 🚀 Como rodar localmente

1. Clone o repositório:
```bash
git clone https://github.com/lucasmiguel389/pizzaria-chatbot.git
cd pizzaria-chatbot
```

2. Instale as dependências:
```bash
npm install
```

3. Crie um arquivo `.env` na raiz (copiando o `.env.example`) e adicione sua própria chave de API da Anthropic:

Você pode gerar uma chave em [console.anthropic.com](https://console.anthropic.com).

4. Rode o servidor:
```bash
node server.js
```

5. Acesse no navegador:

http://localhost:3000

## 📌 Nota

Produto, marca e dados são fictícios, criados exclusivamente para fins de demonstração deste projeto de portfólio.

---

Feito por [Lucas Miguel](https://github.com/lucasmiguel389)