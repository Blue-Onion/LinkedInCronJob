import { createServer } from "./server";
const PORT = process.env.PORT ? Number(process.env.PORT) : 3480;
export function main() {
  const app = createServer();
  const server = app.listen(PORT, () => {
    console.log(`Listening http://localhost:${PORT}`);
  });
  process.on("SIGTERM", () => server.close());
  process.on("SIGINT", () => server.close());
}
