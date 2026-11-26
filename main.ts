// Last Text at One Percent — entry runner.
//
// Takes the finished one-line message stored in entry.txt (sitting next to
// this file) and drops an exact copy at $MAKEFUN_OUTPUT_DIR/entry.txt,
// defaulting to /output/entry.txt. Nothing is fetched, generated or changed
// along the way: the file that lands in the output directory is the file
// that was committed, byte for byte.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_CHARS = 200;

function abort(reason: string): never {
  console.error(`entry runner: ${reason}`);
  process.exit(1);
}

async function run(): Promise<void> {
  const folder = dirname(fileURLToPath(import.meta.url));
  const entryFile = join(folder, "entry.txt");

  const bytes = await readFile(entryFile).catch((cause: unknown) => {
    abort(`could not read ${entryFile}: ${(cause as Error).message}`);
  });

  // The gate wants strict UTF-8, so a bad byte sequence ends the run here
  // instead of turning into a replacement character downstream.
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let message: string;
  try {
    message = decoder.decode(bytes);
  } catch {
    abort(`${entryFile} is not valid UTF-8`);
  }

  // The brief allows a single message of 1-200 characters: one line, no
  // surrounding blank space, nothing but the text itself. The 200 cap is
  // the brief's own limit, so it stays a named constant up top.
  const length = [...message].length;
  if (message.includes("\n") || message.includes("\r")) {
    abort("the entry must fit on exactly one line");
  }
  if (message.trim() !== message) {
    abort("the entry must not begin or end with whitespace");
  }
  if (length < 1 || length > MAX_CHARS) {
    abort(`the entry must be 1-${MAX_CHARS} characters, got ${length}`);
  }

  const targetDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
  const targetFile = join(targetDir, "entry.txt");
  await mkdir(targetDir, { recursive: true }).catch((cause: unknown) => {
    abort(`could not create ${targetDir}: ${(cause as Error).message}`);
  });
  await writeFile(targetFile, bytes).catch((cause: unknown) => {
    abort(`could not write ${targetFile}: ${(cause as Error).message}`);
  });

  // Prove the copy landed intact before reporting success.
  const landed = await readFile(targetFile).catch((cause: unknown) => {
    abort(`could not read back ${targetFile}: ${(cause as Error).message}`);
  });
  if (!landed.equals(bytes)) {
    abort(`${targetFile} differs from ${entryFile} after writing`);
  }

  console.log(`wrote ${targetFile} (${length} characters, ${bytes.length} bytes)`);
  console.log(message);
}

run().catch((cause: unknown) => {
  abort(cause instanceof Error ? cause.message : String(cause));
});
