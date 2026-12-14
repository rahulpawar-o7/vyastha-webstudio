import { mkdir, appendFile } from 'node:fs/promises';
import path from 'node:path';

/** Append-only JSON Lines store: one enquiry per line, easy to grep, import or back up. */
export function createStore(dataDir) {
  const file = path.join(dataDir, 'enquiries.jsonl');
  return async function store(entry) {
    await mkdir(dataDir, { recursive: true });
    await appendFile(file, JSON.stringify(entry) + '\n', { mode: 0o600 });
  };
}
