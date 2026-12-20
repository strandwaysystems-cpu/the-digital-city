/**
 * /city: the interactive 3D city map.
 *
 * A standalone full-screen page (client/public/city/index.html), not a React
 * route, because the map needs the whole viewport and its own three.js setup.
 * Vite copies it to dist/public/city/index.html at build time. express.static
 * runs with index:false, so without this route /city would fall through to
 * the SPA and 404.
 */
import type { Express } from "express";
import fs from "fs";
import path from "path";

const CANDIDATES = [
  // Production: dist/index.js sits next to dist/public.
  path.resolve(import.meta.dirname, "public", "city", "index.html"),
  // Development (tsx runs server/*.ts directly).
  path.resolve(import.meta.dirname, "..", "client", "public", "city", "index.html"),
];

let cached: string | null = null;

export function cityPagePath(): string | null {
  return CANDIDATES.find(p => fs.existsSync(p)) ?? null;
}

export function registerCityRoutes(app: Express) {
  app.get(["/city", "/city/", "/city/index.html"], (_req, res) => {
    const file = cityPagePath();
    if (!file) return res.status(404).type("text/plain").send("City map not built\n");
    // Re-read in development so edits show up without a restart.
    const html = process.env.NODE_ENV === "development" ? fs.readFileSync(file, "utf-8") : (cached ??= fs.readFileSync(file, "utf-8"));
    res.status(200).type("html").set("Cache-Control", "public, max-age=300").send(html);
  });
}
