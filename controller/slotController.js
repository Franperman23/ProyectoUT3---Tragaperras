class SlotController {

  static init() {

    const spinBtn = document.getElementById('spin-btn');
    const addBtn = document.getElementById('add');
    const withdrawBtn = document.getElementById('withdraw');

    spinBtn.addEventListener('click', this.handleSpin);
    addBtn.addEventListener('click', this.handleAdd);
    withdrawBtn.addEventListener('click', this.handleWithdraw);

    SlotRenderer.renderSaldo();
  }

  static handleSpin() {
    const reels = document.querySelectorAll('.reel');

    if (!slotMachine.puedeGirar()) {
      SlotRenderer.renderMensaje('Saldo insuficiente');
      return;
    }

    reels.forEach(r => r.classList.add('spin'));

    setTimeout(() => {
      reels.forEach(r => r.classList.remove('spin'));

      const resultadoGiro = slotMachine.girar();

      SlotRenderer.renderResultado(resultadoGiro.resultado);
      SlotRenderer.renderSaldo();

      if (resultadoGiro.premio > 0) {
        SlotRenderer.renderMensaje(
          `¡Has ganado ${resultadoGiro.premio} monedas!`
        );
      } else {
        SlotRenderer.renderMensaje('No hay premio');
      }

    }, 1000);
  }

  static handleAdd() {
    slotMachine.ingresar(50);
    SlotRenderer.renderSaldo();
    SlotRenderer.bloquearJuego(false);
  }

  static handleWithdraw() {
    const retirado = slotMachine.retirar();
    alert(`Has retirado ${retirado} monedas`);
    SlotRenderer.renderSaldo();
    SlotRenderer.bloquearJuego(true);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  SlotController.init();
});
