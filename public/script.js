// Pega os elementos do HTML que vamos usar
const formulario = document.getElementById('formulario');
const campoMensagem = document.getElementById('campo-mensagem');
const areaMensagens = document.getElementById('mensagens');

// Função que cria e adiciona uma nova "bolha" de mensagem na tela
function adicionarMensagem(texto, autor) {
  const bolha = document.createElement('div');
  bolha.classList.add('mensagem', autor);
  bolha.textContent = texto;
  areaMensagens.appendChild(bolha);

  // Rola a conversa automaticamente pro final
  areaMensagens.scrollTop = areaMensagens.scrollHeight;
}

// "Escuta" o formulário: quando ele for enviado (clique no botão ou Enter)
formulario.addEventListener('submit', async (evento) => {
  // Impede o comportamento padrão do formulário (que recarregaria a página)
  evento.preventDefault();

  const textoDigitado = campoMensagem.value;

  // Mostra a mensagem do usuário na tela imediatamente
  adicionarMensagem(textoDigitado, 'usuario');

  // Limpa o campo de texto
  campoMensagem.value = '';

  try {
    // Envia a mensagem para o nosso backend (server.js)
    const resposta = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mensagem: textoDigitado }),
    });

    const dados = await resposta.json();

    // Mostra a resposta da IA na tela
    adicionarMensagem(dados.resposta, 'bot');

  } catch (erro) {
    adicionarMensagem('Desculpe, algo deu errado. Tente novamente.', 'bot');
  }
});