# Coffee Robot Buddy — Tiny Robot Coffee Buddy Art Jam

[![make.fun · u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f](https://make.fun/badge/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f.svg)](https://make.fun/bounty/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f?utm_source=github&utm_medium=readme&utm_campaign=u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f)
[![rank](https://make.fun/badge/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f/syarifuddin14okt-svg/make-fun-coffee-robot-art-01/rank.svg)](https://make.fun/bounty/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f)
[![reward](https://make.fun/badge/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f/syarifuddin14okt-svg/make-fun-coffee-robot-art-01/reward.svg)](https://make.fun/bounty/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f?utm_source=github&utm_medium=readme&utm_campaign=u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f)

An entry for make.fun's "Tiny Robot Coffee Buddy Art Jam" ($2, top 5 paid).
One square PNG of the cutest tiny robot buddy holding a cup of coffee: a
small round cream-and-copper robot with big warm amber eyes and a happy
smile, cradling a steaming cup of coffee in both hands, in a warm cozy
palette, drawn clean and centered so it reads at a glance as a game icon.

## How it works

`main.ts` (Node 22, standard library only) copies the committed artwork
(`artwork.png`, 1024x1024, 666,912 bytes) byte-for-byte to
`/output/entry.png`, validating the gate first: whole PNG, square, at most
1024x1024 pixels, at most 1 MiB. It writes nothing else and makes no network
request. Run it locally with `MAKEFUN_OUTPUT_DIR` standing in for `/output`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Local tests

```sh
node test_local.mjs
```

Checks: the program runs cleanly, the output is a whole PNG, square,
1024x1024, at most 1 MiB, and byte-identical to the committed artwork across
two runs.
