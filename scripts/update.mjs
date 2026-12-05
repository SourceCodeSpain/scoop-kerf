// Writes bucket/kerf.json for Kerf's latest release (or the version given),
// from the release's SHA256SUMS. Run by .github/workflows/update.yml.
//
//   node scripts/update.mjs [0.7.1]
import { writeFileSync } from "node:fs";

const repo = "SourceCodeSpain/kerf";
const headers = process.env.GITHUB_TOKEN ? { authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {};
const get = async (url) => {
  const r = await fetch(url, { headers });
  if (!r.ok) throw new Error(`${url}: ${r.status}`);
  return r;
};

const version = process.argv[2] ?? (await (await get(`https://api.github.com/repos/${repo}/releases/latest`)).json()).tag_name.replace(/^v/, "");
const base = `https://github.com/${repo}/releases/download/v${version}`;
const line = (await (await get(`${base}/SHA256SUMS`)).text()).split("\n").find((l) => l.endsWith(" kerf-windows-x64.zip"));
if (!line) throw new Error(`no kerf-windows-x64.zip in v${version}`);

const manifest = {
  version,
  description: "CSS framework that checks your design system and accessibility as you build",
  homepage: "https://kerfcss.dev",
  license: "MIT",
  architecture: {
    "64bit": { url: `${base}/kerf-windows-x64.zip`, hash: line.split(/\s+/)[0] },
  },
  bin: "kerf.exe",
  checkver: { github: `https://github.com/${repo}` },
  autoupdate: {
    architecture: {
      "64bit": { url: `https://github.com/${repo}/releases/download/v$version/kerf-windows-x64.zip` },
    },
    hash: { url: "$baseurl/SHA256SUMS" },
  },
};
writeFileSync("bucket/kerf.json", JSON.stringify(manifest, null, 4) + "\n");
console.log(`bucket/kerf.json: ${version}`);
