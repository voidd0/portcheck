#!/usr/bin/env node
import { readFileSync as __readPkgVersion } from 'node:fs';
if (process.argv[2] === '--version' || process.argv[2] === '-V') { console.log(JSON.parse(__readPkgVersion(new URL('../package.json', import.meta.url), 'utf8')).version); process.exit(0); }
import { list, filterRange, format } from '../src/index.js';

const args = process.argv.slice(2);

function help() {
  console.log(`portcheck: list listening TCP and UDP ports and the process that owns each

Usage:
  portcheck                  list all listening ports
  portcheck 8080             show one port
  portcheck 8000-9000        show a range of ports
  portcheck --json [range]   print JSON
  portcheck -V, --version    print the version
  portcheck -h, --help       show this help

On Linux it reads /proc. On macOS and BSD it runs lsof.

Examples:
  portcheck
  portcheck 80-443
  portcheck --json | jq '.[] | select(.command == "node")'

Docs and issues: https://github.com/voidd0/portcheck`);
}

if (args.includes('-h') || args.includes('--help')) {
  help();
  process.exit(0);
}

const wantJson = args.includes('--json');
const positional = args.filter(a => !a.startsWith('--'));
const range = positional[0];

try {
  const rows = filterRange(list(), range);
  if (wantJson) {
    console.log(JSON.stringify(rows, null, 2));
  } else {
    console.log(format(rows));
  }
} catch (e) {
  console.error(`portcheck: ${e.message}`);
  process.exit(2);
}
