import { defineConfig } from 'astro/config';
import { readFileSync } from 'node:fs';

function readLocalEnv() {
  try {
    const env = {};
    for (const line of readFileSync('.env', 'utf8').split('\n')) {
      const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
      if (!match) continue;
      env[match[1]] = match[2].replace(/^['"]|['"]$/g, '');
    }
    return env;
  } catch {
    return {};
  }
}

const localEnv = readLocalEnv();
const site = process.env.SITE_URL ?? localEnv.SITE_URL ?? 'https://www.devakfoods.com';

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
});
