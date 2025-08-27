import { Pet } from "@/client";
import { SchemaType } from "@/types/ZodUtils";
import { z } from "zod";

export const petSchema = z.object({
  id: z.optional(z.number()),
  name: z.string(),
  photoUrls: z.array(z.string()),
} satisfies SchemaType<Pet>);

export type PetSchema = z.infer<typeof petSchema>;
