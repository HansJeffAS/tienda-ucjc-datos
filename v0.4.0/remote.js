var Z = (n) => {
  throw TypeError(n);
};
var J = (n, l, a) => l.has(n) || Z("Cannot " + a);
var t = (n, l, a) => (J(n, l, "read from private field"), a ? a.call(n) : l.get(n)), u = (n, l, a) => l.has(n) ? Z("Cannot add the same private member more than once") : l instanceof WeakSet ? l.add(n) : l.set(n, a), s = (n, l, a, e) => (J(n, l, "write to private field"), e ? e.call(n, a) : l.set(n, a), a), r = (n, l, a) => (J(n, l, "access private method"), a);
const ba = "ucjc:compra:pedido-confirmado@1", ha = "ucjc:compra:pedido-confirmado@2", fa = "ucjc:identidad:sesion-cambiada@1", ga = "ucjc:descubrimiento:campana-cambiada@1", va = "ucjc:descubrimiento:moneda-cambiada@1", $a = "ucjc:compra:carrito-cambiado@1", ja = "ucjc:identidad:preferencias-cambiadas@1", ka = "ucjc:descubrimiento:seleccion-cambiada@1", xa = "ucjc:compra:checkout-iniciado@1", aa = {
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
    yaPedido: (n, l) => `Ya pedido: ${l} ud(s). en ${n} pedido(s)`,
    noPedidoAntes: "Sin pedidos previos",
    coincideSeleccion: "Coincide con selección",
    checkoutBadge: "«Pedido en curso»",
    checkoutTitulo: "Preparando «Mis pedidos» · Esperando confirmación del pedido…"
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
    yaPedido: (n, l) => `Already ordered: ${l} unit(s) in ${n} order(s)`,
    noPedidoAntes: "Not ordered before",
    coincideSeleccion: "Matches selection",
    checkoutBadge: "«Order in progress»",
    checkoutTitulo: "Preparing «My orders» · Waiting for order confirmation…"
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
    yaPedido: (n, l) => `Jau užsakyta: ${l} vnt. (${n} užsak.)`,
    noPedidoAntes: "Anksčiau neužsakyta",
    coincideSeleccion: "Atitinka pasirinkimą",
    checkoutBadge: "«Užsakymas vykdomas»",
    checkoutTitulo: "Ruošiamas «Mano užsakymai» · Laukiama užsakymo patvirtinimo…"
  }
}, o = (n) => String(n ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;"), ya = `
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
`;
var w, b, I, S, x, C, N, T, L, y, z, i, ea, M, B, F, V, D, U, H, R, oa, A, K, k, ta, h;
class Ca extends HTMLElement {
  constructor() {
    super(...arguments);
    u(this, i);
    u(this, w, []);
    u(this, b, null);
    u(this, I, null);
    u(this, S, !0);
    u(this, x, null);
    u(this, C, { moneda: "EUR" });
    u(this, N, null);
    u(this, T, { idioma: "es", densidad: "comoda", momento: null });
    u(this, L, { productoId: null, nombre: null, precio: null, momento: null });
    u(this, y, { totalLineas: null, totalImporte: null, moneda: null, momento: null });
    u(this, z, []);
    u(this, M, (a) => {
      var d;
      const e = a.detail || {};
      e.pedidoId && (t(this, w).some((c) => c.pedidoId === e.pedidoId) || (s(this, w, [
        {
          pedidoId: e.pedidoId,
          usuarioId: e.usuarioId,
          creadoEn: e.creadoEn,
          total: Number(e.total) || 0,
          moneda: e.moneda || e.monedas || "EUR",
          campaña: e.campaña || ((d = t(this, x)) != null && d.activa ? t(this, x).etiqueta : null),
          lineas: r(this, i, ea).call(this, e.lineas)
        },
        ...t(this, w)
      ]), (!t(this, b) || !e.usuarioId || e.usuarioId === t(this, b)) && s(this, y, { totalLineas: null, totalImporte: null, moneda: null, momento: null }), r(this, i, h).call(this)));
    });
    u(this, B, (a) => {
      var d, c;
      const e = a.detail || {};
      if (!e.autenticado) {
        s(this, b, null), s(this, I, null), r(this, i, h).call(this);
        return;
      }
      s(this, b, ((d = e.usuario) == null ? void 0 : d.id) ?? null), s(this, I, ((c = e.usuario) == null ? void 0 : c.email) ?? null), r(this, i, h).call(this);
    });
    u(this, F, (a) => {
      const e = a.detail || {};
      if (!e.activa) {
        s(this, x, null), r(this, i, h).call(this);
        return;
      }
      s(this, x, {
        activa: !0,
        codigo: e.codigo ?? null,
        etiqueta: e.etiqueta || e.codigo || "",
        momento: e.momento ?? null
      }), r(this, i, h).call(this);
    });
    u(this, V, (a) => {
      const e = a.detail || {};
      s(this, C, {
        moneda: e.moneda || "EUR",
        momento: e.momento ?? null
      }), r(this, i, h).call(this);
    });
    u(this, D, (a) => {
      const e = a.detail || {}, d = Array.isArray(e.lineas) ? e.lineas : [], c = d.reduce(($, P) => $ + (Number(P.cantidad) || 0), 0), m = Number.isFinite(Number(e.totalLineas)) ? Math.max(0, Number(e.totalLineas)) : c;
      s(this, N, {
        lineas: d,
        totalLineas: m,
        momento: e.momento ?? null
      }), d.length === 0 && m === 0 && s(this, y, { totalLineas: null, totalImporte: null, moneda: null, momento: null }), r(this, i, h).call(this);
    });
    u(this, U, (a) => {
      const e = a.detail || {}, d = typeof e.idioma == "string" && e.idioma.trim() ? e.idioma.trim() : "es", c = e.densidad === "compacta" ? "compacta" : "comoda";
      s(this, T, {
        idioma: d,
        densidad: c,
        momento: e.momento ?? null
      }), r(this, i, h).call(this);
    });
    u(this, H, (a) => {
      const e = a.detail || {}, d = typeof e.productoId == "string" && e.productoId.trim() ? e.productoId.trim() : null;
      if (!d) {
        s(this, L, {
          productoId: null,
          nombre: null,
          precio: null,
          momento: e.momento ?? null
        }), r(this, i, h).call(this);
        return;
      }
      const c = e.precio !== null && e.precio !== void 0 && e.precio !== "" ? Number(e.precio) : null;
      s(this, L, {
        productoId: d,
        nombre: e.nombre ?? null,
        precio: Number.isFinite(c) ? c : null,
        momento: e.momento ?? null
      }), r(this, i, h).call(this);
    });
    u(this, R, (a) => {
      const e = a.detail || {}, d = e.totalLineas, c = d != null && d !== "" ? Number(d) : null;
      if (!Number.isFinite(c) || c < 1) {
        s(this, y, { totalLineas: null, totalImporte: null, moneda: null, momento: null }), r(this, i, h).call(this);
        return;
      }
      const m = e.totalImporte, $ = m != null && m !== "" ? Number(m) : null;
      s(this, y, {
        totalLineas: c,
        totalImporte: Number.isFinite($) ? Math.max(0, $) : null,
        moneda: typeof e.moneda == "string" && e.moneda.trim() ? e.moneda.trim() : t(this, C).moneda || "EUR",
        momento: e.momento ?? null
      }), r(this, i, h).call(this);
    });
  }
  connectedCallback() {
    var a;
    this.shadowRoot || this.attachShadow({ mode: "open" }), ((a = window.ucjcCampus) == null ? void 0 : a.version) !== "1" && console.warn("[datos] sin ucjcCampus v1; usando valores de reserva"), this.disconnectedCallback(), s(this, z, [
      r(this, i, k).call(this, ba, t(this, M)),
      r(this, i, k).call(this, ha, t(this, M)),
      r(this, i, k).call(this, fa, t(this, B)),
      r(this, i, k).call(this, ga, t(this, F)),
      r(this, i, k).call(this, va, t(this, V)),
      r(this, i, k).call(this, $a, t(this, D)),
      r(this, i, k).call(this, ja, t(this, U)),
      r(this, i, k).call(this, ka, t(this, H)),
      r(this, i, k).call(this, xa, t(this, R))
    ]), r(this, i, h).call(this);
  }
  disconnectedCallback() {
    for (const a of t(this, z)) a();
    s(this, z, []);
  }
}
w = new WeakMap(), b = new WeakMap(), I = new WeakMap(), S = new WeakMap(), x = new WeakMap(), C = new WeakMap(), N = new WeakMap(), T = new WeakMap(), L = new WeakMap(), y = new WeakMap(), z = new WeakMap(), i = new WeakSet(), ea = function(a) {
  if (!Array.isArray(a)) return [];
  const e = /* @__PURE__ */ new Map();
  for (const d of a) {
    const c = `${d.productoId || d.nombre}-${Number(d.precio) || 0}`, m = Number(d.cantidad) || 1;
    e.has(c) ? e.get(c).cantidad += m : e.set(c, { ...d, cantidad: m });
  }
  return [...e.values()];
}, M = new WeakMap(), B = new WeakMap(), F = new WeakMap(), V = new WeakMap(), D = new WeakMap(), U = new WeakMap(), H = new WeakMap(), R = new WeakMap(), oa = function() {
  const a = String(t(this, T).idioma || "es").toLowerCase().split(/[-_]/)[0];
  return aa[a] || aa.es;
}, A = function(a) {
  if (!a) return "";
  const e = new Date(a);
  if (Number.isNaN(e.getTime())) return String(a);
  const d = t(this, T).idioma || "es", c = { dateStyle: "medium", timeStyle: "short" };
  try {
    return new Intl.DateTimeFormat(d, c).format(e);
  } catch {
    return new Intl.DateTimeFormat("es", c).format(e);
  }
}, K = function(a, e, d, c, m, $ = null) {
  return `<table class="productos-tabla">
      <thead>
        <tr>
          <th>${o(c.producto)}</th>
          <th>${o(c.cantidad)}</th>
          ${m ? "" : `<th>${o(c.moneda)}</th><th>${o(d)}</th>`}
        </tr>
      </thead>
      <tbody>
        ${a.map((P) => `
          <tr${!!($ && P.productoId === $) ? ' class="fila-seleccionada" data-seleccionado="true"' : ""}>
            <td>${o(P.nombre) || "—"}</td>
            <td>${Number(P.cantidad) || 0}</td>
            ${m ? "" : `<td>${o(e)}</td><td>${Number(P.precio || 0).toFixed(2)} ${o(e)}</td>`}
          </tr>`).join("")}
      </tbody>
    </table>`;
}, k = function(a, e) {
  var d;
  return ((d = window.ucjcCampus) == null ? void 0 : d.version) === "1" ? window.ucjcCampus.escuchar(a, e) : (window.addEventListener(a, e), () => window.removeEventListener(a, e));
}, ta = function() {
  return t(this, b) ? t(this, w).filter((a) => a.usuarioId === t(this, b)) : [];
}, h = function() {
  var Y, Q, W;
  const a = r(this, i, oa).call(this), { idioma: e, densidad: d } = t(this, T), c = d === "compacta", m = ((Y = t(this, L)) == null ? void 0 : Y.productoId) || null, $ = r(this, i, ta).call(this), P = t(this, b) ? `👨‍🦱 ${o(a.usuario)} <b>${o(t(this, b))}</b> — ✉️ ${o(a.email)} <b>${t(this, I) ? ` ${o(t(this, I))}` : ""}</b>` : "", G = t(this, b) ? $.length ? $.map((p) => {
    const j = p.lineas.reduce((f, E) => f + (Number(E.cantidad) || 1), 0), g = !!(m && p.lineas.some((f) => f.productoId === m)), v = j ? r(this, i, K).call(this, p.lineas.map((f) => ({ ...f, cantidad: f.cantidad ?? 1 })), p.moneda, a.precioProducto, a, c, m) : `<p class="sin-productos">${o(a.sinDetalle)}</p>`;
    return `
                <li class="pedido-item${g ? " coincide-seleccion" : ""}"${g ? ' data-coincide-seleccion="true"' : ""}>
                  <details>
                    <summary>
                      <span class="badge">${o(p.pedidoId)}</span> · ${o(a.total)} <b>${p.total.toFixed(2)} ${o(p.moneda)}</b> · ${o(a.productos(j))}${t(this, S) && p.campaña ? ` · <span>${o(a.campana)} <b>${o(p.campaña)}</b></span>` : ""}${g ? ` · <span class="badge-seleccion">${o(a.coincideSeleccion)}</span>` : ""}
                    </summary>
                    ${v}
                    <span class="fecha" data-iso="${o(p.creadoEn) || ""}">${o(r(this, i, A).call(this, p.creadoEn))}</span>
                  </details>
                </li>`;
  }).join("") : `<li><i>${o(a.sinPedidos)}</i></li>` : `<li><i>${o(a.sinSesion)}</i></li>`, ia = t(this, S) && ((Q = t(this, x)) != null && Q.activa) && ((W = t(this, x)) != null && W.etiqueta) ? `<p class="pildora" data-campana>🏷️ ${o(a.campana)} <b>${o(t(this, x).etiqueta)}</b></p>` : "", da = t(this, C) ? `<p class="pildora" data-moneda>💱 ${o(a.monedaSeleccionada)} <b>${o(t(this, C).moneda)}</b></p>` : "", ra = d === "compacta" ? a.densidadCompacta : a.densidadComoda, na = `<p class="pildora" data-preferencias>🌐 ${o(a.idiomaLabel)} <b>${o(e.toUpperCase())}</b> · ${o(a.densidadLabel)} <b>${o(ra)}</b></p>`, ca = (() => {
    if (!t(this, N)) return "";
    const { lineas: p, totalLineas: j, momento: g } = t(this, N), v = p.reduce((E, O) => E + (Number(O.cantidad) || 0), 0) || j;
    if (p.length === 0 && v === 0) return "";
    const f = p.length ? r(this, i, K).call(this, p, t(this, C).moneda, a.precio, a, c) : `<p class="sin-productos">${o(a.sinDetalle)}</p>`;
    return `
        <h3 class="carrito-letras">${o(a.carritoPendienteTitulo)}</h3>
        <ul>
          <li class="pedido-item">
            <details>
              <summary>
                <span class="badge">${o(a.carritoPendienteBadge)}</span> · ${o(a.productos(v))}
              </summary>
              ${f}
              <span class="fecha" data-iso="${o(g) || ""}">${o(r(this, i, A).call(this, g))}</span>
            </details>
          </li>
        </ul>`;
  })(), sa = (() => {
    if (!m) return "";
    const { nombre: p, precio: j, momento: g } = t(this, L);
    let v = 0, f = 0;
    for (const ua of $) {
      const X = ua.lineas.filter((_) => _.productoId === m);
      X.length && (v += 1, f += X.reduce((_, pa) => _ + (Number(pa.cantidad) || 0), 0));
    }
    const E = j !== null ? ` · ${o(a.precio)} <b>${j.toFixed(2)} ${o(t(this, C).moneda)}</b>` : "", O = g ? ` · ${o(a.fecha)} <b>${o(r(this, i, A).call(this, g))}</b>` : "", ma = t(this, b) ? ` · <span data-seleccion-historial>${o(
      v > 0 ? a.yaPedido(v, f) : a.noPedidoAntes
    )}</span>` : "";
    return `
        <p class="pildora" data-seleccion="${o(m)}">🛒 ${o(a.seleccionado)} <b>${o(p || m)}</b>${E}${O}${ma}</p>`;
  })(), q = !!(t(this, y) && t(this, y).totalLineas !== null), la = (() => {
    if (!q) return "";
    const { totalLineas: p, totalImporte: j, moneda: g, momento: v } = t(this, y), f = j !== null ? ` · ${o(a.total)} <b>${j.toFixed(2)} ${o(g)}</b>` : ` · <b>${o(g)}</b>`, E = v ? `<span class="fecha" data-iso="${o(v)}">${o(r(this, i, A).call(this, v))}</span>` : "";
    return `
        <div class="checkout-en-curso" data-checkout aria-live="polite">
          <span class="checkout-spinner" data-checkout-spinner aria-hidden="true"></span>
          <div class="checkout-cabecera">
            <span class="badge-checkout">${o(a.checkoutBadge)}</span>
            <strong>${o(a.checkoutTitulo)}</strong>
          </div>
          <p class="checkout-resumen">
            ${o(a.productos(p))}${f}
          </p>
          ${E}
        </div>`;
  })();
  this.shadowRoot.innerHTML = `
      <style>${ya}</style>
      <div class="box" data-idioma="${o(e)}" data-densidad="${o(d)}">
        <h2>${o(a.titulo)}</h2>
        <p class="meta">${P}</p>
        ${ia}
        ${da}
        ${na}
        ${sa}
        <div class="box2" data-carrito>${ca || `<b class="carrito-letras">${o(a.carritoVacio)}</b>`}</div>
        <div class="box2${q ? " box2-foco" : ""}" data-pedidos${q ? ' data-checkout-foco="true"' : ""}>
          ${la}
          <ul>${G}</ul>
          <button type="button" data-a="demo">${o(a.simularPedido)}</button>
          <button type="button" data-a="toggle-campana">${o(t(this, S) ? a.ocultarCampana : a.mostrarCampana)}</button>
        </div>
      </div>`, this.shadowRoot.querySelector('[data-a="toggle-campana"]').onclick = () => {
    s(this, S, !t(this, S)), r(this, i, h).call(this);
  }, this.shadowRoot.querySelector('[data-a="demo"]').onclick = () => {
    t(this, b) || (s(this, b, "u-demo"), s(this, I, "demo@alumno.ucjc.edu")), t(this, M).call(this, {
      detail: {
        pedidoId: `PED-DEMO-${Date.now()}`,
        usuarioId: t(this, b),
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
    }), t(this, D).call(this, {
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
        momento: (/* @__PURE__ */ new Date()).toISOString()
      }
    }), t(this, U).call(this, {
      detail: {
        idioma: "es",
        densidad: "comoda"
      }
    }), t(this, H).call(this, {
      detail: {
        productoId: "prod-102",
        nombre: "Taza UCJC",
        precio: 9.95,
        momento: (/* @__PURE__ */ new Date()).toISOString()
      }
    }), t(this, R).call(this, {
      detail: {
        totalLineas: 3,
        totalImporte: 7.5,
        moneda: "EUR",
        momento: (/* @__PURE__ */ new Date()).toISOString()
      }
    });
  };
};
customElements.get("ucjc-pedidos") || customElements.define("ucjc-pedidos", Ca);
const Ia = { nombre: "datos", version: "0.4.0" };
export {
  Ia as default
};
