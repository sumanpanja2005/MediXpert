import { execSync } from "child_process";
import "dotenv/config";

const port = Number(process.env.PORT) || 4001;

const getListeningPids = (targetPort) => {
  const output = execSync(`netstat -ano | findstr :${targetPort}`, {
    encoding: "utf8",
  });

  const pids = new Set();

  for (const line of output.split(/\r?\n/)) {
    if (!line.includes("LISTENING")) continue;

    const parts = line.trim().split(/\s+/);
    const pid = parts[parts.length - 1];

    if (pid && /^\d+$/.test(pid)) {
      pids.add(pid);
    }
  }

  return [...pids];
};

const freePortOnWindows = (targetPort) => {
  try {
    const pids = getListeningPids(targetPort);

    for (const pid of pids) {
      execSync(`taskkill /PID ${pid} /F`, { stdio: "ignore" });
      console.log(`Freed port ${targetPort} (stopped PID ${pid})`);
    }
  } catch {
    // Port is already free or netstat returned no matches.
  }
};

const freePortOnUnix = (targetPort) => {
  execSync(`lsof -ti:${targetPort} | xargs -r kill -9`, {
    stdio: "inherit",
    shell: true,
  });
};

if (process.platform === "win32") {
  freePortOnWindows(port);
} else {
  freePortOnUnix(port);
}
