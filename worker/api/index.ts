import app from "../src/index";

// Vercel entry: every path is rewritten here and handed to the same Hono app
// the Cloudflare Worker uses, with process.env standing in for Worker bindings.
const handler = (request: Request) => app.fetch(request, process.env as never);

export const GET = handler;
export const POST = handler;
export const PUT = handler;
export const DELETE = handler;
export const OPTIONS = handler;
