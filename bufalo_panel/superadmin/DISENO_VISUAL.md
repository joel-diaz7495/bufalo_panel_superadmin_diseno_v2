# Super admin · Dirección visual (diseño, sin código)

## Para quién y para qué
Una sola persona (o dos) que vigila varios locales de comida desde el escritorio y, a veces, desde el celular.
Trabajo principal: **saber en 5 segundos si todo anda bien** y **dar de alta/arreglar una sucursal sin llamar a nadie**.
Debe verse distinto al panel del dueño (marrón) para que nadie confunda "mirar" con "mandar".

## Lo memorable (se gasta aquí la audacia; el resto es sobrio)
**La franja de latidos.** Cada sucursal muestra 24 marcas verticales (una por hora): la tablet avisó = marca alta en
verde; sin aviso = hueco en rojo suave; apagada a propósito (cerrado) = marca gris baja. De un vistazo se ve quién se
cayó, desde cuándo y si fue de madrugada (normal) o en pleno servicio (grave). Aparece en tarjetas, detalle y
lista de órdenes. Nada más en el panel lleva ilustración ni degradados.

## Color (6 valores con nombre; claro y oscuro)
| Nombre            | Claro    | Oscuro   | Uso                                                       |
|-------------------|----------|----------|-----------------------------------------------------------|
| Tinta             | #17212E  | #E8EDF3  | texto, menú lateral (en claro el menú es Tinta con texto Hueso) |
| Hueso frío        | #F3F5F8  | #0F151C  | fondo de página (frío a propósito: NO crema)              |
| Cobalto (acción)  | #2447B8  | #6F8CF0  | botón primario, enlaces, foco. Exclusivo del super admin  |
| Servicio (ok)     | #1F8A5B  | #4CC38A  | en línea, coincide, lista                                 |
| Pausa (aviso)     | #B86E00  | #E8A13A  | vence pronto, sin respaldo hoy, pendiente                 |
| Corte (error)     | #C23A2E  | #F0776B  | sin conexión, fallida, acción destructiva                 |
Neblina para texto secundario: #6B7788 / #9AA6B6. Bordes: 1 px Tinta al 12 %.
Regla: el color NUNCA es la única señal; todo estado lleva también texto o ícono.

## Tipografía
- **Public Sans** para toda la interfaz (400, 600, 700). Cifras con `font-variant-numeric: tabular-nums` SIEMPRE,
  para que las columnas de Bs se alineen por la coma.
- **JetBrains Mono** solo para datos que se leen en voz alta o se copian: el código de 6 dígitos, ids cortos, rutas.
- Escala: 12 / 14 (base) / 16 / 20 / 28 / 40. Cifras grandes del dashboard a 40 con peso 600; etiquetas a 12 en
  minúsculas (sin MAYÚSCULAS sostenidas, sin "eyebrows" decorativos).
- Longitud de línea máx. 70 caracteres en textos de ayuda.

## Rejilla y formas
- Escritorio: menú lateral fijo 224 px + contenido máx. 1200 px, márgenes 32. Celular: barra inferior (Resumen,
  Sucursales, Auditoría, Más) y contenido a una columna.
- Espaciado en múltiplos de 4 (4/8/12/16/24/32). Radio 6 px en controles, 10 px en paneles; sin sombras salvo menús
  flotantes y el panel lateral de detalle.
- Jerarquía por tamaño y peso, no por cajas: NO convertir todo en tarjetas iguales. Las tarjetas se reservan para
  "una sucursal"; las cifras globales van sueltas en una fila, separadas por filetes finos.
- Tablas: encabezado fijo, filas de 44 px, cifras alineadas a la derecha, zebra apagado, fila al pasar el cursor,
  y panel lateral derecho (480 px) para el detalle sin perder el lugar en la lista.

## Componentes (nombres para reusar al implementar)
- **Chip de estado**: punto + texto. En línea (Servicio) · Sin conexión (Corte) · Pendiente de vincular (Pausa)
  · Suspendida (Neblina, tachado leve) · Archivada (Neblina).
- **Franja de latidos** (ver arriba). Tooltip: "14:00 — sin aviso de la tablet".
- **Botón de orden** (Actualizar): 4 estados en el mismo botón: reposo "Actualizar" → "En cola…" → anillo de progreso
  "Consultando la tablet…" (con segundos) → "Listo · datos al 14:32" o "No respondió · reintentar".
- **Tarjeta de QR**: QR a la izquierda; a la derecha código de 6 dígitos en mono grande, vencimiento con cuenta
  regresiva, y acciones Descargar, Compartir, Regenerar. Al vencer, el QR se difumina y el texto cambia a "Venció".
- **Línea de tiempo de auditoría**: línea vertical fina, punto por evento coloreado por origen (tablet = Tinta,
  plataforma = Cobalto). Sin íconos decorativos.
- **Confirmación fuerte**: modal que pide escribir el nombre de la sucursal; botón rojo desactivado hasta coincidir.
- **Aviso de datos**: franja fina bajo el título: "Datos al 14:32 · 1 sucursal sin respaldo hoy" (Pausa).

## Movimiento
Solo el que responde a una acción: el botón de orden cambia de estado, el panel lateral se desliza al abrir, el
check de la verificación en vivo se enciende al cumplirse. Sin entradas animadas al cargar. Respetar
`prefers-reduced-motion` (cambio inmediato).

## Accesibilidad (suelo mínimo)
Contraste AA en ambos temas · foco visible de 2 px Cobalto · todo operable con teclado · tablas con encabezados
reales · el QR siempre acompañado del enlace de texto · tamaños táctiles ≥ 44 px en celular · textos de error que
dicen qué pasó y qué hacer.

## Voz (español de Bolivia, claro, sin tecnicismos)
- Botones con verbo exacto y el mismo nombre en todo el flujo: "Crear sucursal" → toast "Sucursal creada".
- Vacíos que invitan: "Aún no hay sucursales. Crea la primera y vincula su tablet."
- Errores sin disculpas ni vaguedad: "La tablet no respondió en 2 minutos. Revisa que esté encendida y con internet."
- Palabras del usuario, no del sistema: "Vincular tablet", no "canjear token"; "Restablecer PIN del administrador".

## Revisión del plan contra lo genérico (qué cambié y por qué)
1. El primer borrador era "tarjetas idénticas + gráfico de líneas": se cambió por la franja de latidos como pieza central.
2. El acento marrón del panel del dueño se descartó aquí (se confundirían); Cobalto es solo del super admin.
3. Se quitaron mayúsculas sostenidas, separadores con puntos medios y "→" en botones.
4. Las cifras globales dejaron de ser cuatro tarjetas: van en una fila con filetes, como un renglón de cierre.
