# Understanding `any`, `unknown`, and `never` in TypeScript’s Type Hierarchy

## Introduction
TypeScript organizes types into a strict hierarchy to ensure runtime safety. At the extremes of this hierarchy sit `any`, `unknown`, and `never` three special types that control how flexible or restrictive your code is.

## Detailed Explanation & Examples
At the **top** of the type hierarchy are `any` and `unknown`, meaning every type is assignable to them. However, they behave very differently:

* **`any`** completely disables type checking. You can access any property or call any method on it without compiler errors, which risks runtime crashes.
* **`unknown`** is the type-safe counterpart to `any`. It accepts any value, but TypeScript forbids operations on it until you narrow its type.

```typescript
let looseValue: any = "Hello";
looseValue.toFixed(2); // Compiles, but crashes at runtime!

let safeValue: unknown = "Hello";
// safeValue.toUpperCase(); // Error: 'safeValue' is of type 'unknown'

if (typeof safeValue === "string") {
  console.log(safeValue.toUpperCase()); // Safe to use after narrowing
}
```

At the bottom of the hierarchy is `never`, which represents values that never occur, such as functions that always throw an error or exhaustive switch case checks.

```typescript
function throwError(message: string): never {
  throw new Error(message);
}
```

## Why is `unknown` always preferred over `any`?

Using `unknown` forces you to validate data (such as API responses or user inputs) before using it, preserving TypeScript’s compile-time protection.

## Conclusion
Avoiding `any` in favor of `unknown` keeps your codebase resilient against unexpected runtime bugs, while never helps enforce exhaustive logic across edge cases.
