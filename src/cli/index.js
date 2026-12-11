#!/usr/bin/env node
import * as cacheStore from "../cache/cacheStore.js";

import { startServer } from "../index.js";

const args = process.argv.slice(2);

const port = Number(args[args.indexOf("--port") + 1]);
const origin = args[args.indexOf("--origin") + 1];

if (!port || !origin) {
  console.error(
    "Error: Correct Usage: caching-proxy ---port <number> --origin <url>",
  );
  process.exit(1);
}
if (!origin.startsWith("https://") && !origin.startsWith("http://")) {
  throw new Error("Start origin with 'http://' or 'https://");
}

await startServer({ port, origin });
