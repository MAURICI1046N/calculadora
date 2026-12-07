import { Injectable } from '@angular/core';

export type Operador = '+' | '-' | '×' | '÷';

/**
 * Lógica pura de la calculadora. Vive en un servicio (y no en el componente)
 * para poder probarla sin interfaz y reutilizarla en otros componentes.
 */
@Injectable({ providedIn: 'root' })
export class CalculadoraService {
  calcular(a: number, b: number, op: Operador): number {
    switch (op) {
      case '+':
        return a + b;
      case '-':
        return a - b;
      case '×':
        return a * b;
      case '÷':
        if (b === 0) throw new Error('No se puede dividir entre 0');
        return a / b;
    }
  }
}
