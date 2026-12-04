/**
 * Rebenta o Balão - Jogo educativo
 * Características Físicas e Tipos de Transmissão de Dados
 */

const CORES = ['azul', 'verde', 'vermelho', 'amarelo'];

let perguntas = [];
let indiceAtual = 0;
let pontuacao = 0;
let baloesAtivos = [];
let respostaDada = false;
let timerBaloes = null;

// Elementos DOM
const elPergunta = document.getElementById('pergunta');
const elOpcoes = document.getElementById('opcoes');
const elBaloes = document.getElementById('baloes-area');
const elFeedback = document.getElementById('feedback');
const elPontuacao = document.getElementById('pontuacao');
const elNumero = document.getElementById('numero-pergunta');
const elTotal = document.getElementById('total-perguntas');
const btnProxima = document.getElementById('btn-proxima');
const btnReiniciar = document.getElementById('btn-reiniciar');

const ecraInicio = document.getElementById('ecra-inicio');
const ecraJogo = document.getElementById('ecra-jogo');
const ecraFim = document.getElementById('ecra-fim');
const elResultado = document.getElementById('resultado-final');
const elMensagemFinal = document.getElementById('mensagem-final');

// Carregar perguntas do JSON
async function carregarPerguntas() {
  try {
    const resp = await fetch('questions.json');
    if (!resp.ok) throw new Error('Não foi possível carregar as perguntas');
    perguntas = await resp.json();
    elTotal.textContent = perguntas.length;
  } catch (err) {
    console.error(err);
    elFeedback.textContent = 'Erro ao carregar perguntas. Verifique o ficheiro questions.json';
    elFeedback.className = 'feedback errado';
  }
}

function iniciarJogo() {
  indiceAtual = 0;
  pontuacao = 0;
  atualizarPontuacao();
  ecraInicio.classList.remove('ativo');
  ecraFim.classList.remove('ativo');
  ecraJogo.style.display = 'block';
  mostrarPergunta();
}

function atualizarPontuacao() {
  elPontuacao.textContent = pontuacao;
}

function limparBaloes() {
  if (timerBaloes) {
    clearTimeout(timerBaloes);
    timerBaloes = null;
  }
  baloesAtivos.forEach(b => {
    if (b.element && b.element.parentNode) {
      b.element.remove();
    }
  });
  baloesAtivos = [];
  elBaloes.innerHTML = '';
}

function criarBalao(cor, indice) {
  const balao = document.createElement('div');
  balao.className = `balao ${cor}`;
  balao.dataset.cor = cor;
  balao.dataset.indice = indice;

  // Posição horizontal aleatória (evitando sobreposição excessiva)
  const margem = 12;
  const larguraArea = elBaloes.clientWidth || 300;
  const posX = margem + Math.random() * (larguraArea - 70 - margem * 2);
  balao.style.left = `${posX}px`;

  // Atraso ligeiro para entrada escalonada
  const delay = Math.random() * 0.8;
  balao.style.animationDelay = `${delay}s`;

  balao.addEventListener('click', () => clicarBalao(balao, cor, indice));
  balao.addEventListener('touchstart', (e) => {
    e.preventDefault();
    clicarBalao(balao, cor, indice);
  }, { passive: false });

  elBaloes.appendChild(balao);

  // Forçar reflow e adicionar classe de animação
  requestAnimationFrame(() => {
    balao.classList.add('subindo');
  });

  return { element: balao, cor, indice };
}

function clicarBalao(elemento, cor, indice) {
  if (respostaDada) return;

  respostaDada = true;
  elemento.classList.add('estourado');

  const pergunta = perguntas[indiceAtual];
  const correta = pergunta.correta;

  // Destacar a opção correta
  const opcoesEl = elOpcoes.querySelectorAll('.opcao');
  opcoesEl.forEach((op, i) => {
    if (i === correta) op.classList.add('destaque');
  });

  if (indice === correta) {
    pontuacao += 10;
    atualizarPontuacao();
    elFeedback.textContent = '✓ Correto! ' + pergunta.explicacao;
    elFeedback.className = 'feedback correto';
  } else {
    elFeedback.textContent = '✗ Errado. A resposta certa era a caixa da cor correspondente. ' + pergunta.explicacao;
    elFeedback.className = 'feedback errado';
  }

  // Parar os outros balões
  baloesAtivos.forEach(b => {
    if (b.element !== elemento) {
      b.element.style.animationPlayState = 'paused';
      b.element.style.pointerEvents = 'none';
    }
  });

  btnProxima.disabled = false;
  btnProxima.style.display = 'inline-block';
}

function mostrarPergunta() {
  limparBaloes();
  respostaDada = false;
  elFeedback.textContent = '';
  elFeedback.className = 'feedback';
  btnProxima.disabled = true;
  btnProxima.style.display = 'none';

  const pergunta = perguntas[indiceAtual];
  elNumero.textContent = indiceAtual + 1;
  elPergunta.textContent = pergunta.pergunta;

  // Embaralhar as cores para as opções (mantendo a correspondência)
  // As opções ficam sempre na ordem do array, mas as cores são atribuídas
  // de forma fixa por índice para o jogador associar cor ↔ opção
  const coresOrdem = [...CORES]; // azul=0, verde=1, vermelho=2, amarelo=3

  elOpcoes.innerHTML = '';
  pergunta.opcoes.forEach((texto, i) => {
    const div = document.createElement('div');
    div.className = `opcao ${coresOrdem[i]}`;
    div.textContent = texto;
    elOpcoes.appendChild(div);
  });

  // Criar os 4 balões
  coresOrdem.forEach((cor, i) => {
    const b = criarBalao(cor, i);
    baloesAtivos.push(b);
  });

  // Se nenhum balão for rebentado a tempo, considerar erro
  timerBaloes = setTimeout(() => {
    if (!respostaDada) {
      respostaDada = true;
      elFeedback.textContent = 'Tempo esgotado! Os balões escaparam. ' + pergunta.explicacao;
      elFeedback.className = 'feedback errado';

      const opcoesEl = elOpcoes.querySelectorAll('.opcao');
      opcoesEl.forEach((op, i) => {
        if (i === pergunta.correta) op.classList.add('destaque');
      });

      baloesAtivos.forEach(b => {
        b.element.style.animationPlayState = 'paused';
        b.element.style.pointerEvents = 'none';
      });

      btnProxima.disabled = false;
      btnProxima.style.display = 'inline-block';
    }
  }, 7500); // ligeiramente mais que a animação de 7s
}

function proximaPergunta() {
  indiceAtual++;
  if (indiceAtual >= perguntas.length) {
    mostrarFim();
  } else {
    mostrarPergunta();
  }
}

function mostrarFim() {
  limparBaloes();
  ecraJogo.style.display = 'none';
  ecraFim.classList.add('ativo');

  const max = perguntas.length * 10;
  const percentagem = Math.round((pontuacao / max) * 100);

  elResultado.textContent = `${pontuacao} / ${max} pontos (${percentagem}%)`;

  let mensagem = '';
  if (percentagem >= 90) {
    mensagem = 'Excelente! Dominas muito bem as características físicas e os tipos de transmissão de dados.';
  } else if (percentagem >= 70) {
    mensagem = 'Bom trabalho! Continuas no caminho certo. Revisa os conceitos em que falhaste.';
  } else if (percentagem >= 50) {
    mensagem = 'Razoável. Convém rever atenuação, multiplexação e os modos simplex / half / full-duplex.';
  } else {
    mensagem = 'Ainda há bastante para consolidar. Volta a jogar e consulta os materiais da aula.';
  }
  elMensagemFinal.textContent = mensagem;
}

function reiniciar() {
  ecraFim.classList.remove('ativo');
  iniciarJogo();
}

// Eventos
document.getElementById('btn-comecar').addEventListener('click', iniciarJogo);
btnProxima.addEventListener('click', proximaPergunta);
btnReiniciar.addEventListener('click', reiniciar);

// Arranque
carregarPerguntas().then(() => {
  // Mantém o ecrã de início visível
});
