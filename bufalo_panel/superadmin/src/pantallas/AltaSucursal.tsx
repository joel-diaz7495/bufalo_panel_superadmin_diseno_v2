/**
 * ═══════════ ALTA DE SUCURSAL — ASISTENTE (solo diseño) ═══════════
 * Reemplaza el SQL manual del README_DEPLOY §3. Barra de pasos arriba; cada paso se guarda como borrador
 * (se puede salir y volver). Estado de la sucursal avanza solo cuando el paso se cumple de verdad.
 *
 * ── PASO 1 · Sucursal ─────────────────────────────────────────────────────────
 *   Organización [Búfalo ▾]  (si solo hay una, preseleccionada y oculta)
 *   Nombre*  ·  Tipo de negocio (restaurante / ropa / ferretería / otro)  ·  Zona horaria (La Paz por defecto)
 *   Notas internas (dirección, responsable)  → crea la fila con estado = borrador
 *
 * ── PASO 2 · Menú inicial ─────────────────────────────────────────────────────
 *   ( ) Vacío   ( ) Copiar de otra sucursal [▾]  → usa `catalogo_origen_id`   ( ) Plantilla del tipo de negocio
 *   AVISO: hoy la tablet siembra el menú de Búfalo (DatabaseSeeder). Esta elección debe viajar en el QR/canje
 *   para que la tablet NO siembre el menú por defecto cuando no corresponda. (Cambio en tablet: ver tablet/.)
 *
 * ── PASO 3 · QR DE LA SUCURSAL (vincular la tablet) ───────────────────────────
 *   ┌────────────┐   Código de confirmación:  4 8 2 0 5 1     ← 6 dígitos, se comunica POR OTRO CANAL
 *   │  ▓▓ QR ▓▓  │   Vence: 72 h · un solo uso               ← configurable en Ajustes
 *   └────────────┘   [Descargar imagen]  [Compartir (WhatsApp/correo)]  [Copiar enlace]  [Regenerar]
 *   - El QR NO contiene el token definitivo: contiene URL del proyecto + sucursal_id + código de un solo uso.
 *   - Al compartir como IMAGEN, quien la intercepte no sirve sin el código de 6 dígitos.
 *   - Regenerar INVALIDA el anterior. Contador de intentos fallidos del código (5 → se bloquea y avisa).
 *   - La tablet lo lee con la cámara O desde una imagen de la galería.
 *   - Pantalla en espera: "Esperando que la tablet escanee…" (consulta cada 3 s). Al canjearse:
 *       ✔ "Vinculada por [dispositivo] a las hh:mm" → estado = vinculada. Botón [Revocar vinculación].
 *   - Token real: lo genera la nube al canjear (fn_generar_token_sucursal), llega a la tablet por HTTPS y se guarda
 *     solo en la tablet; el panel NUNCA lo muestra después. Rotarlo = botón en Sucursal › Vinculación.
 *
 * ── PASO 4 · PRIMER ADMINISTRADOR DE LA TABLET ────────────────────────────────
 *   Nombre del administrador*   (opcional: teléfono/correo para avisarle)
 *   → genera el SEGUNDO QR ("Primer administrador"), mismo esquema: un solo uso, 24 h, código de 6 dígitos.
 *   - Se escanea EN LA TABLET (misma pantalla "Vincular"). La tablet pide: PIN de 4 dígitos + repetirlo.
 *   - El PIN se crea y se queda en la tablet. La nube solo recibe "admin inicial creado: <nombre>" (sin PIN).
 *   - Desde ahí ese administrador crea cajeros/meseros/administradores en "Gestión de usuarios" (flujo actual).
 *   - Si ya hay usuarios en la tablet, este QR no aplica (mismo criterio que /admin/inicial).
 *   - Recuperación: si el admin olvida el PIN o se bloquea, el super admin genera un QR de "restablecer administrador"
 *     (orden de emergencia; ver Administradores.tsx). Siempre auditado.
 *
 * ── PASO 5 · Administrador del PANEL (opcional) ───────────────────────────────
 *   Correo de Google del dueño/encargado + rol (dueno | admin_sucursal | lectura) + sucursales visibles.
 *   → inserta en `admins` / `admin_sucursales` ANTES de que la persona entre por primera vez.
 *
 * ── PASO 6 · Verificación en vivo ─────────────────────────────────────────────
 *   Lista con checks que se encienden solos:  ☐ vinculada  ☐ primer latido  ☐ admin creado  ☐ primer respaldo
 *   ☐ recibo "Coinciden". Al cumplirse todos → estado = activa y se ofrece [Ir a la sucursal].
 *   Botón [↻ Actualizar ahora] para forzar el primer respaldo sin esperar a las 23:00.
 *
 * ERRORES A DISEÑAR: QR vencido, código incorrecto, tablet con otra instalación (409 INSTALACION_DISTINTA →
 *   ofrecer [Liberar instalación]), tablet sin internet, sucursal suspendida.
 */
export {};
