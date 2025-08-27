import { defaultZodCatch } from "@/lib/defaultZodCatch";
import { petSchema } from "@/schemas/petSchema";

export const petConverter = <T>(data: T) => {
  return petSchema.catch(defaultZodCatch).parse(data);
};
