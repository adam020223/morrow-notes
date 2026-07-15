import assert from "node:assert/strict";
import { access, readFile, readdir } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = new URL("../", import.meta.url);

async function source(relativePath) {
  return readFile(new URL(relativePath, root), "utf8");
}

async function collectTextFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...(await collectTextFiles(absolute)));
    else if (/\.(tsx|ts|css|md)$/.test(entry.name)) files.push(absolute);
  }
  return files;
}

test("declares every requested route and JSONPlaceholder endpoint", async () => {
  const [api, compose, header] = await Promise.all([
    source("app/lib/api.ts"),
    source("app/components/ComposeForm.tsx"),
    source("app/components/SiteHeader.tsx"),
  ]);

  assert.match(api, /\/posts/);
  assert.match(api, /`\/posts\/\$\{id\}`/);
  assert.match(api, /`\/posts\/\$\{id\}\/comments`/);
  assert.match(api, /\/users/);
  assert.match(api, /`\/users\/\$\{id\}`/);
  assert.match(api, /`\/users\/\$\{id\}\/posts`/);
  assert.match(compose, /method:\s*"POST"/);
  assert.match(compose, /showModal\(\)/);
  assert.match(header, /전체 포스트/);
  assert.match(header, /글 쓰기/);
  assert.match(header, /필자들/);

  await Promise.all([
    access(new URL("app/page.tsx", root)),
    access(new URL("app/posts/[id]/page.tsx", root)),
    access(new URL("app/write/page.tsx", root)),
    access(new URL("app/users/page.tsx", root)),
    access(new URL("app/users/[id]/page.tsx", root)),
    access(new URL("app/not-found.tsx", root)),
  ]);
});

test("ships the editorial asset and removes the disposable starter", async () => {
  await access(new URL("DESIGN.md", root));
  await access(new URL("public/morrow-editorial-hero.webp", root));
  await assert.rejects(access(new URL("app/_sites-preview/SkeletonPreview.tsx", root)));

  const [layout, packageJson] = await Promise.all([
    source("app/layout.tsx"),
    source("package.json"),
  ]);
  assert.match(layout, /Morrow Notes/);
  assert.doesNotMatch(layout, /codex-preview|Starter Project|SkeletonPreview/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
});

test("visible product source contains no em dash", async () => {
  const appRoot = fileURLToPath(new URL("app/", root));
  const files = await collectTextFiles(appRoot);
  const contents = await Promise.all(files.map((file) => readFile(file, "utf8")));
  assert.equal(contents.join("\n").includes("—"), false);
});
