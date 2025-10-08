import { result, type Result } from "../../../modules/buildingBlocks/result";

export class NumberValue {
  private constructor(private readonly _value: number) {}

  static create(value: unknown): Result<NumberValue, string> {
    if (typeof value !== "number") {
      return result.failed(`Expected number, got ${typeof value}`);
    }

    if (isNaN(value)) {
      return result.failed("Value is NaN");
    }

    if (!isFinite(value)) {
      return result.failed("Value must be finite");
    }

    return result.ok(new NumberValue(value));
  }

  get raw(): number {
    return this._value;
  }
}

