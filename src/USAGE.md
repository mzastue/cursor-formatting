# 🚀 Jak używać systemu formatowania (Railway-style)

## 📦 Import

```typescript
import { TryFormat, transformer } from "shared/formatting";
```

## 🎯 Podstawowe użycie

### 1. Proste formatowanie liczby

```typescript
// TryFormat przyjmuje unknown i sam waliduje
const formatted = TryFormat.number(1234.567).as({
  thousandsSeparator: " ",
  decimalSeparator: ",",
  decimalPlaces: 2
}, "N/A");

console.log(formatted); // "1 234,57"
```

### 1b. Z chainowaniem - Text → Number

```typescript
// Direct chain bez sprawdzania Result!
const formatted = TryFormat.number(
  transformer.fromText("123").toNumber()
).as({ decimalPlaces: 2 }, "N/A");

console.log(formatted); // "123.00"
```

### 2. Chainowanie - Percentage → Number

```typescript
// Railway-style - błędy propagują automatycznie!
const formatted = TryFormat.number(
  transformer.fromPercentage("50%").toNumber()
).as({ decimalPlaces: 2 }, "N/A");

console.log(formatted); // "50.00"
```

### 3. Długie chainowanie (w nieskończoność!)

```typescript
// Chain się nie przerywa, error propaguje
const formatted = TryFormat.number(
  transformer.fromPercentage("123%")
    .toNumber()
    .toPercentage()
    .toNumber()
).as({ thousandsSeparator: " " }, "N/A");

console.log(formatted); // "123"
```

### 4. Error propagation

```typescript
// Jeśli gdziekolwiek w chainie jest błąd → fallback
const formatted = TryFormat.number(
  transformer.fromText("invalid")  // ❌ błąd tutaj
    .toNumber()                    // propaguje błąd
    .toPercentage()                // propaguje błąd
).as({ decimalPlaces: 2 }, "N/A");

console.log(formatted); // "N/A"
```

## 🛡️ Obsługa błędów z fallbackiem

```typescript
// Jeśli walidacja się nie uda, zwróci fallback
const formatted = TryFormat.number("invalid").as({
  thousandsSeparator: " "
}, "N/A");

console.log(formatted); // "N/A" (bo "invalid" to nie number)

// Z percentage
const formatted2 = TryFormat.percentage("50").as({}, "N/A");
console.log(formatted2); // "N/A" (brak "%")

// Sukces
const formatted3 = TryFormat.percentage("50%").as({}, "N/A");
console.log(formatted3); // "50%"
```

## 📝 W komponencie React

```typescript
const PriceDisplay = ({ price }: { price: number }) => {
  const formatted = TryFormat.number(price).as({
    decimalPlaces: 2,
    thousandsSeparator: " ",
    decimalSeparator: ","
  }, "—");
  
  return <span>{formatted}</span>;
};

// Z dynamicznym inputem
const UserInputDisplay = ({ input }: { input: unknown }) => {
  const formatted = TryFormat.number(input).as({
    thousandsSeparator: ","
  }, "Invalid");
  
  return <span>{formatted}</span>;
};
```

## 🎨 Opcje formatowania

### NumberFormatOptions
```typescript
{
  decimalPlaces?: number;              // liczba miejsc po przecinku
  thousandsSeparator?: "" | " " | "," | ".";  // separator tysięcy
  decimalSeparator?: "." | ",";        // separator dziesiętny
}
```

### TextFormatOptions
```typescript
{
  transform?: "uppercase" | "lowercase" | "capitalize";
  trim?: boolean;
  truncate?: number;
}
```

### PercentageFormatOptions
```typescript
{
  decimalPlaces?: number;
  showSign?: boolean;  // pokazuje "+" dla dodatnich
}
```

## 💡 Kiedy używać?

### ✅ Używaj TryFormat gdy:
- Formatujesz wartości do wyświetlenia (ceny, ilości, tekst)
- Wartość może być invalid (user input, dane z API)
- Potrzebujesz graceful degradation (fallback)
- Chcesz prostego API bez Result

### ✅ Używaj transformer gdy:
- Potrzebujesz złożonych transformacji między typami
- Chcesz kontrolować flow z Result
- Robisz walidację biznesową

### ❌ Nie używaj gdy:
- Robisz obliczenia matematyczne (używaj zwykłych liczb)

## 🏗️ Architektura

1. **TryFormat** - proste formatowanie z fallbackiem, zwraca `string`
   - Przyjmuje `unknown`
   - Tworzy Value Object (walidacja)
   - Formatuje lub zwraca fallback
   
2. **transformer** - zaawansowane transformacje, zwraca `Result`
   - Dla złożonych przypadków
   - Chainowanie transformacji między typami

