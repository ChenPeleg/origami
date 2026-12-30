# CLAUDE.md

## Guides

Before you add or change a guide (`src/content/`), read "Guides, folds and bases" in [README.md](README.md) and follow its "Rules for every guide". The guide files are generated, so change the generator and not only the file here.

- **Whole model:** show every fold from the flat sheet, including the folds of the base. Read the base with `stepsOfBase`; never copy its steps.
- **In-between stages:** one action in each step, with its own picture, and a half-open picture where the paper opens.
- **Second side:** turning the model over is its own step, with the loop arrow. Then show the second side step by step.
- **Guide lines:** when a step folds to a line or a point made in an earlier step, show that earlier fold as a thin guide line (the `crease` shape). Show it only where it helps to make the fold.
- **Own work:** our own drawings and wording only, in English and Hebrew.

## Git workflow

Every change goes through a pull request, so the user can follow what was done. Unless the user says otherwise, you open it and merge it yourself. Never push straight to the default branch.

**Default, open and merge:** work on a branch named `claude/<short-topic>` and push it. When the work is done, open a PR with a clear title and a description of what changed and why, wait for its checks to pass, merge it, and give the user the link. If a check fails and you cannot fix it, or the merge conflicts in a way you are not sure about, leave the PR open and tell the user.

**Leave it for the user to review** when any of these holds, unless the user told you to merge it:

- The user wants to review the change.
- It touches security, permissions, secrets, CI workflows, or deletes or migrates data.
- It breaks existing behavior others rely on, or you made a significant choice you are not sure about.
- It makes a big change to a live site.

For these, push to a branch named `claude/pr-<short-topic>` instead (from another branch: `git push origin HEAD:refs/heads/claude/pr-<short-topic>`). A bot opens the PR and requests the user's review (see [`.github/workflows/claude-open-pr.yml`](.github/workflows/claude-open-pr.yml)). Push later changes there too, do not merge it, and tell the user why it needs review.

- The branch's first commit becomes the PR: its subject is the title and its body the description, so make it a clear one.
- Do **not** open a PR for a `claude/pr-` branch yourself.
- To change the PR title or description after it is open, ask the user, or edit it only if they ask you to.
