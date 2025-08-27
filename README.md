# Next.js Starter Project

## Stack

- **Next.js** – React framework for server-side rendering and static site generation
- **TypeScript** – Type safety
- **@hey-api/openapi-ts** – SDK generation from OpenAPI spec
- **React Query** – Data fetching and caching on the client
- **Zod** – Runtime schema validation

## Dehydration Issue

Dehydration (serializing React Query cache from server to client) is not working in this project. This is likely due to the use of generated SDK types and Zod schemas, which may include non-serializable values (such as functions, class instances, or symbols) in the query data or error objects. React Query's dehydration/rehydration process requires all cached data to be fully serializable (i.e., can be safely passed through `JSON.stringify`).

If your API responses or error objects contain non-serializable values, hydration will fail or result in data loss. To fix this, ensure that all data returned from queries and mutations is plain JSON-serializable data (objects, arrays, strings, numbers, booleans, null).

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.
