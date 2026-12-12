import { mkdirSync, writeFileSync } from "node:fs";
// Honest popup: the restart arrives as mercy, not as help.
const line = "Restart required. You just opened the salary tab in front of the whole team, your manager went quiet, and we patch a screensaver you disabled in 2019. [Restart: mercy] [Stay and explain]";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
