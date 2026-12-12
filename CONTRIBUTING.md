# Authoring skills

Start with one concrete task you repeat across workspaces. Give the skill a name
that describes that task and a description that helps an agent recognize when
to use it. The folder and frontmatter name must match.

Create `skills/<name>/SKILL.md` with `name` and `description` frontmatter.

Use descriptive names without category prefixes. Use lowercase letters, digits, and single
hyphens, up to 64 characters.

Use "the user" in instructions and "you" in replies addressed to the user.
Preserve repository attribution, storage paths, and technical identifiers.

## Write the shared instructions

Each skill has a hard limit of 75 total lines across its authored UTF-8 text
files. `atomic-commits` and `communicate` each have a 50-line limit.
Count frontmatter, blank lines, references, helper code, and metadata.
Binary assets are excluded. Review the total during skill edits;
progressive disclosure does not increase the budget.

Write the workflow's actual decisions and a checkable completion condition.
Keep only guidance that changes how an agent performs the task. The description
is read before activation; put detailed
procedures in the body.

Add supporting files when needed:

| Path | Purpose |
| --- | --- |
| `references/` | Detail read only for a particular branch of the workflow |
| `scripts/` | Repeated operations that benefit from deterministic execution |
| `assets/` | Templates or files copied into the output |

Link references from the point where an agent needs them. Use links relative
to the containing Markdown file, and bundle every required resource within the
skill as real files and directories. Some direct installers skip symlinks,
including internal ones. Keep examples generic enough to travel between workspaces;
record actual system, network, or tool requirements in `compatibility` when
relevant.

Use only the [standard frontmatter fields](https://agentskills.io/specification),
with no agent-specific fields or metadata files. Automatic invocation is the
default; to limit invocation, state the trigger in the description. A tool allowlist also depends on the host; it does not authorize
external actions on the user's behalf.

Keep credentials and machine-specific paths in the user's environment. When
adapting an existing skill, preserve its license and attribution.

## BDD records

Each BDD skill owns its tracked-record guidance in `SKILL.md`, including its
artifact structure. The small repeated `run.md` convention keeps each skill
independently installable; there is no shared base or generation step.
Preserve the existing run fields, section names, slice tables, and status
meanings when changing stage guidance. Keep execution-table details in
`implement-ticket`; other stages only invalidate affected existing evidence.

Behavioral regression requests live in `tests/fixtures/bdd-requests.json`.
Exercise them in isolated workspaces and check actual outputs, artifacts,
questions, and stopping behavior. The matrix records expected outcomes; it is
not an automated claim of model behavior. Include nearby requests that should
use ordinary work and requests that explicitly continue existing tracked runs.

Entries with `eval_case` also drive `make eval-bdd`, using the evaluation environment
described below. The five cases check direct implementation without a ticket,
stale findings, sufficient-map reuse, a settled subset in a tracked run, and
verification without changes. Run one case with
`make eval-bdd EVAL_ARGS="--case direct --attempts 1"`; use `--prepare-only` to
generate fixtures without calling a model.
Graders inspect independent acceptance cases, native test mutation coverage,
preserved sources and records, captured actions, and structured handoff facts.
Unit tests check that graders reject incorrect outcomes; only agent trials
exercise skill behavior. Existing tracked-record formats remain unchanged.

## Check a skill

```bash
make validate
```

This requires GitHub CLI with `gh skill` support and Claude Code CLI.
It runs `gh skill publish --dry-run` for skill format checks, then
`claude plugin validate` for the marketplace and root plugin.
Each command's failure stops validation; warnings permit success.
These commands validate local files without publishing. Missing-version,
missing-license, and icon warnings can be expected for these private packages;
review other warnings.

Review line budgets, self-contained resources, and local Markdown links during
authoring. Use the installation and behavioral checks below to verify the result.

Try installation into a temporary directory before sharing a new skill:

```bash
preview_dir=$(mktemp -d)
(cd "$preview_dir" && npx skills@latest add "$OLDPWD" --skill my-skill --agent codex --copy --yes)
```

Inspect the copied folder under `$preview_dir/.agents/skills/` and exercise it with the intended agents. Check one
request that should activate the skill, one nearby request that should not,
and any scripts or resource links used during the task. Testing only the
authoring folder can hide dependencies that disappear during installation.

For Claude, `claude --plugin-dir .` loads the complete local plugin for a test session.
Avoid installing drafts into your everyday skills directories.

With the Claude Code CLI installed, `make test` also installs the plugin through
the `frantss` marketplace into a temporary Claude configuration and verifies that
all resources survive installation. With GitHub CLI installed, it also checks
direct skill installation. Unavailable CLI integration checks are skipped.

## Shipping skill evals

Requires Python 3.12+, Docker, and Codex authentication. Model calls consume account usage.
Run `make eval-setup`, then `make eval-ship-it`.
For a focused run: `make eval-ship-it EVAL_ARGS="--case synced --attempts 1"`.
Set `EVAL_MODEL` to override the model from local Codex configuration.
Results and traces are under `.scratch/evals/<run>/job/`.
The suite uses local Git and PR fixtures; live releases are untested.

## Atomic commit evals

Requires Node.js, the Claude Code CLI, and `CLAUDE_CODE_OAUTH_TOKEN` (from
`claude setup-token`) or `ANTHROPIC_API_KEY`. Run
`make eval-atomic-commits EVAL_ARGS="--attempts 1"`. Model calls consume account
usage; Docker and Harbor are not required. Set `EVAL_MODEL` to choose the model.
`make eval-ship-it-bare` uses the same setup to check bare `ship it` discovery
and approval through the installed plugin.

The `decomposable` case covers dependent steps within one feature; `inseparable`
covers an API rename that must land with its callers. The grader checks actual
commit boundaries and executes each intermediate tree, without pinning subjects
or exact commit counts. Use `--case decomposable` or `--case inseparable` to select
a case, and `--prepare-only` to inspect fixtures without calling a model.
Results and traces are under `.scratch/evals/`.

## Code crawl and user flows evals

Cases are folders under `evals/code-crawl/` and `evals/user-flows/` in the
`claude plugin eval` layout: `prompt.md`, `case.yaml`, `place-files.sh` and
one LLM grader per assertion in `graders/`. `place-files.sh` calls
`evals/fixtures/place-app.sh`, which copies a fixture app into the run directory
and commits it, so graders can check for edits with `git status`.

The fixture apps live in `evals/fixtures/<app>/{clean,buggy}/`. `clean` is the
intended behavior; `buggy` has planted bugs listed in `ANSWER-KEY.md`. Keep the
answer key and the graders out of the runner's view. Flow docs used as crawl
input are in `evals/fixtures/flows/`. Run the cases with and without the skill
and compare pass rates; model calls consume account usage.

## Plugin packaging

Author each skill directly in `skills/<name>/`. The repository root is the
`frantss-skills` Claude Code plugin. `.claude-plugin/plugin.json` declares it, and
Claude Code discovers `skills/` automatically. There are no generated plugin copies.

The `frantss` marketplace in `.claude-plugin/marketplace.json` points its single
`frantss-skills` entry to `./`. New skills need no manifest changes. Keep
`SKILL.md` on the standard frontmatter so direct installers work for every agent.
Keep resources inside each skill as real files so direct installation remains portable.

## Share changes

Commit completed skills to this private repository; push only when requested.
Every new skill under `skills/` is discovered by direct installers.
Use `npx skills add` to choose individual skills, or install `frantss-skills`
through Claude Code. Keep skill names stable so installations and explicit
invocations continue to resolve.

When changing a trigger, explain which requests should now activate it. When
changing a workflow, record the representative task you exercised. Tooling
changes also need `make test`.
