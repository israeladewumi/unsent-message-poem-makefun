import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Your name lit the ceiling at 2:07,\n" +
  "not ringing, just there,\n" +
  "the way the fridge light finds me barefoot.\n" +
  "\n" +
  "I typed: the plant you left is still alive.\n" +
  "I typed: I fixed the tap. It stopped dripping Tuesday.\n" +
  "I typed: are you eating? then deleted eating,\n" +
  "wrote sleeping, deleted that too,\n" +
  "left the question mark standing alone.\n" +
  "\n" +
  "What I meant was smaller and worse:\n" +
  "the spare key still turns like it knows the door.\n" +
  "Your side of the bed holds the cold better than I do.\n" +
  "I rehearsed saying nothing in a voice\n" +
  "that would not ask you to come back\n" +
  "and still let you hear that I had.\n" +
  "\n" +
  "At 2:31 the screen went dark on its own.\n" +
  "The draft stayed. The kitchen stayed.\n" +
  "I put the phone face down and listened\n" +
  "to the tap not dripping, all the way to morning.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
