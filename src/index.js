const EVT_PED = 'ucjc:compra:pedido-confirmado@1';
const EVT_PED2 = 'ucjc:compra:pedido-confirmado@2'
const EVT_SES = 'ucjc:identidad:sesion-cambiada@1';
const EVT_CAMP = 'ucjc:descubrimiento:campana-cambiada@1';
const EVT_MON = 'ucjc:descubrimiento:moneda-cambiada@1';
const EVT_CAR = 'ucjc:compra:carrito-cambiado@1';
const EVT_CAR2 = 'ucjc:compra:carrito-cambiado@2';
const EVT_LIKE = 'ucjc:identidad:preferencias-cambiadas@1';
const EVT_SEL = 'ucjc:descubrimiento:seleccion-cambiada@1';
const EVT_CHECK = 'ucjc:compra:checkout-iniciado@1';
const EVT_LIST = 'ucjc:datos:lista-pedidos-cambiada@1';
const EVT_LIST2 = 'ucjc:datos:lista-pedidos-cambiada@2';

const TEXTOS = {
  es: {
    titulo: 'Mis pedidos',
    usuario: 'Usuario:',
    email: 'Email:',
    sinSesion: 'Inicia sesión para ver «Mis pedidos»',
    sinPedidos: 'Aún no hay pedidos confirmados para este usuario',
    producto: 'Producto',
    cantidad: 'Cantidad',
    moneda: 'Moneda',
    precioProducto: 'Precio del Producto',
    precio: 'Precio',
    sinDetalle: 'Sin detalle de productos',
    total: 'Total:',
    productos: (n) => `${n} Producto(s)`,
    campana: 'Campaña:',
    monedaSeleccionada: 'Moneda Seleccionada:',
    idiomaLabel: 'Idioma:',
    densidadLabel: 'Densidad:',
    densidadComoda: 'Cómoda',
    densidadCompacta: 'Compacta',
    carritoVacio: '«No hay carrito pendiente»',
    carritoPendienteTitulo: '«Tienes un carrito sin terminar»',
    carritoPendienteBadge: 'Carrito pendiente',
    simularPedido: 'Simular Pedido',
    ocultarCampana: 'Ocultar campaña',
    mostrarCampana: 'Mostrar campaña',
    seleccionado: 'Seleccionado:',
    fecha: 'Fecha:',
    yaPedido: (pedidos, uds) => `Ya pedido: ${uds} ud(s). en ${pedidos} pedido(s)`,
    noPedidoAntes: 'Sin pedidos previos',
    coincideSeleccion: 'Coincide con selección',
    checkoutBadge: '«Pedido en curso»',
    checkoutTitulo: 'Preparando «Mis pedidos» · Esperando confirmación del pedido…',
    totalPedidos: 'Pedidos totales:',
    resumenSinPedidos: 'No hay pedidos realizados',
    ultimoPedido: 'Último pedido:',
    refrescar: 'Refrescar',
  },
  en: {
    titulo: 'My orders',
    usuario: 'User:',
    email: 'Email:',
    sinSesion: 'Sign in to view «My orders»',
    sinPedidos: 'No confirmed orders yet for this user',
    producto: 'Product',
    cantidad: 'Quantity',
    moneda: 'Currency',
    precioProducto: 'Product Price',
    precio: 'Price',
    sinDetalle: 'No product details',
    total: 'Total:',
    productos: (n) => `${n} Product(s)`,
    campana: 'Campaign:',
    monedaSeleccionada: 'Selected Currency:',
    idiomaLabel: 'Language:',
    densidadLabel: 'Density:',
    densidadComoda: 'Comfortable',
    densidadCompacta: 'Compact',
    carritoVacio: '«No pending cart»',
    carritoPendienteTitulo: '«You have an unfinished cart»',
    carritoPendienteBadge: 'Pending cart',
    simularPedido: 'Simulate Order',
    ocultarCampana: 'Hide campaign',
    mostrarCampana: 'Show campaign',
    seleccionado: 'Selected:',
    fecha: 'Date:',
    yaPedido: (pedidos, uds) => `Already ordered: ${uds} unit(s) in ${pedidos} order(s)`,
    noPedidoAntes: 'Not ordered before',
    coincideSeleccion: 'Matches selection',
    checkoutBadge: '«Order in progress»',
    checkoutTitulo: 'Preparing «My orders» · Waiting for order confirmation…',
    totalPedidos: 'Total orders:',
    ultimoPedido: 'Last order:',
    resumenSinPedidos: 'No orders have been placed',
    refrescar: 'Refresh',
  },
  lt: {
    titulo: 'Mano užsakymai',
    usuario: 'Naudotojas:',
    email: 'El. paštas:',
    sinSesion: 'Prisijunkite, kad matytumėte «Mano užsakymai»',
    sinPedidos: 'Šiam naudotojui dar nėra patvirtintų užsakymų',
    producto: 'Prekė',
    cantidad: 'Kiekis',
    moneda: 'Valiuta',
    precioProducto: 'Prekės kaina',
    precio: 'Kaina',
    sinDetalle: 'Nėra prekių detalizacijos',
    total: 'Iš viso:',
    productos: (n) => `${n} Prekė(-s)`,
    campana: 'Akcija:',
    monedaSeleccionada: 'Pasirinkta valiuta:',
    idiomaLabel: 'Kalba:',
    densidadLabel: 'Tankis:',
    densidadComoda: 'Patogus',
    densidadCompacta: 'Kompaktiškas',
    carritoVacio: '«Nėra nebaigto krepšelio»',
    carritoPendienteTitulo: '«Turite nebaigtą krepšelį»',
    carritoPendienteBadge: 'Nebaigtas krepšelis',
    simularPedido: 'Imituoti užsakymą',
    ocultarCampana: 'Slėpti akciją',
    mostrarCampana: 'Rodyti akciją',
    seleccionado: 'Pasirinkta:',
    fecha: 'Data:',
    yaPedido: (pedidos, uds) => `Jau užsakyta: ${uds} vnt. (${pedidos} užsak.)`,
    noPedidoAntes: 'Anksčiau neužsakyta',
    coincideSeleccion: 'Atitinka pasirinkimą',
    checkoutBadge: '«Užsakymas vykdomas»',
    checkoutTitulo: 'Ruošiamas «Mano užsakymai» · Laukiama užsakymo patvirtinimo…',
    totalPedidos: 'Iš viso užsakymų:',
    ultimoPedido: 'Paskutinis užsakymas:',
    resumenSinPedidos: 'Užsakymai nepateikti',
    refrescar: 'Atnaujinti',
  },
};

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
  .pildorabutton { font:inherit; border:1px solid var(--ucjc-brand, #0b3d4a); border-radius:var(--ucjc-radius, 6px); padding:.2rem var(--ucjc-space, 0.75rem); cursor:pointer; background:var(--ucjc-brand, #0b3d4a); color:var(--ucjc-panel, #fbfcfb); margin-top:0; flex-shrink:0; transition:background .2s var(--ucjc-ease, ease); }
  /* Cambio de color al pasar el ratón por encima del botón */
  button:hover { background:var(--ucjc-brand-bright, #146b7a); border-color:var(--ucjc-brand-bright, #146b7a); }
  .pildorabutton:hover { background:var(--ucjc-brand-bright, #146b7a); border-color:var(--ucjc-brand-bright, #146b7a); }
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
  /* Modo de densidad compacta según ucjc:identidad:preferencias-cambiadas@1 */
  .box[data-densidad="compacta"] { font-size:13px; line-height:1.25; padding:.45rem .75rem; }
  .box[data-densidad="compacta"] h2 { font-size:1rem; margin-bottom:.2rem; }
  .box[data-densidad="compacta"] .meta { font-size:.8rem; margin-bottom:.35rem; }
  .box[data-densidad="compacta"] .pildora { font-size:.78rem; margin:-.15rem .25rem .35rem 0; padding:.1rem .5rem; }
  .box[data-densidad="compacta"] .box2 { padding:.45rem .65rem; margin:.4rem 0; }
  .box[data-densidad="compacta"] li.pedido-item { margin:.25rem 0; padding:.28rem .5rem; }
  .box[data-densidad="compacta"] .productos-tabla { margin:.3rem 0 .2rem; font-size:.8rem; }
  .box[data-densidad="compacta"] .productos-tabla th,
  .box[data-densidad="compacta"] .productos-tabla td { padding:.22rem .35rem; }
  .box[data-densidad="compacta"] button { padding:.25rem .55rem; margin-top:.3rem; font-size:.85rem; }
  .box[data-densidad="compacta"] .fecha { margin-top:.35rem; font-size:.72rem; }
  /* Resaltado de pedidos y filas que coinciden con ucjc:descubrimiento:seleccion-cambiada@1 */
  li.pedido-item.coincide-seleccion { border-color:var(--ucjc-brand-bright, #146b7a); box-shadow:0 0 0 2px color-mix(in srgb, var(--ucjc-brand-bright, #146b7a) 22%, transparent); }
  .badge-seleccion { display:inline-block; background:var(--ucjc-brand-bright, #146b7a); border-radius:999px; padding:.08rem .5rem; font-size:.72rem; font-weight:600; color:var(--ucjc-panel, #fbfcfb); }
  .productos-tabla tr.fila-seleccionada td { background:color-mix(in srgb, var(--ucjc-brand-bright, #146b7a) 12%, transparent); font-weight:600; }
  .pildora[data-seleccion] { border-color:color-mix(in srgb, var(--ucjc-panel, #fbfcfb) 60%, transparent); }
  .box[data-densidad="compacta"] .badge-seleccion { font-size:.68rem; padding:.05rem .4rem; }
  /* Preparación de vista y foco según ucjc:compra:checkout-iniciado@1 */
  .box2.box2-foco { border-color:var(--ucjc-brand-bright, #146b7a); box-shadow:0 0 0 3px color-mix(in srgb, var(--ucjc-brand-bright, #146b7a) 28%, transparent); }
  .checkout-en-curso { position:relative; margin:0 0 .65rem; background:var(--ucjc-panel, #fbfcfb); border:1px dashed var(--ucjc-brand-bright, #146b7a); border-radius:var(--ucjc-radius, 6px); padding:.55rem 2.1rem .55rem var(--ucjc-space, 0.75rem); }
  .checkout-cabecera { display:flex; align-items:center; flex-wrap:wrap; gap:.45rem; color:var(--ucjc-brand, #0b3d4a); font-size:.92rem; }
  .badge-checkout { display:inline-block; background:var(--ucjc-brand, #0b3d4a); border-radius:999px; padding:.1rem .55rem; font-size:.74rem; font-weight:600; color:var(--ucjc-panel, #fbfcfb); }
  .checkout-resumen { margin:.35rem 0 .25rem; font-size:.86rem; color:var(--ucjc-ink, #1a242c); }
  .checkout-spinner { position:absolute; top:.55rem; right:.65rem; width:14px; height:14px; border:2px solid var(--ucjc-mist, #e6ece8); border-top-color:var(--ucjc-brand-bright, #146b7a); border-radius:50%; animation:ucjc-girar .8s linear infinite; }
  @keyframes ucjc-girar { to { transform:rotate(360deg); } }
  .box[data-densidad="compacta"] .checkout-en-curso { margin-bottom:.4rem; padding:.35rem 1.75rem .35rem .5rem; }
  .box[data-densidad="compacta"] .checkout-cabecera { font-size:.82rem; gap:.3rem; }
  .box[data-densidad="compacta"] .badge-checkout { font-size:.68rem; padding:.05rem .4rem; }
  .box[data-densidad="compacta"] .checkout-resumen { margin:.2rem 0 .15rem; font-size:.78rem; }
  .box[data-densidad="compacta"] .checkout-spinner { top:.38rem; right:.45rem; width:12px; height:12px; }
  [data-resumen-pedidos] { display:flex; justify-content:space-between; align-items:center; gap:0.75rem; flex-wrap:wrap; }
`;

class UcjcPedidos extends HTMLElement {
  #pedidos = [];
  #usuarioId = null;
  #email = null;
  #mostrarCampana = true;
  #campana = null;
  #moneda = { moneda: 'EUR' };
  #carrito = null;
  #likes = { idioma: 'es', densidad: 'comoda', momento: null };
  #select = { productoId: null, nombre: null, precio: null, momento: null };
  #checkout = { totalLineas: null, totalImporte: null, moneda: null, momento: null };
  #quitarEscuchas = [];
  #ultimaSync = null;
  #revisiones = new Map();
  #cargando = false;
  #emisionEnCarga = false;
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
    if (!this.#usuarioId || !d.usuarioId || d.usuarioId === this.#usuarioId) {
      this.#checkout = { totalLineas: null, totalImporte: null, moneda: null, momento: null };
    }
    const causa = this.#usuarioId && d.usuarioId === this.#usuarioId ? 'pedido' : null;
    this.#pedidosCambiados(causa);
  };

  #onSes = (e) => {
    const d = e.detail || {};
    const usuarioId = d.autenticado ? (d.usuario?.id ?? null) : null;
    if (!usuarioId) {
      this.#usuarioId = null;
      this.#email = null;
      if (this.#cargando) this.#emisionEnCarga = true;
      this.#pedidosCambiados('logout');
      return;
    }
    this.#usuarioId = usuarioId;
    this.#email = d.usuario?.email ?? null;
    const causa = this.#cargando ? 'carga' : 'login';
    if (this.#cargando) this.#emisionEnCarga = true;
    this.#pedidosCambiados(causa);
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
    const rawTotalLineas = d.totalLineas;
    const totalLineas =
      rawTotalLineas !== null &&
      rawTotalLineas !== undefined &&
      rawTotalLineas !== '' &&
      Number.isFinite(Number(rawTotalLineas))
        ? Math.max(0, Number(rawTotalLineas))
        : totalCalculado;
    const moneda = typeof d.moneda === 'string' && d.moneda.trim() ? d.moneda.trim() : null;

    this.#carrito = {
      lineas,
      totalLineas,
      moneda,
      momento: d.momento ?? null,
    };
    if (lineas.length === 0 && totalLineas === 0) {
      this.#checkout = { totalLineas: null, totalImporte: null, moneda: null, momento: null };
    }
    this.#pintar();
  };

  #onLike = (e) => {
    const d = e.detail || {};
    const idioma = typeof d.idioma === 'string' && d.idioma.trim() ? d.idioma.trim() : 'es';
    const densidad = d.densidad === 'compacta' ? 'compacta' : 'comoda';
    this.#likes = {
      idioma,
      densidad,
      momento: d.momento ?? null,
    };
    this.#pintar();
  };

  #onSel = (e) => {
    const d = e.detail || {};
    const productoId =
      typeof d.productoId === 'string' && d.productoId.trim() ? d.productoId.trim() : null;
    if (!productoId) {
      this.#select = {
        productoId: null,
        nombre: null,
        precio: null,
        momento: d.momento ?? null,
      };
      this.#pintar();
      return;
    }
    const precioNum =
      d.precio !== null && d.precio !== undefined && d.precio !== '' ? Number(d.precio) : null;
    this.#select = {
      productoId,
      nombre: d.nombre ?? null,
      precio: Number.isFinite(precioNum) ? precioNum : null,
      momento: d.momento ?? null,
    };
    this.#pintar();
  };

  #onCheck = (e) => {
    const d = e.detail || {};
    const rawLineas = d.totalLineas;
    const totalLineas =
      rawLineas !== null && rawLineas !== undefined && rawLineas !== ''
        ? Number(rawLineas)
        : null;

    if (!Number.isFinite(totalLineas) || totalLineas < 1) {
      this.#checkout = { totalLineas: null, totalImporte: null, moneda: null, momento: null };
      this.#pintar();
      return;
    }

    const rawImporte = d.totalImporte;
    const importeNum =
      rawImporte !== null && rawImporte !== undefined && rawImporte !== ''
        ? Number(rawImporte)
        : null;

    this.#checkout = {
      totalLineas,
      totalImporte: Number.isFinite(importeNum) ? Math.max(0, importeNum) : null,
      moneda:
        typeof d.moneda === 'string' && d.moneda.trim()
          ? d.moneda.trim()
          : this.#moneda.moneda || 'EUR',
      momento: d.momento ?? null,
    };
    this.#pintar();
  };

  #textos() {
    const base = String(this.#likes.idioma || 'es')
      .toLowerCase()
      .split(/[-_]/)[0];
    return TEXTOS[base] || TEXTOS.es;
  }

  #formatearFecha(iso) {
    if (!iso) return '';
    const fecha = new Date(iso);
    if (Number.isNaN(fecha.getTime())) return String(iso);
    const locale = this.#likes.idioma || 'es';
    const opciones = { dateStyle: 'medium', timeStyle: 'short' };
    try {
      return new Intl.DateTimeFormat(locale, opciones).format(fecha);
    } catch {
      return new Intl.DateTimeFormat('es', opciones).format(fecha);
    }
  }

  #tablaProductosHtml(lineas, moneda, cabeceraPrecio, t, compacta, idSel = null) {
    return `<table class="productos-tabla">
      <thead>
        <tr>
          <th>${esc(t.producto)}</th>
          <th>${esc(t.cantidad)}</th>
          ${compacta ? '' : `<th>${esc(t.moneda)}</th><th>${esc(cabeceraPrecio)}</th>`}
        </tr>
      </thead>
      <tbody>
        ${lineas
          .map((l) => {
            const coincide = Boolean(idSel && l.productoId === idSel);
            return `
          <tr${coincide ? ' class="fila-seleccionada" data-seleccionado="true"' : ''}>
            <td>${esc(l.nombre) || '—'}</td>
            <td>${Number(l.cantidad) || 0}</td>
            ${compacta ? '' : `<td>${esc(moneda)}</td><td>${Number(l.precio || 0).toFixed(2)} ${esc(moneda)}</td>`}
          </tr>`;
          })
          .join('')}
      </tbody>
    </table>`;
  }

  #pedidosCambiados(causa = null) {
    const visibles = this.#visibles();
    const totalPedidos = visibles.length;
    const ultimoPedidoId = totalPedidos > 0 ? visibles[0].pedidoId : null;
    this.#ultimaSync = new Date().toISOString();

    const detail = {
      usuarioId: this.#usuarioId || null,
      totalPedidos,
      ultimoPedidoId,
      momento: this.#ultimaSync,
    };

    this.#pintar();
    this.#emitir(EVT_LIST, detail);

    if (causa) {
      const clave = this.#usuarioId || null;
      const revision = (this.#revisiones.get(clave) || 0) + 1;
      this.#revisiones.set(clave, revision);
      this.#emitir(EVT_LIST2, {
        ...detail,
        causa,
        revision,
      });
    }
  }

  #escuchar(evento, manejador) {
    if (window.ucjcCampus?.version === '1') {
      return window.ucjcCampus.escuchar(evento, manejador);
    }
    window.addEventListener(evento, manejador);
    return () => window.removeEventListener(evento, manejador);
  }

  #emitir(evento, detail) {
    if (window.ucjcCampus?.version === '1' && typeof window.ucjcCampus.emitir === 'function') {
      window.ucjcCampus.emitir(evento, detail);
    } else {
      window.dispatchEvent(new CustomEvent(evento, { detail }));
    }
  }

  connectedCallback() {
    if (!this.shadowRoot) this.attachShadow({ mode: 'open' });
    if (window.ucjcCampus?.version !== '1') {
      console.warn('[datos] sin ucjcCampus v1; usando valores de reserva');
    }
    this.disconnectedCallback();
    this.#cargando = true;
    this.#emisionEnCarga = false;
    this.#quitarEscuchas = [
      this.#escuchar(EVT_PED, this.#onPed),
      this.#escuchar(EVT_PED2, this.#onPed),
      this.#escuchar(EVT_SES, this.#onSes),
      this.#escuchar(EVT_CAMP, this.#onCamp),
      this.#escuchar(EVT_MON, this.#onMon),
      this.#escuchar(EVT_CAR, this.#onCar),
      this.#escuchar(EVT_CAR2, this.#onCar),
      this.#escuchar(EVT_LIKE, this.#onLike),
      this.#escuchar(EVT_SEL, this.#onSel),
      this.#escuchar(EVT_CHECK, this.#onCheck),
    ];
    this.#cargando = false;
    if (this.#usuarioId && !this.#emisionEnCarga) {
      this.#pedidosCambiados('carga');
    } else if (!this.#emisionEnCarga) {
      this.#pintar();
    }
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
    const t = this.#textos();
    const { idioma, densidad } = this.#likes;
    const compacta = densidad === 'compacta';
    const idSel = this.#select?.productoId || null;
    const visibles = this.#visibles();
    const filtro = this.#usuarioId
      ? `👨‍🦱 ${esc(t.usuario)} <b>${esc(this.#usuarioId)}</b> — ✉️ ${esc(t.email)} <b>${this.#email ? ` ${esc(this.#email)}` : ''}</b>`
      : '';
    const lista = !this.#usuarioId
      ? `<li><i>${esc(t.sinSesion)}</i></li>`
      : visibles.length
        ? visibles
            .map((p) => {
              const totalUnidades = p.lineas.reduce((acc, l) => acc + (Number(l.cantidad) || 1), 0);
              const tieneSeleccion = Boolean(idSel && p.lineas.some((l) => l.productoId === idSel));
              const itemsHtml = totalUnidades
                ? this.#tablaProductosHtml(
                    p.lineas.map((l) => ({ ...l, cantidad: l.cantidad ?? 1 })),
                    p.moneda,
                    t.precioProducto,
                    t,
                    compacta,
                    idSel
                  )
                : `<p class="sin-productos">${esc(t.sinDetalle)}</p>`;

              return `
                <li class="pedido-item${tieneSeleccion ? ' coincide-seleccion' : ''}"${tieneSeleccion ? ' data-coincide-seleccion="true"' : ''}>
                  <details>
                    <summary>
                      <span class="badge">${esc(p.pedidoId)}</span> · ${esc(t.total)} <b>${p.total.toFixed(2)} ${esc(p.moneda)}</b> · ${esc(t.productos(totalUnidades))}${this.#mostrarCampana && p.campaña ? ` · <span>${esc(t.campana)} <b>${esc(p.campaña)}</b></span>` : ''}${tieneSeleccion ? ` · <span class="badge-seleccion">${esc(t.coincideSeleccion)}</span>` : ''}
                    </summary>
                    ${itemsHtml}
                    <span class="fecha" data-iso="${esc(p.creadoEn) || ''}">${esc(this.#formatearFecha(p.creadoEn))}</span>
                  </details>
                </li>`;
            })
            .join('')
        : `<li><i>${esc(t.sinPedidos)}</i></li>`;

    const campanaHtml =
      this.#mostrarCampana && this.#campana?.activa && this.#campana?.etiqueta
        ? `<p class="pildora" data-campana>🏷️ ${esc(t.campana)} <b>${esc(this.#campana.etiqueta)}</b></p>`
        : '';

    const monedaHtml =
      this.#moneda
        ? `<p class="pildora" data-moneda>💱 ${esc(t.monedaSeleccionada)} <b>${esc(this.#moneda.moneda)}</b></p>`
        : '';

    const densidadTexto = densidad === 'compacta' ? t.densidadCompacta : t.densidadComoda;

    const preferenciasHtml = `<p class="pildora" data-preferencias>🌐 ${esc(t.idiomaLabel)} <b>${esc(idioma.toUpperCase())}</b> · ${esc(t.densidadLabel)} <b>${esc(densidadTexto)}</b></p>`;

    const carritoHtml = (() => {
      if (!this.#carrito) return '';
      const { lineas, totalLineas, moneda, momento } = this.#carrito;
      const totalUnidades = lineas.reduce((sum, l) => sum + (Number(l.cantidad) || 0), 0) || totalLineas;
      if (lineas.length === 0 && totalUnidades === 0) return '';

      const monedaCarrito = moneda || this.#moneda.moneda || 'EUR';
      const detalleCarrito = lineas.length
        ? this.#tablaProductosHtml(lineas, monedaCarrito, t.precio, t, compacta)
        : `<p class="sin-productos">${esc(t.sinDetalle)}</p>`;

      return `
        <h3 class="carrito-letras">${esc(t.carritoPendienteTitulo)}</h3>
        <ul>
          <li class="pedido-item">
            <details>
              <summary>
                <span class="badge">${esc(t.carritoPendienteBadge)}</span> · ${esc(t.productos(totalUnidades))}
              </summary>
              ${detalleCarrito}
              <span class="fecha" data-iso="${esc(momento) || ''}">${esc(this.#formatearFecha(momento))}</span>
            </details>
          </li>
        </ul>`;
    })();

    const productoSeleccionadoHtml = (() => {
      if (!idSel) return '';

      const { nombre, precio, momento } = this.#select;
      let pedidosCoincidentes = 0;
      let unidadesCoincidentes = 0;
      for (const p of visibles) {
        const coinciden = p.lineas.filter((l) => l.productoId === idSel);
        if (coinciden.length) {
          pedidosCoincidentes += 1;
          unidadesCoincidentes += coinciden.reduce((sum, l) => sum + (Number(l.cantidad) || 0), 0);
        }
      }

      const precioHtml =
        precio !== null
          ? ` · ${esc(t.precio)} <b>${precio.toFixed(2)} ${esc(this.#moneda.moneda)}</b>`
          : '';
      const momentoHtml = momento
        ? ` · ${esc(t.fecha)} <b>${esc(this.#formatearFecha(momento))}</b>`
        : '';
      const correlacionHtml = this.#usuarioId
        ? ` · <span data-seleccion-historial>${esc(
            pedidosCoincidentes > 0
              ? t.yaPedido(pedidosCoincidentes, unidadesCoincidentes)
              : t.noPedidoAntes
          )}</span>`
        : '';

      return `
        <p class="pildora" data-seleccion="${esc(idSel)}">🛒 ${esc(t.seleccionado)} <b>${esc(nombre || idSel)}</b>${precioHtml}${momentoHtml}${correlacionHtml}</p>`;
    })();

    const checkoutActivo = Boolean(this.#checkout && this.#checkout.totalLineas !== null);
    const pedidoEnCursoHtml = (() => {
      if (!checkoutActivo) return '';
      const { totalLineas, totalImporte, moneda, momento } = this.#checkout;
      const importeHtml =
        totalImporte !== null
          ? ` · ${esc(t.total)} <b>${totalImporte.toFixed(2)} ${esc(moneda)}</b>`
          : ` · <b>${esc(moneda)}</b>`;
      const momentoHtml = momento
        ? `<span class="fecha" data-iso="${esc(momento)}">${esc(this.#formatearFecha(momento))}</span>`
        : '';

      return `
        <div class="checkout-en-curso" data-checkout aria-live="polite">
          <span class="checkout-spinner" data-checkout-spinner aria-hidden="true"></span>
          <div class="checkout-cabecera">
            <span class="badge-checkout">${esc(t.checkoutBadge)}</span>
            <strong>${esc(t.checkoutTitulo)}</strong>
          </div>
          <p class="checkout-resumen">
            ${esc(t.productos(totalLineas))}${importeHtml}
          </p>
          ${momentoHtml}
        </div>`;
    })();

    const totalPedidos = visibles.length;
    const ultimoPedidoId = totalPedidos > 0 ? visibles[0].pedidoId : null;
    const momentoSyncHtml = this.#ultimaSync
      ? ` · 🕒 <b data-sync-iso="${esc(this.#ultimaSync)}">${esc(this.#formatearFecha(this.#ultimaSync))}</b>`
      : '';

    const resumenSyncHtml = `
      <div class="box2" data-resumen-pedidos data-total-pedidos="${totalPedidos}">
        <span>
          ${
            totalPedidos > 0
              ? `📦 ${esc(t.totalPedidos)} <b>${totalPedidos}</b> · ${esc(t.ultimoPedido)} <b>${esc(ultimoPedidoId)}</b>${momentoSyncHtml}`
              : `📭 ${esc(t.totalPedidos)} <b>0</b> · <i>${esc(t.resumenSinPedidos)}</i>${momentoSyncHtml}`
          }
        </span>
        <button type="button" data-a="refrescar" class="pildorabutton">🔄 ${esc(t.refrescar)}</button>
      </div>`;

    this.shadowRoot.innerHTML = `
      <style>${css}</style>
      <div class="box" data-idioma="${esc(idioma)}" data-densidad="${esc(densidad)}">
        <h2>${esc(t.titulo)}</h2>
        <p class="meta">${filtro}</p>
        ${campanaHtml}
        ${monedaHtml}
        ${preferenciasHtml}
        ${productoSeleccionadoHtml}
        <div class="box2" data-carrito>${carritoHtml || `<b class="carrito-letras">${esc(t.carritoVacio)}</b>`}</div>
        ${resumenSyncHtml}
        <div class="box2${checkoutActivo ? ' box2-foco' : ''}" data-pedidos${checkoutActivo ? ' data-checkout-foco="true"' : ''}>
          ${pedidoEnCursoHtml}
          <ul>${lista}</ul>
          <button type="button" data-a="demo">${esc(t.simularPedido)}</button>
          <button type="button" data-a="toggle-campana">${esc(this.#mostrarCampana ? t.ocultarCampana : t.mostrarCampana)}</button>
        </div>
      </div>`;

    this.shadowRoot.querySelector('[data-a="refrescar"]').onclick = () => {
      this.#pedidosCambiados();
    };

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
          moneda: 'EUR',
          momento: new Date().toISOString(),
        },
      });
//      this.#onLike({
//        detail: {
//          idioma: 'es',
//          densidad: 'compacta',
//        },
//      });
      this.#onLike({
        detail: {
          idioma: 'es',
          densidad: 'comoda',
        },
      });
      this.#onSel({
        detail: {
          productoId: 'prod-102',
          nombre: 'Taza UCJC',
          precio: 9.95,
          momento: new Date().toISOString(),
        },
      });
      this.#onCheck({
        detail: {
          totalLineas: 3,
          totalImporte: 7.50,
          moneda: 'EUR',
          momento: new Date().toISOString(),
        },
      });
    };
  }
}

if (!customElements.get('ucjc-pedidos')) {
  customElements.define('ucjc-pedidos', UcjcPedidos);
}

export default { nombre: 'datos', version: '0.5.0' };
