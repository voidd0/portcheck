# portcheck

Lists the TCP and UDP ports your machine is listening on and the process that owns each one. Use it to find out what is already using a port.

[![npm](https://img.shields.io/npm/v/@v0idd0/portcheck?color=00f6d0&labelColor=050914)](https://www.npmjs.com/package/@v0idd0/portcheck)
[![test](https://github.com/voidd0/portcheck/actions/workflows/test.yml/badge.svg)](https://github.com/voidd0/portcheck/actions/workflows/test.yml)
[![license](https://img.shields.io/badge/license-MIT-00f6d0?labelColor=050914)](LICENSE)

## Install

```bash
npm install -g @v0idd0/portcheck
```

Or run it once without installing: `npx @v0idd0/portcheck --help`. Needs Node.js 18 or newer. No dependencies.

## Example

Two throwaway listeners were started on ports 4100 and 4101, then portcheck was asked for that range only. Output from a real run on 2026-11-26:

```console
$ portcheck 4100-4101
port   proto  command         pid     address
4100   tcp    node            490182  [::]
4101   tcp    node            490183  [::]
```

JSON for one port:

```console
$ portcheck 4100 --json
[
  {
    "port": 4100,
    "proto": "tcp",
    "address": "[::]",
    "pid": 490182,
    "command": "node"
  }
]
```

## Usage

```text
portcheck: list listening TCP and UDP ports and the process that owns each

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

Docs and issues: https://github.com/voidd0/portcheck
```

## Limits

Without a range it lists every listening port on the machine, so the output can contain private process names.

## License

MIT, see [LICENSE](LICENSE).

---

Made by [vøiddo](https://voiddo.com/?src=gh). More command line tools: [voiddo.com/packages](https://voiddo.com/packages/?src=gh).
We also run data scrapers for job boards, shops and ad libraries: [voiddo.com/scrapers](https://voiddo.com/scrapers/?src=gh).
