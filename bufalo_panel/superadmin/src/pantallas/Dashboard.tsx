/**
 * ═══════════ RESUMEN GLOBAL (solo diseño) — ver ../../DISENO_VISUAL.md ═══════════
 * Objetivo: en 5 segundos saber si todo anda bien. Pieza central: la FRANJA DE LATIDOS.
 *
 *  Resumen                                                         [↻ Actualizar todas]
 *  Datos al 14:32 · 1 sucursal sin respaldo hoy
 *
 *   Ventas hoy        Gastos hoy        Saldo hoy         Pedidos          ← una fila, filetes verticales finos,
 *   Bs 2.480,00       Bs 310,00         Bs 2.170,00       64                  NO cuatro tarjetas iguales
 *   ▲ 8 % vs ayer     ▼ 3 % vs ayer     ▲ 9 % vs ayer    ▲ 5 vs ayer         (comparado a la misma hora de ayer)
 *
 *   Necesitan atención (solo aparece si hay algo; cada línea abre su destino)
 *   ● Búfalo Sur sin conexión desde las 11:20 (3 h)          [Ver sucursal]
 *   ● Búfalo Norte: recibos no coinciden (Bs 12,00 de diferencia)   [Ver respaldos]
 *   ● Búfalo Este: tablet pendiente de vincular, QR vence en 18 h   [Ver QR]
 *
 *   Sucursales                                    Ordenar: Atención primero ▾   Ver: Activas ▾
 *   ┌────────────────────────────────────────────────────────────────────────────────────┐
 *   │ Búfalo Centro        ● En línea            Bs 1.240,00 · 32 pedidos · gastos Bs 180 │
 *   │ ▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮  últimas 24 h        Datos al 14:32            [↻] [Abrir]    │
 *   ├────────────────────────────────────────────────────────────────────────────────────┤
 *   │ Búfalo Sur           ● Sin conexión        Bs 610,00 · 15 pedidos (al 11:20)        │
 *   │ ▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▯▯▯▯▯▯▯▯▯▯  sin avisos 3 h     Última orden: vencida     [↻] [Abrir]    │
 *   └────────────────────────────────────────────────────────────────────────────────────┘
 *   Lista, no cuadrícula de tarjetas: cada sucursal es un renglón alto con su franja de latidos (24 marcas, una por hora).
 *   ▮ verde = la tablet avisó · ▯ hueco rojo suave = sin aviso en servicio · ▫ gris bajo = fuera de horario.
 *
 *   Comparativo 30 días   [Ventas | Gastos | Saldo | Pedidos]
 *   Líneas SVG finas, una por sucursal con etiqueta directa al final de la línea (sin leyenda aparte).
 *
 * ORDEN "Actualizar todas": crea una orden por sucursal vinculada y en línea; las desconectadas se listan
 *   ("2 sin conexión: se actualizarán al volver"). Progreso "3 de 5 listas" dentro del mismo botón.
 *
 * DATOS (lectura por RLS con is_super_admin(); ver nube/): v_estado_sucursales · v_caja_dia · recibos_nube ·
 *   subidas (estado='fallida') · comandos · latidos por hora (vista nueva v_latidos_24h).
 * REGLAS
 *   - Sin respaldo hoy → "Aún sin datos hoy", nunca "Bs 0" (no confundir con "sin ventas").
 *   - Archivadas no suman en "Hoy"; aparecen en el filtro "Archivadas".
 *   - Auto-refresco de la pantalla cada 60 s (solo relee la nube; NO manda órdenes a las tablets).
 *   - Vacío total: "Aún no hay sucursales. Crea la primera y vincula su tablet." [Crear sucursal]
 *   - Celular: la fila de cifras pasa a dos por renglón; la lista de sucursales mantiene la franja de latidos.
 */
export {};
