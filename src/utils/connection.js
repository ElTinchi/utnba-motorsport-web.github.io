// Network Information is optional; retain the full experience when unavailable.
export function shouldConserveData(connection) {
  return Boolean(connection?.saveData || ['slow-2g', '2g', '3g'].includes(connection?.effectiveType));
}
