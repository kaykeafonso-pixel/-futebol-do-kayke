// --- DICAS DE FUTEBOL ---
const dicas = [
  "Visão de Jogo: Antes de receber a bola, olhe ao seu redor para saber onde estão os adversários e companheiros.",
  "Domínio Orientado: Domine a bola já direcionando ela para o espaço onde você quer dar o próximo passe ou chutar.",
  "Comunicação: Fale com seus companheiros durante o jogo. Avisar 'vai sozinho' ou 'tem homem nas costas' ajuda muito!",
  "Chute Colocado: Use o peito do pé para força, mas para precisão perto da área, use a chapa do pé (parte interna).",
  "Recomposição: Ao perder a bola, ajude na marcação fechando os espaços centrais do campo."
];

const dicaTexto = document.getElementById("dica-texto");
const btnDica = document.getElementById("btn-dica");

btnDica.addEventListener("click", () => {
  const indiceAleatorio = Math.floor(Math.random() * dicas.length);
  dicaTexto.textContent = dicas[indiceAleatorio];
});

// --- QUIZ DE CONHECIMENTOS ---
const perguntas = [
  {
    pergunta: "Quantos jogadores de cada time entram em campo numa partida oficial?",
    opcoes: ["9", "10", "11", "12"],
    correta: 2
  },
  {
    pergunta: "O que acontece quando o jogador recebe dois cartões amarelos no mesmo jogo?",
    opcoes: ["É expulso (cartão vermelho)", "Ganha um pênalti contra", "Apenas uma advertência", "Fica 10 min fora"],
    correta: 0
  },
  {
    pergunta: "Qual é a duração normal de uma partida de futebol (sem prorrogação)?",
    opcoes: ["80 minutos", "90 minutos", "100 minutos", "60 minutos"],
    correta: 1
  }
];

let indicePerguntaAtual = 0;

const perguntaEl = document.getElementById("pergunta");
const opcoesEl = document.getElementById("opcoes");
const resultadoEl = document.getElementById("resultado");
const btnProximo = document.getElementById("btn-proximo");

function carregarPergunta() {
  resultadoEl.textContent = "";
  btnProximo.style.display = "none";
  opcoesEl.innerHTML = "";

  const q = perguntas[indicePerguntaAtual];
  perguntaEl.textContent = q.pergunta;

  q.opcoes.forEach((opcao, index) => {
    const btn = document.createElement("button");
    btn.textContent = opcao;
    btn.classList.add("opcao-btn");
    btn.onclick = () => verificarResposta(index);
    opcoesEl.appendChild(btn);
  });
}

function verificarResposta(indiceSelecionado) {
  const q = perguntas[indicePerguntaAtual];
  const botoes = opcoesEl.querySelectorAll("button");

  botoes.forEach(b => b.disabled = true);

  if (indiceSelecionado === q.correta) {
    resultadoEl.textContent = "✅ Correto!";
    resultadoEl.style.color = "#81c784";
  } else {
    resultadoEl.textContent = `❌ Incorreto! A resposta certa era: ${q.opcoes[q.correta]}`;
    resultadoEl.style.color = "#e57373";
  }

  btnProximo.style.display = "inline-block";
}

btnProximo.addEventListener("click", () => {
  indicePerguntaAtual = (indicePerguntaAtual + 1) % perguntas.length;
  carregarPergunta();
});

// Inicializa a primeira pergunta ao carregar a página
carregarPergunta();