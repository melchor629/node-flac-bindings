export type Global_Iterator<T> = globalThis.Iterator<T, undefined, T>;

export type EnumValues<T> = T[keyof T];
export type ReverseEnum<T extends { [k in keyof T]: number }> = { [k in EnumValues<T>]: keyof T };
export type PerhapsAsync<T> = Promise<T> | T;
