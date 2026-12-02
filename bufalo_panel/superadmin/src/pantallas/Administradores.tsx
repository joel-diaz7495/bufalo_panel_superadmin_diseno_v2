/**
 * ═══════════ ADMINISTRADORES (solo diseño) — tres listas distintas ═══════════
 *
 * A) SUPER ADMINISTRADORES (tabla `super_admins`)
 *    Correo · nombre · activo · último acceso · [Invitar] [Desactivar]
 *    REGLA: siempre al menos 2 activos; no se puede desactivar al último ni a uno mismo sin otro activo.
 *    Alta/baja con reconfirmación Google y registro en auditoría.
 *
 * B) ADMINISTRADORES DEL PANEL (tabla `admins` + `admin_sucursales`; los que usan el panel del dueño)
 *    Correo · nombre · rol (dueno | admin_sucursal | lectura) · sucursales asignadas · activo · último acceso
 *    [Invitar] → correo de Google + rol + sucursales (marcar de una lista). Se crea ANTES de su primer ingreso.
 *    Matriz de rol que se muestra al elegir:
 *       dueno           ve todas las sucursales de la organización
 *       admin_sucursal  solo las asignadas
 *       lectura         solo las asignadas, sin marcar avisos como leídos
 *    Desactivar ≠ borrar (se conserva el historial de lecturas de avisos).
 *
 * C) USUARIOS DE TABLET (espejo de `usuarios`; solo lectura, sin PIN)
 *    Por sucursal: nombre · rol (mesero/cajero/administrador) · activo · última actividad.
 *    Quién los administra: el administrador de cada sucursal en SU tablet. El super admin solo ve y, en emergencia,
 *    manda órdenes whitelisted (fase 3): desactivar usuario · revocar dispositivo · QR "restablecer administrador".
 *    Cada orden: confirmación + motivo obligatorio (campo de texto) + auditoría.
 *
 * "VER COMO…" (soporte, fase 3)
 *    Botón junto a un admin del panel → abre el panel del dueño con SU alcance, SOLO LECTURA, con banda roja fija
 *    y límite de 15 min. Inicio y fin quedan en auditoría de plataforma. Sin escribir ni marcar avisos.
 */
export {};
