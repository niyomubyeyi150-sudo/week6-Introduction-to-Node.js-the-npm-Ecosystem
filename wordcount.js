
import { readFile } from "node:fs/promises";

const filename = process.argv[2];

if (!filename) {
  console.log("Usage: node wordcount.js <filename>");
  process.exitCode = 1;
} else {
  try {
    const content = await readFile(filename, "utf-8");

    const lines = content.trim() ? content.trim().split(/\r?\n/).length : 0;
    const words = content.trim() ? content.trim().split(/\s+/).length : 0;
    const characters = content.length;

    console.log("========== WORD COUNT ==========");
    console.log(`File: ${filename}`);
    console.log(`Lines: ${lines}`);
    console.log(`Words: ${words}`);
    console.log(`Characters: ${characters}`);
    console.log("================================");
  } catch (error) {
    if (error.code === "ENOENT") {
      console.log(`Error: The file "${filename}" does not exist.`);
    } else {
      console.log(`Error reading file: ${error.message}`);
    }

    process.exitCode = 1;
  }
}
