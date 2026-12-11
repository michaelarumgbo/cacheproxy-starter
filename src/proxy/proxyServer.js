import http from "node:http";
import { getCachedResponse, cacheResponse } from "../cache/cache.js";

export const createProxyServer = async (origin = "") =>
  http.createServer(async (req, res) => {
    const parsedUrl = new URL(req.url, origin);
    const params = parsedUrl.pathname + parsedUrl.search;
    // console.log(parsedUrl.href);

    // modifying recieved headers
    const headers = new Headers(req.headers);
    headers.delete("host");
    headers.delete("connection");

    // check if cache exists
    const cached = getCachedResponse(req.method, params);
    if (cached) {
      res.writeHead(cached.status, {
        "Content-Type": "application/json",
        "X-Cache": "HIT",
      });
      res.end(JSON.stringify({ data: cached.data }));
      return;
    }

    try {
      console.log(`Forwarding request ${req.method} ${req.url} to ${origin}`);
      const externalResponse = await fetch(parsedUrl.href, {
        method: req.method,
        headers: headers,
        body: ["GET", "HEAD"].includes(req.method) ? undefined : req,
        duplex: "half",
      });

      const data = await externalResponse.json();
      if (req.method === "GET") {
        const response = { status: externalResponse.status, data };
        cacheResponse(req.method, params, response);

        res.writeHead(externalResponse.status, {
          "Content-Type": "application/json",
          "X-Cache": "MISS",
        });
      } else {
        res.writeHead(externalResponse.status, {
          "Content-Type": "application/json",
        });
      }
      res.end(JSON.stringify({ data }));
    } catch (error) {
      console.error("Fetch Failed:", error.message);
      res.writeHead(502, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "Failed to load data" }));
    }
    // res.end(JSON.stringify({ message: "Hello" }));
    // console.log(req.url);
  });
