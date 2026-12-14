import { readFileSync } from "node:fs";
import path from "node:path";
import { fresh, type Snapshot } from "./github";

// Read once on the server while Next prerenders the page. Missing files are valid on first deploy.
export function snapshot(): Snapshot | null {
  try {
    const data = JSON.parse(
      readFileSync(path.join(process.cwd(), "data/live/github.json"), "utf8"),
    );
    return fresh(data) ? data : null;
  } catch {
    return null;
  }
}
