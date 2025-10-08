export interface TextFormatOptions {
  transform?: "uppercase" | "lowercase" | "capitalize";
  trim?: boolean;
  truncate?: number;
}

export class TextFormatter {
  static format(value: string, options: TextFormatOptions = {}): string {
    let formatted = value;

    // Apply trim
    if (options.trim) {
      formatted = formatted.trim();
    }

    // Apply transform
    if (options.transform === "uppercase") {
      formatted = formatted.toUpperCase();
    } else if (options.transform === "lowercase") {
      formatted = formatted.toLowerCase();
    } else if (options.transform === "capitalize") {
      formatted = formatted.charAt(0).toUpperCase() + formatted.slice(1).toLowerCase();
    }

    // Apply truncate
    if (options.truncate !== undefined && formatted.length > options.truncate) {
      formatted = formatted.slice(0, options.truncate) + "...";
    }

    return formatted;
  }
}

