import readline from "node:readline";
import * as cacheStore from "../cache/cacheStore.js";

export function startShell(server) {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "cache-proxy> ",
  });

  rl.prompt();

  rl.on("line", (input) => {
    const command = input.trim().toLowerCase();

    switch (command) {
      case "clear":
        cacheStore.clear();
        console.log("Cache cleared successfully!");
        break;

      case "stats":
        console.log(`Cache entries: ${cacheStore.size()}`);
        break;

      case "help":
        console.log(`
        Available commands:
        clear   Clear all cached responses
        stats   Display cache statistics
        exit    Stop the proxy server
        `);
        break;

      case "exit":
        console.log("Shutting down proxy...");
        rl.close();
        server.close(() => process.exit(0));
        return;

      case "":
        break;

      default:
        console.log(`Unknown command: ${command}`);
    }

    rl.prompt();
  });
}
