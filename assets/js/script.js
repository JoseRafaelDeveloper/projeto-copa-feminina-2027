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
