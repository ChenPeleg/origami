# CLAUDE.md

## Guides

Before you add or change a guide (`src/content/`), read "Guides, folds and bases" in [README.md](README.md) and follow its "Rules for every guide". The guide files are generated, so change the generator and not only the file here.

- **Whole model:** show every fold from the flat sheet, including the folds of the base. Read the base with `stepsOfBase`; never copy its steps.
- **In-between stages:** one action in each step, with its own picture, and a half-open picture where the paper opens.
- **Second side:** turning the model over is its own step, with the loop arrow. Then show the second side step by step.
- **Guide lines:** when a step folds to a line or a point made in an earlier step, show that earlier fold as a thin guide line (the `crease` shape). Show it only where it helps to make the fold.
- **Own work:** our own drawings and wording only, in English and Hebrew.

## Git workflow

Pull requests in this repo are opened by a bot, not by you (see [`.github/workflows/claude-open-pr.yml`](.github/workflows/claude-open-pr.yml)).

- Always work on a branch named `claude/<short-topic>`.
- Make the first commit on the branch a clear one: its subject becomes the PR title and its body the PR description (the PR is created from the first commit).
- Push the branch. Do **not** open a PR: no `gh pr create`, no GitHub MCP `create_pull_request`, no "Create PR" button. The workflow opens it, and later pushes update it.
- To change the PR title or description after it is open, ask the user, or edit it only if they ask you to.
