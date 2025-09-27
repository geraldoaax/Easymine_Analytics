export type ExtracKeysOfType<T, U> = {
  [K in keyof T]: T[K] extends U ? K : never
}[keyof T];

export type KeysOfString<T extends Record<string, unknown>> = ExtracKeysOfType<T, string>;

export type KeysOfNumber<T extends Record<string, unknown>> = ExtracKeysOfType<T, number>;

