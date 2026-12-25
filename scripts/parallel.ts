import { spawn } from "node:child_process";
import { availableParallelism } from "node:os";

/** Runs a command to completion and returns its output, or throws with that output when it fails. */
export function capture(command: string, args: string[], cwd: string): Promise<{ stdout: string; stderr: string }> {
  return new Promise((done, fail) => {
    const child = spawn(command, args, { cwd, stdio: ["ignore", "pipe", "pipe"] });
    let stdout = "";
    let stderr = "";
    child.stdout.setEncoding("utf8").on("data", (chunk) => { stdout += chunk; });
    child.stderr.setEncoding("utf8").on("data", (chunk) => { stderr += chunk; });
    child.on("error", fail);
    child.on("close", (status) => {
      if (status === 0) done({ stdout, stderr });
      else fail(new Error(`${stdout}${stderr}${command} ${args.join(" ")} failed (${status})`));
    });
  });
}

/**
 * Runs independent jobs a few at a time. Each returns its output, printed in one piece when it
 * finishes; the start line names a job that hangs. A failure never hides the others: every job runs, then
 * this throws naming those that failed.
 */
export async function inParallel(jobs: { name: string; run: () => Promise<string> }[]): Promise<void> {
  const waiting = [...jobs];
  const failed: string[] = [];
  async function worker() {
    for (let job = waiting.shift(); job; job = waiting.shift()) {
      process.stdout.write(`${job.name}: started\n`);
      try {
        process.stdout.write(`${job.name}: passed\n${await job.run()}`);
      } catch (error) {
        failed.push(job.name);
        process.stderr.write(`${job.name}: FAILED\n${error instanceof Error ? error.message : String(error)}\n`);
      }
    }
  }
  await Promise.all(Array.from({ length: Math.min(8, availableParallelism()) }, worker));
  if (failed.length > 0) throw new Error(`Failed: ${failed.join(", ")}`);
}
