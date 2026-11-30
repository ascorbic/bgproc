import { defineCommand, runMain } from "citty";
import pkg from "../package.json" with { type: "json" };
import { startCommand } from "./commands/start.js";
import { statusCommand } from "./commands/status.js";
import { logsCommand } from "./commands/logs.js";
import { stopCommand } from "./commands/stop.js";
import { listCommand } from "./commands/list.js";
import { cleanCommand } from "./commands/clean.js";
import { restartCommand } from "./commands/restart.js";

const main = defineCommand({
  meta: {
    name: "bgproc",
    version: pkg.version,
    description: "Simple process manager for agents. All commands output JSON to stdout.\nExample: bgproc start -n myserver -- npm run dev",
  },
  subCommands: {
    start: startCommand,
    status: statusCommand,
    logs: logsCommand,
    stop: stopCommand,
    list: listCommand,
    restart: restartCommand,
    clean: cleanCommand,
  },
});

await runMain(main);
