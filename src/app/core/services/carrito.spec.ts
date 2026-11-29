import { TestBed } from '@angular/core/testing';
import { Carrito } from './carrito';
import { Producto } from '../models/producto';

const teclado: Producto = {
  id: 1,
  nombre: 'Teclado',
  descripcion: null,
  precio: 10000,
  stock: 3,
  activo: true,
};

describe('Carrito', () => {
  let carrito: Carrito;

  beforeEach(() => {
    carrito = TestBed.inject(Carrito);
  });

  it('suma cantidades y total al agregar el mismo producto', () => {
    carrito.agregar(teclado);
    carrito.agregar(teclado);

    expect(carrito.items().length).toBe(1);
    expect(carrito.cantidadTotal()).toBe(2);
    expect(carrito.total()).toBe(20000);
  });

  it('no permite superar el stock disponible', () => {
    carrito.agregar(teclado, 10);

    expect(carrito.cantidadTotal()).toBe(3);
  });

  it('quita el producto cuando la cantidad llega a cero', () => {
    carrito.agregar(teclado, 2);
    carrito.actualizarCantidad(teclado.id, 0);

    expect(carrito.items()).toEqual([]);
  });
});
