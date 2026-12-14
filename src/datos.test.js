import { beforeEach, describe, expect, it, vi } from 'vitest';
import mod from './index.js';

describe('ucjc-pedidos (Datos A)', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
  });

  it('exporta metadatos y registra CE canónico', () => {
    expect(mod).toEqual({ nombre: 'datos', version: '0.3.0' });
    expect(customElements.get('ucjc-pedidos')).toBeTruthy();
    expect(customElements.get('ucjc-datos')).toBeFalsy();
  });

  it('filtra pedidos por sesión', async () => {
    const el = document.createElement('ucjc-pedidos');
    document.body.appendChild(el);

    window.dispatchEvent(
      new CustomEvent('ucjc:identidad:sesion-cambiada@1', {
        detail: {
          autenticado: true,
          usuario: { id: 'u-1', email: 'a@ucjc.edu', nombre: 'Ana' },
        },
      })
    );
    window.dispatchEvent(
      new CustomEvent('ucjc:compra:pedido-confirmado@2', {
        detail: {
          pedidoId: 'PED-1',
          usuarioId: 'u-1',
          creadoEn: '2026-11-02T12:00:00Z',
          total: 19.99,
          moneda: 'EUR',
          campaña: 'Black Friday UCJC',
          lineas: [{ productoId: 'p1', nombre: 'Camiseta', precio: 19.99, cantidad: 1 }],
        },
      })
    );
    await Promise.resolve();
    expect(el.shadowRoot.textContent).toContain('PED-1');

    window.dispatchEvent(
      new CustomEvent('ucjc:identidad:sesion-cambiada@1', {
        detail: { autenticado: false, usuario: null },
      })
    );
    await Promise.resolve();
    expect(el.shadowRoot.textContent).toMatch(/Sin sesión|Inicia sesión/i);
  });

  it('permite mostrar y ocultar la campaña en el resumen del pedido', async () => {
    const el = document.createElement('ucjc-pedidos');
    document.body.appendChild(el);

    window.dispatchEvent(
      new CustomEvent('ucjc:identidad:sesion-cambiada@1', {
        detail: {
          autenticado: true,
          usuario: { id: 'u-1', email: 'a@ucjc.edu' },
        },
      })
    );
    window.dispatchEvent(
      new CustomEvent('ucjc:compra:pedido-confirmado@2', {
        detail: {
          pedidoId: 'PED-CAMP',
          usuarioId: 'u-1',
          creadoEn: '2026-11-02T12:00:00Z',
          total: 25,
          moneda: 'EUR',
          campaña: 'Black Friday UCJC',
          lineas: [{ productoId: 'p1', nombre: 'Camiseta', precio: 25, cantidad: 1 }],
        },
      })
    );
    await Promise.resolve();

    expect(el.shadowRoot.textContent).toContain('Campaña: Black Friday UCJC');
    expect(el.shadowRoot.querySelector('[data-a="toggle-campana"]').textContent).toBe('Ocultar campaña');

    el.shadowRoot.querySelector('[data-a="toggle-campana"]').click();
    expect(el.shadowRoot.textContent).not.toContain('Campaña: Black Friday UCJC');
    expect(el.shadowRoot.querySelector('[data-a="toggle-campana"]').textContent).toBe('Mostrar campaña');

    el.shadowRoot.querySelector('[data-a="toggle-campana"]').click();
    expect(el.shadowRoot.textContent).toContain('Campaña: Black Friday UCJC');
  });

  it('muestra y oculta la campaña global debajo del usuario según ucjc:descubrimiento:campana-cambiada@1', async () => {
    const el = document.createElement('ucjc-pedidos');
    document.body.appendChild(el);

    window.dispatchEvent(
      new CustomEvent('ucjc:identidad:sesion-cambiada@1', {
        detail: {
          autenticado: true,
          usuario: { id: 'u-1', email: 'a@ucjc.edu' },
        },
      })
    );
    await Promise.resolve();
    expect(el.shadowRoot.querySelector('[data-campana]')).toBeNull();

    window.dispatchEvent(
      new CustomEvent('ucjc:descubrimiento:campana-cambiada@1', {
        detail: {
          activa: true,
          codigo: 'black-friday-2026',
          etiqueta: 'Black Friday UCJC',
          momento: '2026-11-26T00:00:00Z',
        },
      })
    );
    await Promise.resolve();

    const meta = el.shadowRoot.querySelector('.meta');
    const campana = el.shadowRoot.querySelector('[data-campana]');
    expect(campana).toBeTruthy();
    expect(campana.textContent).toContain('Black Friday UCJC');
    expect(meta.nextElementSibling).toBe(campana);

    window.dispatchEvent(
      new CustomEvent('ucjc:descubrimiento:campana-cambiada@1', {
        detail: {
          activa: false,
          codigo: 'black-friday-2026',
          etiqueta: 'Black Friday UCJC',
          momento: '2026-11-26T23:59:59Z',
        },
      })
    );
    await Promise.resolve();

    expect(el.shadowRoot.querySelector('[data-campana]')).toBeNull();
  });

  it('agrupa líneas repetidas y deduplica pedidos con el mismo pedidoId', async () => {
    const el = document.createElement('ucjc-pedidos');
    document.body.appendChild(el);

    window.dispatchEvent(
      new CustomEvent('ucjc:identidad:sesion-cambiada@1', {
        detail: {
          autenticado: true,
          usuario: { id: 'u-1', email: 'a@ucjc.edu' },
        },
      })
    );

    const pedido = {
      pedidoId: 'PED-DUP',
      usuarioId: 'u-1',
      creadoEn: '2026-11-29T12:00:00Z',
      total: 59.98,
      moneda: 'EUR',
      lineas: [
        { productoId: 'p1', nombre: 'Camiseta', precio: 19.99, cantidad: 1 },
        { productoId: 'p1', nombre: 'Camiseta', precio: 19.99, cantidad: 1 },
        { productoId: 'p2', nombre: 'Taza', precio: 20.0, cantidad: 1 },
      ],
    };

    window.dispatchEvent(new CustomEvent('ucjc:compra:pedido-confirmado@2', { detail: pedido }));
    window.dispatchEvent(new CustomEvent('ucjc:compra:pedido-confirmado@2', { detail: pedido }));
    await Promise.resolve();

    const pedidos = el.shadowRoot.querySelectorAll('li.pedido-item');
    expect(pedidos).toHaveLength(1);
    expect(el.shadowRoot.textContent).toContain('3 Producto(s)');

    const filas = el.shadowRoot.querySelectorAll('.productos-tabla tbody tr');
    expect(filas).toHaveLength(2);
    expect(filas[0].querySelectorAll('td')[0].textContent).toBe('Camiseta');
    expect(filas[0].querySelectorAll('td')[1].textContent).toBe('2');
  });

  it('muestra la moneda por defecto y la actualiza según ucjc:descubrimiento:moneda-cambiada@1', async () => {
    const el = document.createElement('ucjc-pedidos');
    document.body.appendChild(el);

    expect(el.shadowRoot.querySelector('[data-moneda]').textContent).toContain('EUR');

    window.dispatchEvent(
      new CustomEvent('ucjc:descubrimiento:moneda-cambiada@1', {
        detail: {
          moneda: 'USD',
          momento: '2026-12-10T10:00:00Z',
        },
      })
    );
    await Promise.resolve();

    expect(el.shadowRoot.querySelector('[data-moneda]').textContent).toContain('USD');

    window.dispatchEvent(
      new CustomEvent('ucjc:descubrimiento:moneda-cambiada@1', {
        detail: {},
      })
    );
    await Promise.resolve();

    expect(el.shadowRoot.querySelector('[data-moneda]').textContent).toContain('EUR');
  });

  it('usa window.ucjcCampus v1 para suscribirse y limpia las escuchas en disconnectedCallback', () => {
    const desuscribir = vi.fn();
    const handlers = {};
    window.ucjcCampus = {
      version: '1',
      escuchar: vi.fn((evento, manejador) => {
        handlers[evento] = manejador;
        return desuscribir;
      }),
    };

    try {
      const el = document.createElement('ucjc-pedidos');
      document.body.appendChild(el);

      expect(window.ucjcCampus.escuchar).toHaveBeenCalledTimes(6);
      expect(Object.keys(handlers)).toEqual([
        'ucjc:compra:pedido-confirmado@1',
        'ucjc:compra:pedido-confirmado@2',
        'ucjc:identidad:sesion-cambiada@1',
        'ucjc:descubrimiento:campana-cambiada@1',
        'ucjc:descubrimiento:moneda-cambiada@1',
        'ucjc:compra:carrito-cambiado@1',
      ]);

      handlers['ucjc:descubrimiento:moneda-cambiada@1']({ detail: { moneda: 'USD' } });
      expect(el.shadowRoot.querySelector('[data-moneda]').textContent).toContain('USD');

      expect(desuscribir).not.toHaveBeenCalled();
      el.remove();
      expect(desuscribir).toHaveBeenCalledTimes(6);
    } finally {
      delete window.ucjcCampus;
    }
  });

  it('comprueba que muestre el carrito, no hay acumulacion de historial y limpia el carrito según ucjc:compra:carrito-cambiado@1', async () => {
    const el = document.createElement('ucjc-pedidos');
    document.body.appendChild(el);

    const carritoInicial = el.shadowRoot.querySelector('[data-carrito]');
    expect(carritoInicial.querySelector('.carrito-letras').textContent).toBe('«No hay carrito pendiente»');
    expect(carritoInicial.querySelector('ul')).toBeNull();

    window.dispatchEvent(
      new CustomEvent('ucjc:compra:carrito-cambiado@1', {
        detail: {
          lineas: [{ productoId: 'prod-101', nombre: 'Camiseta UCJC', precio: 19.99, cantidad: 2 }],
          totalLineas: 2,
          momento: '2026-12-09T16:00:00+01:00',
        },
      })
    );
    await Promise.resolve();

    const carrito = el.shadowRoot.querySelector('[data-carrito]');
    expect(carrito).toBeTruthy();
    expect(carrito.querySelector('.carrito-letras').textContent).toBe('«Tienes un carrito sin terminar»');
    expect(carrito.querySelector('ul > li.pedido-item')).toBeTruthy();
    expect(carrito.textContent).toContain('2 Producto(s)');
    expect(carrito.textContent).toContain('Camiseta UCJC');
    expect(carrito.textContent).toContain('19.99 EUR');
    expect(carrito.textContent).toContain('2026-12-09T16:00:00+01:00');

    window.dispatchEvent(
      new CustomEvent('ucjc:compra:carrito-cambiado@1', {
        detail: {
          lineas: [{ productoId: 'prod-102', nombre: 'Taza UCJC', precio: 12.5, cantidad: 1 }],
          totalLineas: 1,
          momento: '2026-12-09T16:02:00+01:00',
        },
      })
    );
    await Promise.resolve();

    const carritoActualizado = el.shadowRoot.querySelector('[data-carrito]');
    expect(carritoActualizado.querySelectorAll('li.pedido-item')).toHaveLength(1);
    expect(carritoActualizado.textContent).toContain('1 Producto(s)');
    expect(carritoActualizado.textContent).toContain('Taza UCJC');
    expect(carritoActualizado.textContent).not.toContain('Camiseta UCJC');

    window.dispatchEvent(
      new CustomEvent('ucjc:compra:carrito-cambiado@1', {
        detail: {
          lineas: [],
          totalLineas: 0,
          momento: '2026-12-09T16:05:00+01:00',
        },
      })
    );
    await Promise.resolve();

    const carritoVacio = el.shadowRoot.querySelector('[data-carrito]');
    expect(carritoVacio.querySelector('.carrito-letras').textContent).toBe('«No hay carrito pendiente»');
    expect(carritoVacio.querySelector('ul')).toBeNull();
    expect(carritoVacio.querySelector('li.pedido-item')).toBeNull();
  });

  it('actualiza cantidades al añadir o quitar unidades de un producto en ucjc:compra:carrito-cambiado@1', async () => {
    const cantidades = document.createElement('ucjc-pedidos');
    document.body.appendChild(cantidades);

    const emitirCarrito = async (lineas, totalLineas, momento) => {
      window.dispatchEvent(
        new CustomEvent('ucjc:compra:carrito-cambiado@1', {
          detail: { lineas, totalLineas, momento },
        })
      );
      await Promise.resolve();
    };

    await emitirCarrito(
      [{ productoId: 'prod-102', nombre: 'Taza UCJC', precio: 12.5, cantidad: 3 }],
      3,
      '2026-12-09T16:10:00+01:00'
    );

    let carrito = cantidades.shadowRoot.querySelector('[data-carrito]');
    let filas = carrito.querySelectorAll('.productos-tabla tbody tr');
    expect(carrito.textContent).toContain('3 Producto(s)');
    expect(filas).toHaveLength(1);
    expect(filas[0].querySelectorAll('td')[0].textContent).toBe('Taza UCJC');
    expect(filas[0].querySelectorAll('td')[1].textContent).toBe('3');

    await emitirCarrito(
      [
        { productoId: 'prod-102', nombre: 'Taza UCJC', precio: 12.5, cantidad: 3 },
        { productoId: 'prod-101', nombre: 'Camiseta UCJC', precio: 19.99, cantidad: 1 },
      ],
      4,
      '2026-12-09T16:11:00+01:00'
    );

    carrito = cantidades.shadowRoot.querySelector('[data-carrito]');
    filas = carrito.querySelectorAll('.productos-tabla tbody tr');
    expect(carrito.textContent).toContain('4 Producto(s)');
    expect(filas).toHaveLength(2);

    await emitirCarrito(
      [
        { productoId: 'prod-102', nombre: 'Taza UCJC', precio: 12.5, cantidad: 2 },
        { productoId: 'prod-101', nombre: 'Camiseta UCJC', precio: 19.99, cantidad: 1 },
      ],
      3,
      '2026-12-09T16:12:00+01:00'
    );

    carrito = cantidades.shadowRoot.querySelector('[data-carrito]');
    filas = carrito.querySelectorAll('.productos-tabla tbody tr');
    expect(carrito.textContent).toContain('3 Producto(s)');
    expect(filas[0].querySelectorAll('td')[0].textContent).toBe('Taza UCJC');
    expect(filas[0].querySelectorAll('td')[1].textContent).toBe('2');

    await emitirCarrito(
      [{ productoId: 'prod-102', nombre: 'Taza UCJC', precio: 12.5, cantidad: 2 }],
      2,
      '2026-12-09T16:13:00+01:00'
    );

    carrito = cantidades.shadowRoot.querySelector('[data-carrito]');
    filas = carrito.querySelectorAll('.productos-tabla tbody tr');
    expect(carrito.textContent).toContain('2 Producto(s)');
    expect(filas).toHaveLength(1);
    expect(filas[0].querySelectorAll('td')[0].textContent).toBe('Taza UCJC');
    expect(filas[0].querySelectorAll('td')[1].textContent).toBe('2');
  });
});
