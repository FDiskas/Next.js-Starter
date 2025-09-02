import React from "react";

import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";
import { GetServerSidePropsContext } from "next";
import { getPetById, GetPetByIdData, Options } from "@/client";
import { usePet } from "@/hooks/usePet";
import { PetSchema } from "@/schemas/petSchema";
import { dehydrate, QueryClient } from "@tanstack/react-query";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function Home() {
  const [clientData, setClientData] = React.useState<PetSchema>();
  const { data, refetch, isLoading, isFetching } = usePet(1);

  const handleClick = React.useCallback(async () => {
    const { data } = await refetch();
    setClientData(data);
  }, []);
  return (
    <div
      className={`${geistSans.className} ${geistMono.className} font-sans p-20`}
    >
      <main className="flex flex-col gap-10 items-center sm:items-start">
        <Image
          src="/next.svg"
          alt="Next.js logo"
          width={180}
          height={38}
          priority
        />
        <p>
          On left side - the data should be dehydrated and displayed instantly -
          but currently not possible, because response consist of something that
          can't be serialized
        </p>
        <ol className="font-mono list-inside list-decimal text-sm/6 text-center sm:text-left">
          <li className="mb-2 tracking-[-.01em]">
            Get started by editing <code className="code">pages/index.tsx</code>
          </li>
          <li className="mb-2 tracking-[-.01em]">
            Uncomment line:{" "}
            <code className="code">// state: dehydrate(queryClient)</code>
          </li>
          <li className="tracking-[-.01em]">
            Click on button{" "}
            <button
              onClick={handleClick}
              className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800"
            >
              {isFetching ? "Loading..." : "Load data from api"}
            </button>
          </li>
        </ol>
        <div className="grid grid-cols-2 grid-rows-2 gap-10 w-full">
          <div>
            <h3>Server Side response</h3>
            <pre className="code">{JSON.stringify(data, null, 2)}</pre>
          </div>
          <div>
            <h3>Client side response</h3>
            <pre className="code">{JSON.stringify(clientData, null, 2)}</pre>
          </div>
        </div>
      </main>
    </div>
  );
}

export async function getServerSideProps(context: GetServerSidePropsContext) {
  const request: Options<GetPetByIdData, false> = { path: { petId: 1 } };
  const queryClient = new QueryClient({
    defaultOptions: {
      hydrate: {
        deserializeData: JSON.parse,
      },
      dehydrate: {
        serializeData: JSON.stringify,
      },
    }}
  );

  await queryClient.prefetchQuery({
    queryKey: ["getPetById", request],
    queryFn: () => getPetById(request),
  });

  return {
    props: {
      state: dehydrate(queryClient),
    },
  };
}
