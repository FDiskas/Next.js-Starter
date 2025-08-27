import { CreateClientConfig } from "@/client/client";

export const createClientConfig: CreateClientConfig = (config) => {
  return {
    ...config,
    headers: {
      "x-foo": "from client config",
    },
    querySerializer: {
      array: {
        explode: true,
        style: "form",
      },
      object: {
        explode: true,
        style: "form",
      },
    },
  };
};
