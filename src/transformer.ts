import { resultChecker } from "../../modules/buildingBlocks/result";
import { NumberValue } from "./valueObjects/NumberValue";
import { TextValue } from "./valueObjects/TextValue";
import { PercentageValue } from "./valueObjects/PercentageValue";
import { NumberTransformerChain } from "./chains/NumberTransformerChain";
import { TextTransformerChain } from "./chains/TextTransformerChain";
import { PercentageTransformerChain } from "./chains/PercentageTransformerChain";

class Transformer {
  fromNumber(value: unknown): NumberTransformerChain {
    const voResult = NumberValue.create(value);
    
    if (resultChecker.isFailed(voResult)) {
      return new NumberTransformerChain(null, voResult.error);
    }
    
    return new NumberTransformerChain(voResult.data, null);
  }

  fromText(value: unknown): TextTransformerChain {
    const voResult = TextValue.create(value);
    
    if (resultChecker.isFailed(voResult)) {
      return new TextTransformerChain(null, voResult.error);
    }
    
    return new TextTransformerChain(voResult.data, null);
  }

  fromPercentage(value: unknown): PercentageTransformerChain {
    const voResult = PercentageValue.create(value);
    
    if (resultChecker.isFailed(voResult)) {
      return new PercentageTransformerChain(null, voResult.error);
    }
    
    return new PercentageTransformerChain(voResult.data, null);
  }
}

export const transformer = new Transformer();

