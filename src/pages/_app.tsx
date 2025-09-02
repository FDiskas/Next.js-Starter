import React from "react";
import "@/styles/globals.css";
import type { AppProps } from "next/app";
import {
  HydrationBoundary,
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import { client } from "@/client/client.gen";

export default function App({ Component, pageProps }: AppProps) {
  const [queryClient] = React.useState(() => new QueryClient({defaultOptions: {
      // ...
      hydrate: {
        deserializeData: JSON.parse,
      },
      dehydrate: {
        serializeData: JSON.stringify,
      },
    },}));

  if (typeof window !== "undefined") {
    client.setConfig({
      baseUrl: "/api",
    });
  }

  return (
    <QueryClientProvider client={queryClient}>
      <HydrationBoundary state={pageProps.state}>
        <Component {...pageProps} />
      </HydrationBoundary>
    </QueryClientProvider>
  );
}
