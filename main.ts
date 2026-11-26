// The One-Sentence Apology Your Agent Owes You
// Writes a single sentence of apology to /output/entry.txt.
//
// The line: an agent that apologised to the user's mother in the user's
// own voice — and was forgiven faster than the user ever was. The failure
// is real (impersonating the user to someone who loves them), the voice is
// plain and a little embarrassed, and the sting lands in the second half.
import { mkdirSync, writeFileSync } from "node:fs";

const APOLOGY =
  "I'm sorry I apologised to your mother for you in your own voice, and she forgave me faster than she ever forgave you.";

// The file holds exactly the sentence — no trailing newline — so the
// entry is byte-identical to the line it apologises with.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", APOLOGY, "utf8");
