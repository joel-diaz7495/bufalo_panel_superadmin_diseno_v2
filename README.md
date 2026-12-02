# Búfalo — Panel Super Administrador · diseño v2

Repositorio de **diseño (v2)** del panel de super administrador de Búfalo, con un **prototipo visual estático** para recorrerlo en el navegador.

**Ver el prototipo:** https://joel-diaz7495.github.io/bufalo_panel_superadmin_diseno_v2/

> El prototipo usa datos de ejemplo y **no** conecta a Supabase ni ejecuta acciones reales.

## Qué cambia frente a la v1

- Nueva dirección visual (`DISENO_VISUAL.md`): Tinta, Hueso frío, Cobalto, Servicio, Pausa y Corte;
  tipografía Public Sans + JetBrains Mono.
- **Franja de latidos**: las últimas 24 h de cada sucursal en una sola tira (verde = avisó,
  rojo = sin aviso, gris = cerrado).
- Cifras globales en una fila con filetes finos, no en cuatro tarjetas iguales.
- Pantallas nuevas: **Reportes** (generar, programados, historial) y **Documentos**
  (biblioteca privada con categorías, vencimientos y versiones).
- Navegación móvil con barra inferior y menú «Más».

## Qué contiene

- `index.html` + `assets/` — prototipo visual navegable (HTML/CSS/JS sin build).
  - Resumen global, Sucursales, Alta de sucursal (asistente con QR), detalle de sucursal,
    Auditoría, **Reportes**, **Documentos**, Órdenes, Administradores, Ajustes y Diseño.
- `bufalo_panel/superadmin/` — la **especificación de diseño** original (archivos comentados, sin lógica):
  - `DISENO_VISUAL.md` — dirección visual, tokens y reglas de composición.
  - `LEEME.md` — principios, estados de sucursal, fases y mapa de archivos.
  - `src/App.tsx` — estructura, rutas, guardas y menú.
  - `src/pantallas/*.tsx` — Dashboard, AltaSucursal, Sucursal, Auditoria, Administradores,
    **Reportes** y **Documentos**.
  - `nube/SUPABASE_DISENO.sql` — tablas, políticas y Edge Function `admin`.
  - `tablet/APP_SERVIDOR_DISENO.md` — cambios en la app servidor.
- `bufalo_panel/panel/` — copia del panel del dueño (solo lectura) como referencia del lenguaje visual.

## Principios del diseño

1. La tablet es la fuente de verdad de lo operativo; el super admin no edita pedidos, precios, menú ni inventario.
2. Los PIN nunca salen de la tablet.
3. `service_role` solo vive dentro de Edge Functions.
4. Ninguna sucursal se borra: se archiva.
5. Toda acción del super admin queda en `auditoria_plataforma`.
6. Los secretos (token de sucursal, códigos de vinculación) se muestran una vez; en la base solo hay hash.

## Publicación

GitHub Pages, rama `main`, raíz del repositorio. Para actualizar el prototipo, edita `index.html` y `assets/` y haz push a `main`.
