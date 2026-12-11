# Caching Proxy

A lightweight HTTP caching reverse proxy built with Node.js. It forwards incoming requests to a configured origin server, caches eligible responses, and serves cached responses for subsequent requests to reduce unnecessary requests to the origin.

## Features

- **HTTP Reverse Proxy:** Forward incoming requests to a configured origin server.
- **Response Caching:** Cache GET responses and reuse them for subsequent requests.
- **Cache Status Headers:** Identify whether a response came from the cache or the origin server using `X-Cache`.
- **Cache Expiration:** Automatically expire cached responses using a TTL (Time To Live).
- **Interactive CLI:** Manage the running proxy through an interactive terminal shell.
- **Cache Management:** Clear the cache and inspect cache statistics without restarting the proxy.

## Requirements

- Node.js (v18 or later recommended)
- npm

## Installation

Clone the repository:

```bash
git clone https://github.com/michaelarumgbo/cacheproxy-starter.git
```

Navigate into the project directory:

```bash
cd cacheproxy-starter
```

Install dependencies:

```bash
npm install
```

Install the CLI globally:

```bash
npm install -g .
```

## Usage

### Start the caching proxy

Run the following command:

```bash
caching-proxy --port <number> --origin <url>
```

For example:

```bash
caching-proxy --port 3000 --origin http://dummyjson.com
```

The proxy will start listening on port `3000` and forward incoming requests to `http://dummyjson.com`.

### Making requests

Once the proxy is running, send requests to its local address instead of directly accessing the origin server.

For example:

```bash
curl http://localhost:3000/products
```

The proxy forwards the request to:

```text
http://dummyjson.com/products
```

The origin response is returned to the client and cached for subsequent requests, provided it is eligible for caching.

### Cache response headers

The proxy adds an `X-Cache` header to indicate where the response originated.

| Header | Meaning |
|---|---|
| `X-Cache: MISS` | The response was fetched from the origin server. |
| `X-Cache: HIT` | The response was served from the cache. |

For example, the first request:

```bash
curl -i http://localhost:3000/products
```

Returns:

```http
X-Cache: MISS
```

Making the same request again:

```bash
curl -i http://localhost:3000/products
```

Returns:

```http
X-Cache: HIT
```

## Interactive CLI

While the proxy is running, an interactive shell is available for managing the cache.

The following commands are supported:

| Command | Description |
|---|---|
| `help` | Display available commands. |
| `clear` | Clear all cached responses. |
| `stats` | Display cache statistics. |
| `exit` | Gracefully stop the proxy server. |

Example:

```text
cache-proxy> help

Available commands:
  clear   Clear all cached responses
  stats   Display cache statistics
  help    Display available commands
  exit    Stop the proxy server
```

Clear the cache:

```text
cache-proxy> clear
Cache cleared successfully!
```

View cache statistics:

```text
cache-proxy> stats
```

Stop the proxy:

```text
cache-proxy> exit
```

## How It Works

1. The client sends an HTTP request to the caching proxy.
2. The proxy generates a cache key from the incoming request.
3. It checks whether a valid cached response exists.
4. If a cache hit occurs, the cached response is returned with `X-Cache: HIT`.
5. If a cache miss occurs, the request is forwarded to the configured origin server.
6. The origin response is returned to the client and cached if eligible, with `X-Cache: MISS`.

## Project Structure

```text
cacheproxy-starter/
├── src/
│   ├── cli/
│   │   ├── index.js
│   │   └── shell.js
│   ├── proxy/
│   │   └── proxyServer.js
│   ├── cache/
│   │   ├── cache.js
│   │   └── cacheStore.js
│   └── index.js
├── package.json
└── README.md
```

## Technologies

- Node.js
- JavaScript (ES Modules)
- Native Node.js HTTP module
- JavaScript Map for in-memory caching
- Node.js Readline for the interactive CLI

## Limitations

- Cached data is stored in memory and is lost when the proxy process stops.
- The initial caching implementation focuses on GET requests.
- Cache storage is local to the running proxy process.

## Project Reference

This project was built as part of the roadmap.sh backend development projects.

[Roadmap.sh – Caching Proxy Project](https://roadmap.sh/projects/caching-server)

## Repository

[GitHub – cacheproxy-starter](https://github.com/michaelarumgbo/cacheproxy-starter)

## License

This project is open-source. See the repository for licensing information.
