import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "../../../services";
import Dashboard from "./dashboard";

export default async function DashboardPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    redirect("/login");
  }

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          Welcome, {session.user.name}
        </p>
      </div>
      <Dashboard session={session} />
    </div>
  );
}
