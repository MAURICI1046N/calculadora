import { Component, inject, signal } from '@angular/core';
import { CalculadoraService, Operador } from '../calculadora.service';

/**
 * Componente de interfaz: solo guarda el estado de la pantalla y reacciona
 * a las teclas. Los cálculos se delegan al CalculadoraService.
 */
@Component({
  selector: 'app-calculadora',
  templateUrl: './calculadora.component.html',
  styleUrl: './calculadora.component.css',
})
export class CalculadoraComponent {
  private readonly calc = inject(CalculadoraService);

  readonly titulo = 'Calculadora';
  readonly pantalla = signal('0');
  readonly expresion = signal('');
  readonly error = signal(false);

  private operando: number | null = null;
  private operador: Operador | null = null;
  private nuevoNumero = true;

  readonly teclas: { valor: string; tipo: 'num' | 'op' | 'igual' | 'borrar' }[] = [
    { valor: '7', tipo: 'num' }, { valor: '8', tipo: 'num' }, { valor: '9', tipo: 'num' }, { valor: '÷', tipo: 'op' },
    { valor: '4', tipo: 'num' }, { valor: '5', tipo: 'num' }, { valor: '6', tipo: 'num' }, { valor: '×', tipo: 'op' },
    { valor: '1', tipo: 'num' }, { valor: '2', tipo: 'num' }, { valor: '3', tipo: 'num' }, { valor: '-', tipo: 'op' },
    { valor: 'C', tipo: 'borrar' }, { valor: '0', tipo: 'num' }, { valor: '=', tipo: 'igual' }, { valor: '+', tipo: 'op' },
  ];

  pulsar(tecla: { valor: string; tipo: string }): void {
    switch (tecla.tipo) {
      case 'num': return this.digito(tecla.valor);
      case 'op': return this.elegirOperador(tecla.valor as Operador);
      case 'igual': return this.resultado();
      case 'borrar': return this.borrar();
    }
  }

  private digito(d: string): void {
    if (this.error()) this.borrar();
    if (this.nuevoNumero || this.pantalla() === '0') {
      this.pantalla.set(d);
      this.nuevoNumero = false;
    } else if (this.pantalla().length < 12) {
      this.pantalla.update((p) => p + d);
    }
  }

  private elegirOperador(op: Operador): void {
    if (this.error()) return;
    // Encadenar: 2 + 3 + ... calcula el parcial antes de seguir.
    if (this.operador !== null && !this.nuevoNumero) this.resultado();
    if (this.error()) return;
    this.operando = Number(this.pantalla());
    this.operador = op;
    this.expresion.set(`${this.pantalla()} ${this.simbolo(op)}`);
    this.nuevoNumero = true;
  }

  private resultado(): void {
    if (this.operador === null || this.operando === null || this.error()) return;
    const b = Number(this.pantalla());
    this.expresion.set(`${this.operando} ${this.simbolo(this.operador)} ${b}`);
    try {
      const r = this.calc.calcular(this.operando, b, this.operador);
      this.pantalla.set(String(Number(r.toPrecision(12))));
    } catch (e) {
      this.pantalla.set((e as Error).message);
      this.error.set(true);
    }
    this.operando = null;
    this.operador = null;
    this.nuevoNumero = true;
  }

  /** Muestra el signo menos tipográfico (−) en lugar del guion. */
  private simbolo(op: Operador): string {
    return op === '-' ? '−' : op;
  }

  private borrar(): void {
    this.pantalla.set('0');
    this.expresion.set('');
    this.error.set(false);
    this.operando = null;
    this.operador = null;
    this.nuevoNumero = true;
  }
}
