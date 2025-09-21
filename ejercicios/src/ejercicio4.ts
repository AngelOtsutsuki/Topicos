/* Cree una clase llamada CuentaBancaria para simular operaciones bancarias básicas.
1. Propiedades:
    -titular: de tipo string.
    -saldo: de tipo number, inicializado en 0 en el constructor.
2. Constructor:
    -Debe aceptar el nombre del titular como parámetro para inicializar la propiedad
    correspondiente.
3. Métodos:
    -depositar(monto: number): void: Este método debe sumar el monto
    proporcionado al saldo actual. Valide que el monto sea un número positivo; de lo
    contrario, muestre un error en la consola.
    -retirar(monto: number): void: Este método debe restar el monto del saldo.
    Valide que el monto sea positivo y que haya saldo suficiente. Si no se cumplen las
    condiciones, muestre un mensaje de error apropiado.
    -consultarSaldo(): void: Este método debe imprimir el saldo actual de la cuenta
    en la consola con un mensaje claro.

Cree una instancia de CuentaBancaria, realice algunas operaciones de depósito y retiro, y
consulte el saldo final. */

class CuentaBancaria {
    private titular: string;
    private saldo: number;

    constructor(titular: string) {
    this.titular = titular;
    this.saldo = 0;
    }

    depositar(monto: number): void {
        if (monto > 0) {
        this.saldo += monto;
        console.log(`Depósito exitoso: $${monto.toFixed(2)}. Saldo actual: $${this.saldo.toFixed(2)}`);
        } else {
        console.error("Error: El monto a depositar debe ser un número positivo.");
        }
    }

  retirar(monto: number): void {
    if (monto <= 0) {
      console.error("Error: El monto a retirar debe ser un número positivo.");
    } else if (monto > this.saldo) {
      console.error("Error: Fondos insuficientes.");
    } else {
      this.saldo -= monto;
      console.log(`Retiro exitoso: $${monto.toFixed(2)}. Saldo actual: $${this.saldo.toFixed(2)}`);
    }
  }

    consultarSaldo(): void {
    console.log(`Saldo actual de ${this.titular}: $${this.saldo.toFixed(2)}`);
  }
}

const cuenta1 = new CuentaBancaria("Angel Martínez");
cuenta1.consultarSaldo(); 
cuenta1.depositar(9000);
cuenta1.retirar(4000);
cuenta1.retirar(8000); 
cuenta1.consultarSaldo();