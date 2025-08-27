import { defineConfig } from "@hey-api/openapi-ts";

export default defineConfig({
  input:
    "https://raw.githubusercontent.com/swagger-api/swagger-petstore/master/src/main/resources/openapi.yaml",
  output: {
    format: "prettier",
    lint: "eslint",
    clean: true,
    path: "./src/client",
  },
  parser: {
    transforms: {
      enums: "root",
    },
  },
  plugins: [
    {
      name: "@hey-api/client-next",
      // Path relative to the project root
      runtimeConfigPath: "./src/lib/clients/petClientConfig",
      throwOnError: false,
    },
    {
      name: "@hey-api/typescript",
      enums: {
        enabled: true,
        mode: "javascript",
      },
    },
    {
      name: "@hey-api/sdk",
      validator: {
        request: "zod",
      },
    },
  ],
});
