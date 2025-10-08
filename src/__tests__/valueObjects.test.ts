import { NumberValue, TextValue, PercentageValue } from "../index";
import { resultChecker } from "../../../modules/buildingBlocks/result";

describe("NumberValue", () => {
  it("should create valid NumberValue", () => {
    const result = NumberValue.create(123);

    expect(resultChecker.isOk(result)).toBe(true);
    if (resultChecker.isOk(result)) {
      expect(result.data.raw).toBe(123);
    }
  });

  it("should reject non-number", () => {
    const result = NumberValue.create("text");

    expect(resultChecker.isFailed(result)).toBe(true);
  });

  it("should reject NaN", () => {
    const result = NumberValue.create(NaN);

    expect(resultChecker.isFailed(result)).toBe(true);
  });

  it("should reject Infinity", () => {
    const result = NumberValue.create(Infinity);

    expect(resultChecker.isFailed(result)).toBe(true);
  });

  it("should accept negative numbers", () => {
    const result = NumberValue.create(-123);

    expect(resultChecker.isOk(result)).toBe(true);
    if (resultChecker.isOk(result)) {
      expect(result.data.raw).toBe(-123);
    }
  });

  it("should accept zero", () => {
    const result = NumberValue.create(0);

    expect(resultChecker.isOk(result)).toBe(true);
    if (resultChecker.isOk(result)) {
      expect(result.data.raw).toBe(0);
    }
  });
});

describe("TextValue", () => {
  it("should create valid TextValue", () => {
    const result = TextValue.create("hello");

    expect(resultChecker.isOk(result)).toBe(true);
    if (resultChecker.isOk(result)) {
      expect(result.data.raw).toBe("hello");
    }
  });

  it("should reject non-string", () => {
    const result = TextValue.create(123);

    expect(resultChecker.isFailed(result)).toBe(true);
  });

  it("should accept empty string", () => {
    const result = TextValue.create("");

    expect(resultChecker.isOk(result)).toBe(true);
  });

  it("should accept string with spaces", () => {
    const result = TextValue.create("  hello  ");

    expect(resultChecker.isOk(result)).toBe(true);
    if (resultChecker.isOk(result)) {
      expect(result.data.raw).toBe("  hello  ");
    }
  });
});

describe("PercentageValue", () => {
  it("should create valid PercentageValue", () => {
    const result = PercentageValue.create("50%");

    expect(resultChecker.isOk(result)).toBe(true);
    if (resultChecker.isOk(result)) {
      expect(result.data.raw).toBe("50%");
      expect(result.data.numericValue).toBe(50);
    }
  });

  it("should reject string without %", () => {
    const result = PercentageValue.create("50");

    expect(resultChecker.isFailed(result)).toBe(true);
  });

  it("should reject non-string", () => {
    const result = PercentageValue.create(50);

    expect(resultChecker.isFailed(result)).toBe(true);
  });

  it("should accept decimal percentages", () => {
    const result = PercentageValue.create("12.5%");

    expect(resultChecker.isOk(result)).toBe(true);
    if (resultChecker.isOk(result)) {
      expect(result.data.numericValue).toBe(12.5);
    }
  });

  it("should accept negative percentages", () => {
    const result = PercentageValue.create("-10%");

    expect(resultChecker.isOk(result)).toBe(true);
    if (resultChecker.isOk(result)) {
      expect(result.data.numericValue).toBe(-10);
    }
  });

  it("should reject invalid numeric part", () => {
    const result = PercentageValue.create("abc%");

    expect(resultChecker.isFailed(result)).toBe(true);
  });
});

