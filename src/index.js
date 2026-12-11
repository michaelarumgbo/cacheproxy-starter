import { createProxyServer } from "./proxy/proxyServer.js";
import { startShell } from "./cli/shell.js";

export const startServer = async ({ port, origin }) => {
  const server = await createProxyServer(origin);

  server.listen(port, () => {
    console.log(`Caching proxy running on port ${port}`);
    console.log(`origin: ${origin}`);
  });
  startShell(server);
};
