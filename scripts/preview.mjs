import { readFile, stat } from "node:fs/promises";
import { createServer } from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import worker from "../dist/server/index.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const assetsRoot = path.join(root, "dist", "client");
const port = Number(process.env.PORT ?? 4173);
const host = process.env.HOST ?? "127.0.0.1";

const mimeTypes = new Map([
  [".css", "text/css; charset=utf-8"],
  [".gif", "image/gif"],
  [".html", "text/html; charset=utf-8"],
  [".ico", "image/x-icon"],
  [".jpeg", "image/jpeg"],
  [".jpg", "image/jpeg"],
  [".js", "text/javascript; charset=utf-8"],
  [".json", "application/json; charset=utf-8"],
  [".png", "image/png"],
  [".svg", "image/svg+xml"],
  [".webp", "image/webp"],
  [".woff", "font/woff"],
  [".woff2", "font/woff2"],
]);

async function assetResponse(request) {
  const pathname = decodeURIComponent(new URL(request.url).pathname);
  const relative = pathname.replace(/^\/+/, "");
  const candidate = path.resolve(assetsRoot, relative);

  if (candidate === assetsRoot) {
    return new Response("Not found", { status: 404 });
  }

  if (!candidate.startsWith(`${assetsRoot}${path.sep}`)) {
    return new Response("Forbidden", { status: 403 });
  }

  try {
    const info = await stat(candidate);
    if (!info.isFile()) return new Response("Not found", { status: 404 });
    const body = await readFile(candidate);
    const extension = path.extname(candidate).toLowerCase();
    return new Response(body, {
      headers: {
        "cache-control": relative.startsWith("assets/")
          ? "public, max-age=31536000, immutable"
          : "public, max-age=3600",
        "content-type": mimeTypes.get(extension) ?? "application/octet-stream",
      },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}

const server = createServer(async (incoming, outgoing) => {
  try {
    const url = new URL(incoming.url ?? "/", `http://${incoming.headers.host ?? `${host}:${port}`}`);
    const headers = new Headers();
    for (const [name, value] of Object.entries(incoming.headers)) {
      if (Array.isArray(value)) value.forEach((item) => headers.append(name, item));
      else if (value !== undefined) headers.set(name, value);
    }

    const request = new Request(url, {
      method: incoming.method,
      headers,
    });

    const staticResponse = await assetResponse(request);
    const response = staticResponse.status !== 404
      ? staticResponse
      : await worker.fetch(
          request,
          { ASSETS: { fetch: assetResponse } },
          { waitUntil() {}, passThroughOnException() {} },
        );

    outgoing.writeHead(response.status, Object.fromEntries(response.headers));
    outgoing.end(Buffer.from(await response.arrayBuffer()));
  } catch (error) {
    console.error(error);
    outgoing.writeHead(500, { "content-type": "text/plain; charset=utf-8" });
    outgoing.end("Internal server error");
  }
});

server.listen(port, host, () => {
  console.log(`Morrow Notes is ready at http://${host}:${port}`);
});
