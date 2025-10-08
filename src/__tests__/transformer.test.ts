import { transformer } from "../transformer";
import { TryFormat } from "../TryFormat";

describe("transformer chainig", () => {
  describe("fromText().toNumber()", () => {
    it("should chain text to number successfully", () => {
      const result = TryFormat.number(
        transformer.fromText("123").toNumber()
      ).as({ decimalPlaces: 2 });

      expect(result).toBe("123.00");
    });

    it("should handle invalid text with fallback", () => {
      const result = TryFormat.number(
        transformer.fromText("abc").toNumber()
      ).as({ decimalPlaces: 2 }, "ERROR");

      expect(result).toBe("ERROR");
    });

    it("should format parsed number with options", () => {
      const result = TryFormat.number(
        transformer.fromText("1234.567").toNumber()
      ).as({
        thousandsSeparator: " ",
        decimalPlaces: 2,
      });

      expect(result).toBe("1 234.57");
    });
  });

  describe("fromPercentage().toNumber()", () => {
    it("should chain percentage to number successfully", () => {
      const result = TryFormat.number(
        transformer.fromPercentage("50%").toNumber()
      ).as({ decimalPlaces: 2 });

      expect(result).toBe("50.00");
    });

    it("should handle invalid percentage with fallback", () => {
      const result = TryFormat.number(
        transformer.fromPercentage("50").toNumber()
      ).as({}, "INVALID");

      expect(result).toBe("INVALID");
    });

    it("should format percentage as number with separator", () => {
      const result = TryFormat.number(
        transformer.fromPercentage("1234%").toNumber()
      ).as({ thousandsSeparator: " " });

      expect(result).toBe("1 234");
    });
  });

  describe("fromNumber().toPercentage()", () => {
    it("should chain number to percentage successfully", () => {
      const result = TryFormat.percentage(
        transformer.fromNumber(50).toPercentage()
      ).as({ decimalPlaces: 0 });

      expect(result).toBe("50%");
    });

    it("should handle invalid number with fallback", () => {
      const result = TryFormat.percentage(
        transformer.fromNumber("invalid").toPercentage()
      ).as({}, "ERROR");

      expect(result).toBe("ERROR");
    });
  });

  describe("fromNumber().toText()", () => {
    it("should chain number to text successfully", () => {
      const result = TryFormat.text(
        transformer.fromNumber(123).toText()
      ).as({ transform: "uppercase" });

      expect(result).toBe("123");
    });
  });

  describe("long chains", () => {
    it("should handle Percentage → Number → Percentage → Number", () => {
      const result = TryFormat.number(
        transformer
          .fromPercentage("123%")
          .toNumber()
          .toPercentage()
          .toNumber()
      ).as({ decimalPlaces: 2 });

      expect(result).toBe("123.00");
    });

    it("should propagate error through long chain", () => {
      const result = TryFormat.number(
        transformer
          .fromText("invalid")
          .toNumber()
          .toPercentage()
          .toNumber()
      ).as({ decimalPlaces: 2 }, "CHAIN_ERROR");

      expect(result).toBe("CHAIN_ERROR");
    });

    it("should handle complex chain with formatting", () => {
      const result = TryFormat.number(
        transformer
          .fromPercentage("1234.567%")
          .toNumber()
          .toPercentage()
          .toNumber()
      ).as({
        thousandsSeparator: ",",
        decimalPlaces: 2,
      });

      expect(result).toBe("1,234.57");
    });
  });

  describe("error propagation", () => {
    it("should propagate error from first step", () => {
      const result = TryFormat.number(
        transformer.fromText("abc").toNumber()
      ).as({}, "FALLBACK");

      expect(result).toBe("FALLBACK");
    });

    it("should propagate error from middle of chain", () => {
      const result = TryFormat.percentage(
        transformer
          .fromNumber(NaN)
          .toPercentage()
      ).as({}, "FALLBACK");

      expect(result).toBe("FALLBACK");
    });

    it("should not break chain on error", () => {
      // Chain powinien działać nawet z błędem
      const chain = transformer
        .fromText("invalid")
        .toNumber()
        .toPercentage();

      const result = TryFormat.percentage(chain).as({}, "ERROR");
      expect(result).toBe("ERROR");
    });
  });
});

