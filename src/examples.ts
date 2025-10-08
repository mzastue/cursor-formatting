/**
 * Przykłady użycia systemu formatowania
 * 
 * Ten plik pokazuje jak używać transformer i TryFormat w różnych scenariuszach.
 * Można go użyć jako referencji lub usunąć w produkcji.
 */

import { transformer, TryFormat } from "./index";
import { resultChecker } from "../../modules/buildingBlocks/result";

// ============================================================================
// Przykład 1: Proste formatowanie liczby
// ============================================================================
export const example1_NumberFormatting = () => {
  // TryFormat przyjmuje unknown i sam próbuje stworzyć VO
  const formatted = TryFormat.number(1234.567).as({
    thousandsSeparator: " ",
    decimalSeparator: ",",
    decimalPlaces: 2,
  }, "N/A");

  console.log(formatted); // "1 234,57"
};

// ============================================================================
// Przykład 2: Formatowanie percentage
// ============================================================================
export const example2_PercentageFormatting = () => {
  const formatted = TryFormat.percentage("50%").as({ 
    decimalPlaces: 0 
  }, "N/A");
  
  console.log(formatted); // "50%"
};

// ============================================================================
// Przykład 3: Formatowanie z user input (może być invalid)
// ============================================================================
export const example3_UserInputFormatting = () => {
  const userInput = "1234.567"; // może być cokolwiek
  
  const formatted = TryFormat.number(userInput).as({
    thousandsSeparator: ",",
    decimalPlaces: 2
  }, "N/A");
  
  console.log(formatted); // "N/A" bo userInput to string, nie number
};

// ============================================================================
// Przykład 4: Transformacje z transformer (dla złożonych przypadków)
// ============================================================================
export const example4_WithTransformer = () => {
  // Jeśli potrzebujesz transformacji, użyj transformer
  const percentResult = transformer.fromPercentage("123.456%");
  
  if (resultChecker.isOk(percentResult)) {
    const numResult = percentResult.data.toNumber();
    
    if (resultChecker.isOk(numResult)) {
      // Potem możesz użyć TryFormat na wyniku
      const formatted = TryFormat.number(numResult.data.value.raw).as({
        thousandsSeparator: " ",
        decimalPlaces: 2
      }, "N/A");
      
      console.log(formatted); // "123,46"
    }
  }
};

// ============================================================================
// Przykład 5: Łańcuch transformacji
// ============================================================================
export const example5_ChainTransformations = () => {
  const result = formatter.fromPercentage("50%");

  if (resultChecker.isOk(result)) {
    // Percentage → Number → Percentage → Number
    const finalValue = result.data
      .toNumber()
      .toPercentage()
      .toNumber()
      .formatAs({ decimalPlaces: 2 });
    console.log(finalValue); // "50.00"
  }
};

// ============================================================================
// Przykład 6: Obsługa błędów z fallbackiem
// ============================================================================
export const example6_ErrorHandlingWithFallback = () => {
  const invalidResult = formatter.fromPercentage("invalid");

  if (resultChecker.isFailed(invalidResult)) {
    console.log("Błąd walidacji:", invalidResult.error);
    // "Percentage value must end with '%'"
  }

  const validResult = formatter.fromNumber(1234);
  if (resultChecker.isOk(validResult)) {
    const formatted = validResult.data.formatAs(
      { thousandsSeparator: " " },
      "N/A" // fallback
    );
    console.log(formatted); // "1 234" lub "N/A" jeśli błąd
  }
};

// ============================================================================
// Przykład 7: Formatowanie tekstu
// ============================================================================
export const example7_TextFormatting = () => {
  const result = formatter.fromText("  hello world  ");

  if (resultChecker.isOk(result)) {
    const formatted = result.data.formatAs({
      trim: true,
      transform: "uppercase",
    });
    console.log(formatted); // "HELLO WORLD"
  }
};

// ============================================================================
// Przykład 8: Dostęp do surowej wartości
// ============================================================================
export const example8_RawValue = () => {
  const result = formatter.fromNumber(123.456);

  if (resultChecker.isOk(result)) {
    // Dostęp do Value Object
    const vo = result.data.value;
    console.log(vo.raw); // 123.456 (raw number)

    // Lub bezpośrednio z transformacji
    const percentageVo = result.data.toPercentage().value;
    console.log(percentageVo.raw); // "123.456%"
    console.log(percentageVo.numericValue); // 123.456
  }
};

// ============================================================================
// Przykład 9: Użycie w komponencie React (pseudokod)
// ============================================================================
export const example9_ReactComponent = (priceFromBackend: number) => {
  const result = formatter.fromNumber(priceFromBackend);

  if (resultChecker.isOk(result)) {
    return result.data.formatAs({
      decimalPlaces: 2,
      thousandsSeparator: " ",
      decimalSeparator: ",",
    });
  }

  return "N/A";
};

