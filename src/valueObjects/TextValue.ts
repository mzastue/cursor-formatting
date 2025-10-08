import { result, type Result } from "../../../modules/buildingBlocks/result";

export class TextValue {
  private constructor(private readonly _value: string) {}

  static create(value: unknown): Result<TextValue, string> {
    if (typeof value !== "string") {
      return result.failed(`Expected string, got ${typeof value}`);
    }

    return result.ok(new TextValue(value));
  }

  get raw(): string {
    return this._value;
  }
}

