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
  const { dia, mes, anio } = partesFecha(iso);
  return `${dia} de ${mes} de ${anio}`;
}

/** "2027-01-09" → { dia: 9, mes: 'enero', anio: 2027 }, sin `Date` por la misma razón. */
export function partesFecha(iso: string): { dia: number; mes: string; anio: number } {
  const [anio, numeroMes, dia] = iso.split('-').map(Number);
  const mes = MESES[numeroMes - 1];
  if (!anio || !mes || !dia) {
    throw new Error(`Fecha inválida en el contenido: "${iso}". Formato esperado AAAA-MM-DD.`);
  }
  return { dia, mes, anio };
}
