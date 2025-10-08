export interface NumberFormatOptions {
  decimalPlaces?: number;
  thousandsSeparator?: "" | " " | "," | ".";
  decimalSeparator?: "." | ",";
}

export class NumberFormatter {
  static format(value: number, options: NumberFormatOptions = {}): string {
    const {
      decimalPlaces,
      thousandsSeparator = "",
      decimalSeparator = "."
    } = options;

    // Apply decimal places if specified
    let formatted =
      decimalPlaces !== undefined
        ? value.toFixed(decimalPlaces)
        : value.toString();

    // Split into integer and decimal parts
    const [integerPart, decimalPart] = formatted.split(".");

    // Add thousands separator
    let formattedInteger = integerPart;
    if (thousandsSeparator) {
      formattedInteger = integerPart.replace(
        /\B(?=(\d{3})+(?!\d))/g,
        thousandsSeparator
      );
    }

    // Combine with custom decimal separator
    if (decimalPart !== undefined) {
      return `${formattedInteger}${decimalSeparator}${decimalPart}`;
    }

    return formattedInteger;
  }
}

