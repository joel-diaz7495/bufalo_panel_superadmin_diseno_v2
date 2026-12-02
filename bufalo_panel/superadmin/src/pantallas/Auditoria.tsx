/**
 * ═══════════ AUDITORÍA GLOBAL (solo diseño) ═══════════
 * Idea: TODO lo que pasa queda como una línea de tiempo y TODO en el panel enlaza a ella.
 *
 *  Filtros: Sucursal ▾ · Origen [Tablet | Plataforma | Ambos] · Usuario ▾ · Rol ▾ · Acción ▾ · Entidad ▾ · Fechas
 *  ┌────────────────┬────────────┬──────────────┬──────────┬───────────────┬───────────────────────────┐
 *  │ Fecha y hora   │ Sucursal   │ Quién (rol)  │ Origen   │ Acción        │ Detalle                   │
 *  ├────────────────┼────────────┼──────────────┼──────────┼───────────────┼───────────────────────────┤
 *  │ 02/12 14:05    │ Centro     │ Luis (cajero)│ Tablet   │ cobrar_pedido │ #0123 mixto Bs 128   ▸    │
 *  │ 02/12 13:50    │ —          │ tú@gmail     │ Plataforma│ crear_sucursal│ "Búfalo Sur"         ▸    │
 *  └────────────────┴────────────┴──────────────┴──────────┴───────────────┴───────────────────────────┘
 *  ▸ abre el registro completo (JSON legible) + enlace a la entidad (pedido, gasto, usuario, sucursal).
 *
 * DOS FUENTES, UNA VISTA (vista `v_auditoria_global`, UNION):
 *   - Tablet:      tabla `auditoria` espejo (usuario_id, nombre_usuario, rol, accion, detalle, entidad_tipo, entidad_id, creado_en).
 *                  Llega con cada respaldo/Actualizar → mostrar "al día hasta hh:mm" por sucursal.
 *   - Plataforma:  tabla nueva `auditoria_plataforma` (acciones del super admin y de la Edge Function).
 *
 * ACCIONES DE PLATAFORMA A REGISTRAR (mínimo)
 *   crear/editar/suspender/reactivar/archivar sucursal · generar/regenerar/canjear/revocar QR · rotar token
 *   · liberar instalación · alta/baja/cambio de rol de admin · alta/baja de super admin · orden enviada/resultado
 *   · "Ver como" iniciado/terminado · exportaciones · inicios de sesión fallidos.
 * REGLAS
 *   - Solo se AÑADE: nadie edita ni borra auditoría (sin UPDATE/DELETE para ningún rol, ni service_role vía UI).
 *   - Cada registro de plataforma guarda: email, acción, sucursal, antes/después (sin secretos), IP, agente, hora.
 *   - Nunca se guardan tokens, códigos de vinculación ni PIN en el detalle.
 *   - Paginación por cursor; [Exportar CSV] del filtro actual; búsqueda de texto en `detalle`.
 *   - Atajos: desde una venta/gasto/usuario → "Ver su historial" abre esta pantalla ya filtrada.
 *   - Alertas sobre auditoría (fase 3): muchas cancelaciones de pedidos pagados, descuentos altos, borrado de mes,
 *     usuario nuevo con rol administrador → generan `eventos` (avisos).
 */
export {};
