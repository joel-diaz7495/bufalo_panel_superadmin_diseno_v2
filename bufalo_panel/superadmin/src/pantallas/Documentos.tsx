/**
 * ═══════════ DOCUMENTOS (solo diseño) ═══════════
 * Respuesta corta: SÍ, una biblioteca privada de archivos por sucursal y para toda la organización, guardada en
 * Supabase Storage (bucket privado) con su registro en la base. Revisa la cuota de almacenamiento de tu plan.
 *
 *  Documentos                                              [Subir documento]  (o arrastra archivos aquí)
 *  Buscar […………………]  Sucursal [Todas | Toda la organización | Centro | Sur ▾]  Categoría [Todas ▾]  Etiqueta ▾
 *
 *  Categorías (columna izquierda, con contador):
 *   Contratos y legales · Licencias y permisos · Facturas y comprobantes · Reportes guardados ·
 *   Fotos y evidencias · Manuales y procedimientos · Otros · Papelera
 *
 *  ┌──────────────────────────┬────────────┬──────────────┬───────────┬──────────────────┬──────────────┐
 *  │ Nombre                   │ Sucursal   │ Categoría    │ Tamaño    │ Vence            │ Subido       │
 *  ├──────────────────────────┼────────────┼──────────────┼───────────┼──────────────────┼──────────────┤
 *  │ Licencia de funcionam.pdf│ Centro     │ Licencias    │ 1,2 MB    │ ● vence en 12 d  │ ana · 01/12  │
 *  │ Ventas-nov-2026.xlsx     │ Todas      │ Reportes     │ 84 KB     │ —                │ sistema      │
 *  └──────────────────────────┴────────────┴──────────────┴───────────┴──────────────────┴──────────────┘
 *  Clic en una fila → panel lateral: vista previa (PDF/imagen), datos, historial de versiones, [Descargar]
 *  [Reemplazar con nueva versión] [Archivar]. Pestaña "Documentos" dentro de cada sucursal = esta misma lista filtrada.
 *
 *  SUBIR (ventana): arrastrar/elegir archivo · Nombre · Sucursal o "Toda la organización" · Categoría · Etiquetas ·
 *  Fecha de vencimiento (opcional) · Notas. Aviso fijo: "No subas PIN, contraseñas ni tokens."
 *
 * REGLAS
 *   - Tipos permitidos: pdf, jpg, png, xlsx, docx, csv (lista cerrada, ajustable). Tamaño máx. 20 MB (en Ajustes).
 *   - Nombre se sanea; se guarda con id único. Se calcula sha256 y se muestra tamaño real.
 *   - Reemplazar crea una VERSIÓN nueva y conserva la anterior. "Archivar" manda a Papelera 30 días; no hay borrado
 *     inmediato desde la interfaz; el vaciado definitivo lo hace una tarea programada y queda en auditoría.
 *   - Descarga: el navegador pide una URL FIRMADA a la Edge Function (válida ~60 s). El bucket es privado y no tiene
 *     políticas abiertas; nadie baja archivos sin pasar por `admin`. Se sirven como descarga, nunca se ejecutan.
 *   - Vencimientos: Licencias y Contratos con fecha generan avisos a 30 y 7 días (cron) y chip en la lista.
 *   - Uso de almacenamiento visible en Ajustes (total y por sucursal) con alerta al 80 % de la cuota.
 *   - Cada subida, descarga, reemplazo y archivo a papelera queda en auditoria_plataforma.
 *   - Fase 3 (tablet): subir foto del comprobante de un gasto o del cierre de caja desde la tablet, ligada al registro.
 */
export {};
