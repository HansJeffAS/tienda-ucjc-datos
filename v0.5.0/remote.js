var ua = (n) => {
  throw TypeError(n);
};
var oa = (n, m, a) => m.has(n) || ua("Cannot " + a);
var o = (n, m, a) => (oa(n, m, "read from private field"), a ? a.call(n) : m.get(n)), u = (n, m, a) => m.has(n) ? ua("Cannot add the same private member more than once") : m instanceof WeakSet ? m.add(n) : m.set(n, a), l = (n, m, a, e) => (oa(n, m, "write to private field"), e ? e.call(n, a) : m.set(n, a), a), r = (n, m, a) => (oa(n, m, "access private method"), a);
const Pa = "ucjc:compra:pedido-confirmado@1", Ca = "ucjc:compra:pedido-confirmado@2", Ia = "ucjc:identidad:sesion-cambiada@1", Sa = "ucjc:descubrimiento:campana-cambiada@1", wa = "ucjc:descubrimiento:moneda-cambiada@1", Ea = "ucjc:compra:carrito-cambiado@1", Ta = "ucjc:compra:carrito-cambiado@2", La = "ucjc:identidad:preferencias-cambiadas@1", Na = "ucjc:descubrimiento:seleccion-cambiada@1", za = "ucjc:compra:checkout-iniciado@1", Ma = "ucjc:datos:lista-pedidos-cambiada@1", Aa = "ucjc:datos:lista-pedidos-cambiada@2", ma = {
  es: {
    titulo: "Mis pedidos",
    usuario: "Usuario:",
    email: "Email:",
    sinSesion: "Inicia sesión para ver «Mis pedidos»",
    sinPedidos: "Aún no hay pedidos confirmados para este usuario",
    producto: "Producto",
    cantidad: "Cantidad",
    moneda: "Moneda",
    precioProducto: "Precio del Producto",
    precio: "Precio",
    sinDetalle: "Sin detalle de productos",
    total: "Total:",
    productos: (n) => `${n} Producto(s)`,
    campana: "Campaña:",
    monedaSeleccionada: "Moneda Seleccionada:",
    idiomaLabel: "Idioma:",
    densidadLabel: "Densidad:",
    densidadComoda: "Cómoda",
    densidadCompacta: "Compacta",
    carritoVacio: "«No hay carrito pendiente»",
    carritoPendienteTitulo: "«Tienes un carrito sin terminar»",
    carritoPendienteBadge: "Carrito pendiente",
    simularPedido: "Simular Pedido",
    ocultarCampana: "Ocultar campaña",
    mostrarCampana: "Mostrar campaña",
    seleccionado: "Seleccionado:",
    fecha: "Fecha:",
    yaPedido: (n, m) => `Ya pedido: ${m} ud(s). en ${n} pedido(s)`,
    noPedidoAntes: "Sin pedidos previos",
    coincideSeleccion: "Coincide con selección",
    checkoutBadge: "«Pedido en curso»",
    checkoutTitulo: "Preparando «Mis pedidos» · Esperando confirmación del pedido…",
    totalPedidos: "Pedidos totales:",
    resumenSinPedidos: "No hay pedidos realizados",
    ultimoPedido: "Último pedido:",
    refrescar: "Refrescar"
  },
  en: {
    titulo: "My orders",
    usuario: "User:",
    email: "Email:",
    sinSesion: "Sign in to view «My orders»",
    sinPedidos: "No confirmed orders yet for this user",
    producto: "Product",
    cantidad: "Quantity",
    moneda: "Currency",
    precioProducto: "Product Price",
    precio: "Price",
    sinDetalle: "No product details",
    total: "Total:",
    productos: (n) => `${n} Product(s)`,
    campana: "Campaign:",
    monedaSeleccionada: "Selected Currency:",
    idiomaLabel: "Language:",
    densidadLabel: "Density:",
    densidadComoda: "Comfortable",
    densidadCompacta: "Compact",
    carritoVacio: "«No pending cart»",
    carritoPendienteTitulo: "«You have an unfinished cart»",
    carritoPendienteBadge: "Pending cart",
    simularPedido: "Simulate Order",
    ocultarCampana: "Hide campaign",
    mostrarCampana: "Show campaign",
    seleccionado: "Selected:",
    fecha: "Date:",
    yaPedido: (n, m) => `Already ordered: ${m} unit(s) in ${n} order(s)`,
    noPedidoAntes: "Not ordered before",
    coincideSeleccion: "Matches selection",
    checkoutBadge: "«Order in progress»",
    checkoutTitulo: "Preparing «My orders» · Waiting for order confirmation…",
    totalPedidos: "Total orders:",
    ultimoPedido: "Last order:",
    resumenSinPedidos: "No orders have been placed",
    refrescar: "Refresh"
  },
  lt: {
    titulo: "Mano užsakymai",
    usuario: "Naudotojas:",
    email: "El. paštas:",
    sinSesion: "Prisijunkite, kad matytumėte «Mano užsakymai»",
    sinPedidos: "Šiam naudotojui dar nėra patvirtintų užsakymų",
    producto: "Prekė",
    cantidad: "Kiekis",
    moneda: "Valiuta",
    precioProducto: "Prekės kaina",
    precio: "Kaina",
    sinDetalle: "Nėra prekių detalizacijos",
    total: "Iš viso:",
    productos: (n) => `${n} Prekė(-s)`,
    campana: "Akcija:",
    monedaSeleccionada: "Pasirinkta valiuta:",
    idiomaLabel: "Kalba:",
    densidadLabel: "Tankis:",
    densidadComoda: "Patogus",
    densidadCompacta: "Kompaktiškas",
    carritoVacio: "«Nėra nebaigto krepšelio»",
    carritoPendienteTitulo: "«Turite nebaigtą krepšelį»",
    carritoPendienteBadge: "Nebaigtas krepšelis",
    simularPedido: "Imituoti užsakymą",
    ocultarCampana: "Slėpti akciją",
    mostrarCampana: "Rodyti akciją",
    seleccionado: "Pasirinkta:",
    fecha: "Data:",
    yaPedido: (n, m) => `Jau užsakyta: ${m} vnt. (${n} užsak.)`,
    noPedidoAntes: "Anksčiau neužsakyta",
    coincideSeleccion: "Atitinka pasirinkimą",
    checkoutBadge: "«Užsakymas vykdomas»",
    checkoutTitulo: "Ruošiamas «Mano užsakymai» · Laukiama užsakymo patvirtinimo…",
    totalPedidos: "Iš viso užsakymų:",
    ultimoPedido: "Paskutinis užsakymas:",
    resumenSinPedidos: "Užsakymai nepateikti",
    refrescar: "Atnaujinti"
  }
}, t = (n) => String(n ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;"), Da = `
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
var N, p, I, S, x, C, U, z, M, P, R, w, B, E, T, i, pa, H, K, G, Y, V, F, q, _, ba, A, ta, D, k, ia, da, g;
class Ua extends HTMLElement {
  constructor() {
    super(...arguments);
    u(this, i);
    u(this, N, []);
    u(this, p, null);
    u(this, I, null);
    u(this, S, !0);
    u(this, x, null);
    u(this, C, { moneda: "EUR" });
    u(this, U, null);
    u(this, z, { idioma: "es", densidad: "comoda", momento: null });
    u(this, M, { productoId: null, nombre: null, precio: null, momento: null });
    u(this, P, { totalLineas: null, totalImporte: null, moneda: null, momento: null });
    u(this, R, []);
    u(this, w, null);
    u(this, B, /* @__PURE__ */ new Map());
    u(this, E, !1);
    u(this, T, !1);
    u(this, H, (a) => {
      var s;
      const e = a.detail || {};
      if (!e.pedidoId || o(this, N).some((c) => c.pedidoId === e.pedidoId)) return;
      l(this, N, [
        {
          pedidoId: e.pedidoId,
          usuarioId: e.usuarioId,
          creadoEn: e.creadoEn,
          total: Number(e.total) || 0,
          moneda: e.moneda || e.monedas || "EUR",
          campaña: e.campaña || ((s = o(this, x)) != null && s.activa ? o(this, x).etiqueta : null),
          lineas: r(this, i, pa).call(this, e.lineas)
        },
        ...o(this, N)
      ]), (!o(this, p) || !e.usuarioId || e.usuarioId === o(this, p)) && l(this, P, { totalLineas: null, totalImporte: null, moneda: null, momento: null });
      const d = o(this, p) && e.usuarioId === o(this, p) ? "pedido" : null;
      r(this, i, D).call(this, d);
    });
    u(this, K, (a) => {
      var c, b;
      const e = a.detail || {}, d = e.autenticado ? ((c = e.usuario) == null ? void 0 : c.id) ?? null : null;
      if (!d) {
        l(this, p, null), l(this, I, null), o(this, E) && l(this, T, !0), r(this, i, D).call(this, "logout");
        return;
      }
      l(this, p, d), l(this, I, ((b = e.usuario) == null ? void 0 : b.email) ?? null);
      const s = o(this, E) ? "carga" : "login";
      o(this, E) && l(this, T, !0), r(this, i, D).call(this, s);
    });
    u(this, G, (a) => {
      const e = a.detail || {};
      if (!e.activa) {
        l(this, x, null), r(this, i, g).call(this);
        return;
      }
      l(this, x, {
        activa: !0,
        codigo: e.codigo ?? null,
        etiqueta: e.etiqueta || e.codigo || "",
        momento: e.momento ?? null
      }), r(this, i, g).call(this);
    });
    u(this, Y, (a) => {
      const e = a.detail || {};
      l(this, C, {
        moneda: e.moneda || "EUR",
        momento: e.momento ?? null
      }), r(this, i, g).call(this);
    });
    u(this, V, (a) => {
      const e = a.detail || {}, d = Array.isArray(e.lineas) ? e.lineas : [], s = d.reduce((O, Q) => O + (Number(Q.cantidad) || 0), 0), c = e.totalLineas, b = c != null && c !== "" && Number.isFinite(Number(c)) ? Math.max(0, Number(c)) : s, $ = typeof e.moneda == "string" && e.moneda.trim() ? e.moneda.trim() : null;
      l(this, U, {
        lineas: d,
        totalLineas: b,
        moneda: $,
        momento: e.momento ?? null
      }), d.length === 0 && b === 0 && l(this, P, { totalLineas: null, totalImporte: null, moneda: null, momento: null }), r(this, i, g).call(this);
    });
    u(this, F, (a) => {
      const e = a.detail || {}, d = typeof e.idioma == "string" && e.idioma.trim() ? e.idioma.trim() : "es", s = e.densidad === "compacta" ? "compacta" : "comoda";
      l(this, z, {
        idioma: d,
        densidad: s,
        momento: e.momento ?? null
      }), r(this, i, g).call(this);
    });
    u(this, q, (a) => {
      const e = a.detail || {}, d = typeof e.productoId == "string" && e.productoId.trim() ? e.productoId.trim() : null;
      if (!d) {
        l(this, M, {
          productoId: null,
          nombre: null,
          precio: null,
          momento: e.momento ?? null
        }), r(this, i, g).call(this);
        return;
      }
      const s = e.precio !== null && e.precio !== void 0 && e.precio !== "" ? Number(e.precio) : null;
      l(this, M, {
        productoId: d,
        nombre: e.nombre ?? null,
        precio: Number.isFinite(s) ? s : null,
        momento: e.momento ?? null
      }), r(this, i, g).call(this);
    });
    u(this, _, (a) => {
      const e = a.detail || {}, d = e.totalLineas, s = d != null && d !== "" ? Number(d) : null;
      if (!Number.isFinite(s) || s < 1) {
        l(this, P, { totalLineas: null, totalImporte: null, moneda: null, momento: null }), r(this, i, g).call(this);
        return;
      }
      const c = e.totalImporte, b = c != null && c !== "" ? Number(c) : null;
      l(this, P, {
        totalLineas: s,
        totalImporte: Number.isFinite(b) ? Math.max(0, b) : null,
        moneda: typeof e.moneda == "string" && e.moneda.trim() ? e.moneda.trim() : o(this, C).moneda || "EUR",
        momento: e.momento ?? null
      }), r(this, i, g).call(this);
    });
  }
  connectedCallback() {
    var a;
    this.shadowRoot || this.attachShadow({ mode: "open" }), ((a = window.ucjcCampus) == null ? void 0 : a.version) !== "1" && console.warn("[datos] sin ucjcCampus v1; usando valores de reserva"), this.disconnectedCallback(), l(this, E, !0), l(this, T, !1), l(this, R, [
      r(this, i, k).call(this, Pa, o(this, H)),
      r(this, i, k).call(this, Ca, o(this, H)),
      r(this, i, k).call(this, Ia, o(this, K)),
      r(this, i, k).call(this, Sa, o(this, G)),
      r(this, i, k).call(this, wa, o(this, Y)),
      r(this, i, k).call(this, Ea, o(this, V)),
      r(this, i, k).call(this, Ta, o(this, V)),
      r(this, i, k).call(this, La, o(this, F)),
      r(this, i, k).call(this, Na, o(this, q)),
      r(this, i, k).call(this, za, o(this, _))
    ]), l(this, E, !1), o(this, p) && !o(this, T) ? r(this, i, D).call(this, "carga") : o(this, T) || r(this, i, g).call(this);
  }
  disconnectedCallback() {
    for (const a of o(this, R)) a();
    l(this, R, []);
  }
}
N = new WeakMap(), p = new WeakMap(), I = new WeakMap(), S = new WeakMap(), x = new WeakMap(), C = new WeakMap(), U = new WeakMap(), z = new WeakMap(), M = new WeakMap(), P = new WeakMap(), R = new WeakMap(), w = new WeakMap(), B = new WeakMap(), E = new WeakMap(), T = new WeakMap(), i = new WeakSet(), pa = function(a) {
  if (!Array.isArray(a)) return [];
  const e = /* @__PURE__ */ new Map();
  for (const d of a) {
    const s = `${d.productoId || d.nombre}-${Number(d.precio) || 0}`, c = Number(d.cantidad) || 1;
    e.has(s) ? e.get(s).cantidad += c : e.set(s, { ...d, cantidad: c });
  }
  return [...e.values()];
}, H = new WeakMap(), K = new WeakMap(), G = new WeakMap(), Y = new WeakMap(), V = new WeakMap(), F = new WeakMap(), q = new WeakMap(), _ = new WeakMap(), ba = function() {
  const a = String(o(this, z).idioma || "es").toLowerCase().split(/[-_]/)[0];
  return ma[a] || ma.es;
}, A = function(a) {
  if (!a) return "";
  const e = new Date(a);
  if (Number.isNaN(e.getTime())) return String(a);
  const d = o(this, z).idioma || "es", s = { dateStyle: "medium", timeStyle: "short" };
  try {
    return new Intl.DateTimeFormat(d, s).format(e);
  } catch {
    return new Intl.DateTimeFormat("es", s).format(e);
  }
}, ta = function(a, e, d, s, c, b = null) {
  return `<table class="productos-tabla">
      <thead>
        <tr>
          <th>${t(s.producto)}</th>
          <th>${t(s.cantidad)}</th>
          ${c ? "" : `<th>${t(s.moneda)}</th><th>${t(d)}</th>`}
        </tr>
      </thead>
      <tbody>
        ${a.map(($) => `
          <tr${!!(b && $.productoId === b) ? ' class="fila-seleccionada" data-seleccionado="true"' : ""}>
            <td>${t($.nombre) || "—"}</td>
            <td>${Number($.cantidad) || 0}</td>
            ${c ? "" : `<td>${t(e)}</td><td>${Number($.precio || 0).toFixed(2)} ${t(e)}</td>`}
          </tr>`).join("")}
      </tbody>
    </table>`;
}, D = function(a = null) {
  const e = r(this, i, da).call(this), d = e.length, s = d > 0 ? e[0].pedidoId : null;
  l(this, w, (/* @__PURE__ */ new Date()).toISOString());
  const c = {
    usuarioId: o(this, p) || null,
    totalPedidos: d,
    ultimoPedidoId: s,
    momento: o(this, w)
  };
  if (r(this, i, g).call(this), r(this, i, ia).call(this, Ma, c), a) {
    const b = o(this, p) || null, $ = (o(this, B).get(b) || 0) + 1;
    o(this, B).set(b, $), r(this, i, ia).call(this, Aa, {
      ...c,
      causa: a,
      revision: $
    });
  }
}, k = function(a, e) {
  var d;
  return ((d = window.ucjcCampus) == null ? void 0 : d.version) === "1" ? window.ucjcCampus.escuchar(a, e) : (window.addEventListener(a, e), () => window.removeEventListener(a, e));
}, ia = function(a, e) {
  var d;
  ((d = window.ucjcCampus) == null ? void 0 : d.version) === "1" && typeof window.ucjcCampus.emitir == "function" ? window.ucjcCampus.emitir(a, e) : window.dispatchEvent(new CustomEvent(a, { detail: e }));
}, da = function() {
  return o(this, p) ? o(this, N).filter((a) => a.usuarioId === o(this, p)) : [];
}, g = function() {
  var na, ca, sa;
  const a = r(this, i, ba).call(this), { idioma: e, densidad: d } = o(this, z), s = d === "compacta", c = ((na = o(this, M)) == null ? void 0 : na.productoId) || null, b = r(this, i, da).call(this), $ = o(this, p) ? `👨‍🦱 ${t(a.usuario)} <b>${t(o(this, p))}</b> — ✉️ ${t(a.email)} <b>${o(this, I) ? ` ${t(o(this, I))}` : ""}</b>` : "", O = o(this, p) ? b.length ? b.map((h) => {
    const y = h.lineas.reduce((f, L) => f + (Number(L.cantidad) || 1), 0), j = !!(c && h.lineas.some((f) => f.productoId === c)), v = y ? r(this, i, ta).call(this, h.lineas.map((f) => ({ ...f, cantidad: f.cantidad ?? 1 })), h.moneda, a.precioProducto, a, s, c) : `<p class="sin-productos">${t(a.sinDetalle)}</p>`;
    return `
                <li class="pedido-item${j ? " coincide-seleccion" : ""}"${j ? ' data-coincide-seleccion="true"' : ""}>
                  <details>
                    <summary>
                      <span class="badge">${t(h.pedidoId)}</span> · ${t(a.total)} <b>${h.total.toFixed(2)} ${t(h.moneda)}</b> · ${t(a.productos(y))}${o(this, S) && h.campaña ? ` · <span>${t(a.campana)} <b>${t(h.campaña)}</b></span>` : ""}${j ? ` · <span class="badge-seleccion">${t(a.coincideSeleccion)}</span>` : ""}
                    </summary>
                    ${v}
                    <span class="fecha" data-iso="${t(h.creadoEn) || ""}">${t(r(this, i, A).call(this, h.creadoEn))}</span>
                  </details>
                </li>`;
  }).join("") : `<li><i>${t(a.sinPedidos)}</i></li>` : `<li><i>${t(a.sinSesion)}</i></li>`, Q = o(this, S) && ((ca = o(this, x)) != null && ca.activa) && ((sa = o(this, x)) != null && sa.etiqueta) ? `<p class="pildora" data-campana>🏷️ ${t(a.campana)} <b>${t(o(this, x).etiqueta)}</b></p>` : "", ha = o(this, C) ? `<p class="pildora" data-moneda>💱 ${t(a.monedaSeleccionada)} <b>${t(o(this, C).moneda)}</b></p>` : "", fa = d === "compacta" ? a.densidadCompacta : a.densidadComoda, ga = `<p class="pildora" data-preferencias>🌐 ${t(a.idiomaLabel)} <b>${t(e.toUpperCase())}</b> · ${t(a.densidadLabel)} <b>${t(fa)}</b></p>`, va = (() => {
    if (!o(this, U)) return "";
    const { lineas: h, totalLineas: y, moneda: j, momento: v } = o(this, U), f = h.reduce((Z, aa) => Z + (Number(aa.cantidad) || 0), 0) || y;
    if (h.length === 0 && f === 0) return "";
    const L = j || o(this, C).moneda || "EUR", X = h.length ? r(this, i, ta).call(this, h, L, a.precio, a, s) : `<p class="sin-productos">${t(a.sinDetalle)}</p>`;
    return `
        <h3 class="carrito-letras">${t(a.carritoPendienteTitulo)}</h3>
        <ul>
          <li class="pedido-item">
            <details>
              <summary>
                <span class="badge">${t(a.carritoPendienteBadge)}</span> · ${t(a.productos(f))}
              </summary>
              ${X}
              <span class="fecha" data-iso="${t(v) || ""}">${t(r(this, i, A).call(this, v))}</span>
            </details>
          </li>
        </ul>`;
  })(), $a = (() => {
    if (!c) return "";
    const { nombre: h, precio: y, momento: j } = o(this, M);
    let v = 0, f = 0;
    for (const aa of b) {
      const la = aa.lineas.filter((ea) => ea.productoId === c);
      la.length && (v += 1, f += la.reduce((ea, xa) => ea + (Number(xa.cantidad) || 0), 0));
    }
    const L = y !== null ? ` · ${t(a.precio)} <b>${y.toFixed(2)} ${t(o(this, C).moneda)}</b>` : "", X = j ? ` · ${t(a.fecha)} <b>${t(r(this, i, A).call(this, j))}</b>` : "", Z = o(this, p) ? ` · <span data-seleccion-historial>${t(
      v > 0 ? a.yaPedido(v, f) : a.noPedidoAntes
    )}</span>` : "";
    return `
        <p class="pildora" data-seleccion="${t(c)}">🛒 ${t(a.seleccionado)} <b>${t(h || c)}</b>${L}${X}${Z}</p>`;
  })(), W = !!(o(this, P) && o(this, P).totalLineas !== null), ja = (() => {
    if (!W) return "";
    const { totalLineas: h, totalImporte: y, moneda: j, momento: v } = o(this, P), f = y !== null ? ` · ${t(a.total)} <b>${y.toFixed(2)} ${t(j)}</b>` : ` · <b>${t(j)}</b>`, L = v ? `<span class="fecha" data-iso="${t(v)}">${t(r(this, i, A).call(this, v))}</span>` : "";
    return `
        <div class="checkout-en-curso" data-checkout aria-live="polite">
          <span class="checkout-spinner" data-checkout-spinner aria-hidden="true"></span>
          <div class="checkout-cabecera">
            <span class="badge-checkout">${t(a.checkoutBadge)}</span>
            <strong>${t(a.checkoutTitulo)}</strong>
          </div>
          <p class="checkout-resumen">
            ${t(a.productos(h))}${f}
          </p>
          ${L}
        </div>`;
  })(), J = b.length, ka = J > 0 ? b[0].pedidoId : null, ra = o(this, w) ? ` · 🕒 <b data-sync-iso="${t(o(this, w))}">${t(r(this, i, A).call(this, o(this, w)))}</b>` : "", ya = `
      <div class="box2" data-resumen-pedidos data-total-pedidos="${J}">
        <span>
          ${J > 0 ? `📦 ${t(a.totalPedidos)} <b>${J}</b> · ${t(a.ultimoPedido)} <b>${t(ka)}</b>${ra}` : `📭 ${t(a.totalPedidos)} <b>0</b> · <i>${t(a.resumenSinPedidos)}</i>${ra}`}
        </span>
        <button type="button" data-a="refrescar" class="pildorabutton">🔄 ${t(a.refrescar)}</button>
      </div>`;
  this.shadowRoot.innerHTML = `
      <style>${Da}</style>
      <div class="box" data-idioma="${t(e)}" data-densidad="${t(d)}">
        <h2>${t(a.titulo)}</h2>
        <p class="meta">${$}</p>
        ${Q}
        ${ha}
        ${ga}
        ${$a}
        <div class="box2" data-carrito>${va || `<b class="carrito-letras">${t(a.carritoVacio)}</b>`}</div>
        ${ya}
        <div class="box2${W ? " box2-foco" : ""}" data-pedidos${W ? ' data-checkout-foco="true"' : ""}>
          ${ja}
          <ul>${O}</ul>
          <button type="button" data-a="demo">${t(a.simularPedido)}</button>
          <button type="button" data-a="toggle-campana">${t(o(this, S) ? a.ocultarCampana : a.mostrarCampana)}</button>
        </div>
      </div>`, this.shadowRoot.querySelector('[data-a="refrescar"]').onclick = () => {
    r(this, i, D).call(this);
  }, this.shadowRoot.querySelector('[data-a="toggle-campana"]').onclick = () => {
    l(this, S, !o(this, S)), r(this, i, g).call(this);
  }, this.shadowRoot.querySelector('[data-a="demo"]').onclick = () => {
    o(this, p) || (l(this, p, "u-demo"), l(this, I, "demo@alumno.ucjc.edu")), o(this, H).call(this, {
      detail: {
        pedidoId: `PED-DEMO-${Date.now()}`,
        usuarioId: o(this, p),
        creadoEn: (/* @__PURE__ */ new Date()).toISOString(),
        total: 35.99,
        moneda: "EUR",
        campaña: "Black Friday UCJC",
        lineas: [
          {
            productoId: "prod-101",
            nombre: "Camiseta UCJC",
            precio: 15.99,
            cantidad: 1
          },
          {
            productoId: "prod-102",
            nombre: "Taza UCJC",
            precio: 20,
            cantidad: 1
          }
        ]
      }
    }), o(this, V).call(this, {
      detail: {
        lineas: [
          {
            productoId: "prod-103",
            nombre: "Bolígrafo UCJC",
            precio: 2.5,
            cantidad: 3
          }
        ],
        totalLineas: 3,
        moneda: "EUR",
        momento: (/* @__PURE__ */ new Date()).toISOString()
      }
    }), o(this, F).call(this, {
      detail: {
        idioma: "es",
        densidad: "comoda"
      }
    }), o(this, q).call(this, {
      detail: {
        productoId: "prod-102",
        nombre: "Taza UCJC",
        precio: 9.95,
        momento: (/* @__PURE__ */ new Date()).toISOString()
      }
    }), o(this, _).call(this, {
      detail: {
        totalLineas: 3,
        totalImporte: 7.5,
        moneda: "EUR",
        momento: (/* @__PURE__ */ new Date()).toISOString()
      }
    });
  };
};
customElements.get("ucjc-pedidos") || customElements.define("ucjc-pedidos", Ua);
const Ha = { nombre: "datos", version: "0.5.0" };
export {
  Ha as default
};
