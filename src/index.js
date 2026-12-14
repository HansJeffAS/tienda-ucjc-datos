const EVT_PED = 'ucjc:compra:pedido-confirmado@1';
const EVT_PED2 = 'ucjc:compra:pedido-confirmado@2'
const EVT_SES = 'ucjc:identidad:sesion-cambiada@1';
const EVT_CAMP = 'ucjc:descubrimiento:campana-cambiada@1';
const EVT_MON = 'ucjc:descubrimiento:moneda-cambiada@1';
const EVT_CAR = 'ucjc:compra:carrito-cambiado@1';

// Evitamos romper la estructura y la inyección de código convirtiendo los caracteres especiales en entidades HTML eventos.
const esc = (v) =>
  String(v ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');

const css = `
  /* Raíz del Custom Element (<ucjc-pedidos>): hereda tipografía y color base del campus */
  :host { display:block; color:var(--ucjc-ink, #1a242c); font-family:var(--ucjc-font-sans, "Segoe UI", sans-serif); font-size:15px; line-height:1.45; }
  /* Tarjeta exterior con el color de marca */
  .box { background:var(--ucjc-brand, #0b3d4a); border:1px solid var(--ucjc-edge, #0b3d4a); border-radius:var(--ucjc-radius, 6px); padding:var(--ucjc-space, 0.75rem) var(--ucjc-space-lg, 1.25rem); }
  /* Panel interior claro donde van la lista de pedidos y los botones */
  .box2 { background:var(--ucjc-fog, #f3f6f4); border:1px solid var(--ucjc-mist, #e6ece8); border-radius:var(--ucjc-radius, 6px); padding:var(--ucjc-space, 0.75rem) var(--ucjc-space-lg, 1.25rem); margin:var(--ucjc-space, 0.75rem) 0; }
  /* Título principal ("Mis pedidos") con tipografía display del campus */
  h2 { margin:0 0 .35rem; font-family:var(--ucjc-font-display, Georgia, serif); font-size:1.15rem; font-weight:700; color:var(--ucjc-panel, #fbfcfb); }
  /* Título del aviso de carrito pendiente dentro del panel claro */
  .carrito-letras { margin:0 0 .45rem; font-family:var(--ucjc-font-display, Georgia, serif); font-size:1rem; font-weight:700; color:var(--ucjc-brand, #0b3d4a); }
  /* Línea con el usuario y correo electrónico autenticados */
  .meta { color:var(--ucjc-panel, #fbfcfb); font-size:.85rem; margin:0 0 var(--ucjc-space, 0.75rem); }
  /* Etiqueta tipo píldora (campaña y moneda); color-mix crea fondo y borde semitransparentes */
  .pildora { color:var(--ucjc-panel, #fbfcfb); font-size:.85rem; margin:-.25rem .35rem var(--ucjc-space, 0.75rem) 0; display:inline-block; background:color-mix(in srgb, var(--ucjc-panel, #fbfcfb) 16%, transparent); border:1px solid color-mix(in srgb, var(--ucjc-panel, #fbfcfb) 35%, transparent); border-radius:999px; padding:.15rem .65rem; }
  /* Lista de pedidos sin viñetas ni sangría por defecto */
  ul { margin:.3rem 0; padding-left:0; list-style:none; }
  /* Tarjeta individual de cada pedido dentro de la lista */
  li.pedido-item { margin:.45rem 0; background:var(--ucjc-panel, #fbfcfb); border:1px solid var(--ucjc-edge, #0b3d4a); border-radius:var(--ucjc-radius, 6px); padding:.45rem var(--ucjc-space, 0.75rem); }
  /* Píldora con el ID del pedido (PED-...) */
  .badge { display:inline-block; background:var(--ucjc-brand, #0b3d4a); border-radius:999px; padding:.1rem .55rem; font-size:.75rem; color:var(--ucjc-panel, #fbfcfb); }
  /* Botones de acción ("Simular Pedido" y "Mostrar/Ocultar campaña") */
  button { font:inherit; border:1px solid var(--ucjc-brand, #0b3d4a); border-radius:var(--ucjc-radius, 6px); padding:.4rem var(--ucjc-space, 0.75rem); cursor:pointer; background:var(--ucjc-brand, #0b3d4a); color:var(--ucjc-panel, #fbfcfb); margin-top:.5rem; transition:background .2s var(--ucjc-ease, ease); }
  /* Cambio de color al pasar el ratón por encima del botón */
  button:hover { background:var(--ucjc-brand-bright, #146b7a); border-color:var(--ucjc-brand-bright, #146b7a); }
  /* Contorno visible al navegar a los botones con teclado (Tab) */
  button:focus-visible { outline:2px solid var(--ucjc-brand-bright, #146b7a); outline-offset:2px; }
  /* Cabecera desplegable de cada pedido: cursor de mano y evita seleccionar texto al hacer clic */
  details summary { cursor:pointer; user-select:none; outline:none; }
  /* Tabla de desglose de productos; border-collapse une los bordes de las celdas */
  .productos-tabla { width:100%; border-collapse:collapse; margin:.5rem 0 .3rem; font-size:.85rem; color:var(--ucjc-ink, #1a242c); border-top:1px dashed var(--ucjc-brand, #0b3d4a); }
  /* Espaciado interno y línea divisoria inferior de cada celda y encabezado */
  .productos-tabla th, .productos-tabla td { padding:.4rem .5rem; border-bottom:1px solid var(--ucjc-mist, #e6ece8); }
  /* Encabezados de la tabla */
  .productos-tabla th { background:var(--ucjc-fog, #f3f6f4); color:var(--ucjc-brand, #0b3d4a); font-weight:600; text-align:left; }
  /* Centra la 3.ª columna (moneda) */
  .productos-tabla th:nth-child(3), .productos-tabla td:nth-child(3) { text-align:center; }
  /* Alinea a la derecha la 4.ª columna (Precio del Producto) */
  .productos-tabla th:nth-child(4), .productos-tabla td:nth-child(4) { text-align:right; }
  /* Aviso en cursiva cuando un pedido no tiene líneas de producto */
  .sin-productos { font-size:.85rem; color:var(--ucjc-muted, #5a6a76); margin:.4rem 0; font-style:italic; }
  /* Fecha de creación del pedido al pie del desplegable */
  .fecha { display:block; color:var(--ucjc-muted, #5a6a76); font-size:.75rem; margin-top:var(--ucjc-space, 0.75rem); }
`;

class UcjcPedidos extends HTMLElement {
  #pedidos = [];
  #usuarioId = null;
  #email = null;
  #mostrarCampana = true;
  #campana = null;
  #moneda = { moneda: 'EUR' };
  #carrito = null;
  #quitarEscuchas = [];
  #agruparLineas(lineas) {
    if (!Array.isArray(lineas)) return []; // Evitamos errores si no es un array (null, undefined, etc.)
    const mapa = new Map(); // Guardamos las líneas de pedido agrupadas por productoId o nombre y precio, sumando cantidades si se repite el mismo producto.

    for (const l of lineas) {
      const clave = `${l.productoId || l.nombre}-${Number(l.precio) || 0}`; // Clave única para agrupar por productoId o nombre y precio
      const cant = Number(l.cantidad) || 1; // Cantidad por defecto a 1 si no se especifica asegurando que cantidad sea un número válido

      if (mapa.has(clave)) {
        mapa.get(clave).cantidad += cant; // Si ya existe un producto con la misma clave, sumamos la cantidad
      } else {
        mapa.set(clave, { ...l, cantidad: cant }); // Si no existe, lo añadimos al mapa con la cantidad inicial
      }
    }

    return [...mapa.values()]; // Convierte y devuelve un array con las líneas de pedido agrupadas
  }

  #onPed = (e) => {
    const d = e.detail || {};
    if (!d.pedidoId) return; // Si no hay pedidoId, no hacemos nada
    if (this.#pedidos.some((p) => p.pedidoId === d.pedidoId)) return; // Si ya existe un pedido con el mismo pedidoId, no hacemos nada para evitar duplicados
    this.#pedidos = [
      {
        pedidoId: d.pedidoId,
        usuarioId: d.usuarioId,
        creadoEn: d.creadoEn,
        total: Number(d.total) || 0,
        moneda: d.moneda || d.monedas || 'EUR',
        campaña: d.campaña || (this.#campana?.activa ? this.#campana.etiqueta : null),
        lineas: this.#agruparLineas(d.lineas),
      },
      ...this.#pedidos,
    ];
    this.#pintar();
  };

  #onSes = (e) => {
    const d = e.detail || {};
    if (!d.autenticado) {
      this.#usuarioId = null;
      this.#email = null;
      this.#pintar();
      return;
    }
    this.#usuarioId = d.usuario?.id ?? null;
    this.#email = d.usuario?.email ?? null;
    this.#pintar();
  };

  #onCamp = (e) => {
    const d = e.detail || {};
    if (!d.activa) {
      this.#campana = null;
      this.#pintar();
      return;
    }
    this.#campana = {
      activa: true,
      codigo: d.codigo ?? null,
      etiqueta: d.etiqueta || d.codigo || '',
      momento: d.momento ?? null,
    };
    this.#pintar();
  };

  #onMon = (e) => {
    const d = e.detail || {};
    this.#moneda = {
      moneda: d.moneda || 'EUR',
      momento: d.momento ?? null,
    };
    this.#pintar();
  };

  #onCar = (e) => {
    const d = e.detail || {};
    const lineas = Array.isArray(d.lineas) ? d.lineas : [];
    const totalCalculado = lineas.reduce((sum, l) => sum + (Number(l.cantidad) || 0), 0);
    const totalLineas = Number.isFinite(Number(d.totalLineas))
      ? Math.max(0, Number(d.totalLineas))
      : totalCalculado;

    this.#carrito = {
      lineas,
      totalLineas,
      momento: d.momento ?? null,
    };
    this.#pintar();
  };

  #escuchar(evento, manejador) {
    if (window.ucjcCampus?.version === '1') {
      return window.ucjcCampus.escuchar(evento, manejador);
    }
    window.addEventListener(evento, manejador);
    return () => window.removeEventListener(evento, manejador);
  }

  connectedCallback() {
    if (!this.shadowRoot) this.attachShadow({ mode: 'open' });
    if (window.ucjcCampus?.version !== '1') {
      console.warn('[datos] sin ucjcCampus v1; usando valores de reserva');
    }
    this.disconnectedCallback();
    this.#quitarEscuchas = [
      this.#escuchar(EVT_PED, this.#onPed),
      this.#escuchar(EVT_PED2, this.#onPed),
      this.#escuchar(EVT_SES, this.#onSes),
      this.#escuchar(EVT_CAMP, this.#onCamp),
      this.#escuchar(EVT_MON, this.#onMon),
      this.#escuchar(EVT_CAR, this.#onCar),
    ];
    this.#pintar();
  }

  disconnectedCallback() {
    for (const quitar of this.#quitarEscuchas) quitar();
    this.#quitarEscuchas = [];
  }

  #visibles() {
    if (!this.#usuarioId) return [];
    return this.#pedidos.filter((p) => p.usuarioId === this.#usuarioId);
  }

  #pintar() {
    const visibles = this.#visibles();
    const filtro = this.#usuarioId
      ? `👨‍🦱 Usuario: <b>${esc(this.#usuarioId)}</b> — ✉️ Email: <b>${this.#email ? ` ${esc(this.#email)}` : ''}</b>`
      : '';
    const lista = !this.#usuarioId
      ? '<li><i>Inicia sesión para ver «Mis pedidos»</i></li>'
      : visibles.length
        ? visibles
            .map((p) => {
              const totalUnidades = p.lineas.reduce((acc, l) => acc + (Number(l.cantidad) || 1), 0);
              const itemsHtml = totalUnidades
                ? `<table class="productos-tabla">
                    <thead>
                      <tr>
                        <th>Producto</th>
                        <th>Cantidad</th>
                        <th>Moneda</th>
                        <th>Precio del Producto</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${p.lineas
                        .map(
                          (items) => `
                        <tr>
                          <td>${esc(items.nombre) || '—'}</td>
                          <td>${items.cantidad ?? 1}</td>
                          <td>${esc(p.moneda)}</td>
                          <td>${Number(items.precio || 0).toFixed(2)} ${esc(p.moneda)}</td>
                        </tr>`
                        )
                        .join('')}
                    </tbody>
                  </table>`
                : '<p class="sin-productos">Sin detalle de productos</p>';

              return `
                <li class="pedido-item">
                  <details>
                    <summary>
                      <span class="badge">${esc(p.pedidoId)}</span> · Total: <b>${p.total.toFixed(2)} ${esc(p.moneda)}</b> · ${totalUnidades} Producto(s)${this.#mostrarCampana && p.campaña ? ` · <span>Campaña: <b>${esc(p.campaña)}</b></span>` : ''}
                    </summary>
                    ${itemsHtml}
                    <span class="fecha">${esc(p.creadoEn) || ''}</span>
                  </details>
                </li>`;
            })
            .join('')
        : '<li><i>Aún no hay pedidos confirmados para este usuario</i></li>';
        
    const campanaHtml =
      this.#mostrarCampana && this.#campana?.activa && this.#campana?.etiqueta
        ? `<p class="pildora" data-campana>🏷️ Campaña: <b>${esc(this.#campana.etiqueta)}</b></p>`
        : '';

    const monedaHtml =
      this.#moneda
        ? `<p class="pildora" data-moneda>💱 Moneda Seleccionada: <b>${esc(this.#moneda.moneda)}</b></p>`
        : '';
    
    const carritoHtml = (() => {
      if (!this.#carrito) return '';
      const { lineas, totalLineas, momento } = this.#carrito;
      const totalUnidades = lineas.reduce((sum, l) => sum + (Number(l.cantidad) || 0), 0) || totalLineas;
      if (lineas.length === 0 && totalUnidades === 0) return '';

      const detalleCarrito = lineas.length
        ? `<table class="productos-tabla">
            <thead>
              <tr>
                <th>Producto</th>
                <th>Cantidad</th>
                <th>Moneda</th>
                <th>Precio</th>
              </tr>
            </thead>
            <tbody>
              ${lineas
                .map(
                  (l) => `
                <tr>
                  <td>${esc(l.nombre) || '—'}</td>
                  <td>${Number(l.cantidad) || 0}</td>
                  <td>${esc(this.#moneda.moneda)}</td>
                  <td>${Number(l.precio || 0).toFixed(2)} ${esc(this.#moneda.moneda)}</td>
                </tr>`
                )
                .join('')}
            </tbody>
          </table>`
        : '<p class="sin-productos">Sin detalle de productos</p>';

      return `
        <h3 class="carrito-letras">«Tienes un carrito sin terminar»</h3>
        <ul>
          <li class="pedido-item">
            <details>
              <summary>
                <span class="badge">Carrito pendiente</span> · ${totalUnidades} Producto(s)
              </summary>
              ${detalleCarrito}
              <span class="fecha">${esc(momento) || ''}</span>
            </details>
          </li>
        </ul>`;
    })();

    this.shadowRoot.innerHTML = `
      <style>${css}</style>
      <div class="box">
        <h2>Mis pedidos</h2>
        <p class="meta">${filtro}</p>
        ${campanaHtml}
        ${monedaHtml}
        <div class="box2" data-carrito>${carritoHtml || '<b class="carrito-letras">«No hay carrito pendiente»</b>'}</div>
        <div class="box2">
          <ul>${lista}</ul>
          <button type="button" data-a="demo">Simular Pedido</button>
          <button type="button" data-a="toggle-campana">${this.#mostrarCampana ? 'Ocultar campaña' : 'Mostrar campaña'}</button>
        </div>
      </div>`;

    this.shadowRoot.querySelector('[data-a="toggle-campana"]').onclick = () => {
      this.#mostrarCampana = !this.#mostrarCampana;
      this.#pintar();
    };

    this.shadowRoot.querySelector('[data-a="demo"]').onclick = () => {
      if (!this.#usuarioId) {
        this.#usuarioId = 'u-demo';
        this.#email = 'demo@alumno.ucjc.edu';
      }
      this.#onPed({
        detail: {
          pedidoId: `PED-DEMO-${Date.now()}`,
          usuarioId: this.#usuarioId,
          creadoEn: new Date().toISOString(),
          total: 35.99,
          moneda: 'EUR',
          campaña: 'Black Friday UCJC',
          lineas: [
            {
              productoId: 'prod-101',
              nombre: 'Camiseta UCJC',
              precio: 15.99,
              cantidad: 1,
            },
            {
              productoId: 'prod-102',
              nombre: 'Taza UCJC',
              precio: 20.00,
              cantidad: 1,
            }
          ],
        },
      });
      this.#onCar({
        detail: {
          lineas: [
            {
              productoId: 'prod-103',
              nombre: 'Bolígrafo UCJC',
              precio: 2.50,
              cantidad: 3,
            }
          ],
          totalLineas: 3,
          momento: new Date().toISOString(),
        },
      });
    };
  }
}

if (!customElements.get('ucjc-pedidos')) {
  customElements.define('ucjc-pedidos', UcjcPedidos);
}

export default { nombre: 'datos', version: '0.3.0' };
