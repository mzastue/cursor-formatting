import { resultChecker } from "../../../modules/buildingBlocks/result";
import { PercentageValue } from "../valueObjects/PercentageValue";
import { NumberValue } from "../valueObjects/NumberValue";

export class PercentageTransformerChain {
  constructor(
    private vo: PercentageValue | null,
    private error: string | null
  ) {}

  toNumber(): import("./NumberTransformerChain").NumberTransformerChain {
    const { NumberTransformerChain } = require("./NumberTransformerChain");
    
    if (this.error) {
      return new NumberTransformerChain(null, this.error);
    }

    if (!this.vo) {
      return new NumberTransformerChain(null, "No value available");
    }

    const numberResult = NumberValue.create(this.vo.numericValue);
    
    if (resultChecker.isFailed(numberResult)) {
      return new NumberTransformerChain(null, numberResult.error);
    }

    return new NumberTransformerChain(numberResult.data, null);
  }

  getValue(): PercentageValue | null {
    return this.vo;
  }

  getError(): string | null {
    return this.error;
  }
}

