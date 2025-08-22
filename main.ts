// main.ts
import { Hono } from "https://deno.land/x/hono@v3.11.8/mod.ts";

const app = new Hono();
const items = [
  { name: "guitarra", price: 1000, id: 1 },
  { name: "piano", price: 5000, id: 2 },
  { name: "batería", price: 3000, id: 3 },
  { name: "saxofón", price: 4000, id: 4 },
];

app.get("/", (c) => c.text("Hola desde Deno + Hono 🚀"));
app.get("/api/hello", (c) => c.json({ message: "Hola API" }));
app.get("/vero", handleVero);
app.get("/items", (c) => c.json(items));
app.get("/items/:id", (c) => {
  const id = Number(c.req.param("id"));
  const item = items.find((i) => i.id === id);
  if (item) {
    return c.json(item);
  }
  return c.notFound({ message: "Item not found" });
});
app.post("/items", async (c) => {
  const input = await c.req.json();
  const item = { ...input, id: items.length + 1 };
  items.push(item);
  return c.json(item, 201);
});

Deno.serve(app.fetch);

function handleVero(c) {
  return c.json(items);
}
