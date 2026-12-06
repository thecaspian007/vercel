import fs from "node:fs";
import path from "node:path";
import { siteConfig } from "@/content/data/profile";

export function isResumePdfAvailable(): boolean {
  const relative = siteConfig.resumePath.replace(/^\/+/, "");
  const fullPath = path.join(process.cwd(), "public", relative);
  return fs.existsSync(fullPath);
}

