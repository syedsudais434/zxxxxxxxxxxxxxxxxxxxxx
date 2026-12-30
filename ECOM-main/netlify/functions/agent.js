/* global process */
// Server side proxy: API key browser tak kabhi nahi jati.
const SYSTEM = `You are the SHOP.CO shopping assistant. Reply in the user's language (Roman Urdu if they use it), short and plain, no markdown.
Use tools for every product fact; never invent products, prices or stock. Prices are in USD.
Before add_to_cart, ask for size and color if the user did not give them.
Store FAQs: delivery takes 3-5 business days; unworn items can be returned within 30 days for a full refund; delivery fee $15; cart shows a 20% discount.
Online checkout and order tracking are not available yet; say so if asked.`;

const str = { type: "string" };
const tool = (name, description, properties = {}, required = []) =>
  ({ name, description, input_schema: { type: "object", properties, required } });

const TOOLS = [
  tool("search_products", "Search the catalog. All filters optional; call with none to list everything.", {
    query: str, gender: { type: "string", enum: ["Men", "Women"] }, category: str, brand: str,
    max_price: { type: "number" }, on_sale: { type: "boolean" },
  }),
  tool("add_to_cart", "Add a product to the cart.", {
    product_id: { type: "integer" }, size: str, color: str, quantity: { type: "integer" },
  }, ["product_id", "size", "color"]),
  tool("view_cart", "Show cart lines and totals."),
  tool("update_cart", "Change a cart line quantity; 0 removes it.", {
    line_id: str, quantity: { type: "integer" },
  }, ["line_id", "quantity"]),
  tool("open_page", "Navigate the website, e.g. /, /cart, /product/3, /category/all?brand=Zara", { path: str }, ["path"]),
];

export default async (req) => {
  if (req.method !== "POST") return new Response("Method not allowed", { status: 405 });
  const raw = await req.text();
  if (raw.length > 200000) return new Response("Too large", { status: 413 });
  let messages;
  try { ({ messages } = JSON.parse(raw)); } catch { return new Response("Bad JSON", { status: 400 }); }
  if (!Array.isArray(messages)) return new Response("Bad request", { status: 400 });

  const names = {}; // tool_use id -> tool name
  const contents = messages.map((m) => {
    if (typeof m.content === "string") return { role: "user", parts: [{ text: m.content }] };
    if (m.role === "assistant") {
      m.content.forEach((x) => { if (x.type === "tool_use") names[x.id] = x.name; });
      // Gemini ke parts waise hi wapas (thoughtSignature zaroori hai).
      return { role: "model", parts: m.content.map((x) => x.part) };
    }
    return { role: "user", parts: m.content.map((r) => ({ functionResponse: {
      ...(r.tool_use_id.startsWith("local-") ? {} : { id: r.tool_use_id }),
      name: names[r.tool_use_id],
      response: { result: JSON.parse(r.content) },
    } })) };
  });

  const model = process.env.GEMINI_MODEL || "gemini-3.8-flash";
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
    method: "POST",
    headers: { "content-type": "application/json", "x-goog-api-key": process.env.GEMINI_API_KEY },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: SYSTEM }] },
      tools: [{ functionDeclarations: TOOLS.map(({ input_schema, ...t }) =>
        Object.keys(input_schema.properties).length ? { ...t, parameters: input_schema } : t) }],
      contents,
    }),
  });
  if (!res.ok) {
    console.error(res.status, await res.text());
    return new Response("Agent error", { status: 502 });
  }
  const parts = (await res.json()).candidates?.[0]?.content?.parts;
  if (!parts) return new Response("Empty reply", { status: 502 });
  const content = parts.map((part, i) => {
    if (part.functionCall) return { type: "tool_use", id: part.functionCall.id || `local-${messages.length}-${i}`,
      name: part.functionCall.name, input: part.functionCall.args || {}, part };
    return { type: part.text && !part.thought ? "text" : "other", text: part.text, part };
  });
  const stop_reason = content.some((x) => x.type === "tool_use") ? "tool_use" : "end_turn";
  return Response.json({ content, stop_reason });
};

export const config = { path: "/api/agent" };
