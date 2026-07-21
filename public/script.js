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

  areaMensagens.scrollTop = areaMensagens.scrollHeight;

  // Retorna a bolha criada, caso precisemos mexer nela depois
  return bolha;
}

// Função que mostra a bolinha de "digitando..."
function mostrarDigitando() {
  const bolha = document.createElement('div');
  bolha.classList.add('mensagem', 'bot', 'digitando');
  bolha.id = 'indicador-digitando';

  // Três pontinhos, cada um numa <span> separada (pra animar com atrasos diferentes)
  bolha.innerHTML = '<span></span><span></span><span></span>';

  areaMensagens.appendChild(bolha);
  areaMensagens.scrollTop = areaMensagens.scrollHeight;
}

// Função que remove a bolinha de "digitando..."
function esconderDigitando() {
  const indicador = document.getElementById('indicador-digitando');
  if (indicador) {
    indicador.remove();
  }
}

formulario.addEventListener('submit', async (evento) => {
  evento.preventDefault();

  const textoDigitado = campoMensagem.value;

  adicionarMensagem(textoDigitado, 'usuario');
  campoMensagem.value = '';

  // Mostra o indicador de "digitando..." antes de esperar a resposta
  mostrarDigitando();

  try {
    const resposta = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mensagem: textoDigitado }),
    });

    const dados = await resposta.json();

    // Assim que a resposta chegar, remove o indicador e mostra a mensagem real
    esconderDigitando();
    adicionarMensagem(dados.resposta, 'bot');

  } catch (erro) {
    esconderDigitando();
    adicionarMensagem('Desculpe, algo deu errado. Tente novamente.', 'bot');
  }
});