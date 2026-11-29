var S = (t) => {
  throw TypeError(t);
};
var k = (t, c, a) => c.has(t) || S("Cannot " + a);
var o = (t, c, a) => (k(t, c, "read from private field"), a ? a.call(t) : c.get(t)), l = (t, c, a) => c.has(t) ? S("Cannot add the same private member more than once") : c instanceof WeakSet ? c.add(t) : c.set(t, a), s = (t, c, a, e) => (k(t, c, "write to private field"), e ? e.call(t, a) : c.set(t, a), a), d = (t, c, a) => (k(t, c, "access private method"), a);
const U = "ucjc:compra:pedido-confirmado@1", M = "ucjc:compra:pedido-confirmado@2", R = "ucjc:identidad:sesion-cambiada@1", D = "ucjc:descubrimiento:campana-cambiada@1", b = (t) => String(t ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;"), L = `
  /* Raíz del Custom Element (<ucjc-pedidos>): hereda tipografía y color base del campus */
  :host { display:block; color:var(--ucjc-ink, #1a242c); font-family:var(--ucjc-font-sans, "Segoe UI", sans-serif); font-size:15px; line-height:1.45; }
  /* Tarjeta exterior con el color de marca */
  .box { background:var(--ucjc-brand, #0b3d4a); border:1px solid var(--ucjc-edge, #0b3d4a); border-radius:var(--ucjc-radius, 6px); padding:var(--ucjc-space, 0.75rem) var(--ucjc-space-lg, 1.25rem); }
  /* Panel interior claro donde van la lista de pedidos y los botones */
  .box2 { background:var(--ucjc-fog, #f3f6f4); border:1px solid var(--ucjc-mist, #e6ece8); border-radius:var(--ucjc-radius, 6px); padding:var(--ucjc-space, 0.75rem) var(--ucjc-space-lg, 1.25rem); }
  /* Título principal ("Mis pedidos") con tipografía display del campus */
  h2 { margin:0 0 .35rem; font-family:var(--ucjc-font-display, Georgia, serif); font-size:1.15rem; font-weight:700; color:var(--ucjc-panel, #fbfcfb); }
  /* Línea con el usuario y correo electrónico autenticados */
  .meta { color:var(--ucjc-panel, #fbfcfb); font-size:.85rem; margin:0 0 var(--ucjc-space, 0.75rem); }
  /* Etiqueta tipo píldora de la campaña global; color-mix crea fondo y borde semitransparentes */
  .campana-activa { color:var(--ucjc-panel, #fbfcfb); font-size:.85rem; margin:-.25rem 0 var(--ucjc-space, 0.75rem); display:inline-block; background:color-mix(in srgb, var(--ucjc-panel, #fbfcfb) 16%, transparent); border:1px solid color-mix(in srgb, var(--ucjc-panel, #fbfcfb) 35%, transparent); border-radius:999px; padding:.15rem .65rem; }
  /* Lista de pedidos sin viñetas ni sangría por defecto */
  ul { margin:.3rem 0; padding-left:0; list-style:none; }
  /* Tarjeta individual de cada pedido dentro de la lista */
  li.pedido-item { margin:.45rem 0; background:var(--ucjc-panel, #fbfcfb); border:1px solid var(--ucjc-edge, #e6ece8); border-radius:var(--ucjc-radius, 6px); padding:.45rem var(--ucjc-space, 0.75rem); }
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
  /* Encabezados de la tabla (Producto, Cantidad, Precio) */
  .productos-tabla th { background:var(--ucjc-fog, #f3f6f4); color:var(--ucjc-brand, #0b3d4a); font-weight:600; text-align:left; }
  /* Centra la 2.ª columna (Cantidad) */
  .productos-tabla th:nth-child(2), .productos-tabla td:nth-child(2) { text-align:center; }
  /* Alinea a la derecha la 3.ª columna (Precio del Producto) */
  .productos-tabla th:nth-child(3), .productos-tabla td:nth-child(3) { text-align:right; }
  /* Aviso en cursiva cuando un pedido no tiene líneas de producto */
  .sin-productos { font-size:.85rem; color:var(--ucjc-muted, #5a6a76); margin:.4rem 0; font-style:italic; }
  /* Fecha de creación del pedido al pie del desplegable */
  .fecha { display:block; color:var(--ucjc-muted, #5a6a76); font-size:.75rem; margin-top:var(--ucjc-space, 0.75rem); }
`;
var g, n, f, v, p, j, i, T, x, $, w, C, q, h;
class N extends HTMLElement {
  constructor() {
    super(...arguments);
    l(this, i);
    l(this, g, []);
    l(this, n, null);
    l(this, f, null);
    l(this, v, !0);
    l(this, p, null);
    l(this, j, []);
    l(this, x, (a) => {
      var r;
      const e = a.detail || {};
      e.pedidoId && (o(this, g).some((u) => u.pedidoId === e.pedidoId) || (s(this, g, [
        {
          pedidoId: e.pedidoId,
          usuarioId: e.usuarioId,
          creadoEn: e.creadoEn,
          total: Number(e.total) || 0,
          moneda: e.moneda || e.monedas || "EUR",
          campaña: e.campaña || ((r = o(this, p)) != null && r.activa ? o(this, p).etiqueta : null),
          lineas: d(this, i, T).call(this, e.lineas)
        },
        ...o(this, g)
      ]), d(this, i, h).call(this)));
    });
    l(this, $, (a) => {
      var r, u;
      const e = a.detail || {};
      if (!e.autenticado) {
        s(this, n, null), s(this, f, null), d(this, i, h).call(this);
        return;
      }
      s(this, n, ((r = e.usuario) == null ? void 0 : r.id) ?? null), s(this, f, ((u = e.usuario) == null ? void 0 : u.email) ?? null), d(this, i, h).call(this);
    });
    l(this, w, (a) => {
      const e = a.detail || {};
      if (!e.activa) {
        s(this, p, null), d(this, i, h).call(this);
        return;
      }
      s(this, p, {
        activa: !0,
        codigo: e.codigo ?? null,
        etiqueta: e.etiqueta || e.codigo || "",
        momento: e.momento ?? null
      }), d(this, i, h).call(this);
    });
  }
  connectedCallback() {
    var a;
    this.shadowRoot || this.attachShadow({ mode: "open" }), ((a = window.ucjcCampus) == null ? void 0 : a.version) !== "1" && console.warn("[datos] sin ucjcCampus v1; usando valores de reserva"), this.disconnectedCallback(), s(this, j, [
      d(this, i, C).call(this, U, o(this, x)),
      d(this, i, C).call(this, M, o(this, x)),
      d(this, i, C).call(this, R, o(this, $)),
      d(this, i, C).call(this, D, o(this, w))
    ]), d(this, i, h).call(this);
  }
  disconnectedCallback() {
    for (const a of o(this, j)) a();
    s(this, j, []);
  }
}
g = new WeakMap(), n = new WeakMap(), f = new WeakMap(), v = new WeakMap(), p = new WeakMap(), j = new WeakMap(), i = new WeakSet(), T = function(a) {
  if (!Array.isArray(a)) return [];
  const e = /* @__PURE__ */ new Map();
  for (const r of a) {
    const u = `${r.productoId || r.nombre}-${Number(r.precio) || 0}`, y = Number(r.cantidad) || 1;
    e.has(u) ? e.get(u).cantidad += y : e.set(u, { ...r, cantidad: y });
  }
  return [...e.values()];
}, x = new WeakMap(), $ = new WeakMap(), w = new WeakMap(), C = function(a, e) {
  var r;
  return ((r = window.ucjcCampus) == null ? void 0 : r.version) === "1" ? window.ucjcCampus.escuchar(a, e) : (window.addEventListener(a, e), () => window.removeEventListener(a, e));
}, q = function() {
  return o(this, n) ? o(this, g).filter((a) => a.usuarioId === o(this, n)) : [];
}, h = function() {
  var y, I;
  const a = d(this, i, q).call(this), e = o(this, n) ? `👨‍🦱 Usuario: <b>${b(o(this, n))}</b> — ✉️ Email: <b>${o(this, f) ? ` ${b(o(this, f))}` : ""}</b>` : "", r = o(this, n) ? a.length ? a.map((m) => {
    const P = m.lineas.reduce((E, A) => E + (Number(A.cantidad) || 1), 0), z = P ? `<table class="productos-tabla">
                    <thead>
                      <tr>
                        <th>Producto</th>
                        <th>Cantidad</th>
                        <th>Precio del Producto</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${m.lineas.map(
      (E) => `
                        <tr>
                          <td>${b(E.nombre) || "—"}</td>
                          <td>${E.cantidad ?? 1}</td>
                          <td>${Number(E.precio || 0).toFixed(2)} ${b(m.moneda)}</td>
                        </tr>`
    ).join("")}
                    </tbody>
                  </table>` : '<p class="sin-productos">Sin detalle de productos</p>';
    return `
                <li class="pedido-item">
                  <details>
                    <summary>
                      <span class="badge">${b(m.pedidoId)}</span> · Total: <b>${m.total.toFixed(2)} ${b(m.moneda)}</b> · ${P} Producto(s)${o(this, v) && m.campaña ? ` · <span class="campana">Campaña: <b>${b(m.campaña)}</b></span>` : ""}
                    </summary>
                    ${z}
                    <span class="fecha">${b(m.creadoEn) || ""}</span>
                  </details>
                </li>`;
  }).join("") : "<li><i>Aún no hay pedidos confirmados para este usuario</i></li>" : "<li><i>Inicia sesión para ver «Mis pedidos»</i></li>", u = o(this, v) && ((y = o(this, p)) != null && y.activa) && ((I = o(this, p)) != null && I.etiqueta) ? `<p class="campana-activa" data-campana>🏷️ Campaña: <b>${b(o(this, p).etiqueta)}</b></p>` : "";
  this.shadowRoot.innerHTML = `
      <style>${L}</style>
      <div class="box">
        <h2>Mis pedidos</h2>
        <p class="meta">${e}</p>
        ${u}
        <div class="box2">
          <ul>${r}</ul>
          <button type="button" data-a="demo">Simular Pedido</button>
          <button type="button" data-a="toggle-campana">${o(this, v) ? "Ocultar campaña" : "Mostrar campaña"}</button>
        </div>
      </div>`, this.shadowRoot.querySelector('[data-a="toggle-campana"]').onclick = () => {
    s(this, v, !o(this, v)), d(this, i, h).call(this);
  }, this.shadowRoot.querySelector('[data-a="demo"]').onclick = () => {
    o(this, n) || (s(this, n, "u-demo"), s(this, f, "demo@alumno.ucjc.edu")), o(this, x).call(this, {
      detail: {
        pedidoId: `PED-DEMO-${Date.now()}`,
        usuarioId: o(this, n),
        creadoEn: (/* @__PURE__ */ new Date()).toISOString(),
        total: 35.99,
        moneda: "EUR",
        campaña: "Black Friday UCJC",
        lineas: [
          {
            productoId: "prod-101",
            nombre: "Camiseta UCJC",
            precio: 15.99,
            moneda: "EUR",
            cantidad: 1
          },
          {
            productoId: "prod-102",
            nombre: "Tasa UCJC",
            precio: 20,
            moneda: "EUR",
            cantidad: 1
          }
        ]
      }
    });
  };
};
customElements.get("ucjc-pedidos") || customElements.define("ucjc-pedidos", N);
const H = { nombre: "datos", version: "0.3.0" };
export {
  H as default
};
