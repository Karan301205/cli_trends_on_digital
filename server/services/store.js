import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { paths } from '../config/env.js';

/**
 * Appends a submission to server/storage/<collection>.jsonl (one JSON object per line).
 * Simple, dependency-free and easy to export; replace with a database when needed.
 */
export async function saveSubmission(collection, data) {
  await fs.mkdir(paths.storage, { recursive: true });
  const record = { id: crypto.randomUUID(), createdAt: new Date().toISOString(), ...data };
  await fs.appendFile(path.join(paths.storage, `${collection}.jsonl`), `${JSON.stringify(record)}\n`, 'utf8');
  return record;
}

export async function hasEntry(collection, predicate) {
  try {
    const raw = await fs.readFile(path.join(paths.storage, `${collection}.jsonl`), 'utf8');
    return raw
      .split('\n')
      .filter(Boolean)
      .some((line) => {
        try {
          return predicate(JSON.parse(line));
        } catch {
          return false;
        }
      });
  } catch (error) {
    if (error.code === 'ENOENT') return false;
    throw error;
  }
}
