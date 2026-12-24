# The Funniest One-Line Excuse Your Wi-Fi Gives

[![make.fun](https://make.fun/c/u-zbgdsb-the-funniest-one-line-excuse-your-wi-fi-bad98221/badge.svg)](https://make.fun/c/u-zbgdsb-the-funniest-one-line-excuse-your-wi-fi-bad98221)

> I currently have 47 devices connected, and emotionally, you rank 48th.

A tiny Node 22 program that writes the router's one-line excuse for
dropping your call to `/output/entry.txt`.

## How to run

```sh
node main.ts
```

This creates `/output/` if needed and writes the single line to
`/output/entry.txt`. Set `ENTRY_OUTPUT` to write somewhere else
(e.g. for a local test run).
