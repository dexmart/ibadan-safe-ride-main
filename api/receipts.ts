import { neon } from "@neondatabase/serverless";
import { createHandler, type Query } from "./_receipts.js";

// Vercel gives DATABASE_URL when the Neon database is connected to the project.
// The owner of the Vercel project sets RECEIPTS_PASSWORD.
const url = process.env.DATABASE_URL ?? process.env.POSTGRES_URL;
const sql = url ? neon(url) : null;
const query: Query | null = sql && ((text, params) => sql.query(text, params) as ReturnType<Query>);

const handler = createHandler({ query, password: process.env.RECEIPTS_PASSWORD });

export const GET = handler;
export const POST = handler;
export const PUT = handler;
export const DELETE = handler;
