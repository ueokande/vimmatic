export type PropertyType = string | number | boolean;
export type PropertyTypeName = "string" | "number" | "boolean";

export const Property = Symbol("Property");

export interface Property {
  name(): string;

  description(): string;

  type(): PropertyTypeName;

  defaultValue(): PropertyType;

  validate(value: PropertyType): void;
}
