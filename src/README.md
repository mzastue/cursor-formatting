# 🎨 System Formatowania Wartości

System do formatowania liczb, tekstu i wartości procentowych z wykorzystaniem wzorca Value Object i chainowania transformacji.

## 📦 Struktura

```
shared/formatting/
├── index.ts                    # Główny eksport
├── formatter.ts                # Entry point z fromX() metodami
├── examples.ts                 # Przykłady użycia
│
├── valueObjects/
│   ├── NumberValue.ts          # VO dla liczb
│   ├── TextValue.ts            # VO dla tekstu
│   └── PercentageValue.ts      # VO dla procentów (musi kończyć się "%")
│
├── transformers/
│   ├── NumberTransformer.ts    # Transformacje z liczby (toText, toPercentage)
│   ├── TextTransformer.ts      # Transformacje z tekstu (toNumber)
│   └── PercentageTransformer.ts # Transformacje z procentu (toNumber)
│
└── formatters/
    ├── NumberFormatter.ts      # Formatowanie liczb (separatory, miejsca dziesiętne)
    ├── TextFormatter.ts        # Formatowanie tekstu (uppercase, trim, truncate)
    └── PercentageFormatter.ts  # Formatowanie procentów (miejsca dziesiętne, znak)
```

## 🚀 Podstawowe użycie

```typescript
import { formatter } from "shared/formatting";
import { resultChecker } from "modules/buildingBlocks/result";

// Formatowanie liczby
const result = formatter.fromNumber(1234.567);

if (resultChecker.isOk(result)) {
  const formatted = result.data.formatAs({
    decimalPlaces: 2,
    thousandsSeparator: " ",
    decimalSeparator: ","
  });
  console.log(formatted); // "1 234,57"
}
```

## 🔗 Chainowanie transformacji

System pozwala na naturalne chainowanie transformacji między typami:

```typescript
// Number → Percentage
formatter.fromNumber(50)
  .data.toPercentage()
  .formatAs({ decimalPlaces: 0 }); // "50%"

// Percentage → Number → Formatted
formatter.fromPercentage("123.456%")
  .data.toNumber()
  .formatAs({ 
    thousandsSeparator: " ",
    decimalPlaces: 2 
  }); // "123,46"

// Text → Number → Percentage
formatter.fromText("50")
  .data.toNumber()
  .toPercentage()
  .formatAs(); // "50%"
```

## 🎯 Entry Points

### `formatter.fromNumber(value)`
Przyjmuje: `unknown` (waliduje czy to `number`)  
Zwraca: `Result<NumberTransformer, string>`

```typescript
const result = formatter.fromNumber(1234.56);
if (resultChecker.isOk(result)) {
  // result.data to NumberTransformer
}
```

### `formatter.fromText(value)`
Przyjmuje: `unknown` (waliduje czy to `string`)  
Zwraca: `Result<TextTransformer, string>`

### `formatter.fromPercentage(value)`
Przyjmuje: `unknown` (waliduje czy to `string` kończący się `"%"`)  
Zwraca: `Result<PercentageTransformer, string>`

```typescript
const result = formatter.fromPercentage("50%"); // ✅ OK
const invalid = formatter.fromPercentage("50");  // ❌ Error
```

## 🔄 Dostępne transformacje

### NumberTransformer
- `toText()` → `TextTransformer`
- `toPercentage()` → `PercentageTransformer`
- `formatAs(options, fallback?)` → `string`
- `value` → `NumberValue`

### TextTransformer
- `toNumber()` → `NumberTransformer`
- `formatAs(options, fallback?)` → `string`
- `value` → `TextValue`

### PercentageTransformer
- `toNumber()` → `NumberTransformer`
- `formatAs(options, fallback?)` → `string`
- `value` → `PercentageValue`

## ⚙️ Opcje formatowania

### NumberFormatOptions
```typescript
{
  decimalPlaces?: number;              // Liczba miejsc po przecinku
  thousandsSeparator?: "" | " " | "," | ".";  // Separator tysięcy
  decimalSeparator?: "." | ",";        // Separator dziesiętny
}
```

**Przykłady:**
```typescript
formatter.fromNumber(1234567.89).data.formatAs({
  decimalPlaces: 2,
  thousandsSeparator: " ",
  decimalSeparator: ","
}); // "1 234 567,89"

formatter.fromNumber(1234.5).data.formatAs({
  decimalPlaces: 0,
  thousandsSeparator: ","
}); // "1,235"
```

### TextFormatOptions
```typescript
{
  transform?: "uppercase" | "lowercase" | "capitalize";
  trim?: boolean;
  truncate?: number;
}
```

**Przykłady:**
```typescript
formatter.fromText("  hello world  ").data.formatAs({
  trim: true,
  transform: "uppercase"
}); // "HELLO WORLD"

formatter.fromText("Long text here").data.formatAs({
  truncate: 8
}); // "Long tex..."
```

### PercentageFormatOptions
```typescript
{
  decimalPlaces?: number;
  showSign?: boolean;  // Pokazuje "+" dla dodatnich
}
```

**Przykłady:**
```typescript
formatter.fromPercentage("123.456%").data.formatAs({
  decimalPlaces: 1
}); // "123.5%"

formatter.fromPercentage("50%").data.formatAs({
  showSign: true
}); // "+50%"
```

## 🛡️ Obsługa błędów

System używa monady `Result` z `buildingBlocks`:

```typescript
const result = formatter.fromPercentage(userInput);

if (resultChecker.isOk(result)) {
  // Sukces
  const formatted = result.data.formatAs();
} else {
  // Błąd
  console.error(result.error);
}
```

### Fallback w formatAs

```typescript
const formatted = formatter
  .fromNumber(value)
  .data.formatAs(
    { decimalPlaces: 2 },
    "N/A"  // fallback jeśli formatowanie się nie uda
  );
```

## 💡 Value Objects

Value Objects są wewnętrzne - użytkownik nie tworzy ich ręcznie. Formatter robi to automatycznie.

### Dostęp do surowej wartości

```typescript
const result = formatter.fromNumber(123.45);

if (resultChecker.isOk(result)) {
  const vo = result.data.value;
  console.log(vo.raw); // 123.45 (raw number)
}

const percentResult = formatter.fromPercentage("50%");
if (resultChecker.isOk(percentResult)) {
  const vo = percentResult.data.value;
  console.log(vo.raw);           // "50%"
  console.log(vo.numericValue);  // 50
}
```

## 🏗️ Architektura

### Separacja odpowiedzialności

1. **Value Objects** - proste kontenery danych
   - Nie mają walidacji
   - Tylko przechowują wartość i udostępniają getter `raw`
   - Zawsze są w valid state (bo tworzone po walidacji)

2. **Formatter** - warstwa walidacji
   - Waliduje input użytkownika
   - Zwraca `Result<Transformer, error>`
   - To jedyne miejsce gdzie może wystąpić błąd

3. **Transformers** - transformacje między typami
   - Operują na validated VO
   - Transformacje zawsze się udają (bo VO są valid)
   - Zwracają inne Transformery (chainowanie)

4. **Formatters** - formatowanie wizualne
   - Przyjmują raw wartość z VO
   - Aplikują opcje formatowania
   - Zwracają sformatowany string

## 🎓 Przykłady z życia

### Formatowanie ceny z backendu
```typescript
const displayPrice = (price: number) => {
  const result = formatter.fromNumber(price);
  
  if (resultChecker.isOk(result)) {
    return result.data.formatAs({
      decimalPlaces: 2,
      thousandsSeparator: " ",
      decimalSeparator: ","
    });
  }
  
  return "N/A";
};

displayPrice(1234.56); // "1 234,56"
```

### Wyświetlanie procentu jako liczby
```typescript
const percentageAsNumber = (percent: string) => {
  const result = formatter.fromPercentage(percent);
  
  if (resultChecker.isOk(result)) {
    return result.data.toNumber().formatAs({
      thousandsSeparator: " "
    });
  }
  
  return "0";
};

percentageAsNumber("1234.56%"); // "1 234.56"
```

### Parsowanie input użytkownika
```typescript
const parseUserInput = (input: string) => {
  const result = formatter.fromText(input);
  
  if (resultChecker.isOk(result)) {
    const formatted = result.data
      .toNumber()
      .formatAs({ decimalPlaces: 2 }, "Invalid");
    
    return formatted;
  }
  
  return "Invalid";
};

parseUserInput("1234.567"); // "1234.57"
parseUserInput("abc");      // "Invalid"
```

## 🎯 Kiedy używać?

✅ **Używaj gdy:**
- Formatujesz liczby do wyświetlenia (ceny, ilości)
- Konwertujesz między typami (number ↔ text ↔ percentage)
- Potrzebujesz spójnego formatowania w całej aplikacji
- Chcesz type-safe transformacji

❌ **Nie używaj gdy:**
- Robisz obliczenia matematyczne (używaj zwykłych liczb)
- Walidacja biznesowa (to jest tylko formatowanie)
- Potrzebujesz waluty (Currency nie jest zaimplementowane)

## 📝 Notatki

- **Percentage Value** akceptuje wartości od `-Infinity` do `+Infinity`
- **Transformacje są zawsze bezpieczne** - po pierwszej walidacji nie ma błędów
- **formatAs() kończy łańcuch** - zwraca `string`, nie można dalej chainować
- **.value zwraca VO** - do dostępu do surowej wartości używaj `.value.raw`

## 🔮 Przyszłe rozszerzenia

Możliwe do dodania w przyszłości:
- `CurrencyValue` i `CurrencyTransformer`
- `DateValue` i formatowanie dat
- Więcej opcji formatowania (padding, prefix/suffix)
- Lokalizacja (i18n)

