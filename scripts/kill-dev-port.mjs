/**
 * Free ports 3000–3001 before starting next dev (stale servers block loading).
 */
import { execSync } from "child_process";

const PORTS = ["3000", "3001"];

function killOnWindows(port) {
  try {
    const out = execSync(
      `netstat -ano | findstr :${port} | findstr LISTENING`,
      { encoding: "utf8", timeout: 8000 }
    );
    const pids = new Set();
    for (const line of out.split(/\r?\n/)) {
      const parts = line.trim().split(/\s+/);
      const pid = parts[parts.length - 1];
      if (pid && /^\d+$/.test(pid) && pid !== "0") pids.add(pid);
    }
    for (const pid of pids) {
      try {
        execSync(`taskkill /PID ${pid} /F`, { stdio: "pipe", timeout: 8000 });
        console.log(`Stopped PID ${pid} (port ${port})`);
      } catch {
        /* already gone */
      }
    }
  } catch {
    /* port free */
  }
}

for (const port of PORTS) {
  if (process.platform === "win32") killOnWindows(port);
  else {
    try {
      execSync(`lsof -ti :${port} | xargs kill -9 2>/dev/null`, {
        shell: true,
        stdio: "ignore",
      });
    } catch {
      /* free */
    }
  }
}
