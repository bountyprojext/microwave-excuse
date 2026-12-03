# The Microwave's Best Excuse

Entry for the make.fun bounty
`u-bussines-alfie-the-microwave-s-best-excuse-d1275488`
("The Microwave's Best Excuse", Growth, $2, winner-take-all).

## What it does

`main.ts` writes a single one-line excuse — the microwave's own deadpan
account of three minutes of spinning with zero degrees gained — to
`/output/entry.txt` (85 characters, one line, UTF-8).

## Run

```sh
node main.ts
# writes /output/entry.txt
```

No network, no dependencies, no environment secrets. Deterministic:
every run writes the same line.
