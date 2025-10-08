import { resultChecker } from "../../modules/buildingBlocks/result";
import { NumberFormatter, type NumberFormatOptions } from "./formatters/NumberFormatter";
import { TextFormatter, type TextFormatOptions } from "./formatters/TextFormatter";
import { PercentageFormatter, type PercentageFormatOptions } from "./formatters/PercentageFormatter";
import { NumberValue } from "./valueObjects/NumberValue";
import { TextValue } from "./valueObjects/TextValue";
import { PercentageValue } from "./valueObjects/PercentageValue";
import { NumberTransformerChain } from "./chains/NumberTransformerChain";
import { TextTransformerChain } from "./chains/TextTransformerChain";
import { PercentageTransformerChain } from "./chains/PercentageTransformerChain";

class NumberFormatBuilder {
  constructor(
    private vo: NumberValue | null,
    private error: string | null
  ) {}

  as(options: NumberFormatOptions = {}, fallback: string = "N/A"): string {
    if (this.error || !this.vo) {
      return fallback;
    }

    try {
      return NumberFormatter.format(this.vo.raw, options);
    } catch (error) {
      return fallback;
    }
  }
}

class TextFormatBuilder {
  constructor(
    private vo: TextValue | null,
    private error: string | null
  ) {}

  as(options: TextFormatOptions = {}, fallback: string = "N/A"): string {
    if (this.error || !this.vo) {
      return fallback;
    }

    try {
      return TextFormatter.format(this.vo.raw, options);
    } catch (error) {
      return fallback;
    }
  }
}

class PercentageFormatBuilder {
  constructor(
    private vo: PercentageValue | null,
    private error: string | null
  ) {}

  as(options: PercentageFormatOptions = {}, fallback: string = "N/A"): string {
    if (this.error || !this.vo) {
      return fallback;
    }

    try {
      return PercentageFormatter.format(this.vo.raw, options);
    } catch (error) {
      return fallback;
    }
  }
}

class TryFormatBuilder {
  number(input: unknown | NumberTransformerChain | NumberValue): NumberFormatBuilder {
    // Przypadek 1: NumberTransformerChain (z transformer)
    if (input instanceof NumberTransformerChain) {
      return new NumberFormatBuilder(input.getValue(), input.getError());
    }

    // Przypadek 2: NumberValue (bezpośrednio VO)
    if (input instanceof NumberValue) {
      return new NumberFormatBuilder(input, null);
    }

    // Przypadek 3: unknown
    const voResult = NumberValue.create(input);
    if (resultChecker.isFailed(voResult)) {
      return new NumberFormatBuilder(null, voResult.error);
    }
    return new NumberFormatBuilder(voResult.data, null);
  }

  text(input: unknown | TextTransformerChain | TextValue): TextFormatBuilder {
    // Przypadek 1: TextTransformerChain
    if (input instanceof TextTransformerChain) {
      return new TextFormatBuilder(input.getValue(), input.getError());
    }

    // Przypadek 2: TextValue
    if (input instanceof TextValue) {
      return new TextFormatBuilder(input, null);
    }

    // Przypadek 3: unknown
    const voResult = TextValue.create(input);
    if (resultChecker.isFailed(voResult)) {
      return new TextFormatBuilder(null, voResult.error);
    }
    return new TextFormatBuilder(voResult.data, null);
  }

  percentage(input: unknown | PercentageTransformerChain | PercentageValue): PercentageFormatBuilder {
    // Przypadek 1: PercentageTransformerChain
    if (input instanceof PercentageTransformerChain) {
      return new PercentageFormatBuilder(input.getValue(), input.getError());
    }

    // Przypadek 2: PercentageValue
    if (input instanceof PercentageValue) {
      return new PercentageFormatBuilder(input, null);
    }

    // Przypadek 3: unknown
    const voResult = PercentageValue.create(input);
    if (resultChecker.isFailed(voResult)) {
      return new PercentageFormatBuilder(null, voResult.error);
    }
    return new PercentageFormatBuilder(voResult.data, null);
  }
}

export const TryFormat = new TryFormatBuilder();

