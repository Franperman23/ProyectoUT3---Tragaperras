class SlotMachine {

  constructor() {
    this.saldo = 100;
    this.costeGiro = 10;
    this.simbolos = ['🍎','🍉','🍋','🍐','🍒'];
    this.premios = {
      '🍎':10,
      '🍉':20,
      '🍋':30,
      '🍐':50,
      '🍒':80
    };
  }

  getSaldo() {
    return this.saldo;
  }

  ingresar(cantidad) {
    this.saldo += cantidad;
  }

  retirar() {
    const total = this.saldo;
    this.saldo = 0;
    return total;
  }

  puedeGirar() {
    return this.saldo >= this.costeGiro;
  }

  girar() {
    if (!this.puedeGirar()) return null;

    this.saldo -= this.costeGiro;

    const resultado = [
      this.simbolos[Math.floor(Math.random()*this.simbolos.length)],
      this.simbolos[Math.floor(Math.random()*this.simbolos.length)],
      this.simbolos[Math.floor(Math.random()*this.simbolos.length)]
    ];

    let premio = 0;
    if (resultado[0] === resultado[1] && resultado[1] === resultado[2]) {
      premio = this.premios[resultado[0]];
      this.saldo += premio;
    }

    return { resultado, premio };
  }
}

const slotMachine = new SlotMachine();
