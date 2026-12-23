# More guides: what is left

The guides are made in the `dump` repo (`origami/scripts/guides/`), then copied here. Every guide follows "Rules for every guide" in [README.md](../README.md). The scores of all the models are in `dump/origami/scores/ranking.md`.

## Done (2026-12-22)

Branch `claude/third-batch-guides`, all tests pass:

- Beginner: tulip, heart, square envelope, corner bookmark, whale (kite base), cicada, tropical fish (waterbomb base).
- Intermediate: waterbomb balloon (waterbomb base, both sides step by step, blown up into a cube).

Not made, because they are already here: cup (`cup`) and dog face (`puppy`).

## Kid-level guides (2026-12-22)

The owner chose the easy models of the two photo books (`origami-aliexpress`, `origami-classroom`) next, also the ones whose designer is unknown, because they are the first levels for kids.

- Done, branch `claude/kid-level-guides`: dog, ladybug, mushroom, ice cream, car, penguin.
- Left for later (steps not clear enough in the photos): t-shirt, firefly, factory building, rocket, fox, fighter 2, coat, sea turtle, seal. Also the standing pig (pig 2), the canoe, and the classroom pigeon, rooster, hen, monkey, water bird and black swan (fish-base birds, Intermediate).

## Waiting for the owner

- [x] Push `claude/third-batch-guides` (merged in PR #25).
- [ ] Check the scores and the guides, and change the scale if needed.

## Next models

All traditional. Each one needs something the builder cannot do yet.

- [ ] **Lily**: needs a frog base (a square base with four squash folds), then four petal folds. Each of these needs a flat state with its layers in order (`collapse` in `paper.mjs`), written in `shared.mjs`. The frog base would also give the classic frog.
- [ ] **Inflatable rabbit, strawberry**: the folds are flat and easy, but the last picture is a round shape that has to be computed in 3D. The waterbomb balloon could use a cube; these cannot.
- [ ] **Japanese box** (The Origami Bible): a bowl from a 2:3 rectangle, not a square. Needs its own 3D drawing.
- [ ] **Star box, star pot, table, morning glory, flat-bottomed boat, small basket**: all 3D. Each needs a one-off drawing made with `bentPart`, like the square box.

## Checked and left out

- Butterfly from the waterbomb base: the folds tried did not give a butterfly. Find a clear source for the sequence before trying again.
- Horn hat, pirate's hat, fighter, gliding toy: the same as the samurai helmet, paper hat and boat, jet plane and ring glider, which are already here.
- Fan (The Origami Bible): a napkin fold. The finished fan has many pleats spread around one point, and there is no drawing for that yet.
