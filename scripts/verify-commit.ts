
import { readFileSync } from "fs";

const msgPath = process.argv[2];
if (!msgPath) {
  process.exit(0);
}

const msg = readFileSync(msgPath, "utf-8").trim();

const rules = {
  prefixes: ["add", "fix", "feat", "chore", "docs", "refactor", "revert"],
  maxLength: 150,
};

if (msg.length > rules.maxLength) {
  console.error(
    `\n\x1b[31mError: Commit message is too long.\x1b[0m\n` +
      `Max length: \x1b[33m${rules.maxLength}\x1b[0m\n` +
      `Your length: \x1b[33m${msg.length}\x1b[0m\n`
  );
  process.exit(1);
}

const prefixRegex = new RegExp(`^(${rules.prefixes.join("|")})`);

if (!prefixRegex.test(msg)) {
  console.error(
    `\n\x1b[31mError: Commit message must start with one of the following words:\x1b[0m\n` +
      `\x1b[33m${rules.prefixes.join(", ")}\x1b[0m\n` +
      `Your message: \x1b[33m"${msg}"\x1b[0m\n`
  );
  process.exit(1);
}
