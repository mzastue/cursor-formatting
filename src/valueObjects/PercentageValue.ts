import { result, type Result } from "../../../modules/buildingBlocks/result";

export class PercentageValue {
  private constructor(private readonly _value: string) {}

  static create(value: unknown): Result<PercentageValue, string> {
    if (typeof value !== "string") {
      return result.failed(`Expected string, got ${typeof value}`);
    }

    if (!value.endsWith("%")) {
      return result.failed("Percentage value must end with '%'");
    }

    const numericPart = value.slice(0, -1);
    const numericValue = parseFloat(numericPart);

    if (isNaN(numericValue)) {
      return result.failed(`Invalid percentage value: ${value}`);
    }

    return result.ok(new PercentageValue(value));
  }

  get raw(): string {
    return this._value;
  }

  get numericValue(): number {
    return parseFloat(this._value.slice(0, -1));
  }
}

