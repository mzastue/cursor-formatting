export interface PercentageFormatOptions {
  decimalPlaces?: number;
  showSign?: boolean;
}

export class PercentageFormatter {
  static format(value: string, options: PercentageFormatOptions = {}): string {
    const { decimalPlaces, showSign = false } = options;

    // Extract numeric value
    const numericValue = parseFloat(value.slice(0, -1));

    // Format the number
    let formatted =
      decimalPlaces !== undefined
        ? numericValue.toFixed(decimalPlaces)
        : numericValue.toString();

    // Add sign if requested
    if (showSign && numericValue > 0) {
      formatted = `+${formatted}`;
    }

    return `${formatted}%`;
  }
}

