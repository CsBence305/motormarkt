const numberFormatter = new Intl.NumberFormat("hu-HU");

/** 29990000 → "29 990 000" */
export function formatNumber(value: number) {
  return numberFormatter.format(value);
}
