# Workflow lessons: evidence

Each entry gives the symptom, the fix, and where it happened. The live example is `.github/workflows/sintesis-leaf.yml` (the `steward` job).

| Lesson | Symptom | Fix | Where |
|---|---|---|---|
| Review events run the PR's copy | A `steward` check showed up on #20 before it merged | Test workflow PRs in place | #20 checks |
| Actions actor is `Copilot` | Copilot-triggered run rejected by claude-code-action | `allowed_bots: "Copilot"`. The reviewer login `copilot-pull-request-reviewer` was wrong | run 47426894994; `1d1b74a` |
| Payload review author is `Copilot` | Steward job skipped even after the owner approved the run | Gate accepts `Copilot`. The `[bot]` login only appears in the REST reviews list | #22 run 47473653264; #23 |
| Copilot runs need approval | Runs finish as `action_required` | Approve them in the Actions tab, or change the repository setting | #20, #21 runs |
| One pending job per group | Copilot review replaced a queued owner request | Separate group for automatic jobs | `09a44d2`, #21 |
| Separate groups can collide | Two jobs push to the same branch, and one push is rejected | Rebase before pushing; on conflict, push nothing | `8d05df1` (`steward.md`) |
| Merge-ref checkout | Job can't push from a detached HEAD | `ref: head.ref` | #20 |
| New files missing on old branches | `cat` fails on a branch that predates the file | `git show origin/<default>:path` | `2685233` |
| Unpaginated GraphQL | An open thread past 100 goes unseen | `--paginate` with `$endCursor`, summed with `awk` | `2685233` |
| Fork PRs get no secrets | Token step fails with an empty key | Gate on `head.repo.full_name` | #20 |
| `review_on_push` loop | Every push triggers a new review and a new run | Pre-check with no Claude, plus a 3-round cap | #20 |
| Hardcoded "Claude" header | Comments signed "Claude", not leafy | Rename step after the action | #18 |
| PR merged mid-fix | Last fix missed the merge | Check `state` before pushing; follow-up PR | `09a44d2` then #21 |
| Copilot objects to the other side of a trade-off | One round said a shared group drops queued requests. After the split, the next round said separate groups push concurrently | Put the trade-off in a code comment; cap the rounds | #20, #21 threads |
