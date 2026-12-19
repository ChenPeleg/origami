# CLAUDE.md

## Guides

Before you add or change a guide (`src/content/`), read "Guides, folds and bases" in [README.md](README.md). The guide files are generated, so change the generator and not only the file here.

- **Guide lines:** when a step folds to a line or a point made in an earlier step, show that earlier fold as a thin guide line (the `crease` shape). Show it only where it helps to make the fold.
- **In-between stages:** give each action its own step and picture: half-open folds, turning the paper over, and the second side step by step.

## Git workflow

Pull requests in this repo are opened by a bot, not by you (see [`.github/workflows/claude-open-pr.yml`](.github/workflows/claude-open-pr.yml)).

- Always work on a branch named `claude/<short-topic>`.
- Make the first commit on the branch a clear one: its subject becomes the PR title and its body the PR description (the PR is created from the first commit).
- Push the branch. Do **not** open a PR: no `gh pr create`, no GitHub MCP `create_pull_request`, no "Create PR" button. The workflow opens it, and later pushes update it.
- To change the PR title or description after it is open, ask the user, or edit it only if they ask you to.
