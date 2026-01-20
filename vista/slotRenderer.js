class SlotRenderer {

  static renderSaldo() {
    document.getElementById('saldo').textContent =
      slotMachine.getSaldo();
  }

  static renderResultado(resultado) {
    document.getElementById('reel1').textContent = resultado[0];
    document.getElementById('reel2').textContent = resultado[1];
    document.getElementById('reel3').textContent = resultado[2];
  }

  static renderMensaje(texto) {
    document.getElementById('mensaje').textContent = texto;
  }

  static bloquearJuego(bloquear) {
    document.getElementById('spin-btn').disabled = bloquear;
  }
}
