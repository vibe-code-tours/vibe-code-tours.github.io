// CI gate for resource files (public/decks). Rules: src/lib/resources.mjs.
// Fails the build when a manifest href has no file on disk (student-facing 404).
import path from "node:path";
import { resourceManifest, checkResourceFiles } from "../src/lib/resources.mjs";

const publicDir = path.resolve(import.meta.dirname, "../public");
const missing = checkResourceFiles(publicDir);

for (const href of missing) console.error(`  FAIL  missing ${href}`);

const files = resourceManifest.flatMap((e) => e.files).length;
console.log(
  `resources: ${resourceManifest.length} entries, ${files} file(s), ${missing.length} missing`,
);
process.exit(missing.length ? 1 : 0);
