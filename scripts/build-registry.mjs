import fs from "node:fs";
import path from "node:path";

const TOKEN = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || "";
const APPS_PATH = path.resolve("registry/apps.json");
const OUT_PATH = path.resolve("registry/registry.json");

const headers = {
  Accept: "application/vnd.github+json",
  "User-Agent": "artel-registry-builder/1.0",
  ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {}),
};

async function getJson(url) {
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return res.json();
}

function inferArtifacts(app, release) {
  const artifacts = [];
  for (const a of release.assets || []) {
    const name = a.name.toLowerCase();
    if (name.endsWith(".sha256") || name === "sha256sums" || name === "artel-manifest.json") {
      continue;
    }

    let os = null;
    let arch = null;
    let type = null;
    let entry = null;

    if (name.includes("windows-x64") && name.endsWith(".zip")) {
      os = "windows"; arch = "x64"; type = "zip";
      entry = app.entry_hints?.windows || `${app.name}/${app.name}.exe`;
    } else if (name.includes("linux-x64") && name.endsWith(".tar.gz")) {
      os = "linux"; arch = "x64"; type = "tar.gz";
      entry = app.entry_hints?.linux || `${app.name}/bin/${app.name}`;
    } else if (name.includes("macos-arm64") && name.endsWith(".tar.gz")) {
      os = "macos"; arch = "arm64"; type = "tar.gz";
      entry = app.entry_hints?.macos || `${app.name}.app/Contents/MacOS/${app.name}`;
    } else if (name.endsWith("-release.zip") && app.entry_hints?.windows) {
      os = "windows"; arch = "x64"; type = "zip";
      entry = app.entry_hints.windows;
    } else if (name.endsWith(".jar")) {
      os = "any"; arch = "any"; type = "jar";
      entry = app.entry_hints?.any || a.name;
    }

    if (os && arch && type && entry) {
      const sha256 =
        typeof a.digest === "string" && a.digest.startsWith("sha256:")
          ? a.digest.slice(7).toLowerCase()
          : null;
      artifacts.push({
        os,
        arch,
        type,
        url: a.browser_download_url,
        sha256,
        size: a.size,
        entry,
      });
    }
  }
  return artifacts;
}

async function buildApp(app) {
  const releases = await getJson(`https://api.github.com/repos/${app.repo}/releases?per_page=10`);
  const versions = [];

  for (const rel of releases) {
    if (rel.draft) continue;
    const manifestAsset = (rel.assets || []).find((a) => a.name === "artel-manifest.json");
    if (manifestAsset) {
      const manifest = await getJson(manifestAsset.browser_download_url);
      versions.push({
        version: manifest.version || rel.tag_name.replace(/^v/, ""),
        released_at: manifest.released_at || rel.published_at || rel.created_at,
        notes: manifest.notes || (rel.body || "").trim().slice(0, 8000),
        artifacts: manifest.artifacts || [],
      });
      continue;
    }

    const artifacts = inferArtifacts(app, rel);
    if (artifacts.length > 0) {
      versions.push({
        version: rel.tag_name.replace(/^v/, ""),
        released_at: rel.published_at || rel.created_at,
        notes: (rel.body || "").trim().slice(0, 8000),
        artifacts,
      });
    }
  }

  return {
    id: app.id,
    name: app.name,
    tagline: app.tagline,
    ...(app.description ? { description: app.description } : {}),
    ...(Array.isArray(app.features) && app.features.length > 0 ? { features: app.features } : {}),
    ...(Array.isArray(app.screenshots) && app.screenshots.length > 0
      ? { screenshots: app.screenshots }
      : {}),
    repo: app.repo,
    runtime: app.runtime,
    preserve_files: app.preserve_files || [],
    default_args: app.default_args || [],
    ...(app.health_url ? { health_url: app.health_url } : {}),
    versions,
  };
}

const config = JSON.parse(fs.readFileSync(APPS_PATH, "utf8"));
const apps = [];
for (const app of config) {
  console.log(`Fetching ${app.repo}...`);
  apps.push(await buildApp(app));
}

const registry = {
  schema_version: 1,
  generated_at: new Date().toISOString(),
  apps,
};

fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
fs.writeFileSync(OUT_PATH, JSON.stringify(registry, null, 2) + "\n", "utf8");
console.log(`Wrote ${OUT_PATH} with ${apps.length} apps.`);
