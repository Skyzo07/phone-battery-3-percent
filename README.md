# What Your Phone Battery Really Thinks of You

One line, 25 words or fewer, in the voice of a phone battery at its
last 3% — a deadpan witness delivering its verdict on the owner's
life choices.

> 3% left. Forty minutes on the toilet watching strangers renovate kitchens you will never own.

## How to run

```sh
node main.ts
```

This writes the line to `/output/entry.txt` (creating `/output` if
needed). The program checks the line against the gate limits
(non-blank, at most 200 characters, at most 25 words) before writing.
