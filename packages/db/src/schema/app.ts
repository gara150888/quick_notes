import { defineRelationsPart } from "drizzle-orm";
import { index, integer, pgTable, text, timestamp } from "drizzle-orm/pg-core";

import { user } from "./auth";

export const book = pgTable(
  "book",
  {
    id: text("id")
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    title: text("title").notNull(),
    description: text("description"),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at")
      .$onUpdate(() => /* @__PURE__ */ new Date())
      .notNull(),
  },
  (table) => [index("book_userId_idx").on(table.userId)],
);

export const chapter = pgTable(
  "chapter",
  {
    id: text("id")
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    title: text("title").notNull(),
    position: integer("position").notNull(),
    bookId: text("book_id")
      .notNull()
      .references(() => book.id, { onDelete: "cascade" }),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at")
      .$onUpdate(() => /* @__PURE__ */ new Date())
      .notNull(),
  },
  (table) => [index("chapter_bookId_idx").on(table.bookId)],
);

export const note = pgTable(
  "note",
  {
    id: text("id")
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    content: text("content").notNull(),
    chapterId: text("chapter_id")
      .notNull()
      .references(() => chapter.id, { onDelete: "cascade" }),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at")
      .$onUpdate(() => /* @__PURE__ */ new Date())
      .notNull(),
  },
  (table) => [index("note_chapterId_idx").on(table.chapterId)],
);

export const appRelations = defineRelationsPart({ book, chapter, note }, (r) => ({
  book: {
    chapters: r.many.chapter({
      from: r.book.id,
      to: r.chapter.bookId,
    }),
  },
  chapter: {
    book: r.one.book({
      from: r.chapter.bookId,
      to: r.book.id,
    }),
    notes: r.many.note({
      from: r.chapter.id,
      to: r.note.chapterId,
    }),
  },
  note: {
    chapter: r.one.chapter({
      from: r.note.chapterId,
      to: r.chapter.id,
    }),
  },
}));
