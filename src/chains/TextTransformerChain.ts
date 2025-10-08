import { resultChecker } from "../../../modules/buildingBlocks/result";
import { TextValue } from "../valueObjects/TextValue";
import { NumberValue } from "../valueObjects/NumberValue";

export class TextTransformerChain {
  constructor(
    private vo: TextValue | null,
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

    const parsed = parseFloat(this.vo.raw);
    const numberResult = NumberValue.create(parsed);
    
    if (resultChecker.isFailed(numberResult)) {
      return new NumberTransformerChain(null, numberResult.error);
    }

    return new NumberTransformerChain(numberResult.data, null);
  }

  getValue(): TextValue | null {
    return this.vo;
  }

  getError(): string | null {
    return this.error;
  }
}

