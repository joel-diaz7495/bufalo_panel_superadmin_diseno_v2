/**
 * ═══════════ SUPER ADMIN · App.tsx — ESTRUCTURA GENERAL (solo diseño) ═══════════
 * Dirección visual completa en ../DISENO_VISUAL.md (colores, tipografía, componentes, voz).
 *
 * LAYOUT (escritorio; en celular el menú pasa a barra inferior: Resumen · Sucursales · Auditoría · Más)
 *
 *  ┌───────────┬──────────────────────────────────────────────────────────────────────┐
 *  │ 🐃 Búfalo │  Resumen                          [🔎 Buscar sucursal, usuario, pedido] │
 *  │ Super adm.│  ─────────────────────────────────────────────────────────────────── │
 *  │           │  Datos al 14:32 · 1 sucursal sin respaldo hoy       ← aviso de datos   │
 *  │ Resumen   │                                                                      │
 *  │ Sucursales│               (contenido de la pantalla activa)                      │
 *  │ Auditoría │                                                                      │
 *  │ Reportes  │                                                                      │
 *  │ Documentos│                                                                      │
 *  │ Órdenes   │                                                                      │
 *  │ Admins    │                                                                      │
 *  │ Ajustes   │                                                                      │
 *  │ ───────── │                                                                      │
 *  │ ana@…  ▾  │  menú del usuario: Mi sesión · Cerrar sesión                         │
 *  └───────────┴──────────────────────────────────────────────────────────────────────┘
 *  Menú lateral en color Tinta con texto Hueso; ítem activo con barra Cobalto de 3 px a la izquierda.
 *  Insignia numérica junto a "Auditoría" (eventos sin revisar) y "Órdenes" (pendientes/fallidas).
 *  Banda ROJA fija arriba mientras el super admin esté en modo "Ver como…" (ver Administradores.tsx).
 *
 * RUTAS por hash (no necesita reglas de reescritura en el hosting):
 *   #/                      Resumen
 *   #/sucursales            lista        · #/sucursales/nueva  asistente de alta
 *   #/s/<id>/<pestaña>      detalle      · pestañas: hoy | ventas | gastos | productos | usuarios | respaldos | vinculacion | documentos | auditoria
 *   #/auditoria             línea de tiempo global
 *   #/reportes              plantillas, generar, programados, historial   (ver Reportes.tsx)
 *   #/documentos            biblioteca de documentos                      (ver Documentos.tsx)
 *   #/ordenes               cola de órdenes a tablets (estado, quién, resultado)
 *   #/admins                administradores
 *   #/ajustes               umbral "sin conexión" (hoy 30 h), vencimiento de QR, zona horaria por defecto, límites de archivos
 *
 * BÚSQUEDA GLOBAL (Ctrl+K): una caja que busca sucursales, usuarios de tablet, admins, n.° de pedido y documentos;
 *   resultados agrupados por tipo; Enter abre el detalle.
 *
 * GUARDAS (en este orden)
 *   1. Sin sesión Google            → pantalla "Continuar con Google".
 *   2. Sesión pero correo NO está en `super_admins` y activo → "Sin acceso" (no revelar qué es este panel).
 *   3. Acciones sensibles piden RECONFIRMAR: escribir el nombre de la sucursal o repetir login Google
 *      (suspender, archivar, rotar token, liberar instalación, quitar un super admin, borrar/archivar documentos).
 *   4. Sesión corta (p. ej. 8 h); cierre automático a los 30 min sin actividad.
 *
 * ESCRITURAS: NUNCA directo a tablas ni a Storage. Todo va a la Edge Function `admin` con el JWT del usuario
 * (ver ../nube/SUPABASE_DISENO.sql). La función valida super_admin, ejecuta y escribe auditoria_plataforma.
 *
 * ESTADOS DE UI (todas las pantallas): cargando (esqueleto de filas, no ruedas) · vacío con invitación a actuar ·
 * error con qué pasó y "Reintentar" · "Datos al hh:mm" siempre que haya cifras · solo lectura si falla la Edge Function.
 */
export {};
