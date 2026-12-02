/**
 * ═══════════ REPORTES (solo diseño) ═══════════
 * Respuesta corta: SÍ se pueden generar reportes (pantalla, CSV, Excel, PDF), guardarlos y programarlos.
 *
 *  Pestañas:  Generar · Programados · Historial
 *
 * ── GENERAR ──────────────────────────────────────────────────────────────────────────────
 *  1) Elige un reporte (lista a la izquierda)           2) Ajusta filtros (centro)        3) Vista previa (derecha/abajo)
 *     Ventas por sucursal                                  Sucursales  [Todas ▾]            tabla con las primeras 50 filas
 *     Ventas por cajero/usuario                            Periodo     [Este mes ▾ | rango]  + totales
 *     Gastos por persona y concepto                        Agrupar por [Día | Semana | Mes]  "Datos al 14:32"
 *     Cierre diario de caja                                Usuario, método de pago…          Aviso (Pausa) si alguna sucursal
 *     Productos más vendidos                                                                  no tiene respaldo del periodo:
 *     Cancelaciones y descuentos                                                              "Búfalo Sur: datos hasta el 30/11"
 *     Comparativo entre sucursales
 *     Estado de respaldos y recibos
 *     Actividad de usuarios (auditoría)
 *  Botones: [Descargar CSV] [Descargar Excel] [Descargar PDF] [Guardar en Documentos] [Programar este reporte]
 *
 *  Cómo se produce cada formato:
 *   - Vista previa, CSV y Excel: en el navegador, leyendo las vistas de Supabase (rápido, sin servidor). Tope sugerido
 *     50 000 filas; si lo supera, se pide al servidor (Edge Function) y el archivo queda en Documentos.
 *   - PDF: con membrete (nombre del negocio, periodo, sucursales, "Datos al hh:mm", quién lo generó). Fase 1 desde el
 *     navegador; los programados los genera la Edge Function.
 *   - "Guardar en Documentos": guarda una COPIA FIJA (foto del momento) con sus filtros; no cambia aunque luego se
 *     corrijan datos. Queda en la categoría "Reportes guardados" (ver Documentos.tsx).
 *
 * ── PROGRAMADOS ──────────────────────────────────────────────────────────────────────────
 *  Lista: nombre · frecuencia · próxima ejecución · formato · sucursales · activo · último resultado.
 *  Frecuencias: diario (cierre a las 23:30 hora local de cada sucursal), semanal (lunes 07:00), mensual (día 1, 07:00).
 *  Resultado: el archivo se guarda en Documentos y aparece un aviso en el panel. ENVÍO POR CORREO = fase posterior
 *  (necesita un servicio de correo; decidir proveedor antes).
 *  Si la sucursal no respaldó a la hora programada, el reporte sale marcado "incompleto" y se vuelve a intentar a la
 *  hora siguiente (máx. 3 veces).
 *
 * ── HISTORIAL ────────────────────────────────────────────────────────────────────────────
 *  Quién lo generó · cuándo · filtros usados · formato · filas · "datos al" · estado (listo/incompleto/fallido) · descargar.
 *
 * REGLAS
 *   - Las cifras salen de las mismas vistas que el Resumen (v_caja_dia, v_pedidos_detalle, v_gastos_detalle, v_auditoria_global):
 *     un reporte y la pantalla nunca deben dar totales distintos.
 *   - Cada generación/descarga/programación queda en auditoria_plataforma.
 *   - No incluir datos de clientes finales más allá de lo que ya guarda el pedido; nunca PIN, tokens ni códigos.
 *   - Fase 3: el panel del dueño podrá ver los reportes guardados de SU organización (solo lectura).
 */
export {};
