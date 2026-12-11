const numberFormatter = new Intl.NumberFormat("hu-HU");

export function formatNumber(value: number) {
  return numberFormatter.format(value);
}
