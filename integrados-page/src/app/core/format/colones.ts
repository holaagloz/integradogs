/**
 * Formatea colones como los escribe la marca: ₡70.000.
 * No usa Intl a propósito: es-CR agrupa con espacio y el resultado cambiaría
 * según el motor; así el HTML prerenderizado y el del navegador coinciden.
 */
export function formatearColones(monto: number): string {
  const entero = Math.round(monto).toString();
  return `₡${entero.replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`;
}
