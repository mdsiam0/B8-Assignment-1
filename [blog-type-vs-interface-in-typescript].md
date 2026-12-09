# Type Aliases vs. Interfaces in TypeScript: What’s the Difference?

## Introduction
`Type` aliases and `interfaces` are used to define custom types in TypeScript. While they share many similarities, they differ in features such as declaration merging, type composition, and supported use cases.

## Detailed Explanation & Examples
An `interface` is primarily designed to describe the shape of an object or class. Its standout feature is declaration merging if you define the same interface twice, TypeScript automatically combines them.

```typescript
interface User {
  id: number;
  name: string;
}

// Declaration merging adds 'email' to User
interface User {
  email: string;
}

const developer: User = { id: 1, name: "Siam", email: "Siam@dev.io" };
```
On the other hand, a `type` alias is more versatile. It can represent objects, primitives, unions, tuples, and intersections, though it cannot be reopened once declared.

```typescript
type ID = string | number;
type Coordinates = [number, number];

type Admin = User & {
  role: "admin" | "moderator";
};
```
## When to choose which?

Use `interface` when defining object shapes, class contracts, or public APIs where consumers might need to extend your types via declaration merging.

Use `type` when you need union types (|), tuples, mapped types, or complex type transformations.

## Conclusion
Both tools are essential in TypeScript. Default to interface for standard object models and reach for type whenever you need unions, primitives, or advanced type compositions.
