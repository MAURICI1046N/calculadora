import { TestBed } from '@angular/core/testing';
import { CalculadoraService } from './calculadora.service';

describe('CalculadoraService', () => {
  let service: CalculadoraService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CalculadoraService);
  });

  it('suma', () => expect(service.calcular(2, 3, '+')).toBe(5));
  it('resta', () => expect(service.calcular(10, 4, '-')).toBe(6));
  it('multiplica', () => expect(service.calcular(12, 3, '×')).toBe(36));
  it('divide', () => expect(service.calcular(9, 3, '÷')).toBe(3));

  it('lanza error al dividir entre cero', () => {
    expect(() => service.calcular(5, 0, '÷')).toThrowError('No se puede dividir entre 0');
  });
});
