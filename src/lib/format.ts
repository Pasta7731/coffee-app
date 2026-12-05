export const formatBaht = (value: number) => `฿${value.toLocaleString("th-TH")}`;

/** "+฿15" for a positive price change, "" otherwise. */
export const formatPriceDelta = (value: number) =>
  value > 0 ? `+${formatBaht(value)}` : "";
