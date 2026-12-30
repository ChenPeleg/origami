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

All traditional. What each one waits for:

- [ ] **Table, morning glory, flat-bottomed boat, small basket, strawberry**: they are in a book of phone photos (`origami-aliexpress`). Work on them where those photos are; a cloud session cannot see them.
- [ ] **Inflatable rabbit, Japanese box**: the finished paper is bent, not flat parts with creases. The builder has no drawing for that yet.

## Checked and left out

- Butterfly from the waterbomb base: the folds tried did not give a butterfly. Find a clear source for the sequence before trying again.
- Horn hat, pirate's hat, fighter, gliding toy: the same as the samurai helmet, paper hat and boat, jet plane and ring glider, which are already here.
- Fan (The Origami Bible): a napkin fold. The finished fan has many pleats spread around one point, and there is no drawing for that yet.

## Frog base (2026-12-29)

Branch `claude/pr-more-guides`, based on `main`, all tests pass:

- Canoe and hen (the two photo-book models that were left in the list above).
- A new base, the frog base, and two traditional models from it: the lily and the classic frog.
- Star box (the same model as the star pot) and pagoda tower, both traditional.

Finished in `dump` but not here yet: the fish base. No guide uses it, and a test wants every base to be used.

PR #26 (`claude/kid-level-guides`) and PR #28 (`claude/pr-more-guides`) wait for the owner's review. Merging updates the live site.
