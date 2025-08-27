import { getPetById, GetPetByIdData, Options } from "@/client";
import { defaultDataConverter } from "@/converters/defaultConverter";
import { petConverter } from "@/converters/petConverter";
import { useQuery } from "@tanstack/react-query";

export const usePet = (petId = 0) => {
  const request: Options<GetPetByIdData, false> = { path: { petId } };

  return useQuery({
    queryKey: ["getPetById", request],
    queryFn: async () => {
      return getPetById(request);
    },
    select: (data) => {
      return petConverter(defaultDataConverter(data));
    },
    enabled: !!petId,
  });
};
