---
name: github-app-bot
description: Create a GitHub App bot that runs Claude Code in a repo when mentioned or labelled — register the app, store credentials, write the workflow, verify. Use when asked to set up a repo bot, a GitHub App, an "@mention bot", or claude-code-action with a custom identity.
---

This sets up a repo bot like `sintesis-leaf[bot]`: a GitHub App identity that runs `anthropics/claude-code-action` when the owner mentions `@<bot>` or adds the `<bot>` label. Each step lists what to do and the mistake we made the first time.

Never ask for or echo secret values in chat. When a step needs a secret, have the user run the command themselves with the `!` prefix (e.g. `! gh secret set ...`).

## 1. Gather inputs

Confirm these before touching anything:
- **Repo** (`owner/name`) and whether it's public.
- **Owner login**: the only account allowed to summon the bot.
- **Bot name**: App names are global across GitHub, so short names are usually taken. ("leafy" was taken, so we used `sintesis-leaf`.) Use `<repo>-<word>`, and check first: `gh api "/users/<name>%5Bbot%5D"` returning 404 means the name is probably free. The registration form has the final say.
- **Variable prefix** for the app's credentials (e.g. `LEAF`), and the repo's **branch naming convention** (e.g. `feat/`).

## 2. Register the app (user, in browser)

GitHub → Settings → Developer settings → GitHub Apps → **New GitHub App**:
- Name: the bot name. Homepage URL: the repo URL.
- **Webhook: uncheck Active**. Actions provides the events, so no server is needed.
- Repository permissions: **Contents** RW, **Pull requests** RW, **Issues** RW, **Actions** read. Metadata read is added automatically.
- Where can it be installed: **Only on this account**.
- After creating it: **Generate a private key** (downloads a `.pem`), then **Install App**. Choose **Only select repositories** and pick only this repo.

## 3. Store credentials

Use the **Client ID** (`Iv23…`), not the App ID. `actions/create-github-app-token@v3` takes `client-id`. The client ID isn't secret, so it goes in a variable.

```sh
gh variable set <PREFIX>_CLIENT_ID --body "Iv23..."
! gh secret set <PREFIX>_APP_PRIVATE_KEY < ~/Downloads/<bot>.*.private-key.pem
```

Delete the local `.pem` once it's stored. For Claude auth (subscription), the user runs `! claude setup-token`, then `! gh secret set CLAUDE_CODE_OAUTH_TOKEN` and pastes the token at the prompt. Check the result with `gh variable list && gh secret list` (this shows names only).

## 4. Find the bot user ID

```sh
gh api "/users/<bot>%5Bbot%5D" --jq .id
```

This numeric **user** ID goes in `bot_id`. It is not the client ID, app ID or installation ID. If `bot_id`/`bot_name` are wrong or missing, commits show up as `claude[bot]` instead of your bot.

## 5. Write the workflow

Copy [workflow-template.yml](workflow-template.yml) to `.github/workflows/<bot>.yml` and replace every `<PLACEHOLDER>`. Things that must stay:
- **Owner gate** `github.actor == '<OWNER>'` in the job `if:`. Without it, anyone on a public repo can spend your quota and push code.
- **`concurrency` at job level**, keyed on the issue/PR number, with `cancel-in-progress: false`. At workflow level, a comment the `if:` rejects still enters the queue and can replace a pending owner run.
- The **app token** from `create-github-app-token`, passed to both `checkout` and `github_token`. Without it, actions run as `github-actions[bot]`.
- `trigger_phrase` and `label_trigger` set to the bot name. Create the label: `gh label create <bot> --description "Summon <bot>"`.
- `bot_name: <bot>[bot]`, `bot_id`, and `branch_prefix` matching the repo convention. The default `claude/` prefix was flagged in review.
- `claude_args` with model, `--max-turns`, and a scoped `--allowedTools`, plus a `timeout-minutes`.

Use the latest major version of each action. Check with `gh release view -R actions/checkout` and similar.

## 6. Document bot conventions

Add a `## Bot conventions (<bot>)` section to `AGENTS.md` (or `CLAUDE.md`) so local and cloud agents follow the same rules: never commit to `main`, branch as `type/description`, batch review fixes, leave merging to the owner. See this repo's `AGENTS.md` for the model.

## 7. Ship and verify

1. Commit the workflow and docs on a branch, open a PR, and let the owner merge. Never push to `main`.
2. After the merge, open a test issue mentioning `@<bot>` with a trivial task, then `gh run watch`.
3. Check that the comment and commits are authored by `<bot>[bot]` and the branch uses the right prefix.
4. Check that a mention from a non-owner account is **skipped** (the run shows as skipped, not failed).

## Troubleshooting

| Symptom | Likely cause |
|---|---|
| Commits authored by `claude[bot]` | `bot_name`/`bot_id` missing, or `bot_id` is the app/client/installation ID instead of the user ID |
| Token step fails ("Bad credentials", 401, "not installed") | App ID used instead of Client ID; key stored without its BEGIN/END lines; app not installed on this repo |
| Run never starts / always skipped | `if:` gate: wrong owner login, or trigger text doesn't match `@<bot>` exactly |
| Push or PR creation denied | App permissions missing Contents/PRs RW, or installation not updated after a permission change (accept it under the app's installation page) |
| Owner request vanished while bot busy | `concurrency` at workflow level instead of job level |
