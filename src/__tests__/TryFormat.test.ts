import { TryFormat } from "../TryFormat";

describe("TryFormat.number", () => {
  it("should format a simple number", () => {
    const result = TryFormat.number(1234.567).as({
      decimalPlaces: 2,
    });

    expect(result).toBe("1234.57");
  });

  it("should format with thousand separator", () => {
    const result = TryFormat.number(1234567).as({
      thousandsSeparator: " ",
    });

    expect(result).toBe("1 234 567");
  });

  it("should format with decimal separator", () => {
    const result = TryFormat.number(1234.56).as({
      decimalPlaces: 2,
      decimalSeparator: ",",
    });

    expect(result).toBe("1234,56");
  });

  it("should return fallback for invalid input", () => {
    const result = TryFormat.number("invalid").as(
      { decimalPlaces: 2 },
      "N/A"
    );

    expect(result).toBe("N/A");
  });

  it("should return fallback for NaN", () => {
    const result = TryFormat.number(NaN).as(
      { decimalPlaces: 2 },
      "ERROR"
    );

    expect(result).toBe("ERROR");
  });

  it("should use default fallback", () => {
    const result = TryFormat.number("text").as();

    expect(result).toBe("N/A");
  });
});

describe("TryFormat.percentage", () => {
  it("should format a percentage", () => {
    const result = TryFormat.percentage("50%").as();

    expect(result).toBe("50%");
  });

  it("should format percentage with decimal places", () => {
    const result = TryFormat.percentage("123.456%").as({
      decimalPlaces: 2,
    });

    expect(result).toBe("123.46%");
  });

  it("should format percentage with sign", () => {
    const result = TryFormat.percentage("50%").as({
      showSign: true,
    });

    expect(result).toBe("+50%");
  });

  it("should return fallback for missing %", () => {
    const result = TryFormat.percentage("50").as({}, "INVALID");

    expect(result).toBe("INVALID");
  });

  it("should return fallback for non-string", () => {
    const result = TryFormat.percentage(50).as({}, "ERROR");

    expect(result).toBe("ERROR");
  });
});

describe("TryFormat.text", () => {
  it("should format text with uppercase", () => {
    const result = TryFormat.text("hello").as({
      transform: "uppercase",
    });

    expect(result).toBe("HELLO");
  });

  it("should format text with lowercase", () => {
    const result = TryFormat.text("HELLO").as({
      transform: "lowercase",
    });

    expect(result).toBe("hello");
  });

  it("should format text with capitalize", () => {
    const result = TryFormat.text("hello world").as({
      transform: "capitalize",
    });

    expect(result).toBe("Hello world");
  });

  it("should trim text", () => {
    const result = TryFormat.text("  hello  ").as({
      trim: true,
    });

    expect(result).toBe("hello");
  });

  it("should truncate text", () => {
    const result = TryFormat.text("This is a very long text").as({
      truncate: 10,
    });

    expect(result).toBe("This is a ...");
  });

  it("should combine trim and uppercase", () => {
    const result = TryFormat.text("  hello  ").as({
      trim: true,
      transform: "uppercase",
    });

    expect(result).toBe("HELLO");
  });

  it("should return fallback for non-string", () => {
    const result = TryFormat.text(123).as({}, "ERROR");

    expect(result).toBe("ERROR");
  });
});

