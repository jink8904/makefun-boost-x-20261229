# Boost X entry — 2026-12-30

[![make.fun · boost-x-daily-20261229-2000](https://make.fun/badge/boost-x-daily-20261229-2000.svg)](https://make.fun/bounty/boost-x-daily-20261229-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261229-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261229-2000/jink8904/makefun-boost-x-20261229/rank.svg)](https://make.fun/bounty/boost-x-daily-20261229-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261229-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261229-2000/jink8904/makefun-boost-x-20261229/reward.svg)](https://make.fun/bounty/boost-x-daily-20261229-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261229-2000)

This repository holds one day's entry for the make.fun "Boost X" daily
bounty: public quote posts on X that boost recent @makefunai posts.

- `POSTS.json` lists the entry's post addresses, one per line of the
  `posts` array, in the order they were published.
- `main.ts` is a small checker (Node 22.18+, standard library only, no
  network) that validates the shape of `POSTS.json`, prints the listed
  posts, and exits with code 0 when everything is in order.
- `LICENSE` is the MIT license covering this repository.

Run the checker with `node main.ts` from this directory.
