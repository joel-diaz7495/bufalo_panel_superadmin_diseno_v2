# Búfalo — Panel de SUPER ADMINISTRADOR (diseño, sin código)

Todo lo de esta carpeta es DISEÑO + INDICACIONES en comentarios. No hay lógica.
Es una app SEPARADA del panel del dueño (`../src`): otra URL, otro build, mismos Vite/React/Supabase.
Motivo: el panel del dueño es solo lectura; este ESCRIBE. No deben compartir bundle ni permisos.

## Mapa de archivos
- `src/App.tsx`                   estructura, rutas, guardas, menú
- `DISENO_VISUAL.md`             dirección visual: colores, tipografía, componentes, voz, accesibilidad
- `src/pantallas/Dashboard.tsx`   resumen global + franja de latidos + botón Actualizar
- `src/pantallas/AltaSucursal.tsx` asistente: crear sucursal → QR → primer administrador
- `src/pantallas/Sucursal.tsx`    detalle: ventas, gastos, "quién lo hizo", usuarios, vinculación
- `src/pantallas/Auditoria.tsx`   línea de tiempo única (tablet + plataforma)
- `src/pantallas/Administradores.tsx` admins del panel, super admins, usuarios de tablet (espejo)
- `src/pantallas/Reportes.tsx`    generar (pantalla/CSV/Excel/PDF), programar, historial
- `src/pantallas/Documentos.tsx`  biblioteca privada de documentos con vencimientos y versiones
- `nube/SUPABASE_DISENO.sql`      tablas, políticas, Edge Function `admin`, acciones nuevas de `respaldo`
- `tablet/APP_SERVIDOR_DISENO.md` cambios en la app servidor (escáner QR, órdenes, admin inicial)

## Principios (no negociables)
1. La TABLET es la fuente de verdad de lo operativo. La nube es espejo; el super admin NO edita pedidos, precios, menú ni inventario.
2. Los PIN nunca salen de la tablet. El primer administrador elige su PIN EN la tablet.
3. `service_role` solo vive dentro de Edge Functions. Jamás en el navegador ni en la APK.
4. Ninguna sucursal se borra: se ARCHIVA (hoy `ON DELETE CASCADE` borraría todo su histórico).
5. Toda acción del super admin queda en `auditoria_plataforma` (quién, qué, cuándo, desde dónde).
6. Secretos (token de sucursal, códigos de vinculación) se muestran UNA vez; en la base solo hay hash.

## Estados de una sucursal (columna nueva `estado`)
borrador → pendiente_vinculacion → vinculada (primer latido) → activa (primer respaldo)
→ suspendida (la tablet recibe SUCURSAL_INACTIVA) → archivada (solo lectura histórica).

## "Tiempo real": cómo se logra
La nube NO puede llamar a la tablet (está detrás del router). Por eso:
- El super admin pulsa Actualizar → se crea una ORDEN en la cola `comandos`.
- La tablet consulta órdenes cada ~30 s por la Edge Function `respaldo` (acción `pendientes`),
  ejecuta (sube el período de HOY con el respaldo que ya existe) y responde `resultado`.
- El panel ve la orden pasar: pendiente → tomada → lista | fallida | vencida (a los 2 min) y muestra
  "datos al hh:mm". Si la tablet está sin conexión, el panel lo dice y la orden espera.
- Es una FOTO bajo demanda (segundos), no venta-por-venta. El modo "en vivo continuo" queda para
  una fase posterior (requiere envío incremental desde la tablet).

## Fases
1. Núcleo: super_admins, alta de sucursal, QR de vinculación, admin inicial, estados, auditoría de plataforma.
2. Datos: dashboard global, ventas/gastos con "quién", botón Actualizar, auditoría unificada.
3. Reportes y documentos: CSV/Excel/PDF desde el navegador, biblioteca de documentos, reportes guardados.
4. Extras: órdenes de emergencia (desactivar usuario, revocar dispositivo), reportes programados y envío por correo,
   avisos activos (cron), plantillas de menú, versión de app en el latido, fotos de comprobantes desde la tablet.
5. Solo si vendes a otros dueños: multi-organización real, licencias/planes.

## Pendientes por verificar en el código de la tablet
- ¿La tabla `auditoria` registra cancelación de pedidos, cambios de precio, borrado de mes, cambios de usuario?
  (de eso depende "quién canceló": `pedidos` no tiene columna `cancelado_por`).
- Qué acciones exactas guarda hoy `AuditoriaDao` (listar y completar las que falten).
