/**
 * ═══════════ DETALLE DE SUCURSAL (solo diseño) ═══════════
 *
 *  ← Todas   Búfalo Centro  [En línea · latido hace 3 min]            [↻ Actualizar]  [⋯ Acciones]
 *  Datos al 14:32 (hace 4 min) · última orden: lista ✔                 ← siempre visible
 *  Pestañas: Hoy · Ventas · Gastos · Productos · Usuarios · Respaldos · Vinculación · Auditoría
 *
 *  [↻ Actualizar]  (el botón "vincular/actualizar" que pediste)
 *    1. Crea orden `refrescar_hoy`. 2. Botón pasa a "Consultando la tablet…" con contador.
 *    3. Estados: en cola → tomada por la tablet → subiendo → ✔ lista (recarga cifras) | ✖ fallida (texto del error)
 *       | ⏱ vencida (2 min: "la tablet no respondió; ¿apagada o sin internet?").
 *    4. No permite dos órdenes simultáneas por sucursal. Si hay una pendiente, muestra su estado.
 *    5. Opción "Incluir mes actual" (más lento) para cuadrar el mes.
 *
 *  [⋯ Acciones]: Suspender/Reactivar · Archivar · Editar datos · Regenerar QR · Rotar token · Liberar instalación
 *    (todas con reconfirmación escribiendo el nombre de la sucursal; todas a auditoría_plataforma).
 *
 * ── HOY ── tarjetas Ventas netas / Gastos / Saldo / Cobrado por método + gráfico 30 días (igual que panel del dueño).
 *
 * ── VENTAS ── "como el administrador normal, pero con QUIÉN"
 *  Filtros: fecha o rango · estado (pagado/cancelado) · método · usuario · tipo · texto (cliente / n.° orden)
 *  ┌──────┬───────┬────────┬─────────┬────────┬──────────┬───────────┬───────────┬──────────┐
 *  │ N.°  │ Hora  │ Tipo   │ Estado  │ Método │ Total    │ Descuento │ Creó      │ Cobró    │
 *  ├──────┼───────┼────────┼─────────┼────────┼──────────┼───────────┼───────────┼──────────┤
 *  │ 0123 │ 13:05 │ Mesa   │ pagado  │ mixto  │ Bs 128   │ Bs 10     │ Ana       │ Luis     │ ▸ abre detalle
 *  └──────┴───────┴────────┴─────────┴────────┴──────────┴───────────┴───────────┴──────────┘
 *  Detalle (panel lateral): ítems con salsas/modificadores, nota de cocina, desglose del pago mixto,
 *  y debajo "Historial de este pedido" = filas de auditoría de esa entidad (quién creó/cobró/canceló/imprimió).
 *  Pie de tabla: totales del filtro (cuadran con v_caja_dia). [Exportar CSV].
 *  FUENTES: pedidos + items_pedido (+ salsas/modificadores) + usuarios (espejo, para mostrar nombres).
 *  Vista nueva sugerida: v_pedidos_detalle (une usuario_creador_id y usuario_cobrador_id con usuarios.nombre).
 *  "Cancelado por": NO hay columna en pedidos → sale de auditoría (verificar acción registrada; ver LEEME).
 *
 * ── GASTOS ── Fecha · Detalle · Monto · Cargó (usuario_id→nombre) · Comprado por · ¿Adelanto? · ¿Offline?
 *  Resumen: total del período y por persona. Pestaña aparte "Generales (fijos)": gastos_generales del mes.
 *  Recordatorio visible: saldo = ventas − gastos DIARIOS (no incluye fijos ni compras de inventario).
 *
 * ── PRODUCTOS ── más vendidos por mes (v_ventas_producto_mes) + stock bajo (productos/variantes con inventario).
 *
 * ── USUARIOS ── espejo de `usuarios` (nombre, rol, activo, creado). SIN PIN: no existe en la nube.
 *  Por usuario: actividad reciente (auditoría) y ventas cobradas. Botones de emergencia (fase 3, vía órdenes):
 *  [Desactivar usuario] [Revocar dispositivo] [QR para restablecer administrador]. Nunca "crear usuario ni PIN".
 *
 * ── RESPALDOS ── recibos_nube (Coinciden / No coinciden con diferencia por clave), subidas fallidas con error,
 *  último latido, versión de la app (campo nuevo). "No coinciden" → botón [Reintentar subida] (orden `resubir_periodo`).
 *
 * ── VINCULACIÓN ── estado, dispositivo vinculado, fecha, instalacion_id (parcial), [Regenerar QR], [Rotar token],
 *  [Liberar instalación] (para cambio/reinstalación de tablet), historial de vinculaciones.
 *
 * ── AUDITORÍA ── la de Auditoria.tsx ya filtrada por esta sucursal.
 */
export {};
