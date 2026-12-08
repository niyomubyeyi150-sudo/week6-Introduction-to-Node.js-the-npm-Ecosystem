import { parseArgs } from "node:util";

const { values, positionals } = parseArgs({
  options: {
    lang: {
      type: "string",
      default: "en",
    },
  },
  allowPositionals: true,
});

// 2. Get the person's name
const name = positionals[0];

// 3. Check whether a name was provided
if (!name) {
  console.log("Usage: node greet.js <name> [--lang=rw|en|fr]");
  process.exitCode = 1;
} else {
  // 4. Choose the greeting
  let greeting;

  if (values.lang === "rw") {
    greeting = "Muraho";
  } else if (values.lang === "en") {
    greeting = "Hello";
  } else if (values.lang === "fr") {
    greeting = "Bonjour";
  } else {
    console.log("Unsupported language. Use --lang=rw or --lang=en or --lang=fr.");
    process.exitCode = 1;
  }

  // 5. Print the greeting
  if (greeting) {
    console.log(`${greeting} ${name}!`);
  }
}
