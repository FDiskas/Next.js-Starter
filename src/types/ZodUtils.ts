export type SchemaType<E> = {
  [k in keyof E]?: unknown;
};
