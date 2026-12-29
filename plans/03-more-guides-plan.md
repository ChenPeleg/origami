# More guides: what is left

The guides are made in the `dump` repo (`origami/scripts/guides/`), then copied here. Every guide follows "Rules for every guide" in [README.md](../README.md). The scores of all the models are in `dump/origami/scores/ranking.md`.

## Done (2026-12-22)

Branch `claude/third-batch-guides`, all tests pass:

- Beginner: tulip, heart, square envelope, corner bookmark, whale (kite base), cicada, tropical fish (waterbomb base).
- Intermediate: waterbomb balloon (waterbomb base, both sides step by step, blown up into a cube).

Not made, because they are already here: cup (`cup`) and dog face (`puppy`).

## Waiting for the owner

- [ ] Push `claude/third-batch-guides`. It also carries the 5 commits that were on `main` but not pushed yet.
- [ ] Check the scores and the guides, and change the scale if needed.

## Next models

All traditional. Each one needs something the builder cannot do yet.

- [ ] **Inflatable rabbit, strawberry**: the folds are flat and easy, but the last picture is a round shape that has to be computed in 3D. The waterbomb balloon could use a cube; these cannot.
- [ ] **Japanese box** (The Origami Bible): a bowl from a 2:3 rectangle, not a square. Needs its own 3D drawing.
- [ ] **Star box, star pot, table, morning glory, flat-bottomed boat, small basket**: all 3D. Each needs a one-off drawing made with `bentPart`, like the square box.

## Checked and left out

- Butterfly from the waterbomb base: the folds tried did not give a butterfly. Find a clear source for the sequence before trying again.
- Horn hat, pirate's hat, fighter, gliding toy: the same as the samurai helmet, paper hat and boat, jet plane and ring glider, which are already here.
- Fan (The Origami Bible): a napkin fold. The finished fan has many pleats spread around one point, and there is no drawing for that yet.

## Frog base (2026-12-29)

Branch `claude/pr-more-guides`, based on `main`, all tests pass:

- Canoe and hen (the two photo-book models that were left in the list above).
- A new base, the frog base, and two traditional models from it: the lily and the classic frog.

Finished in `dump` but not here yet: the fish base. No guide uses it, and a test wants every base to be used.

PR #26 (`claude/kid-level-guides`) and PR #28 (`claude/pr-more-guides`) wait for the owner's review. Merging updates the live site.
