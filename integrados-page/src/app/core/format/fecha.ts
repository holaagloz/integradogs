const MESES = [
  'enero',
  'febrero',
  'marzo',
  'abril',
  'mayo',
  'junio',
  'julio',
  'agosto',
  'septiembre',
  'octubre',
  'noviembre',
  'diciembre',
] as const;

/**
 * "2026-11-27" → "27 de noviembre de 2026".
 * Lee la fecha como texto, sin `Date`, para no correrse un día por la zona horaria
 * de la máquina que prerenderiza.
 */
export function formatearFecha(iso: string): string {
  const [anio, mes, dia] = iso.split('-').map(Number);
  const nombreMes = MESES[mes - 1];
  if (!anio || !nombreMes || !dia) {
    throw new Error(`Fecha inválida en el contenido: "${iso}". Formato esperado AAAA-MM-DD.`);
  }
  return `${dia} de ${nombreMes} de ${anio}`;
}
