import { createAuth } from "@quick_notes/auth";
import { createDb } from "@quick_notes/db";

import { ENV } from "./env.server";

export const db = createDb(ENV);
export const auth = createAuth(ENV, db);
