/* Búfalo · Super Admin v2 — prototipo visual del diseño (DISENO_VISUAL.md).
   Datos de ejemplo. No conecta a Supabase ni ejecuta acciones reales. */

(function () {
  "use strict";

  const HORA = 14;

  const ICONS = {
    resumen: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    sucursales: '<path d="M3 9l2-5h14l2 5"/><path d="M4 9v11h16V9"/><path d="M9 20v-6h6v6"/>',
    auditoria: '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',
    reportes: '<path d="M4 4h16v16H4z"/><path d="M8 16v-4M12 16V8M16 16v-6"/>',
    documentos: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/>',
    ordenes: '<path d="M8 6h13"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M3 6h.01M3 12h.01M3 18h.01"/>',
    admins: '<circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0"/><path d="M16 6a3 3 0 0 1 0 6"/><path d="M17 14a5 5 0 0 1 4 5"/>',
    ajustes: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2V21a2 2 0 1 1-4 0v-.1A1.7 1.7 0 0 0 7 19.4a1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 2.6 15H2a2 2 0 1 1 0-4h.1A1.7 1.7 0 0 0 4.6 7l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 9 4.6V4a2 2 0 1 1 4 0v.1A1.7 1.7 0 0 0 15 4.6l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1A1.7 1.7 0 0 0 19.4 9H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5.9z"/>',
    diseno: '<path d="M12 3l2.5 5.5L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.5-.5z"/>',
    buscar: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4-4"/>',
    mas: '<circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/>'
  };
  function icon(name, size) {
    const s = size || 18;
    return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + ICONS[name] + "</svg>";
  }

  function lcg(seed) {
    let s = seed >>> 0;
    return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  }

  // ── Datos de ejemplo ───────────────────────────────────────────────────────
  function franja(tipo) {
    const out = [];
    for (let i = 0; i < 24; i++) {
      const h = (HORA - (23 - i) + 24) % 24;
      const servicio = h >= 7 && h <= 22;
      const hace = 23 - i;
      if (tipo === "este") out.push("off");
      else if (tipo === "sur") out.push(hace <= 2 ? "gap" : (servicio ? "ok" : "off"));
      else if (tipo === "norte") out.push(!servicio ? "off" : ((i === 8 || i === 9) ? "gap" : "ok"));
      else out.push(servicio ? "ok" : "off");
    }
    return out;
  }

  const SUCURSALES = [
    { id: "centro", nombre: "Búfalo Centro", tipo: "Restaurante", estado: "activa", online: true, ventas: 1240.0, pedidos: 32, gastos: 180.0, latido: "hace 3 min", datosAl: "14:32", respaldoHoy: true, recibosOk: true, latidos: franja("centro") },
    { id: "sur", nombre: "Búfalo Sur", tipo: "Restaurante", estado: "activa", online: false, ventas: 610.0, pedidos: 15, gastos: 90.0, latido: "hace 3 h", datosAl: "11:20", respaldoHoy: true, recibosOk: true, latidos: franja("sur") },
    { id: "norte", nombre: "Búfalo Norte", tipo: "Cafetería", estado: "activa", online: true, ventas: 630.0, pedidos: 17, gastos: 40.0, latido: "hace 8 min", datosAl: "14:31", respaldoHoy: true, recibosOk: false, latidos: franja("norte") },
    { id: "este", nombre: "Búfalo Este", tipo: "Restaurante", estado: "pendiente_vinculacion", online: false, ventas: 0, pedidos: 0, gastos: 0, latido: "—", datosAl: "—", respaldoHoy: false, recibosOk: true, latidos: franja("este") }
  ];

  const ESTADO = {
    activa: { label: "Activa", clase: "servicio" },
    pendiente_vinculacion: { label: "Pendiente de vincular", clase: "pausa" },
    suspendida: { label: "Suspendida", clase: "neblina" },
    archivada: { label: "Archivada", clase: "neblina" }
  };

  const VENTAS = [
    { n: "0123", hora: "13:05", tipo: "Mesa", estado: "Pagado", metodo: "Mixto", total: 128, desc: 10, creo: "Ana", cobro: "Luis" },
    { n: "0122", hora: "12:48", tipo: "Para llevar", estado: "Pagado", metodo: "Efectivo", total: 46, desc: 0, creo: "Ana", cobro: "Luis" },
    { n: "0121", hora: "12:30", tipo: "Delivery", estado: "Pagado", metodo: "QR", total: 72.5, desc: 0, creo: "Marco", cobro: "Marco" },
    { n: "0120", hora: "12:12", tipo: "Mesa", estado: "Cancelado", metodo: "—", total: 35, desc: 0, creo: "Ana", cobro: "—" },
    { n: "0119", hora: "11:55", tipo: "Mesa", estado: "Pagado", metodo: "Tarjeta", total: 90, desc: 5, creo: "Luis", cobro: "Luis" }
  ];
  const GASTOS = [
    { fecha: "02/12", detalle: "Compra de verduras", monto: 85, cargo: "Luis", compro: "Mercado", adelanto: "No", offline: "No" },
    { fecha: "02/12", detalle: "Gas", monto: 40, cargo: "Ana", compro: "Distribuidora", adelanto: "Sí", offline: "Sí" },
    { fecha: "01/12", detalle: "Limpieza", monto: 55, cargo: "Marco", compro: "Tienda", adelanto: "No", offline: "No" }
  ];
  const PRODUCTOS = [
    { nombre: "Hamburguesa clásica", variante: "Doble", unidades: 84, bruto: 1260 },
    { nombre: "Silpancho", variante: "Normal", unidades: 61, bruto: 915 },
    { nombre: "Limonada", variante: "Grande", unidades: 58, bruto: 377 },
    { nombre: "Pique macho", variante: "Para 2", unidades: 33, bruto: 990 }
  ];
  const USUARIOS = [
    { nombre: "Luis Pérez", rol: "administrador", activo: true, actividad: "hace 3 min" },
    { nombre: "Ana Quispe", rol: "cajero", activo: true, actividad: "hace 12 min" },
    { nombre: "Marco Rojas", rol: "mesero", activo: true, actividad: "hace 1 h" },
    { nombre: "Sofía Vega", rol: "mesero", activo: false, actividad: "hace 20 días" }
  ];
  const RECIBOS = [
    { periodo: "2026-12-02", tipo: "Día", recibido: "02/12 23:04", coincide: true },
    { periodo: "2026-12-01", tipo: "Día", recibido: "01/12 23:12", coincide: true },
    { periodo: "2026-11", tipo: "Mes", recibido: "30/11 23:40", coincide: false }
  ];
  const EVENTOS = [
    { fecha: "14:05", sucursal: "Centro", quien: "Luis", rol: "cajero", origen: "Tablet", accion: "cobrar_pedido", detalle: "#0123 mixto Bs 128" },
    { fecha: "13:50", sucursal: "—", quien: "tu@gmail.com", rol: "super admin", origen: "Plataforma", accion: "crear_sucursal", detalle: '"Búfalo Este"' },
    { fecha: "13:12", sucursal: "Centro", quien: "Ana", rol: "cajera", origen: "Tablet", accion: "cancelar_pedido", detalle: "#0120 Bs 35 · motivo: cliente se fue" },
    { fecha: "12:58", sucursal: "Sur", quien: "Marco", rol: "mesero", origen: "Tablet", accion: "crear_pedido", detalle: "#0098 mesa 4" },
    { fecha: "12:30", sucursal: "Centro", quien: "tu@gmail.com", rol: "super admin", origen: "Plataforma", accion: "orden_enviada", detalle: "refrescar_hoy → Centro" },
    { fecha: "11:58", sucursal: "Norte", quien: "sistema", rol: "—", origen: "Plataforma", accion: "recibo_no_coincide", detalle: "Día 02/12 · diferencia Bs 12,00" }
  ];
  const ORDENES = [
    { id: "ORD-1042", sucursal: "Centro", accion: "refrescar_hoy", estado: "Lista", creada: "14:30", resultado: "datos al 14:32" },
    { id: "ORD-1041", sucursal: "Norte", accion: "refrescar_hoy", estado: "Tomada", creada: "14:29", resultado: "subiendo…" },
    { id: "ORD-1040", sucursal: "Sur", accion: "refrescar_hoy", estado: "Vencida", creada: "14:10", resultado: "la tablet no respondió" },
    { id: "ORD-1039", sucursal: "Centro", accion: "resubir_periodo", estado: "Lista", creada: "11:02", resultado: "recibo coincide" }
  ];
  const ADMINS = [
    { email: "dueno1@gmail.com", nombre: "Joel Díaz", rol: "dueno", sucursales: "Todas", activo: true, ultimo: "hace 2 h" },
    { email: "encargado.sur@gmail.com", nombre: "Carla M.", rol: "admin_sucursal", sucursales: "Sur", activo: true, ultimo: "ayer" },
    { email: "contadora@gmail.com", nombre: "Rosa P.", rol: "lectura", sucursales: "Centro, Sur", activo: true, ultimo: "hace 5 días" }
  ];
  const TIPOS_REPORTE = [
    "Ventas por sucursal", "Ventas por cajero/usuario", "Gastos por persona y concepto",
    "Cierre diario de caja", "Productos más vendidos", "Cancelaciones y descuentos",
    "Comparativo entre sucursales", "Estado de respaldos y recibos", "Actividad de usuarios"
  ];
  const CATEGORIAS = [
    ["contratos", "Contratos y legales", 4], ["licencias", "Licencias y permisos", 7],
    ["facturas", "Facturas y comprobantes", 23], ["reportes", "Reportes guardados", 12],
    ["fotos", "Fotos y evidencias", 31], ["manuales", "Manuales y procedimientos", 5],
    ["otros", "Otros", 3], ["papelera", "Papelera", 2]
  ];
  const ARCHIVOS = [
    { nombre: "Licencia de funcionamiento.pdf", sucursal: "Centro", cat: "Licencias y permisos", tam: "1,2 MB", vence: "vence en 12 d", subido: "ana · 01/12" },
    { nombre: "Ventas-nov-2026.xlsx", sucursal: "Todas", cat: "Reportes guardados", tam: "84 KB", vence: "—", subido: "sistema" },
    { nombre: "Contrato alquiler local.pdf", sucursal: "Sur", cat: "Contratos y legales", tam: "640 KB", vence: "vence en 3 d", subido: "ana · 20/11" },
    { nombre: "Factura gas noviembre.pdf", sucursal: "Centro", cat: "Facturas y comprobantes", tam: "210 KB", vence: "—", subido: "luis · 28/11" },
    { nombre: "Manual de caja.pdf", sucursal: "Toda la organización", cat: "Manuales y procedimientos", tam: "1,8 MB", vence: "—", subido: "sistema" }
  ];

  // ── Utilidades ─────────────────────────────────────────────────────────────
  const Bs = (n) => "Bs " + n.toLocaleString("es-BO", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const sum = (arr, f) => arr.reduce((a, x) => a + f(x), 0);

  function chipEstado(estado) {
    const e = ESTADO[estado] || { label: estado, clase: "neblina" };
    return '<span class="chip ' + e.clase + '"><span class="punto"></span>' + e.label + "</span>";
  }
  function chipConexion(s) {
    if (s.estado === "pendiente_vinculacion") return '<span class="chip pausa"><span class="punto"></span>Pendiente de vincular</span>';
    if (s.estado === "suspendida") return '<span class="chip neblina"><span class="punto"></span>Suspendida</span>';
    if (!s.online) return '<span class="chip corte"><span class="punto"></span>Sin conexión</span>';
    return '<span class="chip servicio"><span class="punto"></span>En línea</span>';
  }
  function avatar(nombre) {
    return '<span class="avatar">' + esc((nombre || "?").charAt(0).toUpperCase()) + "</span>";
  }

  function latidosHTML(s) {
    return '<div class="latidos">' + s.latidos.map(function (v, i) {
      const h = (HORA - (23 - i) + 24) % 24;
      const lbl = ("0" + h).slice(-2) + ":00 — " + (v === "ok" ? "la tablet avisó" : v === "gap" ? "sin aviso de la tablet" : "cerrado / sin actividad");
      return '<i class="' + v + '" title="' + esc(lbl) + '"></i>';
    }).join("") + "</div>";
  }

  function serie(base, seed, spread) {
    const r = lcg(seed);
    const out = [];
    for (let i = 0; i < 30; i++) out.push(Math.max(0, base + i * (base * 0.008) + (r() - 0.45) * spread));
    return out;
  }

  function chartSVG() {
    const series = [
      { nombre: "Centro", color: "#2447B8", data: serie(210, 7, 90) },
      { nombre: "Sur", color: "#B86E00", data: serie(150, 19, 80) },
      { nombre: "Norte", color: "#1F8A5B", data: serie(110, 31, 60) }
    ];
    const W = 640, H = 220, L = 42, R = 54, T = 16, B = 26;
    const max = Math.ceil(Math.max.apply(null, series.map((s) => Math.max.apply(null, s.data))) / 50) * 50;
    const x = (i) => L + (i / 29) * (W - L - R);
    const y = (v) => T + (1 - v / max) * (H - T - B);
    let g = "";
    for (let k = 0; k <= 4; k++) {
      const v = (max / 4) * k, yy = y(v);
      g += '<line x1="' + L + '" y1="' + yy + '" x2="' + (W - R) + '" y2="' + yy + '" stroke="rgba(23,33,46,.10)" stroke-width="1"/>';
      g += '<text x="' + (L - 8) + '" y="' + (yy + 4) + '" text-anchor="end" font-size="10" fill="#6B7788">' + Math.round(v) + "</text>";
    }
    [0, 7, 14, 21, 29].forEach((i) => {
      g += '<text x="' + x(i) + '" y="' + (H - 6) + '" text-anchor="middle" font-size="10" fill="#6B7788">' + (i + 1) + "</text>";
    });
    series.forEach((s) => {
      const pts = s.data.map((v, i) => x(i) + "," + y(v)).join(" ");
      g += '<polyline fill="none" stroke="' + s.color + '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" points="' + pts + '"/>';
      const last = s.data[29];
      g += '<text x="' + (x(29) + 6) + '" y="' + (y(last) + 4) + '" font-size="10" font-weight="600" fill="' + s.color + '">' + s.nombre + "</text>";
    });
    return '<svg viewBox="0 0 ' + W + " " + H + '" width="100%" style="height:auto;display:block" role="img" aria-label="Comparativo de ventas últimos 30 días">' + g + "</svg>";
  }

  function qrHTML() {
    const n = 25, m = Array.from({ length: n }, () => new Array(n).fill(false));
    const r = lcg(20261202);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (r() > 0.55) m[y][x] = true;
    const finder = (cx, cy) => {
      for (let y = -1; y <= 7; y++) for (let x = -1; x <= 7; x++) {
        const px = cx + x, py = cy + y;
        if (px < 0 || py < 0 || px >= n || py >= n) continue;
        if (x === -1 || y === -1 || x === 7 || y === 7) { m[py][px] = false; continue; }
        const anillo = x === 0 || y === 0 || x === 6 || y === 6;
        const centro = x >= 2 && x <= 4 && y >= 2 && y <= 4;
        m[py][px] = anillo || centro;
      }
    };
    finder(0, 0); finder(n - 7, 0); finder(0, n - 7);
    let cells = "";
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) cells += '<i class="' + (m[y][x] ? "b" : "") + '"></i>';
    return '<div class="qr" aria-label="QR de ejemplo">' + cells + "</div>";
  }

  // ── Estado de UI ───────────────────────────────────────────────────────────
  const ui = { paso: 1, reporte: 0, mas: false, verComo: false };

  // ── Navegación ─────────────────────────────────────────────────────────────
  const NAV = [
    { hash: "/", label: "Resumen", ic: "resumen", pref: "", corto: true },
    { hash: "/sucursales", label: "Sucursales", ic: "sucursales", pref: "sucursales", corto: true },
    { hash: "/auditoria", label: "Auditoría", ic: "auditoria", pref: "auditoria", badge: 3, corto: true },
    { hash: "/reportes", label: "Reportes", ic: "reportes", pref: "reportes" },
    { hash: "/documentos", label: "Documentos", ic: "documentos", pref: "documentos" },
    { hash: "/ordenes", label: "Órdenes", ic: "ordenes", pref: "ordenes", badge: 2 },
    { hash: "/admins", label: "Admins", ic: "admins", pref: "admins" },
    { hash: "/ajustes", label: "Ajustes", ic: "ajustes", pref: "ajustes" },
    { hash: "/diseno", label: "Diseño", ic: "diseno", pref: "diseno" }
  ];

  function shell(active, contenido) {
    const nav = NAV.map(function (n) {
      const on = n.pref === active || (n.pref === "" && active === "");
      const cls = (on ? "activo " : "") + (n.corto ? "" : "menos-visible");
      const badge = n.badge ? '<span class="badge">' + n.badge + "</span>" : "";
      return '<a href="#' + n.hash + '" class="' + cls + '">' + icon(n.ic, 19) + "<span>" + n.label + "</span>" + badge + "</a>";
    }).join("") + '<a href="javascript:void(0)" class="mas" onclick="window.__mas()">' + icon("mas", 20) + "<span>Más</span></a>";

    const menuMas = ui.mas ? '<div class="menu-mas">' + NAV.filter(function (n) { return !n.corto; }).map(function (n) {
      return '<a href="#' + n.hash + '">' + icon(n.ic, 18) + n.label + "</a>";
    }).join("") + "</div>" : "";

    const banda = ui.verComo
      ? '<div class="banda-ver-como">MODO «VER COMO» · solo lectura · límite 15 min · <span>todo queda en auditoría</span> · <a href="#/admins" style="text-decoration:underline">salir</a></div>'
      : "";

    return banda + '<div class="app">' +
      '<aside class="lateral">' +
      '<a class="marca" href="#/"><span class="emblem">B</span><span><b>Búfalo</b><small>Super administrador</small></span></a>' +
      '<nav class="nav">' + nav + "</nav>" +
      '<div class="usuario-menu">' + avatar("tu@gmail.com") + '<span><b style="color:#fff;display:block">tu@gmail.com</b>Super admin</span></div>' +
      "</aside>" + menuMas +
      '<div class="principal">' +
      '<div class="barra-sup">' +
      '<div class="buscador">' + icon("buscar", 16) + '<input placeholder="Buscar sucursal, usuario, pedido o documento…" aria-label="Buscar"><span class="kbd">Ctrl K</span></div>' +
      '<span class="espacio"></span>' +
      '<span class="meta-datos">Datos al 14:32</span>' +
      "</div>" +
      '<main class="contenido">' + contenido + "</main>" +
      "</div></div>";
  }

  function cabecera(h, aviso, acciones) {
    return '<div class="cabecera-pantalla"><div class="titulo"><h1>' + h + "</h1>" + (aviso ? '<div class="aviso-datos">' + aviso + "</div>" : "") + '</div><div class="acciones">' + (acciones || "") + "</div></div>";
  }
  function notaProt() {
    return '<div class="nota-prot">Prototipo visual del diseño. Las cifras son de ejemplo; en producción la nube se actualiza cuando la tablet respalda o responde a una orden.</div>';
  }
  function campoTxt(label, control, req, full) {
    return '<div class="campo' + (full ? " full" : "") + '"><label>' + label.replace(/\*/g, '<span class="req">*</span>') + "</label>" + control + "</div>";
  }
  function filaInfo(k, v) {
    return '<div class="fila"><span class="k">' + k + '</span><span class="v">' + v + "</span></div>";
  }

  // ── Resumen ────────────────────────────────────────────────────────────────
  function cifrasGlobales() {
    const activas = SUCURSALES.filter(function (s) { return s.estado === "activa"; });
    const ventas = sum(activas, function (s) { return s.ventas; });
    const gastos = sum(activas, function (s) { return s.gastos; });
    const pedidos = sum(activas, function (s) { return s.pedidos; });
    return '<div class="cifras">' +
      '<div class="cifra"><span class="et">Ventas hoy</span><span class="val">' + Bs(ventas) + '</span><span class="var sube">▲ 8 % vs ayer</span></div>' +
      '<div class="cifra"><span class="et">Gastos hoy</span><span class="val">' + Bs(gastos) + '</span><span class="var baja">▼ 3 % vs ayer</span></div>' +
      '<div class="cifra"><span class="et">Saldo hoy</span><span class="val">' + Bs(ventas - gastos) + '</span><span class="var sube">▲ 9 % vs ayer</span></div>' +
      '<div class="cifra"><span class="et">Pedidos</span><span class="val">' + pedidos + '</span><span class="var sube">▲ 5 vs ayer</span></div>' +
      "</div>";
  }

  function bloqueAtencion() {
    const items = [
      { pt: "corte", txt: "Búfalo Sur sin conexión desde las 11:20 (3 h)", link: "#/s/sur/hoy", ver: "Ver sucursal" },
      { pt: "pausa", txt: "Búfalo Norte: recibos no coinciden (Bs 12,00 de diferencia)", link: "#/s/norte/respaldos", ver: "Ver respaldos" },
      { pt: "pausa", txt: "Búfalo Este: tablet pendiente de vincular, QR vence en 18 h", link: "#/s/este/vinculacion", ver: "Ver QR" }
    ];
    return '<div class="atencion"><div class="enc">Necesitan atención</div>' +
      items.map(function (it) {
        return '<div class="item"><span class="pt ' + it.pt + '"></span>' + esc(it.txt) + '<a href="' + it.link + '">' + it.ver + "</a></div>";
      }).join("") + "</div>";
  }

  function sucursalFila(s) {
    const sinDatos = !s.respaldoHoy;
    const cifra = sinDatos
      ? '<b style="color:#6B7788;font-size:13px">Aún sin datos hoy</b><span>' + (s.estado === "pendiente_vinculacion" ? "Pendiente de vincular" : "Sin respaldo de hoy") + "</span>"
      : "<b>" + Bs(s.ventas) + "</b><span>" + s.pedidos + " pedidos · gastos " + Bs(s.gastos) + (s.online ? "" : " (al " + s.datosAl + ")") + "</span>";
    return '<div class="suc-fila" onclick="location.hash=\'#/s/' + s.id + '/hoy\'">' +
      '<div class="sf-nombre"><b>' + esc(s.nombre) + "</b><span>" + esc(s.tipo) + "</span></div>" +
      '<div class="sf-chip">' + chipConexion(s) + "</div>" +
      '<div class="sf-latidos">' + latidosHTML(s) + "</div>" +
      '<div class="sf-cifra">' + cifra + "</div>" +
      '<div class="sf-acciones"><button class="boton chico" title="Actualizar" onclick="event.stopPropagation();window.__orden(\'' + s.nombre + '\')">↻</button>' +
      '<span class="boton chico primario" onclick="event.stopPropagation();location.hash=\'#/s/' + s.id + '/hoy\'">Abrir</span></div>' +
      "</div>";
  }

  function pantallaResumen() {
    const lista = '<div class="subseccion"><h2>Sucursales</h2><span class="filtro">Ordenar <select><option>Atención primero</option><option>Nombre</option><option>Ventas</option></select></span><span class="filtro">Ver <select><option>Activas</option><option>Todas</option><option>Archivadas</option></select></span></div>' +
      '<div class="lista-suc">' + SUCURSALES.map(sucursalFila).join("") + "</div>" +
      '<div class="latidos-leyenda">Franja de latidos: últimas 24 h · verde = avisó · rojo = sin aviso · gris = cerrado / sin actividad.</div>';
    return cabecera("Resumen", "Datos al 14:32 · <b>1 sucursal sin respaldo hoy</b>", '<button class="boton primario" onclick="window.__actualizarTodas()">↻ Actualizar todas</button>') +
      notaProt() + cifrasGlobales() + bloqueAtencion() + lista +
      '<div class="tarjeta" style="margin-top:22px"><div style="display:flex;align-items:center;gap:12px;margin-bottom:8px"><h3 style="margin:0">Comparativo 30 días</h3><select style="margin-left:auto;padding:6px 10px;border:1px solid rgba(23,33,46,.12);border-radius:6px"><option>Ventas</option><option>Gastos</option><option>Saldo</option><option>Pedidos</option></select></div>' + chartSVG() + "</div>";
  }

  // ── Sucursales ─────────────────────────────────────────────────────────────
  function pantallaSucursales() {
    return cabecera("Sucursales", "Estado, ventas de hoy y vinculación", '<a class="boton primario" href="#/sucursales/nueva">+ Crear sucursal</a>') +
      '<div class="lista-suc">' + SUCURSALES.map(sucursalFila).join("") + "</div>" +
      '<div class="latidos-leyenda">Verde = la tablet avisó · rojo = sin aviso · gris = cerrado / sin actividad.</div>';
  }

  // ── Alta de sucursal ───────────────────────────────────────────────────────
  function pantallaAlta() {
    const pasos = ["Sucursal", "Menú inicial", "QR de la sucursal", "Primer administrador", "Admin del panel", "Verificación"];
    const stepper = pasos.map(function (p, i) {
      const n = i + 1;
      const cls = n === ui.paso ? "activo" : (n < ui.paso ? "hecho" : "");
      return '<button class="' + cls + '" onclick="window.__setPaso(' + n + ')"><span class="n">' + (n < ui.paso ? "✓" : n) + "</span>" + p + "</button>";
    }).join("");

    let panel = "";
    if (ui.paso === 1) {
      panel = '<h3>Paso 1 · Datos de la sucursal</h3><p class="aviso-datos">Se crea la fila con estado <b>borrador</b>.</p>' +
        '<div class="form-grid">' +
        campoTxt("Organización", "<select><option>Búfalo</option></select>") +
        campoTxt("Nombre *", '<input value="Búfalo Este">', true) +
        campoTxt("Tipo de negocio", "<select><option>Restaurante</option><option>Ropa</option><option>Ferretería</option><option>Otro</option></select>") +
        campoTxt("Zona horaria", "<select><option>America/La_Paz</option></select>") +
        campoTxt("Notas internas", '<textarea rows="2" placeholder="Dirección, responsable…"></textarea>', false, true) +
        "</div>";
    } else if (ui.paso === 2) {
      panel = '<h3>Paso 2 · Menú inicial</h3><p class="aviso-datos">La elección viaja en el QR para que la tablet no siembre el menú por defecto.</p>' +
        '<div class="tarjeta"><div class="opciones"><label><input type="radio" name="menu"> Vacío</label>' +
        '<label><input type="radio" name="menu" checked> Copiar de otra sucursal <select><option>Búfalo Centro</option><option>Búfalo Sur</option></select></label>' +
        '<label><input type="radio" name="menu"> Plantilla del tipo de negocio</label></div></div>';
    } else if (ui.paso === 3) {
      panel = '<h3>Paso 3 · QR para vincular la tablet</h3><div class="tarjeta"><div class="qr-caja">' + qrHTML() +
        '<div><div class="aviso-datos">Código de confirmación (se comunica por otro canal)</div>' +
        '<div class="codigo">482051</div><p class="aviso-datos">Vence en 72 h · un solo uso. El QR no contiene el token definitivo.</p>' +
        '<div class="botones-formato"><button class="boton chico">Descargar</button><button class="boton chico">Compartir</button><button class="boton chico">Copiar enlace</button><button class="boton chico peligro">Regenerar</button></div>' +
        '<div class="aviso info" style="margin-top:12px">Esperando que la tablet escanee… (consulta cada 3 s)</div></div></div></div>';
    } else if (ui.paso === 4) {
      panel = '<h3>Paso 4 · Primer administrador de la tablet</h3><p class="aviso-datos">Se genera un segundo QR. El PIN se crea EN la tablet y nunca sale de ella.</p>' +
        '<div class="form-grid">' + campoTxt("Nombre del administrador *", '<input placeholder="Luis Pérez">', true) + campoTxt("Teléfono / correo (opcional)", '<input placeholder="Para avisarle">') + "</div>" +
        '<div class="aviso" style="margin-top:14px">La nube solo recibe «admin inicial creado: nombre». No viaja ningún PIN.</div>';
    } else if (ui.paso === 5) {
      panel = '<h3>Paso 5 · Administrador del panel (opcional)</h3><p class="aviso-datos">Se inserta en admins / admin_sucursales antes de su primer ingreso.</p>' +
        '<div class="form-grid">' + campoTxt("Correo de Google", '<input placeholder="correo@gmail.com">') +
        campoTxt("Rol", "<select><option>Dueño</option><option>Admin de sucursal</option><option>Solo lectura</option></select>") +
        campoTxt("Sucursales visibles", "<select><option>Solo esta sucursal</option><option>Todas</option></select>") + "</div>";
    } else {
      panel = '<h3>Paso 6 · Verificación en vivo</h3><div class="tarjeta"><ul class="checklist">' +
        '<li class="ok"><span class="box">✓</span> QR generado</li>' +
        '<li class="no"><span class="box"></span> Tablet vinculada</li>' +
        '<li class="no"><span class="box"></span> Primer latido recibido</li>' +
        '<li class="no"><span class="box"></span> Administrador inicial creado</li>' +
        '<li class="no"><span class="box"></span> Primer respaldo del día</li>' +
        '<li class="no"><span class="box"></span> Recibo «Coinciden»</li></ul>' +
        '<div class="aviso info" style="margin-top:14px">Al completarse todo, el estado pasa a <b>activa</b> y se ofrece «Ir a la sucursal».</div></div>';
    }

    const nav = '<div style="display:flex;gap:10px;margin-top:18px">' +
      (ui.paso > 1 ? '<button class="boton" onclick="window.__setPaso(' + (ui.paso - 1) + ')">← Anterior</button>' : "") +
      (ui.paso < 6 ? '<button class="boton primario" onclick="window.__setPaso(' + (ui.paso + 1) + ')">Siguiente →</button>' : '<a class="boton primario" href="#/s/este/hoy">Ir a la sucursal →</a>') + "</div>";

    return cabecera("Crear sucursal", "Asistente de alta · reemplaza el SQL manual", '<a class="boton" href="#/sucursales">Cancelar</a>') +
      '<div class="stepper">' + stepper + "</div>" +
      '<div class="paso-panel tarjeta">' + panel + nav + "</div>";
  }

  // ── Detalle de sucursal ────────────────────────────────────────────────────
  function pantallaSucursal(id, tab) {
    const s = SUCURSALES.find(function (x) { return x.id === id; });
    if (!s) return cabecera("Sucursal no encontrada", "", '<a class="boton" href="#/sucursales">← Volver</a>');
    const tabs = [
      ["hoy", "Hoy"], ["ventas", "Ventas"], ["gastos", "Gastos"], ["productos", "Productos"],
      ["usuarios", "Usuarios"], ["respaldos", "Respaldos"], ["vinculacion", "Vinculación"],
      ["documentos", "Documentos"], ["auditoria", "Auditoría"]
    ];
    const pest = tabs.map(function (t) { return '<a href="#/s/' + id + "/" + t[0] + '" class="' + (t[0] === tab ? "activo" : "") + '">' + t[1] + "</a>"; }).join("");

    let cuerpo = "";
    if (tab === "hoy") {
      const sinDatos = !s.respaldoHoy;
      cuerpo = '<div class="cifras">' +
        '<div class="cifra"><span class="et">Ventas netas</span><span class="val">' + (sinDatos ? "—" : Bs(s.ventas)) + '</span><span class="var">' + (sinDatos ? "Sin respaldo de hoy" : s.pedidos + " pedidos pagados") + "</span></div>" +
        '<div class="cifra"><span class="et">Gastos</span><span class="val">' + (sinDatos ? "—" : Bs(s.gastos)) + '</span><span class="var">Gastos diarios</span></div>' +
        '<div class="cifra"><span class="et">Saldo</span><span class="val">' + (sinDatos ? "—" : Bs(s.ventas - s.gastos)) + '</span><span class="var">Ventas − gastos diarios</span></div>' +
        '<div class="cifra"><span class="et">Cobrado</span><span class="val">' + (sinDatos ? "—" : Bs(s.ventas)) + '</span><span class="var">Efectivo · tarjeta · QR</span></div></div>' +
        (sinDatos ? '<div class="aviso">Aún sin datos hoy: la sucursal no ha respaldado ni respondido a una orden de actualización.</div>' : "") +
        '<div class="tarjeta" style="margin-top:16px"><h3>Últimos 30 días</h3>' + chartSVG() + "</div>";
    } else if (tab === "ventas") {
      const filas = VENTAS.map(function (v) {
        return "<tr><td class=\"mono\">" + v.n + "</td><td>" + v.hora + "</td><td>" + v.tipo + "</td><td>" +
          (v.estado === "Pagado" ? '<span class="chip servicio">Pagado</span>' : '<span class="chip corte">Cancelado</span>') + "</td><td>" + v.metodo + '</td><td class="num fuerte">' + Bs(v.total) + '</td><td class="num">' + (v.desc ? Bs(v.desc) : "—") + "</td><td>" + v.creo + "</td><td>" + v.cobro + "</td></tr>";
      }).join("");
      cuerpo = '<div class="filtros"><input placeholder="Buscar cliente / N.° orden"><select><option>Todas las fechas</option><option>Hoy</option></select><select><option>Todos los estados</option><option>Pagado</option><option>Cancelado</option></select><select><option>Todos los métodos</option></select><select><option>Todos los usuarios</option></select></div>' +
        '<div class="tabla-wrap"><table><thead><tr><th>N.°</th><th>Hora</th><th>Tipo</th><th>Estado</th><th>Método</th><th class="num">Total</th><th class="num">Descuento</th><th>Creó</th><th>Cobró</th></tr></thead><tbody>' + filas + "</tbody></table></div>" +
        '<div class="aviso info" style="margin-top:12px">«Quién canceló» sale de auditoría: la tabla pedidos no tiene columna cancelado_por.</div>';
    } else if (tab === "gastos") {
      const filas = GASTOS.map(function (g) {
        return "<tr><td>" + g.fecha + "</td><td>" + g.detalle + '</td><td class="num fuerte">' + Bs(g.monto) + "</td><td>" + g.cargo + "</td><td>" + g.compro + "</td><td>" + g.adelanto + "</td><td>" + g.offline + "</td></tr>";
      }).join("");
      cuerpo = '<div class="tabla-wrap"><table><thead><tr><th>Fecha</th><th>Detalle</th><th class="num">Monto</th><th>Cargó</th><th>Comprado por</th><th>¿Adelanto?</th><th>¿Offline?</th></tr></thead><tbody>' + filas + "</tbody></table></div>";
    } else if (tab === "productos") {
      const filas = PRODUCTOS.map(function (p) {
        return "<tr><td>" + p.nombre + "</td><td>" + p.variante + '</td><td class="num">' + p.unidades + '</td><td class="num fuerte">' + Bs(p.bruto) + "</td></tr>";
      }).join("");
      cuerpo = '<div class="tabla-wrap"><table><thead><tr><th>Producto</th><th>Variante</th><th class="num">Unidades</th><th class="num">Bruto</th></tr></thead><tbody>' + filas + "</tbody></table></div>";
    } else if (tab === "usuarios") {
      const filas = USUARIOS.map(function (u) {
        return '<tr><td><div class="protagonista">' + avatar(u.nombre) + u.nombre + "</div></td><td>" + u.rol + "</td><td>" + (u.activo ? '<span class="chip servicio">Activo</span>' : '<span class="chip neblina">Inactivo</span>') + "</td><td>" + u.actividad + '</td><td style="text-align:right"><button class="boton chico peligro" onclick="alert(\'Orden de emergencia (fase 3), auditada.\')">Desactivar</button></td></tr>';
      }).join("");
      cuerpo = '<div class="aviso" style="margin-bottom:12px">Los usuarios se crean y editan en la tablet. El super admin solo ve (espejo, sin PIN) y, en emergencia, manda órdenes auditadas.</div>' +
        '<div class="tabla-wrap"><table><thead><tr><th>Usuario</th><th>Rol</th><th>Estado</th><th>Última actividad</th><th></th></tr></thead><tbody>' + filas + "</tbody></table></div>";
    } else if (tab === "respaldos") {
      const filas = RECIBOS.map(function (r) {
        return '<tr><td class="mono">' + r.periodo + "</td><td>" + r.tipo + "</td><td>" + r.recibido + "</td><td>" + (r.coincide ? '<span class="chip servicio">Coinciden</span>' : '<span class="chip corte">No coinciden</span>') + "</td></tr>";
      }).join("");
      cuerpo = '<div class="tabla-wrap"><table><thead><tr><th>Período</th><th>Tipo</th><th>Recibido</th><th>Tablet</th></tr></thead><tbody>' + filas + "</tbody></table></div>";
    } else if (tab === "vinculacion") {
      cuerpo = '<div class="dos-columnas"><div class="tarjeta"><h3>Vinculación</h3><div class="lista-info">' +
        filaInfo("Estado", chipEstado(s.estado)) + filaInfo("Conexión", chipConexion(s)) +
        filaInfo("Dispositivo vinculado", s.estado === "pendiente_vinculacion" ? "—" : "Tablet Android · Búfalo") +
        filaInfo("Fecha de vinculación", s.estado === "pendiente_vinculacion" ? "—" : "28/11/2026 09:14") +
        filaInfo("Instalación", '<span class="mono">a1b2…f9</span>') + filaInfo("Último latido", esc(s.latido)) + "</div></div>" +
        '<div class="tarjeta"><h3>Acciones</h3><div style="display:grid;gap:8px"><button class="boton">Regenerar QR</button><button class="boton">Rotar token</button><button class="boton peligro">Liberar instalación</button></div><div class="aviso-datos" style="margin-top:10px">Todas piden reconfirmar y quedan en auditoría de plataforma.</div></div></div>';
    } else if (tab === "documentos") {
      cuerpo = tablaDocumentos(ARCHIVOS.filter(function (a) { return a.sucursal === s.nombre.replace("Búfalo ", "") || a.sucursal === "Todas" || a.sucursal === "Toda la organización"; }));
    } else {
      cuerpo = lineaTiempo(EVENTOS.filter(function (e) { return e.sucursal === s.nombre.replace("Búfalo ", ""); }));
    }

    return '<div class="cabecera-pantalla"><div class="titulo"><a class="aviso-datos" href="#/sucursales">← Todas</a><h1>' + esc(s.nombre) + "</h1></div>" +
      '<div class="acciones">' + chipConexion(s) + '<span class="aviso-datos">Datos al ' + s.datosAl + "</span>" +
      '<button class="boton" onclick="window.__orden(\'' + s.nombre + '\')">↻ Actualizar</button>' +
      '<button class="boton" onclick="alert(\'Suspender / archivar / rotar token (con reconfirmación).\')">⋯ Acciones</button></div></div>' +
      '<div class="latidos-caja">' + latidosHTML(s) + '<span class="txt">Últimas 24 h · ' + (s.online ? "último latido " + s.latido : "sin avisos desde las " + s.datosAl) + "</span></div>" +
      '<div class="pestanas">' + pest + "</div>" + cuerpo;
  }

  // ── Auditoría ──────────────────────────────────────────────────────────────
  function lineaTiempo(rows) {
    const data = rows.length ? rows : EVENTOS;
    return '<div class="linea-tiempo">' + data.map(function (e) {
      return '<div class="evento ' + (e.origen === "Plataforma" ? "plataforma" : "") + '">' +
        '<div class="linea1"><span class="hora">' + e.fecha + '</span><span class="quien">' + e.quien + " (" + e.rol + ")</span>" +
        '<span class="suc">' + (e.sucursal === "—" ? "Toda la organización" : "Búfalo " + e.sucursal) + '</span><span class="chip ' + (e.origen === "Tablet" ? "neblina" : "cobalto") + '">' + e.origen + "</span></div>" +
        '<div class="accion">' + e.accion + '</div><div class="detalle">' + esc(e.detalle) + "</div></div>";
    }).join("") + "</div>";
  }

  function pantallaAuditoria() {
    return cabecera("Auditoría global", "Una línea de tiempo: tablet + plataforma", '<button class="boton">Exportar CSV</button>') +
      '<div class="filtros"><select><option>Todas las sucursales</option></select><select><option>Origen: ambos</option><option>Tablet</option><option>Plataforma</option></select><select><option>Todos los usuarios</option></select><select><option>Todas las acciones</option></select><input type="date"></div>' +
      '<div class="tarjeta">' + lineaTiempo(EVENTOS) + "</div>" +
      '<div class="aviso" style="margin-top:12px">Solo se añade: nadie edita ni borra auditoría. Nunca se guardan tokens, códigos de vinculación ni PIN.</div>';
  }

  // ── Reportes ───────────────────────────────────────────────────────────────
  function pantallaReportes(tab) {
    tab = tab || "generar";
    const pest = [["generar", "Generar"], ["programados", "Programados"], ["historial", "Historial"]]
      .map(function (t) { return '<a href="#/reportes/' + t[0] + '" class="' + (t[0] === tab ? "activo" : "") + '">' + t[1] + "</a>"; }).join("");

    let cuerpo = "";
    if (tab === "generar") {
      const lista = TIPOS_REPORTE.map(function (r, i) {
        return '<button class="' + (i === ui.reporte ? "activo" : "") + '" onclick="window.__setReporte(' + i + ')">' + r + "</button>";
      }).join("");
      const filas = VENTAS.slice(0, 4).map(function (v) {
        return "<tr><td class=\"mono\">" + v.n + "</td><td>" + v.hora + "</td><td>" + v.metodo + '</td><td class="num">' + Bs(v.total) + '</td><td class="num">' + Bs(v.desc) + "</td></tr>";
      }).join("");
      cuerpo = '<div class="reportes-grid">' +
        '<div class="lista-reportes">' + lista + "</div>" +
        '<div class="tarjeta"><h3>' + TIPOS_REPORTE[ui.reporte] + "</h3>" +
        '<div class="form-grid">' + campoTxt("Sucursales", "<select><option>Todas</option><option>Centro</option><option>Sur</option></select>") +
        campoTxt("Período", "<select><option>Este mes</option><option>Hoy</option><option>Mes anterior</option><option>Rango…</option></select>") +
        campoTxt("Agrupar por", "<select><option>Día</option><option>Semana</option><option>Mes</option></select>") +
        campoTxt("Método de pago", "<select><option>Todos</option><option>Efectivo</option><option>Tarjeta</option><option>QR</option></select>") + "</div>" +
        '<div class="botones-formato"><button class="boton chico" onclick="alert(\'Descarga CSV (prototipo).\')">Descargar CSV</button><button class="boton chico" onclick="alert(\'Descarga Excel (prototipo).\')">Excel</button><button class="boton chico" onclick="alert(\'PDF con membrete (prototipo).\')">PDF</button><button class="boton chico primario" onclick="alert(\'Guardado en Documentos (prototipo).\')">Guardar en Documentos</button></div></div>' +
        '<div class="tarjeta preview"><h3>Vista previa</h3><div class="aviso-datos" style="margin-bottom:8px">Datos al 14:32 · primeras 50 filas</div>' +
        '<div class="preview-tabla"><table><thead><tr><th>N.°</th><th>Hora</th><th>Método</th><th class="num">Total</th><th class="num">Descuento</th></tr></thead><tbody>' + filas + "</tbody></table></div>" +
        '<div class="botones-formato"><button class="boton chico" onclick="alert(\'Programar reporte (prototipo).\')">Programar este reporte</button></div>' +
        '<div class="aviso" style="margin-top:12px">Si una sucursal no respaldó el período, el reporte se marca «incompleto» con la fecha de sus últimos datos.</div></div></div>';
    } else if (tab === "programados") {
      const filas = [
        ["Cierre diario de caja", "Diario 23:30", "03/12 23:30", "PDF", "Todas", "Activo", "Listo"],
        ["Ventas semanales", "Semanal lunes 07:00", "08/12 07:00", "Excel", "Centro, Sur", "Activo", "Listo"],
        ["Gastos por persona", "Mensual día 1 07:00", "01/01 07:00", "CSV", "Todas", "Pausado", "—"]
      ].map(function (r) {
        return "<tr><td class=\"fuerte\">" + r[0] + "</td><td>" + r[1] + '</td><td class="mono">' + r[2] + "</td><td>" + r[3] + "</td><td>" + r[4] + "</td><td>" + (r[5] === "Activo" ? '<span class="chip servicio">Activo</span>' : '<span class="chip neblina">Pausado</span>') + "</td><td>" + r[6] + "</td></tr>";
      }).join("");
      cuerpo = '<div class="tabla-wrap"><table><thead><tr><th>Nombre</th><th>Frecuencia</th><th>Próxima</th><th>Formato</th><th>Sucursales</th><th>Estado</th><th>Último</th></tr></thead><tbody>' + filas + "</tbody></table></div>" +
        '<div class="aviso info" style="margin-top:12px">El archivo queda en Documentos y aparece un aviso. El envío por correo es fase posterior.</div>';
    } else {
      const filas = [
        ["02/12 14:10", "tu@gmail.com", "Ventas por sucursal", "Diciembre 2026", "Excel", "148", "Listo"],
        ["02/12 09:02", "sistema", "Cierre diario de caja", "01/12/2026", "PDF", "—", "Listo"],
        ["01/12 23:35", "sistema", "Cierre diario de caja", "30/11/2026", "PDF", "—", "Incompleto"]
      ].map(function (r) {
        return "<tr><td class=\"mono\">" + r[0] + "</td><td>" + r[1] + "</td><td>" + r[2] + "</td><td>" + r[3] + "</td><td>" + r[4] + '</td><td class="num">' + r[5] + "</td><td>" + (r[6] === "Listo" ? '<span class="chip servicio">Listo</span>' : '<span class="chip pausa">Incompleto</span>') + '</td><td style="text-align:right"><button class="boton chico">Descargar</button></td></tr>';
      }).join("");
      cuerpo = '<div class="tabla-wrap"><table><thead><tr><th>Generado</th><th>Quién</th><th>Reporte</th><th>Período</th><th>Formato</th><th class="num">Filas</th><th>Estado</th><th></th></tr></thead><tbody>' + filas + "</tbody></table></div>";
    }

    return cabecera("Reportes", "Generar, guardar y programar reportes", '<button class="boton primario" onclick="alert(\'Programar reporte (prototipo).\')">+ Programar</button>') +
      '<div class="pestanas">' + pest + "</div>" + cuerpo;
  }

  // ── Documentos ─────────────────────────────────────────────────────────────
  function tablaDocumentos(filas) {
    const body = filas.map(function (a) {
      const vence = a.vence === "—" ? '<span class="aviso-datos">—</span>' : '<span class="chip pausa">' + a.vence + "</span>";
      return "<tr class=\"fila-link\" onclick=\"alert('Abre el panel lateral del documento (prototipo).')\"><td class=\"fuerte\">" + esc(a.nombre) + "</td><td>" + a.sucursal + "</td><td>" + a.cat + '</td><td class="num">' + a.tam + "</td><td>" + vence + "</td><td>" + a.subido + "</td></tr>";
    }).join("");
    return '<div class="tabla-wrap"><table><thead><tr><th>Nombre</th><th>Sucursal</th><th>Categoría</th><th class="num">Tamaño</th><th>Vence</th><th>Subido</th></tr></thead><tbody>' + body + "</tbody></table></div>";
  }

  function pantallaDocumentos(cat) {
    cat = cat || "todas";
    const cats = '<button class="' + (cat === "todas" ? "activo" : "") + '" onclick="location.hash=\'#/documentos/todas\'">Todos los documentos <span class="cuenta">87</span></button>' +
      CATEGORIAS.map(function (c) {
        return '<button class="' + (cat === c[0] ? "activo" : "") + '" onclick="location.hash=\'#/documentos/' + c[0] + '\'">' + c[1] + '<span class="cuenta">' + c[2] + "</span></button>";
      }).join("");
    let filas = ARCHIVOS;
    if (cat !== "todas") {
      const nombreCat = (CATEGORIAS.find(function (c) { return c[0] === cat; }) || [])[1];
      filas = ARCHIVOS.filter(function (a) { return a.cat === nombreCat; });
      if (!filas.length) filas = ARCHIVOS;
    }
    return cabecera("Documentos", "Biblioteca privada por sucursal y de toda la organización", '<button class="boton primario" onclick="alert(\'Subir documento (prototipo). Tipos: pdf, jpg, png, xlsx, docx, csv · máx. 20 MB.\')">Subir documento</button>') +
      '<div class="dropzone" style="margin-bottom:16px">Arrastra archivos aquí · no subas PIN, contraseñas ni tokens.</div>' +
      '<div class="filtros"><input placeholder="Buscar documento…"><select><option>Todas las sucursales</option><option>Toda la organización</option><option>Centro</option><option>Sur</option></select><select><option>Todas las categorías</option></select><select><option>Todas las etiquetas</option></select></div>' +
      '<div class="documentos-grid"><div class="categorias">' + cats + '</div><div><div class="tabla-wrap">' + tablaDocumentos(filas).replace('class="tabla-wrap"', "style=\"border:none;border-radius:0\"") + "</div></div></div>";
  }

  // ── Órdenes ────────────────────────────────────────────────────────────────
  function pantallaOrdenes() {
    const clase = { Lista: "servicio", Tomada: "cobalto", Vencida: "corte", Pendiente: "pausa", Fallida: "corte" };
    const sucDe = function (nombre) { return SUCURSALES.find(function (s) { return s.nombre === "Búfalo " + nombre; }); };
    const filas = ORDENES.map(function (o) {
      const s = sucDe(o.sucursal);
      return "<tr><td class=\"mono\">" + o.id + "</td><td>" + o.sucursal + "</td><td>" + latidosHTML(s) + '</td><td class="mono">' + o.accion + "</td><td>" + o.creada + '</td><td><span class="chip ' + (clase[o.estado] || "neblina") + '">' + o.estado + "</span></td><td>" + esc(o.resultado) + "</td></tr>";
    }).join("");
    return cabecera("Órdenes a tablets", "La nube no puede llamar a la tablet: se encola y ella consulta cada ~30 s", '<button class="boton primario" onclick="window.__actualizarTodas()">+ Nueva orden</button>') +
      '<div class="tabla-wrap"><table><thead><tr><th>ID</th><th>Sucursal</th><th>Latidos</th><th>Acción</th><th>Creada</th><th>Estado</th><th>Resultado</th></tr></thead><tbody>' + filas + "</tbody></table></div>" +
      '<div class="aviso info" style="margin-top:12px">Estados: pendiente → tomada → lista | fallida | vencida (2 min). Es una foto bajo demanda, no venta por venta.</div>';
  }

  // ── Admins ─────────────────────────────────────────────────────────────────
  function pantallaAdmins() {
    const sup = '<div class="tabla-wrap"><table><thead><tr><th>Correo</th><th>Nombre</th><th>Activo</th><th>Último acceso</th><th></th></tr></thead><tbody>' +
      '<tr><td class="mono">tu@gmail.com</td><td>Joel Díaz</td><td><span class="chip servicio">Activo</span></td><td>hace 2 min</td><td style="text-align:right"><button class="boton chico" onclick="alert(\'No se puede desactivar al último super admin.\')">Desactivar</button></td></tr>' +
      '<tr><td class="mono">socio@gmail.com</td><td>María R.</td><td><span class="chip servicio">Activo</span></td><td>ayer</td><td style="text-align:right"><button class="boton chico">Desactivar</button></td></tr>' +
      "</tbody></table></div>";
    const panel = '<div class="tabla-wrap"><table><thead><tr><th>Correo</th><th>Nombre</th><th>Rol</th><th>Sucursales</th><th>Activo</th><th></th></tr></thead><tbody>' +
      ADMINS.map(function (a) {
        return '<tr><td class="mono">' + a.email + "</td><td>" + a.nombre + "</td><td>" + a.rol + "</td><td>" + a.sucursales + "</td><td>" + (a.activo ? '<span class="chip servicio">Activo</span>' : '<span class="chip neblina">Inactivo</span>') + '</td><td style="text-align:right;white-space:nowrap"><button class="boton chico" onclick="window.__verComo()">Ver como</button> <button class="boton chico">Editar</button></td></tr>';
      }).join("") + "</tbody></table></div>";
    const tablet = '<div class="tabla-wrap"><table><thead><tr><th>Usuario</th><th>Rol</th><th>Activo</th><th>Última actividad</th></tr></thead><tbody>' +
      USUARIOS.map(function (u) {
        return '<tr><td><div class="protagonista">' + avatar(u.nombre) + u.nombre + "</div></td><td>" + u.rol + "</td><td>" + (u.activo ? '<span class="chip servicio">Activo</span>' : '<span class="chip neblina">Inactivo</span>') + "</td><td>" + u.actividad + "</td></tr>";
      }).join("") + "</tbody></table></div>";
    return cabecera("Administradores", "Tres listas distintas", '<button class="boton primario">+ Invitar</button>') +
      '<h2 style="font-size:15px;margin:0 0 10px">A · Super administradores</h2>' + sup +
      '<p class="aviso-datos" style="margin:8px 0 22px">Siempre al menos 2 activos; no se puede desactivar al último ni a uno mismo sin otro activo.</p>' +
      '<h2 style="font-size:15px;margin:0 0 10px">B · Administradores del panel del dueño</h2>' + panel +
      '<p class="aviso-datos" style="margin:8px 0 22px">Dueño ve todas; admin_sucursal y lectura solo las asignadas. Desactivar no borra el historial.</p>' +
      '<h2 style="font-size:15px;margin:0 0 10px">C · Usuarios de tablet (espejo, solo lectura)</h2>' + tablet;
  }

  // ── Ajustes ────────────────────────────────────────────────────────────────
  function pantallaAjustes() {
    return cabecera("Ajustes", "Parámetros globales del panel", '<button class="boton primario" onclick="alert(\'Guardado (prototipo).\')">Guardar ajustes</button>') +
      '<div class="dos-columnas"><div class="tarjeta"><h3>Operación</h3><div class="form-grid">' +
      campoTxt("Umbral «sin conexión» (horas)", '<input type="number" value="30">') +
      campoTxt("Vencimiento de QR de sucursal (h)", '<input type="number" value="72">') +
      campoTxt("Vencimiento de QR de primer admin (h)", '<input type="number" value="24">') +
      campoTxt("Zona horaria por defecto", "<select><option>America/La_Paz</option></select>") +
      campoTxt("Duración de sesión (horas)", '<input type="number" value="8">') +
      campoTxt("Cierre por inactividad (min)", '<input type="number" value="30">') + "</div></div>" +
      '<div class="tarjeta"><h3>Archivos y almacenamiento</h3><div class="form-grid">' +
      campoTxt("Tamaño máx. por documento (MB)", '<input type="number" value="20">') +
      campoTxt("Tipos permitidos", '<input value="pdf, jpg, png, xlsx, docx, csv">') + "</div>" +
      '<div class="lista-info" style="margin-top:14px">' + filaInfo("Usado", "1,8 GB de 5 GB") + filaInfo("Mayor consumo", "Fotos y evidencias · 1,1 GB") + "</div>" +
      '<div class="aviso" style="margin-top:12px">Alerta al 80 % de la cuota del plan.</div></div></div>';
  }

  // ── Documento de diseño ────────────────────────────────────────────────────
  function pantallaDiseno() {
    const sw = [
      ["Tinta", "#17212E", "texto y menú"], ["Hueso frío", "#F3F5F8", "fondo"],
      ["Cobalto", "#2447B8", "acción"], ["Servicio", "#1F8A5B", "en línea / ok"],
      ["Pausa", "#B86E00", "aviso"], ["Corte", "#C23A2E", "error"]
    ].map(function (c) {
      return '<div class="swatch"><div class="color" style="background:' + c[1] + '"></div><div class="nom"><b>' + c[0] + "</b><span>" + c[1] + " · " + c[2] + "</span></div></div>";
    }).join("");
    return cabecera("Documento de diseño", "Super admin · dirección visual y especificación", '<a class="boton" href="bufalo_panel/superadmin/DISENO_VISUAL.md" target="_blank" rel="noopener">Ver DISENO_VISUAL.md</a>') +
      '<div class="doc"><div class="aviso info">Esta versión (1) agrega <b>DISENO_VISUAL.md</b>, <b>Reportes</b> y <b>Documentos</b>. El prototipo es estático y usa datos de ejemplo.</div>' +
      "<h2>Lo memorable: la franja de latidos</h2><p>Cada sucursal muestra 24 marcas (una por hora): verde = la tablet avisó; rojo = sin aviso en servicio; gris bajo = cerrado a propósito. De un vistazo se ve quién se cayó, desde cuándo y si fue de madrugada o en pleno servicio.</p>" +
      "<h2>Color</h2><div class=\"swatches\">" + sw + "</div><p class=\"aviso-datos\">El color nunca es la única señal: todo estado lleva también texto o ícono.</p>" +
      "<h2>Tipografía</h2><p><b>Public Sans</b> para la interfaz y cifras con <code>tabular-nums</code>. <b>JetBrains Mono</b> solo para códigos, ids y rutas. Escala 12 / 14 / 16 / 20 / 28 / 40.</p>" +
      "<h2>Reglas de composición</h2><ul><li>Las cifras globales van en una fila con filetes finos, NO en cuatro tarjetas iguales.</li><li>Las tarjetas se reservan para «una sucursal».</li><li>Jerarquía por tamaño y peso, no por cajas.</li><li>Menú lateral Tinta; ítem activo con barra Cobalto de 3 px.</li></ul>" +
      "<h2>Pantallas de esta versión</h2><ul><li>Resumen con franja de latidos y «Necesitan atención».</li><li>Sucursales, alta con QR, detalle con pestaña <b>Documentos</b>.</li><li><b>Reportes</b>: generar (CSV/Excel/PDF), programados e historial.</li><li><b>Documentos</b>: biblioteca privada con vencimientos y versiones.</li><li>Auditoría como línea de tiempo, órdenes, admins y ajustes.</li></ul>" +
      "<h2>Archivos</h2><ul><li><span class=\"archivo\">bufalo_panel/superadmin/DISENO_VISUAL.md</span></li><li><span class=\"archivo\">.../src/App.tsx</span></li><li><span class=\"archivo\">.../src/pantallas/Reportes.tsx</span></li><li><span class=\"archivo\">.../src/pantallas/Documentos.tsx</span></li><li><span class=\"archivo\">.../nube/SUPABASE_DISENO.sql</span></li><li><span class=\"archivo\">.../tablet/APP_SERVIDOR_DISENO.md</span></li></ul>" +
      '<p style="margin-top:22px"><a class="boton primario" href="#/">← Volver al prototipo</a></p></div>';
  }

  // ── Router ─────────────────────────────────────────────────────────────────
  function render() {
    const raw = location.hash.replace(/^#/, "");
    const path = raw.startsWith("/") ? raw : "/" + raw;
    const p = path.split("/").filter(Boolean);
    let active = "", contenido = "";

    if (p[0] === "s" && p[1]) { contenido = pantallaSucursal(p[1], p[2] || "hoy"); }
    else if (p[0] === "sucursales" && p[1] === "nueva") { active = "sucursales"; contenido = pantallaAlta(); }
    else if (p[0] === "sucursales") { active = "sucursales"; contenido = pantallaSucursales(); }
    else if (p[0] === "auditoria") { active = "auditoria"; contenido = pantallaAuditoria(); }
    else if (p[0] === "reportes") { active = "reportes"; contenido = pantallaReportes(p[1]); }
    else if (p[0] === "documentos") { active = "documentos"; contenido = pantallaDocumentos(p[1]); }
    else if (p[0] === "ordenes") { active = "ordenes"; contenido = pantallaOrdenes(); }
    else if (p[0] === "admins") { active = "admins"; ui.verComo = false; contenido = pantallaAdmins(); }
    else if (p[0] === "ajustes") { active = "ajustes"; contenido = pantallaAjustes(); }
    else if (p[0] === "diseno") { active = "diseno"; contenido = pantallaDiseno(); }
    else { contenido = pantallaResumen(); }

    document.getElementById("app").innerHTML = shell(active, contenido);
    const main = document.querySelector(".contenido");
    if (main) main.scrollTop = 0;
  }

  // ── Acciones de la demo ────────────────────────────────────────────────────
  window.__setPaso = function (n) { ui.paso = Math.min(6, Math.max(1, n)); render(); };
  window.__setReporte = function (i) { ui.reporte = i; render(); };
  window.__mas = function () { ui.mas = !ui.mas; render(); };
  window.__verComo = function () { ui.verComo = true; location.hash = "/"; };
  window.__orden = function (nombre) { alert("Orden refrescar_hoy para " + nombre + ".\n\nPrototipo: en producción pasa por la Edge Function admin y queda en auditoría."); };
  window.__actualizarTodas = function () { alert("Se crea una orden por sucursal vinculada y en línea.\nLas desconectadas se listan: «se actualizarán al volver».\n\nPrototipo sin acciones reales."); };

  window.addEventListener("hashchange", function () { ui.mas = false; render(); });
  if (!location.hash) location.hash = "/";
  render();
})();
