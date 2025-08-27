import type { $ZodCatchCtx } from "zod/v4/core";

export const defaultZodCatch = <T>(ctx: $ZodCatchCtx) => {
  const sourceName = import.meta.url.split("/").pop() ?? "unknown";
  const errors = ctx.error.issues.map((err) => {
    const path = err.path.length > 0 ? err.path.join("/") : "N/A";

    const expected =
      "expected" in err ? ` Expected: ${String(err.expected)}` : "";
    const received = "received" in err ? ` Received: ${String(err.input)}` : "";

    return `Path: ${path} Message: ${err.message} [${err.code}]${expected}${received}`;
  });

  console.groupCollapsed(
    `Error: Invalid API response for ${sourceName}:\n${errors.join("\n")}`,
  );
  console.warn(ctx);
  console.groupEnd();

  // Return the original input data to not break the application
  return ctx.value as T;
};
