import { resultChecker } from "../../../modules/buildingBlocks/result";
import { NumberValue } from "../valueObjects/NumberValue";
import { TextValue } from "../valueObjects/TextValue";
import { PercentageValue } from "../valueObjects/PercentageValue";

export class NumberTransformerChain {
  constructor(
    private vo: NumberValue | null,
    private error: string | null
  ) {}

  toText(): import("./TextTransformerChain").TextTransformerChain {
    const { TextTransformerChain } = require("./TextTransformerChain");
    
    if (this.error) {
      return new TextTransformerChain(null, this.error);
    }

    if (!this.vo) {
      return new TextTransformerChain(null, "No value available");
    }

    const textResult = TextValue.create(this.vo.raw.toString());
    
    if (resultChecker.isFailed(textResult)) {
      return new TextTransformerChain(null, textResult.error);
    }

    return new TextTransformerChain(textResult.data, null);
  }

  toPercentage(): import("./PercentageTransformerChain").PercentageTransformerChain {
    const { PercentageTransformerChain } = require("./PercentageTransformerChain");
    
    if (this.error) {
      return new PercentageTransformerChain(null, this.error);
    }

    if (!this.vo) {
      return new PercentageTransformerChain(null, "No value available");
    }

    const percentResult = PercentageValue.create(`${this.vo.raw}%`);
    
    if (resultChecker.isFailed(percentResult)) {
      return new PercentageTransformerChain(null, percentResult.error);
    }

    return new PercentageTransformerChain(percentResult.data, null);
  }

  getValue(): NumberValue | null {
    return this.vo;
  }

  getError(): string | null {
    return this.error;
  }
}

