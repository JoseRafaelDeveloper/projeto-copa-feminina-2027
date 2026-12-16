/* ==========================================================
   Copa Feminina 2027 — JavaScript
   Cada bloco só roda se os elementos existirem na página,
   então o mesmo arquivo serve para as 4 páginas.
   ========================================================== */

/* ---------- Contagem regressiva (index.html) ---------- */
function iniciarContador() {
  var elDias = document.getElementById('cd-days');
  var elHoras = document.getElementById('cd-hours');
  var elMinutos = document.getElementById('cd-minutes');
  var elSegundos = document.getElementById('cd-seconds');

  if (!elDias || !elHoras || !elMinutos || !elSegundos) return;

  // Abertura: 24/06/2027 no Maracanã, horário de Brasília (-03:00).
  // O horário de início ainda pode mudar: ajuste só esta linha.
  var abertura = new Date('2027-06-24T16:00:00-03:00').getTime();

  function atualizarContador() {
    var diferenca = abertura - Date.now();
    if (diferenca < 0) diferenca = 0;

    var dias = Math.floor(diferenca / 86400000);
    var horas = Math.floor((diferenca % 86400000) / 3600000);
    var minutos = Math.floor((diferenca % 3600000) / 60000);
    var segundos = Math.floor((diferenca % 60000) / 1000);

    elDias.textContent = String(dias).padStart(3, '0');
    elHoras.textContent = String(horas).padStart(2, '0');
    elMinutos.textContent = String(minutos).padStart(2, '0');
    elSegundos.textContent = String(segundos).padStart(2, '0');
  }

  atualizarContador();
  setInterval(atualizarContador, 1000);
}

iniciarContador();

/* ---------- Filtro e busca de seleções (selecoes.html) ---------- */
function iniciarFiltroSelecoes() {
  var campoBusca = document.getElementById('busca');
  var lista = document.getElementById('lista-selecoes');
  if (!campoBusca || !lista) return;

  var cards = lista.querySelectorAll('article');
  var botoes = document.querySelectorAll('.btn-filtro');
  var resultado = document.getElementById('resultado-busca');
  var semResultado = document.getElementById('sem-resultado');
  var form = campoBusca.closest('form');
  var confederacaoAtiva = 'Todas';

  // remove acentos e deixa minúsculo: "Colômbia" casa com "colombia"
  function normalizar(texto) {
    return texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
  }

  function aplicarFiltros() {
    var termo = normalizar(campoBusca.value);
    var exibidos = 0;

    cards.forEach(function (card) {
      var nome = normalizar(card.dataset.nome);
      var passaConfederacao =
        confederacaoAtiva === 'Todas' || card.dataset.confederacao === confederacaoAtiva;
      var passaBusca = nome.indexOf(termo) !== -1;
      var visivel = passaConfederacao && passaBusca;

      card.hidden = !visivel;
      if (visivel) exibidos++;
    });

    resultado.textContent = 'Exibindo ' + exibidos + ' de ' + cards.length + ' seleções.';
    semResultado.hidden = exibidos !== 0;
  }

  botoes.forEach(function (botao) {
    botao.addEventListener('click', function () {
      confederacaoAtiva = botao.dataset.filtro;
      botoes.forEach(function (b) {
        b.setAttribute('aria-pressed', String(b === botao));
      });
      aplicarFiltros();
    });
  });

  campoBusca.addEventListener('input', aplicarFiltros);
  form.addEventListener('submit', function (evento) {
    evento.preventDefault();
    aplicarFiltros();
  });
}

iniciarFiltroSelecoes();

/* ---------- Validação dos palpites (jogos.html) ---------- */
function iniciarPalpites() {
  var form = document.getElementById('form-palpites');
  if (!form) return;

  var erro = document.getElementById('erro-form');
  var resumo = document.getElementById('resumo-palpite');

  function marcarInvalido(campo, invalido) {
    if (invalido) {
      campo.setAttribute('aria-invalid', 'true');
    } else {
      campo.removeAttribute('aria-invalid');
    }
  }

  form.addEventListener('submit', function (evento) {
    evento.preventDefault();
    resumo.hidden = true;

    var campos = form.querySelectorAll('input');
    var primeiroInvalido = null;
    var mensagem = '';

    campos.forEach(function (campo) {
      var valor = campo.value.trim();
      var invalido = false;

      if (campo.type === 'number') {
        var numero = Number(valor);
        invalido = valor === '' || !Number.isInteger(numero) || numero < 0 || numero > 30;
      } else if (campo.type === 'email') {
        invalido = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor);
      } else {
        invalido = valor.length < 2;
      }

      marcarInvalido(campo, invalido);
      if (invalido && !primeiroInvalido) primeiroInvalido = campo;
    });

    if (primeiroInvalido) {
      mensagem =
        'Confira os campos marcados: informe nome, um e-mail válido e placares inteiros de 0 a 30.';
      erro.textContent = mensagem;
      erro.hidden = false;
      primeiroInvalido.focus();
      return;
    }

    erro.hidden = true;

    var nome = form.elements['nome'].value.trim();
    var itens = '';
    [1, 2, 3].forEach(function (n) {
      var data = ['24/06/2027', '29/06/2027', '04/07/2027'][n - 1];
      var gb = Number(form.elements['gols_brasil_' + n].value);
      var ga = Number(form.elements['gols_adversaria_' + n].value);
      var resultado = gb > ga ? 'vitória do Brasil' : gb < ga ? 'derrota do Brasil' : 'empate';
      itens += '<li>' + data + ': Brasil ' + gb + ' x ' + ga + ' A definir (' + resultado + ')</li>';
    });

    // textContent no nome evita injetar HTML digitado pelo usuário
    resumo.textContent = '';
    var titulo = document.createElement('p');
    titulo.textContent = 'Palpites registrados, ' + nome + '! Boa sorte.';
    var listaResumo = document.createElement('ul');
    listaResumo.innerHTML = itens;
    resumo.appendChild(titulo);
    resumo.appendChild(listaResumo);
    resumo.hidden = false;
  });

  // limpa o aviso de erro enquanto a pessoa corrige
  form.addEventListener('input', function (evento) {
    marcarInvalido(evento.target, false);
  });
}

iniciarPalpites();

/* ---------- Fotos dos estádios (sedes.html) ---------- */
// Se a foto de uma sede ainda não existe na pasta, remove a imagem quebrada
// e deixa o bloco colorido com a sigla do estado.
function iniciarFotosEstadios() {
  document.querySelectorAll('.cartao-imagem img').forEach(function (img) {
    function remover() { img.remove(); }
    img.addEventListener('error', remover);
    if (img.complete && img.naturalWidth === 0) remover();
  });
}

iniciarFotosEstadios();
