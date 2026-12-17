import type { Session } from "@quick_notes/auth";
import type { Database } from "@quick_notes/db";

export type Context = {
  session: Session | null;
  db: Database;
};
