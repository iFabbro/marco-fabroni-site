# Repository governance

Status: proposed in PR; repository settings are applied separately after review and merge.

## Protected default branch

`main` is the only integration and deployment branch. Work reaches it through pull requests; direct pushes and force pushes are disabled by branch protection. The required CI check is `static-site`. The check must pass before merge and must be up to date with the base branch.

The repository owner may merge without an approval requirement because this is a single-maintainer repository. Pull requests remain mandatory. Conversation resolution is required. Branch deletion is disabled for `main`.

## Branch naming

New working branches must use one of these prefixes:

- `feature/<short-kebab-case-description>` — product or site functionality.
- `fix/<short-kebab-case-description>` — bug fixes and regressions.
- `docs/<short-kebab-case-description>` — documentation only.
- `chore/<short-kebab-case-description>` — maintenance, tooling and governance.
- `prototype/<short-kebab-case-description>` — isolated experiments.
- `study/<short-kebab-case-description>` — visual or technical studies.

Use lowercase kebab-case after the prefix. Keep names short and describe one objective. Do not create new `feat/`, `design/`, `layout/`, `phase-*/`, `checkpoint/` or `restore/` working branches.

The `archive/` namespace is reserved for preserved historical refs and must not be used for active development. Historical checkpoints should preferably become annotated tags when they are deliberately curated; existing protected reference names are not renamed by this policy.

## Pull requests and merge strategy

- Target `main` for completed work.
- Keep PRs focused and describe scope, validation and known limitations.
- Run the required `static-site` CI check.
- Use squash merge to keep the main history linear and readable.
- Do not merge a PR with failing or missing required checks.
- Delete the source branch after merge only after the archive workflow has preserved its head commit.

## Automatic branch archival

When a same-repository pull request targeting `main` is merged, the workflow `.github/workflows/archive-merged-branches.yml` creates and verifies:

`archive/merged/YYYY-MM/<original-branch-name>`

The archive ref points to the exact PR head SHA. If that archive ref already exists at another SHA, the workflow fails closed. Fork branches are not copied into this repository.

The repository setting `delete_branch_on_merge` should be enabled. GitHub may remove the original head branch after merge; the archive workflow uses the immutable PR event SHA and does not depend on the source ref still existing.

## Required repository settings

Apply after this PR is merged and the `static-site` check has completed successfully:

- Protect `main` with pull requests required, zero approvals (single maintainer), strict required status checks containing `static-site`, conversation resolution, linear history, no force pushes and no branch deletion.
- Enforce the protection for administrators.
- Enable automatic deletion of merged head branches.
- Keep squash merge enabled; disable merge commits and rebase merging.
- Keep auto-merge disabled unless explicitly adopted later.

## Scope and exclusions

This policy does not alter existing open PRs or rename their branches. Existing historical refs under `archive/2026-12-11/`, the THE CORE approved checkpoint and retained study branches remain unchanged. No hosting, DNS, visibility or deployment settings are changed here.
