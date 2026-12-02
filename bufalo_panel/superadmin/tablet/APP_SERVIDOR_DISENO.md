# App servidor (Búfalo Server) — cambios necesarios (diseño, sin código)

Hoy: `RespaldoConfigActivity` pide URL, sucursal_id y token a mano; la tablet solo SUBE datos; los usuarios y PIN
viven solo en Room; `/admin/inicial` crea el primer admin si `usuarios` está vacío.

## 1. Pantalla "Vincular sucursal" (nueva, en Respaldo en la nube)
- Escanear QR con la CÁMARA o elegir una IMAGEN de la galería (decodificar el QR de la imagen).
  Librería sugerida: ML Kit Barcode Scanning (lee cámara e imagen) o ZXing como alternativa.
- Contenido del QR (texto/enlace): URL del proyecto + sucursal_id + código de un solo uso + tipo
  (`sucursal` | `admin_inicial` | `restablecer_admin`). NO contiene el token definitivo.
- Pide el código de 6 dígitos que el super admin comunicó aparte. 5 intentos fallidos → bloqueo temporal.
- Llama a `respaldo › canjear_vinculacion`; guarda URL, sucursal_id y token en `RespaldoConfig` (preferencias privadas).
  El token nunca se muestra ni se loguea (regla actual de RespaldoConfig). Solo https en release.
- Opción de MENÚ INICIAL que viene del canje: si es "vacío" o "copiar", NO ejecutar `DatabaseSeeder` (hoy siembra el menú Búfalo).
- Mensajes claros: QR vencido · código incorrecto · INSTALACION_DISTINTA (pedir al super admin "Liberar instalación").
- Solo `RolUsuario.puedeGestionarRespaldo` (administrador) puede re-vincular una tablet YA vinculada;
  la primera vinculación es libre (todavía no hay usuarios).

## 2. Primer administrador por QR
- Mismo escáner, tipo `admin_inicial`: solo válido mientras `usuarios` esté vacío (igual criterio que `/admin/inicial`).
- La tablet muestra el nombre que puso el super admin y pide PIN de 4 dígitos + repetir. Crea el usuario ADMINISTRADOR
  localmente con PinHasher. Avisa a la nube con `canjear_admin_inicial` SIN enviar el PIN.
- `restablecer_admin`: permite poner un PIN nuevo al administrador indicado (recuperación). Exige código de 6 dígitos.
- Después se sigue el flujo actual: emparejar dispositivos (QR de 5 min) y crear cajeros/meseros en Gestión de usuarios.

## 3. Consulta de órdenes (lo que permite el "tiempo real" bajo demanda)
- En `ServidorService` (ya es servicio en primer plano con watchdog): cada ~30 s, si hay internet y la sucursal está
  vinculada, llamar `respaldo › pendientes`. Con ~50 clientes/día el costo es despreciable.
- Ejecutar SOLO tipos de la lista cerrada: refrescar_hoy, refrescar_mes, resubir_periodo, desactivar_usuario,
  revocar_dispositivo, restablecer_admin. Cualquier otro → rechazar y reportar `ORDEN_NO_PERMITIDA`.
- `refrescar_hoy` reutiliza `RespaldoManager` (período día actual: iniciar → lotes → cerrar) y luego `resultado_orden`.
- No ejecutar dos órdenes a la vez; no interrumpir un respaldo en curso (esperar y encolar).
- Descartar órdenes vencidas (campo expira_en) aunque lleguen tarde.
- Las órdenes que cambian datos locales (desactivar usuario, revocar dispositivo) dejan fila en `auditoria` de la tablet
  con origen "super admin" y el correo que la pidió.

## 4. Latido ampliado
- Enviar `version_app` y, opcional, nivel de batería y estado de la impresora (para el panel de salud).

## 5. Pantalla de estado en la tablet
- Mostrar: sucursal vinculada, último latido, última orden recibida y su resultado, botón "Desvincular" (solo admin;
  pide confirmación; la nube lo registra).

## 6. Pruebas sugeridas
- QR vencido, ya usado, código mal puesto, imagen borrosa, sin internet a mitad del canje.
- Tablet apagada cuando llega una orden (queda pendiente y vence) · dos tablets con el mismo QR (gana la primera).
- Reinstalación de la app (nuevo instalacion_id) → debe pedir "Liberar instalación" desde el panel.
