import { beforeEach, describe, expect, it, vi } from 'vitest';
import mod from './index.js';

describe('ucjc-pedidos (Datos A)', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
  });

  it('exporta metadatos y registra CE canónico', () => {
    expect(mod).toEqual({ nombre: 'datos', version: '0.5.0' });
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

      expect(window.ucjcCampus.escuchar).toHaveBeenCalledTimes(10);
      expect(Object.keys(handlers)).toEqual([
        'ucjc:compra:pedido-confirmado@1',
        'ucjc:compra:pedido-confirmado@2',
        'ucjc:identidad:sesion-cambiada@1',
        'ucjc:descubrimiento:campana-cambiada@1',
        'ucjc:descubrimiento:moneda-cambiada@1',
        'ucjc:compra:carrito-cambiado@1',
        'ucjc:compra:carrito-cambiado@2',
        'ucjc:identidad:preferencias-cambiadas@1',
        'ucjc:descubrimiento:seleccion-cambiada@1',
        'ucjc:compra:checkout-iniciado@1',
      ]);

      handlers['ucjc:descubrimiento:moneda-cambiada@1']({ detail: { moneda: 'USD' } });
      expect(el.shadowRoot.querySelector('[data-moneda]').textContent).toContain('USD');

      expect(desuscribir).not.toHaveBeenCalled();
      el.remove();
      expect(desuscribir).toHaveBeenCalledTimes(10);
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
    const fechaCarritoEs = new Intl.DateTimeFormat('es', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date('2026-12-09T16:00:00+01:00'));
    expect(carrito.textContent).toContain(fechaCarritoEs);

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

  it('escucha ucjc:compra:carrito-cambiado@2 usando su moneda explícita y respeta el escenario camiseta sin romper @1', async () => {
    const el = document.createElement('ucjc-pedidos');
    document.body.appendChild(el);

    // 1. Add camiseta en EUR (@2)
    window.dispatchEvent(
      new CustomEvent('ucjc:compra:carrito-cambiado@2', {
        detail: {
          lineas: [{ productoId: 'prod-101', nombre: 'Camiseta UCJC', precio: 10, cantidad: 1 }],
          totalLineas: 1,
          moneda: 'EUR',
          momento: '2026-12-14T12:55:00+01:00',
        },
      })
    );
    await Promise.resolve();

    let carrito = el.shadowRoot.querySelector('[data-carrito]');
    let filas = carrito.querySelectorAll('.productos-tabla tbody tr');
    expect(carrito.textContent).toContain('1 Producto(s)');
    expect(filas).toHaveLength(1);
    expect([...filas[0].querySelectorAll('td')].map((td) => td.textContent)).toEqual([
      'Camiseta UCJC',
      '1',
      'EUR',
      '10.00 EUR',
    ]);

    // 2. Moneda -> USD y Compra reexpresa y añade la misma camiseta (@2)
    // Aunque moneda-cambiada@1 no haya llegado aún o sea distinta, @2 usa su propia moneda explícita
    window.dispatchEvent(
      new CustomEvent('ucjc:compra:carrito-cambiado@2', {
        detail: {
          lineas: [{ productoId: 'prod-101', nombre: 'Camiseta UCJC', precio: 21.99, cantidad: 2 }],
          totalLineas: 2,
          moneda: 'USD',
          momento: '2026-12-14T13:00:00+01:00',
        },
      })
    );
    await Promise.resolve();

    carrito = el.shadowRoot.querySelector('[data-carrito]');
    filas = carrito.querySelectorAll('.productos-tabla tbody tr');
    expect(carrito.textContent).toContain('2 Producto(s)');
    expect(filas).toHaveLength(1);
    expect([...filas[0].querySelectorAll('td')].map((td) => td.textContent)).toEqual([
      'Camiseta UCJC',
      '2',
      'USD',
      '21.99 USD',
    ]);

    // 3. Moneda -> EUR + add otra vez: 1 línea, qty 3 en EUR
    window.dispatchEvent(
      new CustomEvent('ucjc:descubrimiento:moneda-cambiada@1', {
        detail: { moneda: 'EUR', momento: '2026-12-14T13:02:00+01:00' },
      })
    );
    window.dispatchEvent(
      new CustomEvent('ucjc:compra:carrito-cambiado@2', {
        detail: {
          lineas: [{ productoId: 'prod-101', nombre: 'Camiseta UCJC', precio: 10, cantidad: 3 }],
          totalLineas: 3,
          moneda: 'EUR',
          momento: '2026-12-14T13:03:00+01:00',
        },
      })
    );
    await Promise.resolve();

    carrito = el.shadowRoot.querySelector('[data-carrito]');
    filas = carrito.querySelectorAll('.productos-tabla tbody tr');
    expect(carrito.textContent).toContain('3 Producto(s)');
    expect(filas).toHaveLength(1);
    expect([...filas[0].querySelectorAll('td')].map((td) => td.textContent)).toEqual([
      'Camiseta UCJC',
      '3',
      'EUR',
      '10.00 EUR',
    ]);

    // @1 sigue funcionando y usa la moneda activa del catálogo cuando no trae moneda propia
    window.dispatchEvent(
      new CustomEvent('ucjc:descubrimiento:moneda-cambiada@1', {
        detail: { moneda: 'GBP', momento: '2026-12-14T13:04:00+01:00' },
      })
    );
    window.dispatchEvent(
      new CustomEvent('ucjc:compra:carrito-cambiado@1', {
        detail: {
          lineas: [{ productoId: 'prod-102', nombre: 'Taza UCJC', precio: 8.5, cantidad: 1 }],
          totalLineas: 1,
          momento: '2026-12-14T13:04:30+01:00',
        },
      })
    );
    await Promise.resolve();

    carrito = el.shadowRoot.querySelector('[data-carrito]');
    filas = carrito.querySelectorAll('.productos-tabla tbody tr');
    expect(filas).toHaveLength(1);
    expect([...filas[0].querySelectorAll('td')].map((td) => td.textContent)).toEqual([
      'Taza UCJC',
      '1',
      'GBP',
      '8.50 GBP',
    ]);

    // Carrito vacío por @2 limpia la vista
    window.dispatchEvent(
      new CustomEvent('ucjc:compra:carrito-cambiado@2', {
        detail: {
          lineas: [],
          totalLineas: 0,
          moneda: 'EUR',
          momento: '2026-12-14T13:05:00+01:00',
        },
      })
    );
    await Promise.resolve();

    carrito = el.shadowRoot.querySelector('[data-carrito]');
    expect(carrito.querySelector('.carrito-letras').textContent).toBe('«No hay carrito pendiente»');
    expect(carrito.querySelector('ul')).toBeNull();
  });

  it('cambia etiquetas, densidad y formato de fechas según ucjc:identidad:preferencias-cambiadas@1', async () => {
    const el = document.createElement('ucjc-pedidos');
    document.body.appendChild(el);

    const boxInicial = el.shadowRoot.querySelector('.box');
    expect(boxInicial.getAttribute('data-idioma')).toBe('es');
    expect(boxInicial.getAttribute('data-densidad')).toBe('comoda');
    expect(el.shadowRoot.querySelector('h2').textContent).toBe('Mis pedidos');
    expect(el.shadowRoot.querySelector('[data-preferencias]').textContent).toContain('ES');
    expect(el.shadowRoot.querySelector('[data-preferencias]').textContent).toContain('Cómoda');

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
          pedidoId: 'PED-I18N',
          usuarioId: 'u-1',
          creadoEn: '2026-12-09T16:20:00+01:00',
          total: 25,
          moneda: 'EUR',
          campaña: 'Navidad UCJC',
          lineas: [{ productoId: 'p1', nombre: 'Sudadera UCJC', precio: 25, cantidad: 1 }],
        },
      })
    );
    window.dispatchEvent(
      new CustomEvent('ucjc:compra:carrito-cambiado@1', {
        detail: {
          lineas: [{ productoId: 'p2', nombre: 'Taza UCJC', precio: 10, cantidad: 1 }],
          totalLineas: 1,
          momento: '2026-12-09T16:20:00+01:00',
        },
      })
    );
    await Promise.resolve();

    window.dispatchEvent(
      new CustomEvent('ucjc:identidad:preferencias-cambiadas@1', {
        detail: {
          idioma: 'en',
          densidad: 'compacta',
          momento: '2026-12-09T16:20:00+01:00',
        },
      })
    );
    await Promise.resolve();

    const boxEn = el.shadowRoot.querySelector('.box');
    expect(boxEn.getAttribute('data-idioma')).toBe('en');
    expect(boxEn.getAttribute('data-densidad')).toBe('compacta');
    expect(el.shadowRoot.querySelector('h2').textContent).toBe('My orders');
    expect(el.shadowRoot.querySelector('[data-preferencias]').textContent).toContain('EN');
    expect(el.shadowRoot.querySelector('[data-preferencias]').textContent).toContain('Compact');
    expect(el.shadowRoot.querySelector('[data-moneda]').textContent).toContain('Selected Currency:');
    expect(el.shadowRoot.querySelector('[data-carrito] .carrito-letras').textContent).toBe(
      '«You have an unfinished cart»'
    );
    expect(el.shadowRoot.querySelector('[data-a="demo"]').textContent).toBe('Simulate Order');
    expect(el.shadowRoot.querySelector('[data-a="toggle-campana"]').textContent).toBe('Hide campaign');

    const fechaEn = new Intl.DateTimeFormat('en', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date('2026-12-09T16:20:00+01:00'));
    const fechasEn = [...el.shadowRoot.querySelectorAll('.fecha')].map((f) => f.textContent);
    expect(fechasEn).toEqual([fechaEn, fechaEn]);

    const tablasCompactas = el.shadowRoot.querySelectorAll('.productos-tabla');
    expect(tablasCompactas).toHaveLength(2);
    for (const tabla of tablasCompactas) {
      expect([...tabla.querySelectorAll('thead th')].map((th) => th.textContent)).toEqual([
        'Product',
        'Quantity',
      ]);
      expect(tabla.querySelectorAll('tbody tr:first-child td')).toHaveLength(2);
    }

    window.dispatchEvent(
      new CustomEvent('ucjc:identidad:preferencias-cambiadas@1', {
        detail: {
          idioma: 'lt',
          densidad: 'comoda',
          momento: '2026-12-09T16:25:00+01:00',
        },
      })
    );
    await Promise.resolve();

    const boxLt = el.shadowRoot.querySelector('.box');
    expect(boxLt.getAttribute('data-idioma')).toBe('lt');
    expect(boxLt.getAttribute('data-densidad')).toBe('comoda');
    expect(el.shadowRoot.querySelector('h2').textContent).toBe('Mano užsakymai');
    expect(el.shadowRoot.querySelector('[data-preferencias]').textContent).toContain('LT');
    expect(el.shadowRoot.querySelector('[data-preferencias]').textContent).toContain('Patogus');
    expect(el.shadowRoot.querySelector('[data-a="demo"]').textContent).toBe('Imituoti užsakymą');

    const tablasComodas = el.shadowRoot.querySelectorAll('.productos-tabla');
    expect(tablasComodas).toHaveLength(2);
    expect([...tablasComodas[0].querySelectorAll('thead th')].map((th) => th.textContent)).toEqual([
      'Prekė',
      'Kiekis',
      'Valiuta',
      'Kaina',
    ]);
    expect([...tablasComodas[1].querySelectorAll('thead th')].map((th) => th.textContent)).toEqual([
      'Prekė',
      'Kiekis',
      'Valiuta',
      'Prekės kaina',
    ]);
    expect(tablasComodas[0].querySelectorAll('tbody tr:first-child td')).toHaveLength(4);
    expect(tablasComodas[1].querySelectorAll('tbody tr:first-child td')).toHaveLength(4);

    const fechaLt = new Intl.DateTimeFormat('lt', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date('2026-12-09T16:20:00+01:00'));
    expect(el.shadowRoot.querySelector('.fecha').textContent).toBe(fechaLt);
  });

  it('soporta variantes regionales BCP 47 y valores de reserva en preferencias', async () => {
    const el = document.createElement('ucjc-pedidos');
    document.body.appendChild(el);

    window.dispatchEvent(
      new CustomEvent('ucjc:identidad:preferencias-cambiadas@1', {
        detail: {
          idioma: 'en-GB',
          densidad: 'compacta',
          momento: '2026-12-09T16:20:00+01:00',
        },
      })
    );
    await Promise.resolve();

    expect(el.shadowRoot.querySelector('h2').textContent).toBe('My orders');
    expect(el.shadowRoot.querySelector('.box').getAttribute('data-densidad')).toBe('compacta');

    window.dispatchEvent(
      new CustomEvent('ucjc:identidad:preferencias-cambiadas@1', {
        detail: {},
      })
    );
    await Promise.resolve();

    expect(el.shadowRoot.querySelector('h2').textContent).toBe('Mis pedidos');
    expect(el.shadowRoot.querySelector('.box').getAttribute('data-idioma')).toBe('es');
    expect(el.shadowRoot.querySelector('.box').getAttribute('data-densidad')).toBe('comoda');
  });

  it('muestra la selección y la correlaciona con el historial de pedidos según ucjc:descubrimiento:seleccion-cambiada@1', async () => {
    const el = document.createElement('ucjc-pedidos');
    document.body.appendChild(el);

    expect(el.shadowRoot.querySelector('[data-seleccion]')).toBeNull();

    // Pedido de otro usuario con prod-999 no debe correlacionarse con u-1
    window.dispatchEvent(
      new CustomEvent('ucjc:compra:pedido-confirmado@2', {
        detail: {
          pedidoId: 'PED-OTRO',
          usuarioId: 'u-2',
          creadoEn: '2026-12-09T10:00:00+01:00',
          total: 15,
          moneda: 'EUR',
          lineas: [{ productoId: 'prod-999', nombre: 'Gorra UCJC', precio: 15, cantidad: 1 }],
        },
      })
    );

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
          pedidoId: 'PED-101',
          usuarioId: 'u-1',
          creadoEn: '2026-12-09T11:00:00+01:00',
          total: 39.98,
          moneda: 'EUR',
          lineas: [
            { productoId: 'prod-101', nombre: 'Camiseta UCJC', precio: 19.99, cantidad: 2 },
          ],
        },
      })
    );

    window.dispatchEvent(
      new CustomEvent('ucjc:compra:pedido-confirmado@2', {
        detail: {
          pedidoId: 'PED-102',
          usuarioId: 'u-1',
          creadoEn: '2026-12-09T12:00:00+01:00',
          total: 29.99,
          moneda: 'EUR',
          lineas: [
            { productoId: 'prod-101', nombre: 'Camiseta UCJC', precio: 19.99, cantidad: 1 },
            { productoId: 'prod-102', nombre: 'Taza UCJC', precio: 10, cantidad: 1 },
          ],
        },
      })
    );

    window.dispatchEvent(
      new CustomEvent('ucjc:descubrimiento:seleccion-cambiada@1', {
        detail: {
          productoId: 'prod-101',
          nombre: 'Camiseta UCJC',
          precio: 19.99,
          momento: '2026-12-09T16:35:00+01:00',
        },
      })
    );
    await Promise.resolve();

    const seleccion = el.shadowRoot.querySelector('[data-seleccion]');
    expect(seleccion).toBeTruthy();
    expect(seleccion.getAttribute('data-seleccion')).toBe('prod-101');
    expect(seleccion.textContent).toContain('Camiseta UCJC');
    expect(seleccion.textContent).toContain('19.99 EUR');
    const fechaSel = new Intl.DateTimeFormat('es', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date('2026-12-09T16:35:00+01:00'));
    expect(seleccion.textContent).toContain(fechaSel);
    expect(seleccion.querySelector('[data-seleccion-historial]').textContent).toBe(
      'Ya pedido: 3 ud(s). en 2 pedido(s)'
    );

    const pedidosCoincidentes = el.shadowRoot.querySelectorAll('li.pedido-item.coincide-seleccion');
    expect(pedidosCoincidentes).toHaveLength(2);
    expect(el.shadowRoot.querySelectorAll('tr.fila-seleccionada')).toHaveLength(2);

    // Producto sin pedidos previos del usuario autenticado (aunque u-2 sí lo compró)
    window.dispatchEvent(
      new CustomEvent('ucjc:descubrimiento:seleccion-cambiada@1', {
        detail: {
          productoId: 'prod-999',
          nombre: 'Gorra UCJC',
          precio: 15,
          momento: '2026-12-09T16:35:30+01:00',
        },
      })
    );
    await Promise.resolve();

    const seleccionSinHistorial = el.shadowRoot.querySelector('[data-seleccion]');
    expect(seleccionSinHistorial.textContent).toContain('Gorra UCJC');
    expect(seleccionSinHistorial.querySelector('[data-seleccion-historial]').textContent).toBe(
      'Sin pedidos previos'
    );
    expect(el.shadowRoot.querySelectorAll('li.pedido-item.coincide-seleccion')).toHaveLength(0);
    expect(el.shadowRoot.querySelectorAll('tr.fila-seleccionada')).toHaveLength(0);

    // Ficha cerrada (productoId: null) oculta la píldora y los resaltados
    window.dispatchEvent(
      new CustomEvent('ucjc:descubrimiento:seleccion-cambiada@1', {
        detail: {
          productoId: null,
          nombre: null,
          precio: null,
          momento: '2026-12-09T16:36:00+01:00',
        },
      })
    );
    await Promise.resolve();

    expect(el.shadowRoot.querySelector('[data-seleccion]')).toBeNull();
    expect(el.shadowRoot.querySelectorAll('li.pedido-item.coincide-seleccion')).toHaveLength(0);
  });

  it('traduce la selección y usa la moneda activa ante cambios de preferencias y divisa', async () => {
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
          pedidoId: 'PED-EN',
          usuarioId: 'u-1',
          creadoEn: '2026-12-09T12:00:00Z',
          total: 20,
          moneda: 'USD',
          lineas: [{ productoId: 'prod-102', nombre: 'Taza UCJC', precio: 20, cantidad: 1 }],
        },
      })
    );
    window.dispatchEvent(
      new CustomEvent('ucjc:descubrimiento:moneda-cambiada@1', {
        detail: { moneda: 'USD', momento: '2026-12-09T16:00:00Z' },
      })
    );
    window.dispatchEvent(
      new CustomEvent('ucjc:identidad:preferencias-cambiadas@1', {
        detail: { idioma: 'en', densidad: 'comoda', momento: '2026-12-09T16:00:00Z' },
      })
    );
    window.dispatchEvent(
      new CustomEvent('ucjc:descubrimiento:seleccion-cambiada@1', {
        detail: {
          productoId: 'prod-102',
          nombre: 'Taza UCJC',
          precio: 9.95,
          momento: '2026-12-09T16:35:00+01:00',
        },
      })
    );
    await Promise.resolve();

    const seleccion = el.shadowRoot.querySelector('[data-seleccion]');
    expect(seleccion.textContent).toContain('Selected:');
    expect(seleccion.textContent).toContain('9.95 USD');
    expect(seleccion.querySelector('[data-seleccion-historial]').textContent).toBe(
      'Already ordered: 1 unit(s) in 1 order(s)'
    );
    expect(el.shadowRoot.querySelector('.badge-seleccion').textContent).toBe('Matches selection');
  });

  it('prepara la vista «Mis pedidos» con skeleton y foco al recibir ucjc:compra:checkout-iniciado@1 y lo limpia al confirmar el pedido', async () => {
    const el = document.createElement('ucjc-pedidos');
    document.body.appendChild(el);

    const panelPedidosInicial = el.shadowRoot.querySelector('[data-pedidos]');
    expect(panelPedidosInicial.classList.contains('box2-foco')).toBe(false);
    expect(el.shadowRoot.querySelector('[data-checkout]')).toBeNull();

    window.dispatchEvent(
      new CustomEvent('ucjc:compra:checkout-iniciado@1', {
        detail: {
          totalLineas: 2,
          totalImporte: 39.98,
          moneda: 'EUR',
          momento: '2026-12-09T16:30:00+01:00',
        },
      })
    );
    await Promise.resolve();

    const panelPedidosFoco = el.shadowRoot.querySelector('[data-pedidos]');
    const checkout = el.shadowRoot.querySelector('[data-checkout]');
    expect(panelPedidosFoco.classList.contains('box2-foco')).toBe(true);
    expect(panelPedidosFoco.getAttribute('data-checkout-foco')).toBe('true');
    expect(checkout).toBeTruthy();
    expect(checkout.querySelector('[data-checkout-spinner]')).toBeTruthy();
    expect(checkout.querySelector('[data-checkout-skeleton]')).toBeNull();
    expect(checkout.textContent).toContain('«Pedido en curso»');
    expect(checkout.textContent).toContain('Preparando «Mis pedidos» · Esperando confirmación del pedido…');
    expect(checkout.textContent).toContain('2 Producto(s)');
    expect(checkout.textContent).toContain('39.98 EUR');

    const fechaCheckoutEs = new Intl.DateTimeFormat('es', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date('2026-12-09T16:30:00+01:00'));
    expect(checkout.querySelector('.fecha').textContent).toBe(fechaCheckoutEs);

    // Al iniciar sesión y confirmar el pedido, se limpia el estado de checkout en curso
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
          pedidoId: 'PED-CHK-1',
          usuarioId: 'u-1',
          creadoEn: '2026-12-09T16:32:00+01:00',
          total: 39.98,
          moneda: 'EUR',
          lineas: [{ productoId: 'prod-101', nombre: 'Camiseta UCJC', precio: 19.99, cantidad: 2 }],
        },
      })
    );
    await Promise.resolve();

    expect(el.shadowRoot.querySelector('[data-checkout]')).toBeNull();
    expect(el.shadowRoot.querySelector('[data-pedidos]').classList.contains('box2-foco')).toBe(false);
    expect(el.shadowRoot.textContent).toContain('PED-CHK-1');
  });

  it('traduce el aviso de checkout en curso y limpia el estado si el carrito se vacía o totalLineas < 1', async () => {
    const el = document.createElement('ucjc-pedidos');
    document.body.appendChild(el);

    window.dispatchEvent(
      new CustomEvent('ucjc:identidad:preferencias-cambiadas@1', {
        detail: { idioma: 'en', densidad: 'compacta', momento: '2026-12-09T16:30:00+01:00' },
      })
    );
    window.dispatchEvent(
      new CustomEvent('ucjc:compra:checkout-iniciado@1', {
        detail: {
          totalLineas: 3,
          totalImporte: 55.5,
          moneda: 'GBP',
          momento: '2026-12-09T16:30:00+01:00',
        },
      })
    );
    await Promise.resolve();

    const checkoutEn = el.shadowRoot.querySelector('[data-checkout]');
    expect(checkoutEn).toBeTruthy();
    expect(checkoutEn.textContent).toContain('«Order in progress»');
    expect(checkoutEn.textContent).toContain('Preparing «My orders» · Waiting for order confirmation…');
    expect(checkoutEn.textContent).toContain('3 Product(s)');
    expect(checkoutEn.textContent).toContain('55.50 GBP');

    window.dispatchEvent(
      new CustomEvent('ucjc:identidad:preferencias-cambiadas@1', {
        detail: { idioma: 'lt', densidad: 'comoda', momento: '2026-12-09T16:30:30+01:00' },
      })
    );
    await Promise.resolve();

    const checkoutLt = el.shadowRoot.querySelector('[data-checkout]');
    expect(checkoutLt.textContent).toContain('«Užsakymas vykdomas»');
    expect(checkoutLt.textContent).toContain('Ruošiamas «Mano užsakymai» · Laukiama užsakymo patvirtinimo…');
    expect(checkoutLt.textContent).toContain('3 Prekė(-s)');

    // Carrito vaciado limpia el checkout pendiente
    window.dispatchEvent(
      new CustomEvent('ucjc:compra:carrito-cambiado@1', {
        detail: { lineas: [], totalLineas: 0, momento: '2026-12-09T16:31:00+01:00' },
      })
    );
    await Promise.resolve();
    expect(el.shadowRoot.querySelector('[data-checkout]')).toBeNull();

    // totalLineas < 1 no activa el checkout
    window.dispatchEvent(
      new CustomEvent('ucjc:compra:checkout-iniciado@1', {
        detail: { totalLineas: 0, totalImporte: 0, moneda: 'EUR', momento: '2026-12-09T16:31:10+01:00' },
      })
    );
    await Promise.resolve();
    expect(el.shadowRoot.querySelector('[data-checkout]')).toBeNull();
  });

  it('emite ucjc:datos:lista-pedidos-cambiada@1 en login, pedido-confirmado@1/@2, logout (F-FLU) y refresco', async () => {
    const el = document.createElement('ucjc-pedidos');
    document.body.appendChild(el);

    const eventos = [];
    const onLista = (e) => eventos.push(e.detail);
    window.addEventListener('ucjc:datos:lista-pedidos-cambiada@1', onLista);

    try {
      // Pedido previo de otro usuario antes de iniciar sesión
      window.dispatchEvent(
        new CustomEvent('ucjc:compra:pedido-confirmado@1', {
          detail: {
            pedidoId: 'PED-OTRO-1',
            usuarioId: 'u-otro',
            creadoEn: '2026-12-09T15:00:00Z',
            total: 10,
            moneda: 'EUR',
            lineas: [],
          },
        })
      );
      expect(eventos).toHaveLength(1);
      expect(eventos[0]).toMatchObject({
        usuarioId: null,
        totalPedidos: 0,
        ultimoPedidoId: null,
      });
      expect(Number.isNaN(Date.parse(eventos[0].momento))).toBe(false);

      // Login de u-123: lista vacía inicialmente (no cuenta los de u-otro)
      window.dispatchEvent(
        new CustomEvent('ucjc:identidad:sesion-cambiada@1', {
          detail: {
            autenticado: true,
            usuario: { id: 'u-123', email: 'u123@ucjc.edu' },
          },
        })
      );
      expect(eventos).toHaveLength(2);
      expect(eventos[1]).toMatchObject({
        usuarioId: 'u-123',
        totalPedidos: 0,
        ultimoPedidoId: null,
      });

      const resumenInicial = el.shadowRoot.querySelector('[data-resumen-pedidos]');
      expect(resumenInicial.getAttribute('data-total-pedidos')).toBe('0');
      expect(resumenInicial.textContent).toContain('No hay pedidos realizados');

      // Pedido confirmado @1 y @2 para u-123
      window.dispatchEvent(
        new CustomEvent('ucjc:compra:pedido-confirmado@1', {
          detail: {
            pedidoId: 'PED-2026-1100',
            usuarioId: 'u-123',
            creadoEn: '2026-12-09T16:20:00+01:00',
            total: 20,
            moneda: 'EUR',
            lineas: [{ productoId: 'p1', nombre: 'Taza', precio: 20, cantidad: 1 }],
          },
        })
      );
      window.dispatchEvent(
        new CustomEvent('ucjc:compra:pedido-confirmado@2', {
          detail: {
            pedidoId: 'PED-2026-1101',
            usuarioId: 'u-123',
            creadoEn: '2026-12-09T16:25:00+01:00',
            total: 35,
            moneda: 'EUR',
            lineas: [{ productoId: 'p2', nombre: 'Sudadera', precio: 35, cantidad: 1 }],
          },
        })
      );

      expect(eventos).toHaveLength(4);
      expect(eventos[2]).toMatchObject({
        usuarioId: 'u-123',
        totalPedidos: 1,
        ultimoPedidoId: 'PED-2026-1100',
      });
      expect(eventos[3]).toMatchObject({
        usuarioId: 'u-123',
        totalPedidos: 2,
        ultimoPedidoId: 'PED-2026-1101',
      });

      // Duplicado no vuelve a emitir
      window.dispatchEvent(
        new CustomEvent('ucjc:compra:pedido-confirmado@2', {
          detail: {
            pedidoId: 'PED-2026-1101',
            usuarioId: 'u-123',
            creadoEn: '2026-12-09T16:25:00+01:00',
            total: 35,
            moneda: 'EUR',
            lineas: [{ productoId: 'p2', nombre: 'Sudadera', precio: 35, cantidad: 1 }],
          },
        })
      );
      expect(eventos).toHaveLength(4);

      const resumenConPedidos = el.shadowRoot.querySelector('[data-resumen-pedidos]');
      expect(resumenConPedidos.getAttribute('data-total-pedidos')).toBe('2');
      expect(resumenConPedidos.textContent).toContain('2');
      expect(resumenConPedidos.textContent).toContain('PED-2026-1101');
      expect(resumenConPedidos.querySelector('[data-sync-iso]').getAttribute('data-sync-iso')).toBe(
        eventos[3].momento
      );

      // Refresco manual
      el.shadowRoot.querySelector('[data-a="refrescar"]').click();
      expect(eventos).toHaveLength(5);
      expect(eventos[4]).toMatchObject({
        usuarioId: 'u-123',
        totalPedidos: 2,
        ultimoPedidoId: 'PED-2026-1101',
      });

      // Logout (F-FLU: lista vacía, usuarioId null y totalPedidos 0)
      window.dispatchEvent(
        new CustomEvent('ucjc:identidad:sesion-cambiada@1', {
          detail: { autenticado: false, usuario: null },
        })
      );
      expect(eventos).toHaveLength(6);
      expect(eventos[5]).toMatchObject({
        usuarioId: null,
        totalPedidos: 0,
        ultimoPedidoId: null,
      });
      expect(el.shadowRoot.querySelectorAll('li.pedido-item')).toHaveLength(0);
      expect(el.shadowRoot.querySelector('[data-resumen-pedidos]').getAttribute('data-total-pedidos')).toBe('0');
    } finally {
      window.removeEventListener('ucjc:datos:lista-pedidos-cambiada@1', onLista);
    }
  });

  it('usa window.ucjcCampus.emitir v1 para ucjc:datos:lista-pedidos-cambiada@1 y traduce el resumen', async () => {
    const handlers = {};
    const emitir = vi.fn();
    window.ucjcCampus = {
      version: '1',
      escuchar: vi.fn((evento, manejador) => {
        handlers[evento] = manejador;
        return () => {};
      }),
      emitir,
    };

    try {
      const el = document.createElement('ucjc-pedidos');
      document.body.appendChild(el);

      handlers['ucjc:identidad:preferencias-cambiadas@1']({
        detail: { idioma: 'en', densidad: 'comoda', momento: '2026-12-09T16:20:00+01:00' },
      });
      handlers['ucjc:identidad:sesion-cambiada@1']({
        detail: { autenticado: true, usuario: { id: 'u-campus', email: 'c@ucjc.edu' } },
      });
      handlers['ucjc:compra:pedido-confirmado@2']({
        detail: {
          pedidoId: 'PED-CAMPUS-1',
          usuarioId: 'u-campus',
          creadoEn: '2026-12-09T16:25:00+01:00',
          total: 42,
          moneda: 'EUR',
          lineas: [{ productoId: 'p1', nombre: 'Notebook', precio: 42, cantidad: 1 }],
        },
      });

      expect(emitir).toHaveBeenCalledTimes(4);
      expect(emitir).toHaveBeenNthCalledWith(
        1,
        'ucjc:datos:lista-pedidos-cambiada@1',
        expect.objectContaining({
          usuarioId: 'u-campus',
          totalPedidos: 0,
          ultimoPedidoId: null,
        })
      );
      expect(emitir).toHaveBeenNthCalledWith(
        2,
        'ucjc:datos:lista-pedidos-cambiada@2',
        expect.objectContaining({
          usuarioId: 'u-campus',
          totalPedidos: 0,
          ultimoPedidoId: null,
          causa: 'login',
          revision: 1,
        })
      );
      expect(emitir).toHaveBeenNthCalledWith(
        3,
        'ucjc:datos:lista-pedidos-cambiada@1',
        expect.objectContaining({
          usuarioId: 'u-campus',
          totalPedidos: 1,
          ultimoPedidoId: 'PED-CAMPUS-1',
        })
      );
      expect(emitir).toHaveBeenNthCalledWith(
        4,
        'ucjc:datos:lista-pedidos-cambiada@2',
        expect.objectContaining({
          usuarioId: 'u-campus',
          totalPedidos: 1,
          ultimoPedidoId: 'PED-CAMPUS-1',
          causa: 'pedido',
          revision: 2,
        })
      );

      const resumenEn = el.shadowRoot.querySelector('[data-resumen-pedidos]');
      expect(resumenEn.textContent).toContain('Total orders:');
      expect(resumenEn.textContent).toContain('Last order:');
      expect(resumenEn.querySelector('[data-a="refrescar"]').textContent).toContain('Refresh');
    } finally {
      delete window.ucjcCampus;
    }
  });

  it('emite ucjc:datos:lista-pedidos-cambiada@2 con causa y revision estrictamente creciente por usuario y para null tras logout', async () => {
    const el = document.createElement('ucjc-pedidos');
    document.body.appendChild(el);

    const eventosV1 = [];
    const eventosV2 = [];
    const onV1 = (e) => eventosV1.push(e.detail);
    const onV2 = (e) => eventosV2.push(e.detail);
    window.addEventListener('ucjc:datos:lista-pedidos-cambiada@1', onV1);
    window.addEventListener('ucjc:datos:lista-pedidos-cambiada@2', onV2);

    try {
      // Pedido sin sesión no emite @2 (solo @1)
      window.dispatchEvent(
        new CustomEvent('ucjc:compra:pedido-confirmado@2', {
          detail: {
            pedidoId: 'PED-SIN-SESION',
            usuarioId: 'u-123',
            creadoEn: '2026-12-14T15:50:00+01:00',
            total: 10,
            moneda: 'EUR',
            lineas: [{ productoId: 'p0', nombre: 'Llavero', precio: 10, cantidad: 1 }],
          },
        })
      );
      expect(eventosV1).toHaveLength(1);
      expect(eventosV2).toHaveLength(0);

      // Login de u-123: recupera el pedido ya guardado en almacén con causa "login" y revision 1
      window.dispatchEvent(
        new CustomEvent('ucjc:identidad:sesion-cambiada@1', {
          detail: {
            autenticado: true,
            usuario: { id: 'u-123', email: 'u123@ucjc.edu' },
          },
        })
      );
      expect(eventosV2).toHaveLength(1);
      expect(eventosV2[0]).toMatchObject({
        usuarioId: 'u-123',
        totalPedidos: 1,
        ultimoPedidoId: 'PED-SIN-SESION',
        causa: 'login',
        revision: 1,
      });
      expect(Number.isNaN(Date.parse(eventosV2[0].momento))).toBe(false);

      // Pedido de otro usuario con sesión abierta no debe emitir @2 para u-123
      window.dispatchEvent(
        new CustomEvent('ucjc:compra:pedido-confirmado@2', {
          detail: {
            pedidoId: 'PED-OTRO-USER',
            usuarioId: 'u-999',
            creadoEn: '2026-12-14T15:55:00+01:00',
            total: 15,
            moneda: 'EUR',
            lineas: [{ productoId: 'p9', nombre: 'Gorra', precio: 15, cantidad: 1 }],
          },
        })
      );
      expect(eventosV2).toHaveLength(1);

      // Pedido confirmado @1 y @2 para u-123: causa "pedido", revision 2 y 3
      window.dispatchEvent(
        new CustomEvent('ucjc:compra:pedido-confirmado@1', {
          detail: {
            pedidoId: 'PED-2026-1213',
            usuarioId: 'u-123',
            creadoEn: '2026-12-14T15:58:00+01:00',
            total: 20,
            moneda: 'EUR',
            lineas: [{ productoId: 'p1', nombre: 'Taza', precio: 20, cantidad: 1 }],
          },
        })
      );
      window.dispatchEvent(
        new CustomEvent('ucjc:compra:pedido-confirmado@2', {
          detail: {
            pedidoId: 'PED-2026-1214',
            usuarioId: 'u-123',
            creadoEn: '2026-12-14T16:00:00+01:00',
            total: 35,
            moneda: 'EUR',
            lineas: [{ productoId: 'p2', nombre: 'Sudadera', precio: 35, cantidad: 1 }],
          },
        })
      );

      expect(eventosV2).toHaveLength(3);
      expect(eventosV2[1]).toMatchObject({
        usuarioId: 'u-123',
        totalPedidos: 2,
        ultimoPedidoId: 'PED-2026-1213',
        causa: 'pedido',
        revision: 2,
      });
      expect(eventosV2[2]).toMatchObject({
        usuarioId: 'u-123',
        totalPedidos: 3,
        ultimoPedidoId: 'PED-2026-1214',
        causa: 'pedido',
        revision: 3,
      });

      // Logout: serie aparte para usuarioId: null empezando en revision 1
      window.dispatchEvent(
        new CustomEvent('ucjc:identidad:sesion-cambiada@1', {
          detail: { autenticado: false, usuario: null },
        })
      );
      expect(eventosV2).toHaveLength(4);
      expect(eventosV2[3]).toMatchObject({
        usuarioId: null,
        totalPedidos: 0,
        ultimoPedidoId: null,
        causa: 'logout',
        revision: 1,
      });

      // Segundo login de u-123: conserva pedidos y sigue la serie en revision 4
      window.dispatchEvent(
        new CustomEvent('ucjc:identidad:sesion-cambiada@1', {
          detail: {
            autenticado: true,
            usuario: { id: 'u-123', email: 'u123@ucjc.edu' },
          },
        })
      );
      expect(eventosV2).toHaveLength(5);
      expect(eventosV2[4]).toMatchObject({
        usuarioId: 'u-123',
        totalPedidos: 3,
        ultimoPedidoId: 'PED-2026-1214',
        causa: 'login',
        revision: 4,
      });

      // Login de otro usuario u-999: su propia serie empieza en revision 1
      window.dispatchEvent(
        new CustomEvent('ucjc:identidad:sesion-cambiada@1', {
          detail: {
            autenticado: true,
            usuario: { id: 'u-999', email: 'u999@ucjc.edu' },
          },
        })
      );
      expect(eventosV2).toHaveLength(6);
      expect(eventosV2[5]).toMatchObject({
        usuarioId: 'u-999',
        totalPedidos: 1,
        ultimoPedidoId: 'PED-OTRO-USER',
        causa: 'login',
        revision: 1,
      });

      // Segundo logout: la serie de null avanza a revision 2
      window.dispatchEvent(
        new CustomEvent('ucjc:identidad:sesion-cambiada@1', {
          detail: { autenticado: false, usuario: null },
        })
      );
      expect(eventosV2).toHaveLength(7);
      expect(eventosV2[6]).toMatchObject({
        usuarioId: null,
        totalPedidos: 0,
        ultimoPedidoId: null,
        causa: 'logout',
        revision: 2,
      });
    } finally {
      window.removeEventListener('ucjc:datos:lista-pedidos-cambiada@1', onV1);
      window.removeEventListener('ucjc:datos:lista-pedidos-cambiada@2', onV2);
    }
  });

  it('emite ucjc:datos:lista-pedidos-cambiada@2 con causa "carga" al montar la pieza con sesión ya abierta', () => {
    const emitir = vi.fn();
    window.ucjcCampus = {
      version: '1',
      escuchar: vi.fn((evento, manejador) => {
        if (evento === 'ucjc:compra:pedido-confirmado@2') {
          manejador({
            detail: {
              pedidoId: 'PED-PRE-1',
              usuarioId: 'u-carga',
              creadoEn: '2026-12-14T14:00:00+01:00',
              total: 18,
              moneda: 'EUR',
              lineas: [{ productoId: 'p1', nombre: 'Libreta', precio: 18, cantidad: 1 }],
            },
          });
        }
        if (evento === 'ucjc:identidad:sesion-cambiada@1') {
          manejador({
            detail: {
              autenticado: true,
              usuario: { id: 'u-carga', email: 'carga@ucjc.edu' },
            },
          });
        }
        return () => {};
      }),
      emitir,
    };

    try {
      const el = document.createElement('ucjc-pedidos');
      document.body.appendChild(el);

      expect(emitir).toHaveBeenCalledTimes(3);
      expect(emitir).toHaveBeenNthCalledWith(
        1,
        'ucjc:datos:lista-pedidos-cambiada@1',
        expect.objectContaining({
          usuarioId: null,
          totalPedidos: 0,
          ultimoPedidoId: null,
        })
      );
      expect(emitir).toHaveBeenNthCalledWith(
        2,
        'ucjc:datos:lista-pedidos-cambiada@1',
        expect.objectContaining({
          usuarioId: 'u-carga',
          totalPedidos: 1,
          ultimoPedidoId: 'PED-PRE-1',
        })
      );
      expect(emitir).toHaveBeenNthCalledWith(
        3,
        'ucjc:datos:lista-pedidos-cambiada@2',
        expect.objectContaining({
          usuarioId: 'u-carga',
          totalPedidos: 1,
          ultimoPedidoId: 'PED-PRE-1',
          causa: 'carga',
          revision: 1,
        })
      );

      // Reconectar la pieza ya autenticada sin replay vuelve a emitir causa "carga" con revision 2
      emitir.mockClear();
      window.ucjcCampus.escuchar = vi.fn(() => () => {});
      el.remove();
      document.body.appendChild(el);

      expect(emitir).toHaveBeenCalledTimes(2);
      expect(emitir).toHaveBeenNthCalledWith(
        2,
        'ucjc:datos:lista-pedidos-cambiada@2',
        expect.objectContaining({
          usuarioId: 'u-carga',
          totalPedidos: 1,
          ultimoPedidoId: 'PED-PRE-1',
          causa: 'carga',
          revision: 2,
        })
      );
    } finally {
      delete window.ucjcCampus;
    }
  });
});
