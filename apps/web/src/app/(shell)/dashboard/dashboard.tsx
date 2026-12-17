"use client";

import { useQuery } from "@tanstack/react-query";

import { authClient } from "@/lib/auth-client";
import { useTRPC } from "@/utils/trpc";

export default function Dashboard({ session }: { session: typeof authClient.$Infer.Session }) {
  const trpc = useTRPC();
  const privateData = useQuery(trpc.privateData.queryOptions());

  return (
    <section className="border p-4">
      <h2 className="text-sm font-medium">Private Data</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        {privateData.data?.message ?? "Loading..."}
      </p>
    </section>
  );
}
